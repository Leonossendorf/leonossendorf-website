/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var p0=0,zd=1,m0=2;var kd=1,g0=2,nr=3,Hs=0,zi=1,Ci=2,Vs=0,_a=1,ta=2,Hd=3,Vd=4,Wu=5,Kr=100,v0=101,x0=102,_0=103,y0=104,M0=200,qu=201,b0=202,S0=203,hu=204,yo=205,w0=206,E0=207,T0=208,A0=209,R0=210,C0=211,P0=212,I0=213,L0=214,Xu=0,Zu=1,Yu=2,ya=3,Ku=4,$u=5,Ju=6,Qu=7,Gd=0,D0=1,U0=2,wr=0,ju=1,eh=2,th=3,nh=4,F0=5,ih=6,Co=7;var Wd=300,Ra=301,Ca=302,sh=303,rh=304,Yl=306,fu=1e3,Yr=1001,du=1002,Ji=1003,N0=1004;var Kl=1005;var Ss=1006,ah=1007;var na=1008;var ir=1009,qd=1010,Xd=1011,Po=1012,oh=1013,ia=1014,Ls=1015,Qi=1016,lh=1017,ch=1018,Pa=1020,Zd=35902,Yd=1021,Kd=1022,ds=1023,$d=1024,Jd=1025,xa=1026,Ma=1027,Qd=1028,uh=1029,jd=1030,hh=1031;var fh=1033,$l=33776,Jl=33777,Ql=33778,jl=33779,dh=35840,ph=35841,mh=35842,gh=35843,vh=36196,xh=37492,_h=37496,yh=37808,Mh=37809,bh=37810,Sh=37811,wh=37812,Eh=37813,Th=37814,Ah=37815,Rh=37816,Ch=37817,Ph=37818,Ih=37819,Lh=37820,Dh=37821,ec=36492,Uh=36494,Fh=36495,ep=36283,Nh=36284,Bh=36285,Oh=36286;var Ml=2300,pu=2301,uu=2302,Ad=2400,Rd=2401,Cd=2402;var B0=3200,O0=3201;var z0=0,k0=1,Er="",Bi="srgb",ba="srgb-linear",bl="linear",Fn="srgb";var va=7680;var Pd=519,H0=512,V0=513,G0=514,tp=515,W0=516,q0=517,X0=518,Z0=519,Id=35044,Ds=35048;var np="300 es",er=2e3,Sl=2001,Mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var td=Math.PI/180,mu=180/Math.PI;function Io(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yi[i&255]+Yi[i>>8&255]+Yi[i>>16&255]+Yi[i>>24&255]+"-"+Yi[e&255]+Yi[e>>8&255]+"-"+Yi[e>>16&15|64]+Yi[e>>24&255]+"-"+Yi[t&63|128]+Yi[t>>8&255]+"-"+Yi[t>>16&255]+Yi[t>>24&255]+Yi[n&255]+Yi[n>>8&255]+Yi[n>>16&255]+Yi[n>>24&255]).toLowerCase()}function wn(i,e,t){return Math.max(e,Math.min(t,i))}function Xv(i,e){return(i%e+e)%e}function nd(i,e,t){return(1-t)*i+t*e}function dl(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function us(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wn(this.x,e.x,t.x),this.y=wn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wn(this.x,e,t),this.y=wn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],m=n[7],p=n[2],f=n[5],M=n[8],T=s[0],x=s[3],g=s[6],k=s[1],U=s[4],R=s[7],Y=s[2],G=s[5],Z=s[8];return r[0]=a*T+o*k+l*Y,r[3]=a*x+o*U+l*G,r[6]=a*g+o*R+l*Z,r[1]=u*T+h*k+m*Y,r[4]=u*x+h*U+m*G,r[7]=u*g+h*R+m*Z,r[2]=p*T+f*k+M*Y,r[5]=p*x+f*U+M*G,r[8]=p*g+f*R+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=h*a-o*u,p=o*l-h*r,f=u*r-a*l,M=t*m+n*p+s*f;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=m*T,e[1]=(s*u-h*n)*T,e[2]=(o*n-s*a)*T,e[3]=p*T,e[4]=(h*t-s*l)*T,e[5]=(s*r-o*t)*T,e[6]=f*T,e[7]=(n*l-u*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(id.makeScale(e,t)),this}rotate(e){return this.premultiply(id.makeRotation(-e)),this}translate(e,t){return this.premultiply(id.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},id=new fn;function ip(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Y0(){let i=Mo("canvas");return i.style.display="block",i}var Om={};function Ia(i){i in Om||(Om[i]=!0,console.warn(i))}function K0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function $0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function J0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var zm=new fn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new fn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zv(){let i={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fn&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fn&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Er?bl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ba]:{primaries:e,whitePoint:n,transfer:bl,toXYZ:zm,fromXYZ:km,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:e,whitePoint:n,transfer:Fn,toXYZ:zm,fromXYZ:km,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}}),i}var Tn=Zv();function yr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var so,gu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{so===void 0&&(so=Mo("canvas")),so.width=e.width,so.height=e.height;let n=so.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=so}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yr(t[n]/255)*255):t[n]=yr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yv=0,wl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Io(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sd(s[a].image)):r.push(sd(s[a]))}else r=sd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kv=0,Oi=class i extends Mr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yr,s=Yr,r=Ss,a=na,o=ds,l=ir,u=i.DEFAULT_ANISOTROPY,h=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Io(),this.name="",this.source=new wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fu:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case du:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fu:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case du:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=Wd;Oi.DEFAULT_ANISOTROPY=1;var Bn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],m=l[8],p=l[1],f=l[5],M=l[9],T=l[2],x=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-T)<.01&&Math.abs(M-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+T)<.1&&Math.abs(M+x)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let U=(u+1)/2,R=(f+1)/2,Y=(g+1)/2,G=(h+p)/4,Z=(m+T)/4,ee=(M+x)/4;return U>R&&U>Y?U<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(U),s=G/n,r=Z/n):R>Y?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=G/s,r=ee/s):Y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Y),n=Z/r,s=ee/r),this.set(n,s,r,t),this}let k=Math.sqrt((x-M)*(x-M)+(m-T)*(m-T)+(p-h)*(p-h));return Math.abs(k)<.001&&(k=1),this.x=(x-M)/k,this.y=(m-T)/k,this.z=(p-h)/k,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wn(this.x,e.x,t.x),this.y=wn(this.y,e.y,t.y),this.z=wn(this.z,e.z,t.z),this.w=wn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wn(this.x,e,t),this.y=wn(this.y,e,t),this.z=wn(this.z,e,t),this.w=wn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vu=class extends Mr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Bn(0,0,e,t),this.scissorTest=!1,this.viewport=new Bn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ss,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Oi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new wl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends vu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},El=class extends Oi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ji,this.minFilter=Ji,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xu=class extends Oi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ji,this.minFilter=Ji,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],m=n[s+3],p=r[a+0],f=r[a+1],M=r[a+2],T=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=M,e[t+3]=T;return}if(m!==T||l!==p||u!==f||h!==M){let x=1-o,g=l*p+u*f+h*M+m*T,k=g>=0?1:-1,U=1-g*g;if(U>Number.EPSILON){let Y=Math.sqrt(U),G=Math.atan2(Y,g*k);x=Math.sin(x*G)/Y,o=Math.sin(o*G)/Y}let R=o*k;if(l=l*x+p*R,u=u*x+f*R,h=h*x+M*R,m=m*x+T*R,x===1-o){let Y=1/Math.sqrt(l*l+u*u+h*h+m*m);l*=Y,u*=Y,h*=Y,m*=Y}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],m=r[a],p=r[a+1],f=r[a+2],M=r[a+3];return e[t]=o*M+h*m+l*f-u*p,e[t+1]=l*M+h*p+u*m-o*f,e[t+2]=u*M+h*f+o*p-l*m,e[t+3]=h*M-o*m-l*p-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),m=o(r/2),p=l(n/2),f=l(s/2),M=l(r/2);switch(a){case"XYZ":this._x=p*h*m+u*f*M,this._y=u*f*m-p*h*M,this._z=u*h*M+p*f*m,this._w=u*h*m-p*f*M;break;case"YXZ":this._x=p*h*m+u*f*M,this._y=u*f*m-p*h*M,this._z=u*h*M-p*f*m,this._w=u*h*m+p*f*M;break;case"ZXY":this._x=p*h*m-u*f*M,this._y=u*f*m+p*h*M,this._z=u*h*M+p*f*m,this._w=u*h*m-p*f*M;break;case"ZYX":this._x=p*h*m-u*f*M,this._y=u*f*m+p*h*M,this._z=u*h*M-p*f*m,this._w=u*h*m+p*f*M;break;case"YZX":this._x=p*h*m+u*f*M,this._y=u*f*m+p*h*M,this._z=u*h*M-p*f*m,this._w=u*h*m-p*f*M;break;case"XZY":this._x=p*h*m-u*f*M,this._y=u*f*m-p*h*M,this._z=u*h*M+p*f*m,this._w=u*h*m+p*f*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],m=t[10],p=n+o+m;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),m=Math.sin((1-t)*h)/u,p=Math.sin(t*h)/u;return this._w=a*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*u+a*m-o*h,this.y=n+l*h+o*u-r*m,this.z=s+l*m+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wn(this.x,e.x,t.x),this.y=wn(this.y,e.y,t.y),this.z=wn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wn(this.x,e,t),this.y=wn(this.y,e,t),this.z=wn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rd.copy(this).projectOnVector(e),this.sub(rd)}reflect(e){return this.sub(rd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rd=new K,Hm=new bi,$r=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Os.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Os.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Os.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Os):Os.fromBufferAttribute(r,a),Os.applyMatrix4(e.matrixWorld),this.expandByPoint(Os);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zc.copy(n.boundingBox)),zc.applyMatrix4(e.matrixWorld),this.union(zc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Os),Os.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),kc.subVectors(this.max,pl),ro.subVectors(e.a,pl),ao.subVectors(e.b,pl),oo.subVectors(e.c,pl),Hr.subVectors(ao,ro),Vr.subVectors(oo,ao),da.subVectors(ro,oo);let t=[0,-Hr.z,Hr.y,0,-Vr.z,Vr.y,0,-da.z,da.y,Hr.z,0,-Hr.x,Vr.z,0,-Vr.x,da.z,0,-da.x,-Hr.y,Hr.x,0,-Vr.y,Vr.x,0,-da.y,da.x,0];return!ad(t,ro,ao,oo,kc)||(t=[1,0,0,0,1,0,0,0,1],!ad(t,ro,ao,oo,kc))?!1:(Hc.crossVectors(Hr,Vr),t=[Hc.x,Hc.y,Hc.z],ad(t,ro,ao,oo,kc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mr=[new K,new K,new K,new K,new K,new K,new K,new K],Os=new K,zc=new $r,ro=new K,ao=new K,oo=new K,Hr=new K,Vr=new K,da=new K,pl=new K,kc=new K,Hc=new K,pa=new K;function ad(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pa.fromArray(i,r);let o=s.x*Math.abs(pa.x)+s.y*Math.abs(pa.y)+s.z*Math.abs(pa.z),l=e.dot(pa),u=t.dot(pa),h=n.dot(pa);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var $v=new $r,ml=new K,od=new K,Jr=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$v.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);let t=ml.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ml,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(od.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(od)),this.expandByPoint(ml.copy(e.center).sub(od))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gr=new K,ld=new K,Vc=new K,Gr=new K,cd=new K,Gc=new K,ud=new K,Sa=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ld.copy(e).add(t).multiplyScalar(.5),Vc.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(ld);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vc),o=Gr.dot(this.direction),l=-Gr.dot(Vc),u=Gr.lengthSq(),h=Math.abs(1-a*a),m,p,f,M;if(h>0)if(m=a*l-o,p=a*o-l,M=r*h,m>=0)if(p>=-M)if(p<=M){let T=1/h;m*=T,p*=T,f=m*(m+a*p+2*o)+p*(a*m+p+2*l)+u}else p=r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p=-r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p<=-M?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u):p<=M?(m=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+u):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(ld).addScaledVector(Vc,p),f}intersectSphere(e,t){gr.subVectors(e.center,this.origin);let n=gr.dot(this.direction),s=gr.dot(gr)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,n,s,r){cd.subVectors(t,e),Gc.subVectors(n,e),ud.crossVectors(cd,Gc);let a=this.direction.dot(ud),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gr.subVectors(this.origin,e);let l=o*this.direction.dot(Gc.crossVectors(Gr,Gc));if(l<0)return null;let u=o*this.direction.dot(cd.cross(Gr));if(u<0||l+u>a)return null;let h=-o*Gr.dot(ud);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class i{constructor(e,t,n,s,r,a,o,l,u,h,m,p,f,M,T,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,m,p,f,M,T,x)}set(e,t,n,s,r,a,o,l,u,h,m,p,f,M,T,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=m,g[14]=p,g[3]=f,g[7]=M,g[11]=T,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/lo.setFromMatrixColumn(e,0).length(),r=1/lo.setFromMatrixColumn(e,1).length(),a=1/lo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*h,f=a*m,M=o*h,T=o*m;t[0]=l*h,t[4]=-l*m,t[8]=u,t[1]=f+M*u,t[5]=p-T*u,t[9]=-o*l,t[2]=T-p*u,t[6]=M+f*u,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,f=l*m,M=u*h,T=u*m;t[0]=p+T*o,t[4]=M*o-f,t[8]=a*u,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-M,t[6]=T+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,f=l*m,M=u*h,T=u*m;t[0]=p-T*o,t[4]=-a*m,t[8]=M+f*o,t[1]=f+M*o,t[5]=a*h,t[9]=T-p*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,f=a*m,M=o*h,T=o*m;t[0]=l*h,t[4]=M*u-f,t[8]=p*u+T,t[1]=l*m,t[5]=T*u+p,t[9]=f*u-M,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,f=a*u,M=o*l,T=o*u;t[0]=l*h,t[4]=T-p*m,t[8]=M*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*m+M,t[10]=p-T*m}else if(e.order==="XZY"){let p=a*l,f=a*u,M=o*l,T=o*u;t[0]=l*h,t[4]=-m,t[8]=u*h,t[1]=p*m+T,t[5]=a*h,t[9]=f*m-M,t[2]=M*m-f,t[6]=o*h,t[10]=T*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jv,e,Qv)}lookAt(e,t,n){let s=this.elements;return Ms.subVectors(e,t),Ms.lengthSq()===0&&(Ms.z=1),Ms.normalize(),Wr.crossVectors(n,Ms),Wr.lengthSq()===0&&(Math.abs(n.z)===1?Ms.x+=1e-4:Ms.z+=1e-4,Ms.normalize(),Wr.crossVectors(n,Ms)),Wr.normalize(),Wc.crossVectors(Ms,Wr),s[0]=Wr.x,s[4]=Wc.x,s[8]=Ms.x,s[1]=Wr.y,s[5]=Wc.y,s[9]=Ms.y,s[2]=Wr.z,s[6]=Wc.z,s[10]=Ms.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],m=n[5],p=n[9],f=n[13],M=n[2],T=n[6],x=n[10],g=n[14],k=n[3],U=n[7],R=n[11],Y=n[15],G=s[0],Z=s[4],ee=s[8],F=s[12],A=s[1],I=s[5],we=s[9],fe=s[13],pe=s[2],Ie=s[6],Q=s[10],Ge=s[14],ce=s[3],et=s[7],tt=s[11],Tt=s[15];return r[0]=a*G+o*A+l*pe+u*ce,r[4]=a*Z+o*I+l*Ie+u*et,r[8]=a*ee+o*we+l*Q+u*tt,r[12]=a*F+o*fe+l*Ge+u*Tt,r[1]=h*G+m*A+p*pe+f*ce,r[5]=h*Z+m*I+p*Ie+f*et,r[9]=h*ee+m*we+p*Q+f*tt,r[13]=h*F+m*fe+p*Ge+f*Tt,r[2]=M*G+T*A+x*pe+g*ce,r[6]=M*Z+T*I+x*Ie+g*et,r[10]=M*ee+T*we+x*Q+g*tt,r[14]=M*F+T*fe+x*Ge+g*Tt,r[3]=k*G+U*A+R*pe+Y*ce,r[7]=k*Z+U*I+R*Ie+Y*et,r[11]=k*ee+U*we+R*Q+Y*tt,r[15]=k*F+U*fe+R*Ge+Y*Tt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],m=e[6],p=e[10],f=e[14],M=e[3],T=e[7],x=e[11],g=e[15];return M*(+r*l*m-s*u*m-r*o*p+n*u*p+s*o*f-n*l*f)+T*(+t*l*f-t*u*p+r*a*p-s*a*f+s*u*h-r*l*h)+x*(+t*u*m-t*o*f-r*a*m+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*m+t*o*p+s*a*m-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=e[9],p=e[10],f=e[11],M=e[12],T=e[13],x=e[14],g=e[15],k=m*x*u-T*p*u+T*l*f-o*x*f-m*l*g+o*p*g,U=M*p*u-h*x*u-M*l*f+a*x*f+h*l*g-a*p*g,R=h*T*u-M*m*u+M*o*f-a*T*f-h*o*g+a*m*g,Y=M*m*l-h*T*l-M*o*p+a*T*p+h*o*x-a*m*x,G=t*k+n*U+s*R+r*Y;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/G;return e[0]=k*Z,e[1]=(T*p*r-m*x*r-T*s*f+n*x*f+m*s*g-n*p*g)*Z,e[2]=(o*x*r-T*l*r+T*s*u-n*x*u-o*s*g+n*l*g)*Z,e[3]=(m*l*r-o*p*r-m*s*u+n*p*u+o*s*f-n*l*f)*Z,e[4]=U*Z,e[5]=(h*x*r-M*p*r+M*s*f-t*x*f-h*s*g+t*p*g)*Z,e[6]=(M*l*r-a*x*r-M*s*u+t*x*u+a*s*g-t*l*g)*Z,e[7]=(a*p*r-h*l*r+h*s*u-t*p*u-a*s*f+t*l*f)*Z,e[8]=R*Z,e[9]=(M*m*r-h*T*r-M*n*f+t*T*f+h*n*g-t*m*g)*Z,e[10]=(a*T*r-M*o*r+M*n*u-t*T*u-a*n*g+t*o*g)*Z,e[11]=(h*o*r-a*m*r-h*n*u+t*m*u+a*n*f-t*o*f)*Z,e[12]=Y*Z,e[13]=(h*T*s-M*m*s+M*n*p-t*T*p-h*n*x+t*m*x)*Z,e[14]=(M*o*s-a*T*s-M*n*l+t*T*l+a*n*x-t*o*x)*Z,e[15]=(a*m*s-h*o*s+h*n*l-t*m*l-a*n*p+t*o*p)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,m=o+o,p=r*u,f=r*h,M=r*m,T=a*h,x=a*m,g=o*m,k=l*u,U=l*h,R=l*m,Y=n.x,G=n.y,Z=n.z;return s[0]=(1-(T+g))*Y,s[1]=(f+R)*Y,s[2]=(M-U)*Y,s[3]=0,s[4]=(f-R)*G,s[5]=(1-(p+g))*G,s[6]=(x+k)*G,s[7]=0,s[8]=(M+U)*Z,s[9]=(x-k)*Z,s[10]=(1-(p+T))*Z,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=lo.set(s[0],s[1],s[2]).length(),a=lo.set(s[4],s[5],s[6]).length(),o=lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zs.copy(this);let u=1/r,h=1/a,m=1/o;return zs.elements[0]*=u,zs.elements[1]*=u,zs.elements[2]*=u,zs.elements[4]*=h,zs.elements[5]*=h,zs.elements[6]*=h,zs.elements[8]*=m,zs.elements[9]*=m,zs.elements[10]*=m,t.setFromRotationMatrix(zs),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=er){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),p=(n+s)/(n-s),f,M;if(o===er)f=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Sl)f=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=er){let l=this.elements,u=1/(t-e),h=1/(n-s),m=1/(a-r),p=(t+e)*u,f=(n+s)*h,M,T;if(o===er)M=(a+r)*m,T=-2*m;else if(o===Sl)M=r*m,T=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=T,l[14]=-M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lo=new K,zs=new ai,Jv=new K(0,0,0),Qv=new K(1,1,1),Wr=new K,Wc=new K,Ms=new K,Vm=new ai,Gm=new bi,Ps=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],m=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ps.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jv=0,Wm=new K,co=new bi,vr=new ai,qc=new K,gl=new K,ex=new K,tx=new bi,qm=new K(1,0,0),Xm=new K(0,1,0),Zm=new K(0,0,1),Ym={type:"added"},nx={type:"removed"},uo={type:"childadded",child:null},hd={type:"childremoved",child:null},hs=class i extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new Ps,n=new bi,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ai},normalMatrix:{value:new fn}}),this.matrix=new ai,this.matrixWorld=new ai,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(qm,e)}rotateY(e){return this.rotateOnAxis(Xm,e)}rotateZ(e){return this.rotateOnAxis(Zm,e)}translateOnAxis(e,t){return Wm.copy(e).applyQuaternion(this.quaternion),this.position.add(Wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qm,e)}translateY(e){return this.translateOnAxis(Xm,e)}translateZ(e){return this.translateOnAxis(Zm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qc.copy(e):qc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(gl,qc,this.up):vr.lookAt(qc,gl,this.up),this.quaternion.setFromRotationMatrix(vr),s&&(vr.extractRotation(s.matrixWorld),co.setFromRotationMatrix(vr),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ym),uo.child=e,this.dispatchEvent(uo),uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nx),hd.child=e,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ym),uo.child=e,this.dispatchEvent(uo),uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,ex),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let m=l[u];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),m=a(e.shapes),p=a(e.skeletons),f=a(e.animations),M=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),M.length>0&&(n.nodes=M)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};hs.DEFAULT_UP=new K(0,1,0);hs.DEFAULT_MATRIX_AUTO_UPDATE=!0;hs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ks=new K,xr=new K,fd=new K,_r=new K,ho=new K,fo=new K,Km=new K,dd=new K,pd=new K,md=new K,gd=new Bn,vd=new Bn,xd=new Bn,Zr=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ks.subVectors(e,t),s.cross(ks);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ks.subVectors(s,t),xr.subVectors(n,t),fd.subVectors(e,t);let a=ks.dot(ks),o=ks.dot(xr),l=ks.dot(fd),u=xr.dot(xr),h=xr.dot(fd),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,f=(u*l-o*h)*p,M=(a*h-o*l)*p;return r.set(1-f-M,M,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,_r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_r.x),l.addScaledVector(a,_r.y),l.addScaledVector(o,_r.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return gd.setScalar(0),vd.setScalar(0),xd.setScalar(0),gd.fromBufferAttribute(e,t),vd.fromBufferAttribute(e,n),xd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gd,r.x),a.addScaledVector(vd,r.y),a.addScaledVector(xd,r.z),a}static isFrontFacing(e,t,n,s){return ks.subVectors(n,t),xr.subVectors(e,t),ks.cross(xr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ks.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),ks.cross(xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ho.subVectors(s,n),fo.subVectors(r,n),dd.subVectors(e,n);let l=ho.dot(dd),u=fo.dot(dd);if(l<=0&&u<=0)return t.copy(n);pd.subVectors(e,s);let h=ho.dot(pd),m=fo.dot(pd);if(h>=0&&m<=h)return t.copy(s);let p=l*m-h*u;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ho,a);md.subVectors(e,r);let f=ho.dot(md),M=fo.dot(md);if(M>=0&&f<=M)return t.copy(r);let T=f*u-l*M;if(T<=0&&u>=0&&M<=0)return o=u/(u-M),t.copy(n).addScaledVector(fo,o);let x=h*M-f*m;if(x<=0&&m-h>=0&&f-M>=0)return Km.subVectors(r,s),o=(m-h)/(m-h+(f-M)),t.copy(s).addScaledVector(Km,o);let g=1/(x+T+p);return a=T*g,o=p*g,t.copy(n).addScaledVector(ho,a).addScaledVector(fo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},Xc={h:0,s:0,l:0};function _d(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ln=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Tn.workingColorSpace){if(e=Xv(e,1),t=wn(t,0,1),n=wn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_d(a,r,e+1/3),this.g=_d(a,r,e),this.b=_d(a,r,e-1/3)}return Tn.toWorkingColorSpace(this,s),this}setStyle(e,t=Bi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bi){let n=Q0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bi){return Tn.fromWorkingColorSpace(Ki.copy(this),e),Math.round(wn(Ki.r*255,0,255))*65536+Math.round(wn(Ki.g*255,0,255))*256+Math.round(wn(Ki.b*255,0,255))}getHexString(e=Bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.fromWorkingColorSpace(Ki.copy(this),t);let n=Ki.r,s=Ki.g,r=Ki.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let m=a-o;switch(u=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=Tn.workingColorSpace){return Tn.fromWorkingColorSpace(Ki.copy(this),t),e.r=Ki.r,e.g=Ki.g,e.b=Ki.b,e}getStyle(e=Bi){Tn.fromWorkingColorSpace(Ki.copy(this),e);let t=Ki.r,n=Ki.g,s=Ki.b;return e!==Bi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qr),this.setHSL(qr.h+e,qr.s+t,qr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qr),e.getHSL(Xc);let n=nd(qr.h,Xc.h,t),s=nd(qr.s,Xc.s,t),r=nd(qr.l,Xc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new ln;ln.NAMES=Q0;var ix=0,br=class extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=_a,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hu,this.blendDst=yo,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ln(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_a&&(n.blending=this.blending),this.side!==Hs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hu&&(n.blendSrc=this.blendSrc),this.blendDst!==yo&&(n.blendDst=this.blendDst),this.blendEquation!==Kr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ya&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==va&&(n.stencilFail=this.stencilFail),this.stencilZFail!==va&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==va&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wa=class extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ln(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=Gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yi=new K,Zc=new Ze,Yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=Ls,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix3(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix4(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyNormalMatrix(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.transformDirection(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dl(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=us(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dl(t,this.array)),t}setX(e,t){return this.normalized&&(t=us(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dl(t,this.array)),t}setY(e,t){return this.normalized&&(t=us(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dl(t,this.array)),t}setZ(e,t){return this.normalized&&(t=us(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dl(t,this.array)),t}setW(e,t){return this.normalized&&(t=us(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=us(t,this.array),n=us(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=us(t,this.array),n=us(n,this.array),s=us(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=us(t,this.array),n=us(n,this.array),s=us(s,this.array),r=us(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Id&&(e.usage=this.usage),e}};var Tl=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Al=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ei=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sx=0,Rs=new ai,yd=new hs,po=new K,bs=new $r,vl=new $r,Ni=new K,Xn=class i extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ip(e)?Al:Tl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rs.makeRotationFromQuaternion(e),this.applyMatrix4(Rs),this}rotateX(e){return Rs.makeRotationX(e),this.applyMatrix4(Rs),this}rotateY(e){return Rs.makeRotationY(e),this.applyMatrix4(Rs),this}rotateZ(e){return Rs.makeRotationZ(e),this.applyMatrix4(Rs),this}translate(e,t,n){return Rs.makeTranslation(e,t,n),this.applyMatrix4(Rs),this}scale(e,t,n){return Rs.makeScale(e,t,n),this.applyMatrix4(Rs),this}lookAt(e){return yd.lookAt(e),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ei(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bs.setFromBufferAttribute(r),this.morphTargetsRelative?(Ni.addVectors(this.boundingBox.min,bs.min),this.boundingBox.expandByPoint(Ni),Ni.addVectors(this.boundingBox.max,bs.max),this.boundingBox.expandByPoint(Ni)):(this.boundingBox.expandByPoint(bs.min),this.boundingBox.expandByPoint(bs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(bs.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vl.setFromBufferAttribute(o),this.morphTargetsRelative?(Ni.addVectors(bs.min,vl.min),bs.expandByPoint(Ni),Ni.addVectors(bs.max,vl.max),bs.expandByPoint(Ni)):(bs.expandByPoint(vl.min),bs.expandByPoint(vl.max))}bs.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Ni.fromBufferAttribute(o,u),l&&(po.fromBufferAttribute(e,u),Ni.add(po)),s=Math.max(s,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let ee=0;ee<n.count;ee++)o[ee]=new K,l[ee]=new K;let u=new K,h=new K,m=new K,p=new Ze,f=new Ze,M=new Ze,T=new K,x=new K;function g(ee,F,A){u.fromBufferAttribute(n,ee),h.fromBufferAttribute(n,F),m.fromBufferAttribute(n,A),p.fromBufferAttribute(r,ee),f.fromBufferAttribute(r,F),M.fromBufferAttribute(r,A),h.sub(u),m.sub(u),f.sub(p),M.sub(p);let I=1/(f.x*M.y-M.x*f.y);isFinite(I)&&(T.copy(h).multiplyScalar(M.y).addScaledVector(m,-f.y).multiplyScalar(I),x.copy(m).multiplyScalar(f.x).addScaledVector(h,-M.x).multiplyScalar(I),o[ee].add(T),o[F].add(T),o[A].add(T),l[ee].add(x),l[F].add(x),l[A].add(x))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let ee=0,F=k.length;ee<F;++ee){let A=k[ee],I=A.start,we=A.count;for(let fe=I,pe=I+we;fe<pe;fe+=3)g(e.getX(fe+0),e.getX(fe+1),e.getX(fe+2))}let U=new K,R=new K,Y=new K,G=new K;function Z(ee){Y.fromBufferAttribute(s,ee),G.copy(Y);let F=o[ee];U.copy(F),U.sub(Y.multiplyScalar(Y.dot(F))).normalize(),R.crossVectors(G,F);let I=R.dot(l[ee])<0?-1:1;a.setXYZW(ee,U.x,U.y,U.z,I)}for(let ee=0,F=k.length;ee<F;++ee){let A=k[ee],I=A.start,we=A.count;for(let fe=I,pe=I+we;fe<pe;fe+=3)Z(e.getX(fe+0)),Z(e.getX(fe+1)),Z(e.getX(fe+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,u=new K,h=new K,m=new K;if(e)for(let p=0,f=e.count;p<f;p+=3){let M=e.getX(p+0),T=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,x),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,M),l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,x),o.add(h),l.add(h),u.add(h),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,m=o.normalized,p=new u.constructor(l.length*h),f=0,M=0;for(let T=0,x=l.length;T<x;T++){o.isInterleavedBufferAttribute?f=l[T]*o.data.stride+o.offset:f=l[T]*h;for(let g=0;g<h;g++)p[M++]=u[f++]}return new Yt(p,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,m=u.length;h<m;h++){let p=u[h],f=e(p,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let m=0,p=u.length;m<p;m++){let f=u[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],m=r[u];for(let p=0,f=m.length;p<f;p++)h.push(m[p].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$m=new ai,ma=new Sa,Yc=new Jr,Jm=new K,Kc=new K,$c=new K,Jc=new K,Md=new K,Qc=new K,Qm=new K,jc=new K,In=class extends hs{constructor(e=new Xn,t=new wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qc.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],m=r[l];h!==0&&(Md.fromBufferAttribute(m,e),a?Qc.addScaledVector(Md,h):Qc.addScaledVector(Md.sub(t),h))}t.add(Qc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(r),ma.copy(e.ray).recast(e.near),!(Yc.containsPoint(ma.origin)===!1&&(ma.intersectSphere(Yc,Jm)===null||ma.origin.distanceToSquared(Jm)>(e.far-e.near)**2))&&($m.copy(r).invert(),ma.copy(e.ray).applyMatrix4($m),!(n.boundingBox!==null&&ma.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ma)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let M=0,T=p.length;M<T;M++){let x=p[M],g=a[x.materialIndex],k=Math.max(x.start,f.start),U=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let R=k,Y=U;R<Y;R+=3){let G=o.getX(R),Z=o.getX(R+1),ee=o.getX(R+2);s=eu(this,g,e,n,u,h,m,G,Z,ee),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let M=Math.max(0,f.start),T=Math.min(o.count,f.start+f.count);for(let x=M,g=T;x<g;x+=3){let k=o.getX(x),U=o.getX(x+1),R=o.getX(x+2);s=eu(this,a,e,n,u,h,m,k,U,R),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let M=0,T=p.length;M<T;M++){let x=p[M],g=a[x.materialIndex],k=Math.max(x.start,f.start),U=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let R=k,Y=U;R<Y;R+=3){let G=R,Z=R+1,ee=R+2;s=eu(this,g,e,n,u,h,m,G,Z,ee),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let M=Math.max(0,f.start),T=Math.min(l.count,f.start+f.count);for(let x=M,g=T;x<g;x+=3){let k=x,U=x+1,R=x+2;s=eu(this,a,e,n,u,h,m,k,U,R),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function rx(i,e,t,n,s,r,a,o){let l;if(e.side===zi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Hs,o),l===null)return null;jc.copy(o),jc.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(jc);return u<t.near||u>t.far?null:{distance:u,point:jc.clone(),object:i}}function eu(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,Kc),i.getVertexPosition(l,$c),i.getVertexPosition(u,Jc);let h=rx(i,e,t,n,Kc,$c,Jc,Qm);if(h){let m=new K;Zr.getBarycoord(Qm,Kc,$c,Jc,m),s&&(h.uv=Zr.getInterpolatedAttribute(s,o,l,u,m,new Ze)),r&&(h.uv1=Zr.getInterpolatedAttribute(r,o,l,u,m,new Ze)),a&&(h.normal=Zr.getInterpolatedAttribute(a,o,l,u,m,new K),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c:u,normal:new K,materialIndex:0};Zr.getNormal(Kc,$c,Jc,p.normal),h.face=p,h.barycoord=m}return h}var So=class i extends Xn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],m=[],p=0,f=0;M("z","y","x",-1,-1,n,t,e,a,r,0),M("z","y","x",1,-1,n,t,-e,a,r,1),M("x","z","y",1,1,e,n,t,s,a,2),M("x","z","y",1,-1,e,n,-t,s,a,3),M("x","y","z",1,-1,e,t,n,s,r,4),M("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ei(u,3)),this.setAttribute("normal",new ei(h,3)),this.setAttribute("uv",new ei(m,2));function M(T,x,g,k,U,R,Y,G,Z,ee,F){let A=R/Z,I=Y/ee,we=R/2,fe=Y/2,pe=G/2,Ie=Z+1,Q=ee+1,Ge=0,ce=0,et=new K;for(let tt=0;tt<Q;tt++){let Tt=tt*I-fe;for(let on=0;on<Ie;on++){let An=on*A-we;et[T]=An*k,et[x]=Tt*U,et[g]=pe,u.push(et.x,et.y,et.z),et[T]=0,et[x]=0,et[g]=G>0?1:-1,h.push(et.x,et.y,et.z),m.push(on/Z),m.push(1-tt/ee),Ge+=1}}for(let tt=0;tt<ee;tt++)for(let Tt=0;Tt<Z;Tt++){let on=p+Tt+Ie*tt,An=p+Tt+Ie*(tt+1),Ee=p+(Tt+1)+Ie*(tt+1),Qe=p+(Tt+1)+Ie*tt;l.push(on,An,Qe),l.push(An,Ee,Qe),ce+=6}o.addGroup(f,ce,F),f+=ce,p+=Ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function La(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ji(i){let e={};for(let t=0;t<i.length;t++){let n=La(i[t]);for(let s in n)e[s]=n[s]}return e}function ax(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tn.workingColorSpace}var Tr={clone:La,merge:ji},ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ox,this.fragmentShader=lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=La(e.uniforms),this.uniformsGroups=ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rl=class extends hs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ai,this.projectionMatrix=new ai,this.projectionMatrixInverse=new ai,this.coordinateSystem=er}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xr=new K,jm=new Ze,e0=new Ze,$i=class extends Rl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(td*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mu*2*Math.atan(Math.tan(td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,jm,e0),t.subVectors(e0,jm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(td*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mo=-90,go=1,_u=class extends hs{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $i(mo,go,e,t);s.layers=this.layers,this.add(s);let r=new $i(mo,go,e,t);r.layers=this.layers,this.add(r);let a=new $i(mo,go,e,t);a.layers=this.layers,this.add(a);let o=new $i(mo,go,e,t);o.layers=this.layers,this.add(o);let l=new $i(mo,go,e,t);l.layers=this.layers,this.add(l);let u=new $i(mo,go,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===er)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=T,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(m,p,f),e.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},Cl=class extends Oi{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Ra,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yu=class extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ss}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new So(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:La(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zi,blending:Vs});r.uniforms.tEquirect.value=t;let a=new In(s,r),o=t.minFilter;return t.minFilter===na&&(t.minFilter=Ss),new _u(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Pl=class extends hs{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ps,this.environmentIntensity=1,this.environmentRotation=new Ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var wo=class extends Oi{constructor(e=null,t=1,n=1,s,r,a,o,l,u=Ji,h=Ji,m,p){super(null,a,o,l,u,h,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bd=new K,cx=new K,ux=new fn,Cs=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bd.subVectors(n,t).cross(cx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ux.getNormalMatrix(e),s=this.coplanarPoint(bd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ga=new Jr,tu=new K,Il=class{constructor(e=new Cs,t=new Cs,n=new Cs,s=new Cs,r=new Cs,a=new Cs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=er){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],m=s[6],p=s[7],f=s[8],M=s[9],T=s[10],x=s[11],g=s[12],k=s[13],U=s[14],R=s[15];if(n[0].setComponents(l-r,p-u,x-f,R-g).normalize(),n[1].setComponents(l+r,p+u,x+f,R+g).normalize(),n[2].setComponents(l+a,p+h,x+M,R+k).normalize(),n[3].setComponents(l-a,p-h,x-M,R-k).normalize(),n[4].setComponents(l-o,p-m,x-T,R-U).normalize(),t===er)n[5].setComponents(l+o,p+m,x+T,R+U).normalize();else if(t===Sl)n[5].setComponents(o,m,T,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ga.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ga.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ga)}intersectsSprite(e){return ga.center.set(0,0,0),ga.radius=.7071067811865476,ga.applyMatrix4(e.matrixWorld),this.intersectsSphere(ga)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(tu.x=s.normal.x>0?e.max.x:e.min.x,tu.y=s.normal.y>0?e.max.y:e.min.y,tu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mu=class extends br{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ln(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bu=new K,Su=new K,t0=new ai,xl=new Sa,nu=new Jr,Sd=new K,n0=new K,wu=class extends hs{constructor(e=new Xn,t=new Mu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bu.fromBufferAttribute(t,s-1),Su.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bu.distanceTo(Su);e.setAttribute("lineDistance",new ei(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nu.copy(n.boundingSphere),nu.applyMatrix4(s),nu.radius+=r,e.ray.intersectsSphere(nu)===!1)return;t0.copy(s).invert(),xl.copy(e.ray).applyMatrix4(t0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),M=Math.min(h.count,a.start+a.count);for(let T=f,x=M-1;T<x;T+=u){let g=h.getX(T),k=h.getX(T+1),U=iu(this,e,xl,l,g,k);U&&t.push(U)}if(this.isLineLoop){let T=h.getX(M-1),x=h.getX(f),g=iu(this,e,xl,l,T,x);g&&t.push(g)}}else{let f=Math.max(0,a.start),M=Math.min(p.count,a.start+a.count);for(let T=f,x=M-1;T<x;T+=u){let g=iu(this,e,xl,l,T,T+1);g&&t.push(g)}if(this.isLineLoop){let T=iu(this,e,xl,l,M-1,f);T&&t.push(T)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function iu(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(bu.fromBufferAttribute(a,s),Su.fromBufferAttribute(a,r),t.distanceSqToSegment(bu,Su,Sd,n0)>n)return;Sd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Sd);if(!(l<e.near||l>e.far))return{distance:l,point:n0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var i0=new K,s0=new K,Sr=class extends wu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)i0.fromBufferAttribute(t,s),s0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+i0.distanceTo(s0);e.setAttribute("lineDistance",new ei(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Eu=class extends br{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ln(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},r0=new ai,Ld=new Sa,su=new Jr,ru=new K,Qr=class extends hs{constructor(e=new Xn,t=new Eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(s),su.radius+=r,e.ray.intersectsSphere(su)===!1)return;r0.copy(s).invert(),Ld.copy(e.ray).applyMatrix4(r0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,m=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let M=p,T=f;M<T;M++){let x=u.getX(M);ru.fromBufferAttribute(m,x),a0(ru,x,l,s,e,t,this)}}else{let p=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let M=p,T=f;M<T;M++)ru.fromBufferAttribute(m,M),a0(ru,M,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function a0(i,e,t,n,s,r,a){let o=Ld.distanceSqToPoint(i);if(o<t){let l=new K;Ld.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var tr=class extends hs{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ll=class extends Oi{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ss,this.magFilter=r!==void 0?r:Ss,this.generateMipmaps=!1;let h=this;function m(){h.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Dl=class extends Oi{constructor(e,t,n,s,r,a,o,l,u,h=xa){if(h!==xa&&h!==Ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xa&&(n=ia),n===void 0&&h===Ma&&(n=Pa),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ji,this.minFilter=l!==void 0?l:Ji,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ws=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ze:new K);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new K,s=[],r=[],a=[],o=new K,l=new ai;for(let f=0;f<=e;f++){let M=f/e;s[f]=this.getTangentAt(M,new K)}r[0]=new K,a[0]=new K;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let M=Math.acos(wn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,M))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(wn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let M=1;M<=e;M++)r[M].applyMatrix4(l.makeRotationAxis(s[M],f*M)),a[M].crossVectors(s[M],r[M])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Eo=class extends ws{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ze){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,f=u-this.aY;l=p*h-f*m+this.aX,u=p*m+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tu=class extends Eo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rp(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,m){let p=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var au=new K,wd=new rp,Ed=new rp,Td=new rp,Au=class extends ws{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new K){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(au.subVectors(s[0],s[1]).add(s[0]),u=au);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(au.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=au),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,M=Math.pow(u.distanceToSquared(m),f),T=Math.pow(m.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f);T<1e-4&&(T=1),M<1e-4&&(M=T),x<1e-4&&(x=T),wd.initNonuniformCatmullRom(u.x,m.x,p.x,h.x,M,T,x),Ed.initNonuniformCatmullRom(u.y,m.y,p.y,h.y,M,T,x),Td.initNonuniformCatmullRom(u.z,m.z,p.z,h.z,M,T,x)}else this.curveType==="catmullrom"&&(wd.initCatmullRom(u.x,m.x,p.x,h.x,this.tension),Ed.initCatmullRom(u.y,m.y,p.y,h.y,this.tension),Td.initCatmullRom(u.z,m.z,p.z,h.z,this.tension));return n.set(wd.calc(l),Ed.calc(l),Td.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new K().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function o0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function hx(i,e){let t=1-i;return t*t*e}function fx(i,e){return 2*(1-i)*i*e}function dx(i,e){return i*i*e}function _l(i,e,t,n){return hx(i,e)+fx(i,t)+dx(i,n)}function px(i,e){let t=1-i;return t*t*t*e}function mx(i,e){let t=1-i;return 3*t*t*i*e}function gx(i,e){return 3*(1-i)*i*i*e}function vx(i,e){return i*i*i*e}function yl(i,e,t,n,s){return px(i,e)+mx(i,t)+gx(i,n)+vx(i,s)}var Ul=class extends ws{constructor(e=new Ze,t=new Ze,n=new Ze,s=new Ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ze){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yl(e,s.x,r.x,a.x,o.x),yl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ru=class extends ws{constructor(e=new K,t=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new K){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yl(e,s.x,r.x,a.x,o.x),yl(e,s.y,r.y,a.y,o.y),yl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends ws{constructor(e=new Ze,t=new Ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends ws{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends ws{constructor(e=new Ze,t=new Ze,n=new Ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ze){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_l(e,s.x,r.x,a.x),_l(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pu=class extends ws{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_l(e,s.x,r.x,a.x),_l(e,s.y,r.y,a.y),_l(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends ws{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ze){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(o0(o,l.x,u.x,h.x,m.x),o0(o,l.y,u.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ze().fromArray(s))}return this}},Dd=Object.freeze({__proto__:null,ArcCurve:Tu,CatmullRomCurve3:Au,CubicBezierCurve:Ul,CubicBezierCurve3:Ru,EllipseCurve:Eo,LineCurve:Fl,LineCurve3:Cu,QuadraticBezierCurve:Nl,QuadraticBezierCurve3:Pu,SplineCurve:Bl}),Iu=class extends ws{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Dd[s.type]().fromJSON(s))}return this}},Ol=class extends Iu{constructor(e){super(),this.type="Path",this.currentPoint=new Ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fl(this.currentPoint.clone(),new Ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Nl(this.currentPoint.clone(),new Ze(e,t),new Ze(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ul(this.currentPoint.clone(),new Ze(e,t),new Ze(n,s),new Ze(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new Eo(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var To=class extends Ol{constructor(e){super(e),this.uuid=Io(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ol().fromJSON(s))}return this}},xx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=j0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,m,p,f;if(n&&(r=Sx(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let M=t;M<s;M+=t)m=i[M],p=i[M+1],m<o&&(o=m),p<l&&(l=p),m>u&&(u=m),p>h&&(h=p);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return zl(r,a,t,o,l,f,0),a}};function j0(i,e,t,n,s){let r,a;if(s===Ux(i,e,t,n)>0)for(r=e;r<t;r+=n)a=l0(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=l0(r,i[r],i[r+1],a);return a&&zh(a,a.next)&&(Hl(a),a=a.next),a}function Ea(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zh(t,t.next)||hi(t.prev,t,t.next)===0)){if(Hl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Rx(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?yx(i,n,s,r):_x(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Hl(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=Mx(Ea(i),e,t),zl(i,e,t,n,s,r,2)):a===2&&bx(i,e,t,n,s,r):zl(Ea(i),e,t,n,s,r,1);break}}}function _x(i){let e=i.prev,t=i,n=i.next;if(hi(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<u?o:u:l<u?l:u,p=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,M=n.next;for(;M!==e;){if(M.x>=h&&M.x<=p&&M.y>=m&&M.y<=f&&vo(s,o,r,l,a,u,M.x,M.y)&&hi(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function yx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(hi(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,m=r.y,p=a.y,f=o<l?o<u?o:u:l<u?l:u,M=h<m?h<p?h:p:m<p?m:p,T=o>l?o>u?o:u:l>u?l:u,x=h>m?h>p?h:p:m>p?m:p,g=Ud(f,M,e,t,n),k=Ud(T,x,e,t,n),U=i.prevZ,R=i.nextZ;for(;U&&U.z>=g&&R&&R.z<=k;){if(U.x>=f&&U.x<=T&&U.y>=M&&U.y<=x&&U!==s&&U!==a&&vo(o,h,l,m,u,p,U.x,U.y)&&hi(U.prev,U,U.next)>=0||(U=U.prevZ,R.x>=f&&R.x<=T&&R.y>=M&&R.y<=x&&R!==s&&R!==a&&vo(o,h,l,m,u,p,R.x,R.y)&&hi(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;U&&U.z>=g;){if(U.x>=f&&U.x<=T&&U.y>=M&&U.y<=x&&U!==s&&U!==a&&vo(o,h,l,m,u,p,U.x,U.y)&&hi(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;R&&R.z<=k;){if(R.x>=f&&R.x<=T&&R.y>=M&&R.y<=x&&R!==s&&R!==a&&vo(o,h,l,m,u,p,R.x,R.y)&&hi(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function Mx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!zh(s,r)&&eg(s,n,n.next,r)&&kl(s,r)&&kl(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Hl(n),Hl(n.next),n=i=r),n=n.next}while(n!==i);return Ea(n)}function bx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ix(a,o)){let l=tg(a,o);a=Ea(a,a.next),l=Ea(l,l.next),zl(a,e,t,n,s,r,0),zl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Sx(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=j0(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(Px(u));for(s.sort(wx),r=0;r<s.length;r++)t=Ex(s[r],t);return t}function wx(i,e){return i.x-e.x}function Ex(i,e){let t=Tx(i,e);if(!t)return e;let n=tg(t,i);return Ea(n,n.next),Ea(t,t.next)}function Tx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,m;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&vo(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),kl(t,i)&&(m<h||m===h&&(t.x>s.x||t.x===s.x&&Ax(s,t)))&&(s=t,h=m)),t=t.next;while(t!==o);return s}function Ax(i,e){return hi(i.prev,i,e.prev)<0&&hi(e.next,i,i.next)<0}function Rx(i,e,t,n){let s=i;do s.z===0&&(s.z=Ud(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cx(s)}function Cx(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function Ud(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Px(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vo(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ix(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Lx(i,e)&&(kl(i,e)&&kl(e,i)&&Dx(i,e)&&(hi(i.prev,i,e.prev)||hi(i,e.prev,e))||zh(i,e)&&hi(i.prev,i,i.next)>0&&hi(e.prev,e,e.next)>0)}function hi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zh(i,e){return i.x===e.x&&i.y===e.y}function eg(i,e,t,n){let s=lu(hi(i,e,t)),r=lu(hi(i,e,n)),a=lu(hi(t,n,i)),o=lu(hi(t,n,e));return!!(s!==r&&a!==o||s===0&&ou(i,t,e)||r===0&&ou(i,n,e)||a===0&&ou(t,i,n)||o===0&&ou(t,e,n))}function ou(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lu(i){return i>0?1:i<0?-1:0}function Lx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&eg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function kl(i,e){return hi(i.prev,i,i.next)<0?hi(i,e,i.next)>=0&&hi(i,i.prev,e)>=0:hi(i,e,i.prev)<0||hi(i,i.next,e)<0}function Dx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tg(i,e){let t=new Fd(i.i,i.x,i.y),n=new Fd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function l0(i,e,t,n){let s=new Fd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fd(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ux(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _o=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];c0(e),u0(n,e);let a=e.length;t.forEach(c0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,u0(n,t[l]);let o=xx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function c0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function u0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Vl=class i extends Xn{constructor(e=new To([new Ze(.5,.5),new Ze(-.5,.5),new Ze(-.5,-.5),new Ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new ei(s,3)),this.setAttribute("uv",new ei(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:f-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,k=t.UVGenerator!==void 0?t.UVGenerator:Fx,U,R=!1,Y,G,Z,ee;g&&(U=g.getSpacedPoints(h),R=!0,p=!1,Y=g.computeFrenetFrames(h,!1),G=new K,Z=new K,ee=new K),p||(x=0,f=0,M=0,T=0);let F=o.extractPoints(u),A=F.shape,I=F.holes;if(!_o.isClockWise(A)){A=A.reverse();for(let Le=0,ze=I.length;Le<ze;Le++){let N=I[Le];_o.isClockWise(N)&&(I[Le]=N.reverse())}}let fe=_o.triangulateShape(A,I),pe=A;for(let Le=0,ze=I.length;Le<ze;Le++){let N=I[Le];A=A.concat(N)}function Ie(Le,ze,N){return ze||console.error("THREE.ExtrudeGeometry: vec does not exist"),Le.clone().addScaledVector(ze,N)}let Q=A.length,Ge=fe.length;function ce(Le,ze,N){let Bt,Ne,it,Je=Le.x-ze.x,$t=Le.y-ze.y,gt=N.x-Le.x,P=N.y-Le.y,S=Je*Je+$t*$t,te=Je*P-$t*gt;if(Math.abs(te)>Number.EPSILON){let be=Math.sqrt(S),De=Math.sqrt(gt*gt+P*P),Se=ze.x-$t/be,It=ze.y+Je/be,je=N.x-P/De,Mt=N.y+gt/De,mn=((je-Se)*P-(Mt-It)*gt)/(Je*P-$t*gt);Bt=Se+Je*mn-Le.x,Ne=It+$t*mn-Le.y;let Fe=Bt*Bt+Ne*Ne;if(Fe<=2)return new Ze(Bt,Ne);it=Math.sqrt(Fe/2)}else{let be=!1;Je>Number.EPSILON?gt>Number.EPSILON&&(be=!0):Je<-Number.EPSILON?gt<-Number.EPSILON&&(be=!0):Math.sign($t)===Math.sign(P)&&(be=!0),be?(Bt=-$t,Ne=Je,it=Math.sqrt(S)):(Bt=Je,Ne=$t,it=Math.sqrt(S/2))}return new Ze(Bt/it,Ne/it)}let et=[];for(let Le=0,ze=pe.length,N=ze-1,Bt=Le+1;Le<ze;Le++,N++,Bt++)N===ze&&(N=0),Bt===ze&&(Bt=0),et[Le]=ce(pe[Le],pe[N],pe[Bt]);let tt=[],Tt,on=et.concat();for(let Le=0,ze=I.length;Le<ze;Le++){let N=I[Le];Tt=[];for(let Bt=0,Ne=N.length,it=Ne-1,Je=Bt+1;Bt<Ne;Bt++,it++,Je++)it===Ne&&(it=0),Je===Ne&&(Je=0),Tt[Bt]=ce(N[Bt],N[it],N[Je]);tt.push(Tt),on=on.concat(Tt)}for(let Le=0;Le<x;Le++){let ze=Le/x,N=f*Math.cos(ze*Math.PI/2),Bt=M*Math.sin(ze*Math.PI/2)+T;for(let Ne=0,it=pe.length;Ne<it;Ne++){let Je=Ie(pe[Ne],et[Ne],Bt);Be(Je.x,Je.y,-N)}for(let Ne=0,it=I.length;Ne<it;Ne++){let Je=I[Ne];Tt=tt[Ne];for(let $t=0,gt=Je.length;$t<gt;$t++){let P=Ie(Je[$t],Tt[$t],Bt);Be(P.x,P.y,-N)}}}let An=M+T;for(let Le=0;Le<Q;Le++){let ze=p?Ie(A[Le],on[Le],An):A[Le];R?(Z.copy(Y.normals[0]).multiplyScalar(ze.x),G.copy(Y.binormals[0]).multiplyScalar(ze.y),ee.copy(U[0]).add(Z).add(G),Be(ee.x,ee.y,ee.z)):Be(ze.x,ze.y,0)}for(let Le=1;Le<=h;Le++)for(let ze=0;ze<Q;ze++){let N=p?Ie(A[ze],on[ze],An):A[ze];R?(Z.copy(Y.normals[Le]).multiplyScalar(N.x),G.copy(Y.binormals[Le]).multiplyScalar(N.y),ee.copy(U[Le]).add(Z).add(G),Be(ee.x,ee.y,ee.z)):Be(N.x,N.y,m/h*Le)}for(let Le=x-1;Le>=0;Le--){let ze=Le/x,N=f*Math.cos(ze*Math.PI/2),Bt=M*Math.sin(ze*Math.PI/2)+T;for(let Ne=0,it=pe.length;Ne<it;Ne++){let Je=Ie(pe[Ne],et[Ne],Bt);Be(Je.x,Je.y,m+N)}for(let Ne=0,it=I.length;Ne<it;Ne++){let Je=I[Ne];Tt=tt[Ne];for(let $t=0,gt=Je.length;$t<gt;$t++){let P=Ie(Je[$t],Tt[$t],Bt);R?Be(P.x,P.y+U[h-1].y,U[h-1].x+N):Be(P.x,P.y,m+N)}}}Ee(),Qe();function Ee(){let Le=s.length/3;if(p){let ze=0,N=Q*ze;for(let Bt=0;Bt<Ge;Bt++){let Ne=fe[Bt];Et(Ne[2]+N,Ne[1]+N,Ne[0]+N)}ze=h+x*2,N=Q*ze;for(let Bt=0;Bt<Ge;Bt++){let Ne=fe[Bt];Et(Ne[0]+N,Ne[1]+N,Ne[2]+N)}}else{for(let ze=0;ze<Ge;ze++){let N=fe[ze];Et(N[2],N[1],N[0])}for(let ze=0;ze<Ge;ze++){let N=fe[ze];Et(N[0]+Q*h,N[1]+Q*h,N[2]+Q*h)}}n.addGroup(Le,s.length/3-Le,0)}function Qe(){let Le=s.length/3,ze=0;Ut(pe,ze),ze+=pe.length;for(let N=0,Bt=I.length;N<Bt;N++){let Ne=I[N];Ut(Ne,ze),ze+=Ne.length}n.addGroup(Le,s.length/3-Le,1)}function Ut(Le,ze){let N=Le.length;for(;--N>=0;){let Bt=N,Ne=N-1;Ne<0&&(Ne=Le.length-1);for(let it=0,Je=h+x*2;it<Je;it++){let $t=Q*it,gt=Q*(it+1),P=ze+Bt+$t,S=ze+Ne+$t,te=ze+Ne+gt,be=ze+Bt+gt;Ft(P,S,te,be)}}}function Be(Le,ze,N){l.push(Le),l.push(ze),l.push(N)}function Et(Le,ze,N){Kt(Le),Kt(ze),Kt(N);let Bt=s.length/3,Ne=k.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);tn(Ne[0]),tn(Ne[1]),tn(Ne[2])}function Ft(Le,ze,N,Bt){Kt(Le),Kt(ze),Kt(Bt),Kt(ze),Kt(N),Kt(Bt);let Ne=s.length/3,it=k.generateSideWallUV(n,s,Ne-6,Ne-3,Ne-2,Ne-1);tn(it[0]),tn(it[1]),tn(it[3]),tn(it[1]),tn(it[2]),tn(it[3])}function Kt(Le){s.push(l[Le*3+0]),s.push(l[Le*3+1]),s.push(l[Le*3+2])}function tn(Le){r.push(Le.x),r.push(Le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Nx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dd[s.type]().fromJSON(s)),new i(n,e.options)}},Fx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Ze(r,a),new Ze(o,l),new Ze(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],m=e[n*3+2],p=e[s*3],f=e[s*3+1],M=e[s*3+2],T=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Ze(a,1-l),new Ze(u,1-m),new Ze(p,1-M),new Ze(T,1-g)]:[new Ze(o,1-l),new Ze(h,1-m),new Ze(f,1-M),new Ze(x,1-g)]}};function Nx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fs=class i extends Xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,m=e/o,p=t/l,f=[],M=[],T=[],x=[];for(let g=0;g<h;g++){let k=g*p-a;for(let U=0;U<u;U++){let R=U*m-r;M.push(R,-k,0),T.push(0,0,1),x.push(U/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let k=0;k<o;k++){let U=k+u*g,R=k+u*(g+1),Y=k+1+u*(g+1),G=k+1+u*g;f.push(U,R,G),f.push(R,Y,G)}this.setIndex(f),this.setAttribute("position",new ei(M,3)),this.setAttribute("normal",new ei(T,3)),this.setAttribute("uv",new ei(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gl=class i extends Xn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],m=new K,p=new K,f=[],M=[],T=[],x=[];for(let g=0;g<=n;g++){let k=[],U=g/n,R=0;g===0&&a===0?R=.5/t:g===n&&l===Math.PI&&(R=-.5/t);for(let Y=0;Y<=t;Y++){let G=Y/t;m.x=-e*Math.cos(s+G*r)*Math.sin(a+U*o),m.y=e*Math.cos(a+U*o),m.z=e*Math.sin(s+G*r)*Math.sin(a+U*o),M.push(m.x,m.y,m.z),p.copy(m).normalize(),T.push(p.x,p.y,p.z),x.push(G+R,1-U),k.push(u++)}h.push(k)}for(let g=0;g<n;g++)for(let k=0;k<t;k++){let U=h[g][k+1],R=h[g][k],Y=h[g+1][k],G=h[g+1][k+1];(g!==0||a>0)&&f.push(U,R,G),(g!==n-1||l<Math.PI)&&f.push(R,Y,G)}this.setIndex(f),this.setAttribute("position",new ei(M,3)),this.setAttribute("normal",new ei(T,3)),this.setAttribute("uv",new ei(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wl=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lu=class extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Du=class extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cu(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ta=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uu=class extends Ta{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rd:r=e,o=2*t-n;break;case Cd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rd:a=e,l=2*n-t;break;case Cd:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,f=this._weightNext,M=(n-t)/(s-t),T=M*M,x=T*M,g=-p*x+2*p*T-p*M,k=(1+p)*x+(-1.5-2*p)*T+(-.5+p)*M+1,U=(-1-f)*x+(1.5+f)*T+.5*M,R=f*x-f*T;for(let Y=0;Y!==o;++Y)r[Y]=g*a[h+Y]+k*a[u+Y]+U*a[l+Y]+R*a[m+Y];return r}},Fu=class extends Ta{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),m=1-h;for(let p=0;p!==o;++p)r[p]=a[u+p]*m+a[l+p]*h;return r}},Nu=class extends Ta{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Is=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cu(t,this.TimeBufferType),this.values=cu(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cu(e.times,Array),values:cu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ml:t=this.InterpolantFactoryMethodDiscrete;break;case pu:t=this.InterpolantFactoryMethodLinear;break;case uu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ml;case this.InterpolantFactoryMethodLinear:return pu;case this.InterpolantFactoryMethodSmooth:return uu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Bx(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let m=o*n,p=m-n,f=m+n;for(let M=0;M!==n;++M){let T=t[m+M];if(T!==t[p+M]||T!==t[f+M]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Is.prototype.TimeBufferType=Float32Array;Is.prototype.ValueBufferType=Float32Array;Is.prototype.DefaultInterpolation=pu;var jr=class extends Is{constructor(e,t,n){super(e,t,n)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Ml;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bu=class extends Is{};Bu.prototype.ValueTypeName="color";var Ou=class extends Is{};Ou.prototype.ValueTypeName="number";var zu=class extends Ta{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)bi.slerpFlat(r,0,a,u-o,a,u,l);return r}},ql=class extends Is{InterpolantFactoryMethodLinear(e){return new zu(this.times,this.values,this.getValueSize(),e)}};ql.prototype.ValueTypeName="quaternion";ql.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends Is{constructor(e,t,n){super(e,t,n)}};ea.prototype.ValueTypeName="string";ea.prototype.ValueBufferType=Array;ea.prototype.DefaultInterpolation=Ml;ea.prototype.InterpolantFactoryMethodLinear=void 0;ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ku=class extends Is{};ku.prototype.ValueTypeName="vector";var Nd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Hu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=u.length;m<p;m+=2){let f=u[m],M=u[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return M}return null}}},ng=new Hu,Ao=class{constructor(e){this.manager=e!==void 0?e:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vu=class extends Ao{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Nd.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Mo("img");function l(){h(),Nd.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){h(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Xl=class extends Ao{constructor(e){super(e)}load(e,t,n,s){let r=new Oi,a=new Vu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ro=class extends Rl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Gu=class extends $i{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Aa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=h0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=h0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function h0(){return performance.now()}var ap="\\[\\]\\.:\\/",Ox=new RegExp("["+ap+"]","g"),op="[^"+ap+"]",zx="[^"+ap.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",op),Hx=/(WCOD+)?/.source.replace("WCOD",zx),Vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",op),Gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",op),Wx=new RegExp("^"+kx+Hx+Vx+Gx+"$"),qx=["material","materials","bones","map"],Bd=class{constructor(e,t,n){let s=n||jn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ox,"")}static parseTrackName(e){let t=Wx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jn.Composite=Bd;jn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jn.prototype.GetterByBindingType=[jn.prototype._getValue_direct,jn.prototype._getValue_array,jn.prototype._getValue_arrayElement,jn.prototype._getValue_toArray];jn.prototype.SetterByBindingTypeAndVersioning=[[jn.prototype._setValue_direct,jn.prototype._setValue_direct_setNeedsUpdate,jn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jn.prototype._setValue_array,jn.prototype._setValue_array_setNeedsUpdate,jn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jn.prototype._setValue_arrayElement,jn.prototype._setValue_arrayElement_setNeedsUpdate,jn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jn.prototype._setValue_fromArray,jn.prototype._setValue_fromArray_setNeedsUpdate,jn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bb=new Float32Array(1);var f0=new ai,Zl=class{constructor(e,t,n=0,s=1/0){this.ray=new Sa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return f0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(f0),this}intersectObject(e,t=!0,n=[]){return Od(e,this,n,t),n.sort(d0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Od(e[s],this,n,t);return n.sort(d0),n}};function d0(i,e){return i.distance-e.distance}function Od(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Od(r[a],e,t,!0)}}function lp(i,e,t,n){let s=Xx(n);switch(t){case Yd:return i*e;case $d:return i*e;case Jd:return i*e*2;case Qd:return i*e/s.components*s.byteLength;case uh:return i*e/s.components*s.byteLength;case jd:return i*e*2/s.components*s.byteLength;case hh:return i*e*2/s.components*s.byteLength;case Kd:return i*e*3/s.components*s.byteLength;case ds:return i*e*4/s.components*s.byteLength;case fh:return i*e*4/s.components*s.byteLength;case $l:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ql:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ph:case gh:return Math.max(i,16)*Math.max(e,8)/4;case dh:case mh:return Math.max(i,8)*Math.max(e,8)/2;case vh:case xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _h:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ec:case Uh:case Fh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ep:case Nh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bh:case Oh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xx(i){switch(i){case ir:case qd:return{byteLength:1,components:1};case Po:case Xd:case Qi:return{byteLength:2,components:1};case lh:case ch:return{byteLength:2,components:4};case ia:case oh:case Ls:return{byteLength:4,components:1};case Zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Tg(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yx(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,m=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,u){let h=l.array,m=l.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,h);else{m.sort((f,M)=>f.start-M.start);let p=0;for(let f=1;f<m.length;f++){let M=m[p],T=m[f];T.start<=M.start+M.count+1?M.count=Math.max(M.count,T.start+T.count-M.start):(++p,m[p]=T)}m.length=p+1;for(let f=0,M=m.length;f<M;f++){let T=m[f];i.bufferSubData(u,T.start*h.BYTES_PER_ELEMENT,h,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Kx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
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
#endif`,Jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t1=`#ifdef USE_AOMAP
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
#endif`,n1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i1=`#ifdef USE_BATCHING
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
#endif`,s1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l1=`#ifdef USE_IRIDESCENCE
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
#endif`,c1=`#ifdef USE_BUMPMAP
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x1=`#define PI 3.141592653589793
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y1=`vec3 transformedNormal = objectNormal;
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
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k1=`uniform bool receiveShadow;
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
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,V1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,Z1=`struct PhysicalMaterial {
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
}`,Y1=`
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v_=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,U_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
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
}`,ty=`#if DEPTH_PACKING == 3200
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
}`,ny=`#define DISTANCE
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
}`,iy=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,fy=`#define MATCAP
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
}`,dy=`#define MATCAP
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
}`,py=`#define NORMAL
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
}`,my=`#define NORMAL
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
}`,gy=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,xy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,yy=`#define TOON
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
}`,My=`#define TOON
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
}`,by=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ey=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,vn={alphahash_fragment:Kx,alphahash_pars_fragment:$x,alphamap_fragment:Jx,alphamap_pars_fragment:Qx,alphatest_fragment:jx,alphatest_pars_fragment:e1,aomap_fragment:t1,aomap_pars_fragment:n1,batching_pars_vertex:i1,batching_vertex:s1,begin_vertex:r1,beginnormal_vertex:a1,bsdfs:o1,iridescence_fragment:l1,bumpmap_pars_fragment:c1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:d1,color_fragment:p1,color_pars_fragment:m1,color_pars_vertex:g1,color_vertex:v1,common:x1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:y1,displacementmap_pars_vertex:M1,displacementmap_vertex:b1,emissivemap_fragment:S1,emissivemap_pars_fragment:w1,colorspace_fragment:E1,colorspace_pars_fragment:T1,envmap_fragment:A1,envmap_common_pars_fragment:R1,envmap_pars_fragment:C1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:H1,envmap_vertex:I1,fog_vertex:L1,fog_pars_vertex:D1,fog_fragment:U1,fog_pars_fragment:F1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:B1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:z1,lights_pars_begin:k1,lights_toon_fragment:V1,lights_toon_pars_fragment:G1,lights_phong_fragment:W1,lights_phong_pars_fragment:q1,lights_physical_fragment:X1,lights_physical_pars_fragment:Z1,lights_fragment_begin:Y1,lights_fragment_maps:K1,lights_fragment_end:$1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:e_,map_fragment:t_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:a_,morphinstance_vertex:o_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:u_,morphtarget_vertex:h_,normal_fragment_begin:f_,normal_fragment_maps:d_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:v_,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:y_,iridescence_pars_fragment:M_,opaque_fragment:b_,packing:S_,premultiplied_alpha_fragment:w_,project_vertex:E_,dithering_fragment:T_,dithering_pars_fragment:A_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:I_,shadowmap_vertex:L_,shadowmask_pars_fragment:D_,skinbase_vertex:U_,skinning_pars_vertex:F_,skinning_vertex:N_,skinnormal_vertex:B_,specularmap_fragment:O_,specularmap_pars_fragment:z_,tonemapping_fragment:k_,tonemapping_pars_fragment:H_,transmission_fragment:V_,transmission_pars_fragment:G_,uv_pars_fragment:W_,uv_pars_vertex:q_,uv_vertex:X_,worldpos_vertex:Z_,background_vert:Y_,background_frag:K_,backgroundCube_vert:$_,backgroundCube_frag:J_,cube_vert:Q_,cube_frag:j_,depth_vert:ey,depth_frag:ty,distanceRGBA_vert:ny,distanceRGBA_frag:iy,equirect_vert:sy,equirect_frag:ry,linedashed_vert:ay,linedashed_frag:oy,meshbasic_vert:ly,meshbasic_frag:cy,meshlambert_vert:uy,meshlambert_frag:hy,meshmatcap_vert:fy,meshmatcap_frag:dy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:vy,meshphysical_vert:xy,meshphysical_frag:_y,meshtoon_vert:yy,meshtoon_frag:My,points_vert:by,points_frag:Sy,shadow_vert:wy,shadow_frag:Ey,sprite_vert:Ty,sprite_frag:Ay},ft={common:{diffuse:{value:new ln(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fn},alphaMap:{value:null},alphaMapTransform:{value:new fn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fn}},envmap:{envMap:{value:null},envMapRotation:{value:new fn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fn},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ln(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ln(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fn},alphaTest:{value:0},uvTransform:{value:new fn}},sprite:{diffuse:{value:new ln(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fn},alphaMap:{value:null},alphaMapTransform:{value:new fn},alphaTest:{value:0}}},sr={basic:{uniforms:ji([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:vn.meshbasic_vert,fragmentShader:vn.meshbasic_frag},lambert:{uniforms:ji([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ln(0)}}]),vertexShader:vn.meshlambert_vert,fragmentShader:vn.meshlambert_frag},phong:{uniforms:ji([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ln(0)},specular:{value:new ln(1118481)},shininess:{value:30}}]),vertexShader:vn.meshphong_vert,fragmentShader:vn.meshphong_frag},standard:{uniforms:ji([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ln(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vn.meshphysical_vert,fragmentShader:vn.meshphysical_frag},toon:{uniforms:ji([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ln(0)}}]),vertexShader:vn.meshtoon_vert,fragmentShader:vn.meshtoon_frag},matcap:{uniforms:ji([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:vn.meshmatcap_vert,fragmentShader:vn.meshmatcap_frag},points:{uniforms:ji([ft.points,ft.fog]),vertexShader:vn.points_vert,fragmentShader:vn.points_frag},dashed:{uniforms:ji([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vn.linedashed_vert,fragmentShader:vn.linedashed_frag},depth:{uniforms:ji([ft.common,ft.displacementmap]),vertexShader:vn.depth_vert,fragmentShader:vn.depth_frag},normal:{uniforms:ji([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:vn.meshnormal_vert,fragmentShader:vn.meshnormal_frag},sprite:{uniforms:ji([ft.sprite,ft.fog]),vertexShader:vn.sprite_vert,fragmentShader:vn.sprite_frag},background:{uniforms:{uvTransform:{value:new fn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vn.background_vert,fragmentShader:vn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fn}},vertexShader:vn.backgroundCube_vert,fragmentShader:vn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vn.cube_vert,fragmentShader:vn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vn.equirect_vert,fragmentShader:vn.equirect_frag},distanceRGBA:{uniforms:ji([ft.common,ft.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vn.distanceRGBA_vert,fragmentShader:vn.distanceRGBA_frag},shadow:{uniforms:ji([ft.lights,ft.fog,{color:{value:new ln(0)},opacity:{value:1}}]),vertexShader:vn.shadow_vert,fragmentShader:vn.shadow_frag}};sr.physical={uniforms:ji([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fn},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fn},sheen:{value:0},sheenColor:{value:new ln(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fn},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fn},attenuationDistance:{value:0},attenuationColor:{value:new ln(0)},specularColor:{value:new ln(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fn},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fn}}]),vertexShader:vn.meshphysical_vert,fragmentShader:vn.meshphysical_frag};var kh={r:0,b:0,g:0},Da=new Ps,Ry=new ai;function Cy(i,e,t,n,s,r,a){let o=new ln(0),l=r===!0?0:1,u,h,m=null,p=0,f=null;function M(U){let R=U.isScene===!0?U.background:null;return R&&R.isTexture&&(R=(U.backgroundBlurriness>0?t:e).get(R)),R}function T(U){let R=!1,Y=M(U);Y===null?g(o,l):Y&&Y.isColor&&(g(Y,1),R=!0);let G=i.xr.getEnvironmentBlendMode();G==="additive"?n.buffers.color.setClear(0,0,0,1,a):G==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(U,R){let Y=M(R);Y&&(Y.isCubeTexture||Y.mapping===Yl)?(h===void 0&&(h=new In(new So(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:La(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(G,Z,ee){this.matrixWorld.copyPosition(ee.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Da.copy(R.backgroundRotation),Da.x*=-1,Da.y*=-1,Da.z*=-1,Y.isCubeTexture&&Y.isRenderTargetTexture===!1&&(Da.y*=-1,Da.z*=-1),h.material.uniforms.envMap.value=Y,h.material.uniforms.flipEnvMap.value=Y.isCubeTexture&&Y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(Da)),h.material.toneMapped=Tn.getTransfer(Y.colorSpace)!==Fn,(m!==Y||p!==Y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=Y,p=Y.version,f=i.toneMapping),h.layers.enableAll(),U.unshift(h,h.geometry,h.material,0,0,null)):Y&&Y.isTexture&&(u===void 0&&(u=new In(new fs(2,2),new hn({name:"BackgroundMaterial",uniforms:La(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=Y,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.toneMapped=Tn.getTransfer(Y.colorSpace)!==Fn,Y.matrixAutoUpdate===!0&&Y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(Y.matrix),(m!==Y||p!==Y.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=Y,p=Y.version,f=i.toneMapping),u.layers.enableAll(),U.unshift(u,u.geometry,u.material,0,0,null))}function g(U,R){U.getRGB(kh,sp(i)),n.buffers.color.setClear(kh.r,kh.g,kh.b,R,a)}function k(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(U,R=1){o.set(U),l=R,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(U){l=U,g(o,l)},render:T,addToRenderList:x,dispose:k}}function Py(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(A,I,we,fe,pe){let Ie=!1,Q=m(fe,we,I);r!==Q&&(r=Q,u(r.object)),Ie=f(A,fe,we,pe),Ie&&M(A,fe,we,pe),pe!==null&&e.update(pe,i.ELEMENT_ARRAY_BUFFER),(Ie||a)&&(a=!1,R(A,I,we,fe),pe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(pe).buffer))}function l(){return i.createVertexArray()}function u(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function m(A,I,we){let fe=we.wireframe===!0,pe=n[A.id];pe===void 0&&(pe={},n[A.id]=pe);let Ie=pe[I.id];Ie===void 0&&(Ie={},pe[I.id]=Ie);let Q=Ie[fe];return Q===void 0&&(Q=p(l()),Ie[fe]=Q),Q}function p(A){let I=[],we=[],fe=[];for(let pe=0;pe<t;pe++)I[pe]=0,we[pe]=0,fe[pe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:we,attributeDivisors:fe,object:A,attributes:{},index:null}}function f(A,I,we,fe){let pe=r.attributes,Ie=I.attributes,Q=0,Ge=we.getAttributes();for(let ce in Ge)if(Ge[ce].location>=0){let tt=pe[ce],Tt=Ie[ce];if(Tt===void 0&&(ce==="instanceMatrix"&&A.instanceMatrix&&(Tt=A.instanceMatrix),ce==="instanceColor"&&A.instanceColor&&(Tt=A.instanceColor)),tt===void 0||tt.attribute!==Tt||Tt&&tt.data!==Tt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==fe}function M(A,I,we,fe){let pe={},Ie=I.attributes,Q=0,Ge=we.getAttributes();for(let ce in Ge)if(Ge[ce].location>=0){let tt=Ie[ce];tt===void 0&&(ce==="instanceMatrix"&&A.instanceMatrix&&(tt=A.instanceMatrix),ce==="instanceColor"&&A.instanceColor&&(tt=A.instanceColor));let Tt={};Tt.attribute=tt,tt&&tt.data&&(Tt.data=tt.data),pe[ce]=Tt,Q++}r.attributes=pe,r.attributesNum=Q,r.index=fe}function T(){let A=r.newAttributes;for(let I=0,we=A.length;I<we;I++)A[I]=0}function x(A){g(A,0)}function g(A,I){let we=r.newAttributes,fe=r.enabledAttributes,pe=r.attributeDivisors;we[A]=1,fe[A]===0&&(i.enableVertexAttribArray(A),fe[A]=1),pe[A]!==I&&(i.vertexAttribDivisor(A,I),pe[A]=I)}function k(){let A=r.newAttributes,I=r.enabledAttributes;for(let we=0,fe=I.length;we<fe;we++)I[we]!==A[we]&&(i.disableVertexAttribArray(we),I[we]=0)}function U(A,I,we,fe,pe,Ie,Q){Q===!0?i.vertexAttribIPointer(A,I,we,pe,Ie):i.vertexAttribPointer(A,I,we,fe,pe,Ie)}function R(A,I,we,fe){T();let pe=fe.attributes,Ie=we.getAttributes(),Q=I.defaultAttributeValues;for(let Ge in Ie){let ce=Ie[Ge];if(ce.location>=0){let et=pe[Ge];if(et===void 0&&(Ge==="instanceMatrix"&&A.instanceMatrix&&(et=A.instanceMatrix),Ge==="instanceColor"&&A.instanceColor&&(et=A.instanceColor)),et!==void 0){let tt=et.normalized,Tt=et.itemSize,on=e.get(et);if(on===void 0)continue;let An=on.buffer,Ee=on.type,Qe=on.bytesPerElement,Ut=Ee===i.INT||Ee===i.UNSIGNED_INT||et.gpuType===oh;if(et.isInterleavedBufferAttribute){let Be=et.data,Et=Be.stride,Ft=et.offset;if(Be.isInstancedInterleavedBuffer){for(let Kt=0;Kt<ce.locationSize;Kt++)g(ce.location+Kt,Be.meshPerAttribute);A.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let Kt=0;Kt<ce.locationSize;Kt++)x(ce.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,An);for(let Kt=0;Kt<ce.locationSize;Kt++)U(ce.location+Kt,Tt/ce.locationSize,Ee,tt,Et*Qe,(Ft+Tt/ce.locationSize*Kt)*Qe,Ut)}else{if(et.isInstancedBufferAttribute){for(let Be=0;Be<ce.locationSize;Be++)g(ce.location+Be,et.meshPerAttribute);A.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Be=0;Be<ce.locationSize;Be++)x(ce.location+Be);i.bindBuffer(i.ARRAY_BUFFER,An);for(let Be=0;Be<ce.locationSize;Be++)U(ce.location+Be,Tt/ce.locationSize,Ee,tt,Tt*Qe,Tt/ce.locationSize*Be*Qe,Ut)}}else if(Q!==void 0){let tt=Q[Ge];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(ce.location,tt);break;case 3:i.vertexAttrib3fv(ce.location,tt);break;case 4:i.vertexAttrib4fv(ce.location,tt);break;default:i.vertexAttrib1fv(ce.location,tt)}}}}k()}function Y(){ee();for(let A in n){let I=n[A];for(let we in I){let fe=I[we];for(let pe in fe)h(fe[pe].object),delete fe[pe];delete I[we]}delete n[A]}}function G(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let we in I){let fe=I[we];for(let pe in fe)h(fe[pe].object),delete fe[pe];delete I[we]}delete n[A.id]}function Z(A){for(let I in n){let we=n[I];if(we[A.id]===void 0)continue;let fe=we[A.id];for(let pe in fe)h(fe[pe].object),delete fe[pe];delete we[A.id]}}function ee(){F(),a=!0,r!==s&&(r=s,u(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:ee,resetDefaultState:F,dispose:Y,releaseStatesOfGeometry:G,releaseStatesOfProgram:Z,initAttributes:T,enableAttribute:x,disableUnusedAttributes:k}}function Iy(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,m){m!==0&&(i.drawArraysInstanced(n,u,h,m),t.update(h,n,m))}function o(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,m);let f=0;for(let M=0;M<m;M++)f+=h[M];t.update(f,n,1)}function l(u,h,m,p){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let M=0;M<u.length;M++)a(u[M],h[M],p[M]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,p,0,m);let M=0;for(let T=0;T<m;T++)M+=h[T]*p[T];t.update(M,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ly(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let Z=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(Z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(Z){return!(Z!==ds&&n.convert(Z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Z){let ee=Z===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Z!==ir&&n.convert(Z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Z!==Ls&&!ee)}function l(Z){if(Z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Z="mediump"}return Z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),k=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Y=M>0,G=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:M,maxTextureSize:T,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:k,maxVaryings:U,maxFragmentUniforms:R,vertexTextures:Y,maxSamples:G}}function Dy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Cs,o=new fn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let f=m.length!==0||p||n!==0||s;return s=p,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=h(m,p,0)},this.setState=function(m,p,f){let M=m.clippingPlanes,T=m.clipIntersection,x=m.clipShadows,g=i.get(m);if(!s||M===null||M.length===0||r&&!x)r?h(null):u();else{let k=r?0:n,U=k*4,R=g.clippingState||null;l.value=R,R=h(M,p,U,f);for(let Y=0;Y!==U;++Y)R[Y]=t[Y];g.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=k}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,p,f,M){let T=m!==null?m.length:0,x=null;if(T!==0){if(x=l.value,M!==!0||x===null){let g=f+T*4,k=p.matrixWorldInverse;o.getNormalMatrix(k),(x===null||x.length<g)&&(x=new Float32Array(g));for(let U=0,R=f;U!==T;++U,R+=4)a.copy(m[U]).applyMatrix4(k,o),a.normal.toArray(x,R),x[R+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}function Uy(i){let e=new WeakMap;function t(a,o){return o===sh?a.mapping=Ra:o===rh&&(a.mapping=Ca),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===sh||o===rh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new yu(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Do=4,ig=[.125,.215,.35,.446,.526,.582],Na=20,cp=new Ro,sg=new ln,up=null,hp=0,fp=0,dp=!1,Fa=(1+Math.sqrt(5))/2,Lo=1/Fa,rg=[new K(-Fa,Lo,0),new K(Fa,Lo,0),new K(-Lo,0,Fa),new K(Lo,0,Fa),new K(0,Fa,-Lo),new K(0,Fa,Lo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Gh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){up=this._renderer.getRenderTarget(),hp=this._renderer.getActiveCubeFace(),fp=this._renderer.getActiveMipmapLevel(),dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=og(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(up,hp,fp),this._renderer.xr.enabled=dp,e.scissorTest=!1,Hh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ra||e.mapping===Ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),up=this._renderer.getRenderTarget(),hp=this._renderer.getActiveCubeFace(),fp=this._renderer.getActiveMipmapLevel(),dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ss,minFilter:Ss,generateMipmaps:!1,type:Qi,format:ds,colorSpace:ba,depthBuffer:!1},s=ag(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ag(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fy(r)),this._blurMaterial=Ny(r,e,t)}return s}_compileMaterial(e){let t=new In(this._lodPlanes[0],e);this._renderer.compile(t,cp)}_sceneToCubeUV(e,t,n,s){let o=new $i(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,p=h.toneMapping;h.getClearColor(sg),h.toneMapping=wr,h.autoClear=!1;let f=new wa({name:"PMREM.Background",side:zi,depthWrite:!1,depthTest:!1}),M=new In(new So,f),T=!1,x=e.background;x?x.isColor&&(f.color.copy(x),e.background=null,T=!0):(f.color.copy(sg),T=!0);for(let g=0;g<6;g++){let k=g%3;k===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):k===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let U=this._cubeSize;Hh(s,k*U,g>2?U:0,U,U),h.setRenderTarget(s),T&&h.render(M,o),h.render(e,o)}M.geometry.dispose(),M.material.dispose(),h.toneMapping=p,h.autoClear=m,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ra||e.mapping===Ca;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=og());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new In(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Hh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,cp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rg[(s-r-1)%rg.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new In(this._lodPlanes[s],u),p=u.uniforms,f=this._sizeLods[n]-1,M=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Na-1),T=r/M,x=isFinite(r)?1+Math.floor(h*T):Na;x>Na&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Na}`);let g=[],k=0;for(let Z=0;Z<Na;++Z){let ee=Z/T,F=Math.exp(-ee*ee/2);g.push(F),Z===0?k+=F:Z<x&&(k+=2*F)}for(let Z=0;Z<g.length;Z++)g[Z]=g[Z]/k;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:U}=this;p.dTheta.value=M,p.mipInt.value=U-n;let R=this._sizeLods[s],Y=3*R*(s>U-Do?s-U+Do:0),G=4*(this._cubeSize-R);Hh(t,Y,G,3*R,2*R),l.setRenderTarget(t),l.render(m,cp)}};function Fy(i){let e=[],t=[],n=[],s=i,r=i-Do+1+ig.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Do?l=ig[a-i+Do-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,m=1+u,p=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,M=6,T=3,x=2,g=1,k=new Float32Array(T*M*f),U=new Float32Array(x*M*f),R=new Float32Array(g*M*f);for(let G=0;G<f;G++){let Z=G%3*2/3-1,ee=G>2?0:-1,F=[Z,ee,0,Z+2/3,ee,0,Z+2/3,ee+1,0,Z,ee,0,Z+2/3,ee+1,0,Z,ee+1,0];k.set(F,T*M*G),U.set(p,x*M*G);let A=[G,G,G,G,G,G];R.set(A,g*M*G)}let Y=new Xn;Y.setAttribute("position",new Yt(k,T)),Y.setAttribute("uv",new Yt(U,x)),Y.setAttribute("faceIndex",new Yt(R,g)),e.push(Y),s>Do&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ag(i,e,t){let n=new Mi(i,e,t);return n.texture.mapping=Yl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ny(i,e,t){let n=new Float32Array(Na),s=new K(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Na,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sp(),fragmentShader:`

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
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function og(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sp(),fragmentShader:`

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
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function lg(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function Sp(){return`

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
	`}function By(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===sh||l===rh,h=l===Ra||l===Ca;if(u||h){let m=e.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Gh(i)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Gh(i)),m=u?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Oy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ia("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zy(i,e,t,n){let s={},r=new WeakMap;function a(m){let p=m.target;p.index!==null&&e.remove(p.index);for(let M in p.attributes)e.remove(p.attributes[M]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(m,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(m){let p=m.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function u(m){let p=[],f=m.index,M=m.attributes.position,T=0;if(f!==null){let k=f.array;T=f.version;for(let U=0,R=k.length;U<R;U+=3){let Y=k[U+0],G=k[U+1],Z=k[U+2];p.push(Y,G,G,Z,Z,Y)}}else if(M!==void 0){let k=M.array;T=M.version;for(let U=0,R=k.length/3-1;U<R;U+=3){let Y=U+0,G=U+1,Z=U+2;p.push(Y,G,G,Z,Z,Y)}}else return;let x=new(ip(p)?Al:Tl)(p,1);x.version=T;let g=r.get(m);g&&e.remove(g),r.set(m,x)}function h(m){let p=r.get(m);if(p){let f=m.index;f!==null&&p.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function ky(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function u(p,f,M){M!==0&&(i.drawElementsInstanced(n,f,r,p*a,M),t.update(f,n,M))}function h(p,f,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,M);let x=0;for(let g=0;g<M;g++)x+=f[g];t.update(x,n,1)}function m(p,f,M,T){if(M===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)u(p[g]/a,f[g],T[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,T,0,M);let g=0;for(let k=0;k<M;k++)g+=f[k]*T[k];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Hy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vy(i,e,t){let n=new WeakMap,s=new Bn;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==m){let F=function(){Z.dispose(),n.delete(o),o.removeEventListener("dispose",F)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],k=o.morphAttributes.color||[],U=0;f===!0&&(U=1),M===!0&&(U=2),T===!0&&(U=3);let R=o.attributes.position.count*U,Y=1;R>e.maxTextureSize&&(Y=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let G=new Float32Array(R*Y*4*m),Z=new El(G,R,Y,m);Z.type=Ls,Z.needsUpdate=!0;let ee=U*4;for(let A=0;A<m;A++){let I=x[A],we=g[A],fe=k[A],pe=R*Y*4*A;for(let Ie=0;Ie<I.count;Ie++){let Q=Ie*ee;f===!0&&(s.fromBufferAttribute(I,Ie),G[pe+Q+0]=s.x,G[pe+Q+1]=s.y,G[pe+Q+2]=s.z,G[pe+Q+3]=0),M===!0&&(s.fromBufferAttribute(we,Ie),G[pe+Q+4]=s.x,G[pe+Q+5]=s.y,G[pe+Q+6]=s.z,G[pe+Q+7]=0),T===!0&&(s.fromBufferAttribute(fe,Ie),G[pe+Q+8]=s.x,G[pe+Q+9]=s.y,G[pe+Q+10]=s.z,G[pe+Q+11]=fe.itemSize===4?s.w:1)}}p={count:m,texture:Z,size:new Ze(R,Y)},n.set(o,p),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let T=0;T<u.length;T++)f+=u[T];let M=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Gy(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,m=e.get(l,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return m}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var Ag=new Oi,cg=new Dl(1,1),Rg=new El,Cg=new xu,Pg=new Cl,ug=[],hg=[],fg=new Float32Array(16),dg=new Float32Array(9),pg=new Float32Array(4);function Fo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ug[s];if(r===void 0&&(r=new Float32Array(s),ug[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ii(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qh(i,e){let t=hg[e];t===void 0&&(t=new Int32Array(e),hg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pi(t,e))return;i.uniform2fv(this.addr,e),Ii(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pi(t,e))return;i.uniform3fv(this.addr,e),Ii(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pi(t,e))return;i.uniform4fv(this.addr,e),Ii(t,e)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ii(t,e)}else{if(Pi(t,n))return;pg.set(n),i.uniformMatrix2fv(this.addr,!1,pg),Ii(t,n)}}function Ky(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ii(t,e)}else{if(Pi(t,n))return;dg.set(n),i.uniformMatrix3fv(this.addr,!1,dg),Ii(t,n)}}function $y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ii(t,e)}else{if(Pi(t,n))return;fg.set(n),i.uniformMatrix4fv(this.addr,!1,fg),Ii(t,n)}}function Jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pi(t,e))return;i.uniform2iv(this.addr,e),Ii(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pi(t,e))return;i.uniform3iv(this.addr,e),Ii(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pi(t,e))return;i.uniform4iv(this.addr,e),Ii(t,e)}}function tM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pi(t,e))return;i.uniform2uiv(this.addr,e),Ii(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pi(t,e))return;i.uniform3uiv(this.addr,e),Ii(t,e)}}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pi(t,e))return;i.uniform4uiv(this.addr,e),Ii(t,e)}}function rM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cg.compareFunction=tp,r=cg):r=Ag,t.setTexture2D(e||r,s)}function aM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cg,s)}function oM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pg,s)}function lM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rg,s)}function cM(i){switch(i){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return Zy;case 35674:return Yy;case 35675:return Ky;case 35676:return $y;case 5124:case 35670:return Jy;case 35667:case 35671:return Qy;case 35668:case 35672:return jy;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return lM}}function uM(i,e){i.uniform1fv(this.addr,e)}function hM(i,e){let t=Fo(e,this.size,2);i.uniform2fv(this.addr,t)}function fM(i,e){let t=Fo(e,this.size,3);i.uniform3fv(this.addr,t)}function dM(i,e){let t=Fo(e,this.size,4);i.uniform4fv(this.addr,t)}function pM(i,e){let t=Fo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mM(i,e){let t=Fo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gM(i,e){let t=Fo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vM(i,e){i.uniform1iv(this.addr,e)}function xM(i,e){i.uniform2iv(this.addr,e)}function _M(i,e){i.uniform3iv(this.addr,e)}function yM(i,e){i.uniform4iv(this.addr,e)}function MM(i,e){i.uniform1uiv(this.addr,e)}function bM(i,e){i.uniform2uiv(this.addr,e)}function SM(i,e){i.uniform3uiv(this.addr,e)}function wM(i,e){i.uniform4uiv(this.addr,e)}function EM(i,e,t){let n=this.cache,s=e.length,r=qh(t,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ag,r[a])}function TM(i,e,t){let n=this.cache,s=e.length,r=qh(t,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cg,r[a])}function AM(i,e,t){let n=this.cache,s=e.length,r=qh(t,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Pg,r[a])}function RM(i,e,t){let n=this.cache,s=e.length,r=qh(t,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rg,r[a])}function CM(i){switch(i){case 5126:return uM;case 35664:return hM;case 35665:return fM;case 35666:return dM;case 35674:return pM;case 35675:return mM;case 35676:return gM;case 5124:case 35670:return vM;case 35667:case 35671:return xM;case 35668:case 35672:return _M;case 35669:case 35673:return yM;case 5125:return MM;case 36294:return bM;case 36295:return SM;case 36296:return wM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return RM}}var mp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cM(t.type)}},gp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CM(t.type)}},vp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},pp=/(\w+)(\])?(\[|\.)?/g;function mg(i,e){i.seq.push(e),i.map[e.id]=e}function PM(i,e,t){let n=i.name,s=n.length;for(pp.lastIndex=0;;){let r=pp.exec(n),a=pp.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){mg(t,u===void 0?new mp(o,i,e):new gp(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new vp(o),mg(t,m)),t=m}}}var Uo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);PM(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var IM=37297,LM=0;function DM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vg=new fn;function UM(i){Tn._getMatrix(vg,Tn.workingColorSpace,i);let e=`mat3( ${vg.elements.map(t=>t.toFixed(4))} )`;switch(Tn.getTransfer(i)){case bl:return[e,"LinearTransferOETF"];case Fn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+DM(i.getShaderSource(e),a)}else return s}function FM(i,e){let t=UM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function NM(i,e){let t;switch(e){case ju:t="Linear";break;case eh:t="Reinhard";break;case th:t="Cineon";break;case nh:t="ACESFilmic";break;case ih:t="AgX";break;case Co:t="Neutral";break;case F0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vh=new K;function BM(){Tn.getLuminanceCoefficients(Vh);let i=Vh.x.toFixed(4),e=Vh.y.toFixed(4),t=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function zM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function tc(i){return i!==""}function _g(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var HM=/^[ \t]*#include +<([\w\d./]+)>/gm;function xp(i){return i.replace(HM,GM)}var VM=new Map;function GM(i,e){let t=vn[e];if(t===void 0){let n=VM.get(e);if(n!==void 0)t=vn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xp(t)}var WM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mg(i){return i.replace(WM,qM)}function qM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function XM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===g0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===nr&&(e="SHADOWMAP_TYPE_VSM"),e}function ZM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ra:case Ca:e="ENVMAP_TYPE_CUBE";break;case Yl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function YM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ca&&(e="ENVMAP_MODE_REFRACTION"),e}function KM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gd:e="ENVMAP_BLENDING_MULTIPLY";break;case D0:e="ENVMAP_BLENDING_MIX";break;case U0:e="ENVMAP_BLENDING_ADD";break}return e}function $M(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function JM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=XM(t),u=ZM(t),h=YM(t),m=KM(t),p=$M(t),f=OM(t),M=zM(r),T=s.createProgram(),x,g,k=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(tc).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(tc).join(`
`),g.length>0&&(g+=`
`)):(x=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),g=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?vn.tonemapping_pars_fragment:"",t.toneMapping!==wr?NM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vn.colorspace_pars_fragment,FM("linearToOutputTexel",t.outputColorSpace),BM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tc).join(`
`)),a=xp(a),a=_g(a,t),a=yg(a,t),o=xp(o),o=_g(o,t),o=yg(o,t),a=Mg(a),o=Mg(o),t.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===np?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===np?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let U=k+x+a,R=k+g+o,Y=gg(s,s.VERTEX_SHADER,U),G=gg(s,s.FRAGMENT_SHADER,R);s.attachShader(T,Y),s.attachShader(T,G),t.index0AttributeName!==void 0?s.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function Z(I){if(i.debug.checkShaderErrors){let we=s.getProgramInfoLog(T).trim(),fe=s.getShaderInfoLog(Y).trim(),pe=s.getShaderInfoLog(G).trim(),Ie=!0,Q=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(Ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,T,Y,G);else{let Ge=xg(s,Y,"vertex"),ce=xg(s,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+we+`
`+Ge+`
`+ce)}else we!==""?console.warn("THREE.WebGLProgram: Program Info Log:",we):(fe===""||pe==="")&&(Q=!1);Q&&(I.diagnostics={runnable:Ie,programLog:we,vertexShader:{log:fe,prefix:x},fragmentShader:{log:pe,prefix:g}})}s.deleteShader(Y),s.deleteShader(G),ee=new Uo(s,T),F=kM(s,T)}let ee;this.getUniforms=function(){return ee===void 0&&Z(this),ee};let F;this.getAttributes=function(){return F===void 0&&Z(this),F};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(T,IM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=LM++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=Y,this.fragmentShader=G,this}var QM=0,_p=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yp(e),t.set(e,n)),n}},yp=class{constructor(e){this.id=QM++,this.code=e,this.usedTimes=0}};function jM(i,e,t,n,s,r,a){let o=new bo,l=new _p,u=new Set,h=[],m=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(F){return u.add(F),F===0?"uv":`uv${F}`}function x(F,A,I,we,fe){let pe=we.fog,Ie=fe.geometry,Q=F.isMeshStandardMaterial?we.environment:null,Ge=(F.isMeshStandardMaterial?t:e).get(F.envMap||Q),ce=Ge&&Ge.mapping===Yl?Ge.image.height:null,et=M[F.type];F.precision!==null&&(f=s.getMaxPrecision(F.precision),f!==F.precision&&console.warn("THREE.WebGLProgram.getParameters:",F.precision,"not supported, using",f,"instead."));let tt=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,Tt=tt!==void 0?tt.length:0,on=0;Ie.morphAttributes.position!==void 0&&(on=1),Ie.morphAttributes.normal!==void 0&&(on=2),Ie.morphAttributes.color!==void 0&&(on=3);let An,Ee,Qe,Ut;if(et){let Rn=sr[et];An=Rn.vertexShader,Ee=Rn.fragmentShader}else An=F.vertexShader,Ee=F.fragmentShader,l.update(F),Qe=l.getVertexShaderID(F),Ut=l.getFragmentShaderID(F);let Be=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Ft=fe.isInstancedMesh===!0,Kt=fe.isBatchedMesh===!0,tn=!!F.map,Le=!!F.matcap,ze=!!Ge,N=!!F.aoMap,Bt=!!F.lightMap,Ne=!!F.bumpMap,it=!!F.normalMap,Je=!!F.displacementMap,$t=!!F.emissiveMap,gt=!!F.metalnessMap,P=!!F.roughnessMap,S=F.anisotropy>0,te=F.clearcoat>0,be=F.dispersion>0,De=F.iridescence>0,Se=F.sheen>0,It=F.transmission>0,je=S&&!!F.anisotropyMap,Mt=te&&!!F.clearcoatMap,mn=te&&!!F.clearcoatNormalMap,Fe=te&&!!F.clearcoatRoughnessMap,lt=De&&!!F.iridescenceMap,st=De&&!!F.iridescenceThicknessMap,Wt=Se&&!!F.sheenColorMap,xt=Se&&!!F.sheenRoughnessMap,Mn=!!F.specularMap,cn=!!F.specularColorMap,On=!!F.specularIntensityMap,X=It&&!!F.transmissionMap,ct=It&&!!F.thicknessMap,ge=!!F.gradientMap,Pe=!!F.alphaMap,ut=F.alphaTest>0,ht=!!F.alphaHash,rn=!!F.extensions,Gn=wr;F.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(Gn=i.toneMapping);let _i={shaderID:et,shaderType:F.type,shaderName:F.name,vertexShader:An,fragmentShader:Ee,defines:F.defines,customVertexShaderID:Qe,customFragmentShaderID:Ut,isRawShaderMaterial:F.isRawShaderMaterial===!0,glslVersion:F.glslVersion,precision:f,batching:Kt,batchingColor:Kt&&fe._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&fe.instanceColor!==null,instancingMorph:Ft&&fe.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ba,alphaToCoverage:!!F.alphaToCoverage,map:tn,matcap:Le,envMap:ze,envMapMode:ze&&Ge.mapping,envMapCubeUVHeight:ce,aoMap:N,lightMap:Bt,bumpMap:Ne,normalMap:it,displacementMap:p&&Je,emissiveMap:$t,normalMapObjectSpace:it&&F.normalMapType===k0,normalMapTangentSpace:it&&F.normalMapType===z0,metalnessMap:gt,roughnessMap:P,anisotropy:S,anisotropyMap:je,clearcoat:te,clearcoatMap:Mt,clearcoatNormalMap:mn,clearcoatRoughnessMap:Fe,dispersion:be,iridescence:De,iridescenceMap:lt,iridescenceThicknessMap:st,sheen:Se,sheenColorMap:Wt,sheenRoughnessMap:xt,specularMap:Mn,specularColorMap:cn,specularIntensityMap:On,transmission:It,transmissionMap:X,thicknessMap:ct,gradientMap:ge,opaque:F.transparent===!1&&F.blending===_a&&F.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ut,alphaHash:ht,combine:F.combine,mapUv:tn&&T(F.map.channel),aoMapUv:N&&T(F.aoMap.channel),lightMapUv:Bt&&T(F.lightMap.channel),bumpMapUv:Ne&&T(F.bumpMap.channel),normalMapUv:it&&T(F.normalMap.channel),displacementMapUv:Je&&T(F.displacementMap.channel),emissiveMapUv:$t&&T(F.emissiveMap.channel),metalnessMapUv:gt&&T(F.metalnessMap.channel),roughnessMapUv:P&&T(F.roughnessMap.channel),anisotropyMapUv:je&&T(F.anisotropyMap.channel),clearcoatMapUv:Mt&&T(F.clearcoatMap.channel),clearcoatNormalMapUv:mn&&T(F.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&T(F.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&T(F.iridescenceMap.channel),iridescenceThicknessMapUv:st&&T(F.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&T(F.sheenColorMap.channel),sheenRoughnessMapUv:xt&&T(F.sheenRoughnessMap.channel),specularMapUv:Mn&&T(F.specularMap.channel),specularColorMapUv:cn&&T(F.specularColorMap.channel),specularIntensityMapUv:On&&T(F.specularIntensityMap.channel),transmissionMapUv:X&&T(F.transmissionMap.channel),thicknessMapUv:ct&&T(F.thicknessMap.channel),alphaMapUv:Pe&&T(F.alphaMap.channel),vertexTangents:!!Ie.attributes.tangent&&(it||S),vertexColors:F.vertexColors,vertexAlphas:F.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,pointsUvs:fe.isPoints===!0&&!!Ie.attributes.uv&&(tn||Pe),fog:!!pe,useFog:F.fog===!0,fogExp2:!!pe&&pe.isFogExp2,flatShading:F.flatShading===!0,sizeAttenuation:F.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Et,skinning:fe.isSkinnedMesh===!0,morphTargets:Ie.morphAttributes.position!==void 0,morphNormals:Ie.morphAttributes.normal!==void 0,morphColors:Ie.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:on,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:F.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gn,decodeVideoTexture:tn&&F.map.isVideoTexture===!0&&Tn.getTransfer(F.map.colorSpace)===Fn,decodeVideoTextureEmissive:$t&&F.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(F.emissiveMap.colorSpace)===Fn,premultipliedAlpha:F.premultipliedAlpha,doubleSided:F.side===Ci,flipSided:F.side===zi,useDepthPacking:F.depthPacking>=0,depthPacking:F.depthPacking||0,index0AttributeName:F.index0AttributeName,extensionClipCullDistance:rn&&F.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rn&&F.extensions.multiDraw===!0||Kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:F.customProgramCacheKey()};return _i.vertexUv1s=u.has(1),_i.vertexUv2s=u.has(2),_i.vertexUv3s=u.has(3),u.clear(),_i}function g(F){let A=[];if(F.shaderID?A.push(F.shaderID):(A.push(F.customVertexShaderID),A.push(F.customFragmentShaderID)),F.defines!==void 0)for(let I in F.defines)A.push(I),A.push(F.defines[I]);return F.isRawShaderMaterial===!1&&(k(A,F),U(A,F),A.push(i.outputColorSpace)),A.push(F.customProgramCacheKey),A.join()}function k(F,A){F.push(A.precision),F.push(A.outputColorSpace),F.push(A.envMapMode),F.push(A.envMapCubeUVHeight),F.push(A.mapUv),F.push(A.alphaMapUv),F.push(A.lightMapUv),F.push(A.aoMapUv),F.push(A.bumpMapUv),F.push(A.normalMapUv),F.push(A.displacementMapUv),F.push(A.emissiveMapUv),F.push(A.metalnessMapUv),F.push(A.roughnessMapUv),F.push(A.anisotropyMapUv),F.push(A.clearcoatMapUv),F.push(A.clearcoatNormalMapUv),F.push(A.clearcoatRoughnessMapUv),F.push(A.iridescenceMapUv),F.push(A.iridescenceThicknessMapUv),F.push(A.sheenColorMapUv),F.push(A.sheenRoughnessMapUv),F.push(A.specularMapUv),F.push(A.specularColorMapUv),F.push(A.specularIntensityMapUv),F.push(A.transmissionMapUv),F.push(A.thicknessMapUv),F.push(A.combine),F.push(A.fogExp2),F.push(A.sizeAttenuation),F.push(A.morphTargetsCount),F.push(A.morphAttributeCount),F.push(A.numDirLights),F.push(A.numPointLights),F.push(A.numSpotLights),F.push(A.numSpotLightMaps),F.push(A.numHemiLights),F.push(A.numRectAreaLights),F.push(A.numDirLightShadows),F.push(A.numPointLightShadows),F.push(A.numSpotLightShadows),F.push(A.numSpotLightShadowsWithMaps),F.push(A.numLightProbes),F.push(A.shadowMapType),F.push(A.toneMapping),F.push(A.numClippingPlanes),F.push(A.numClipIntersection),F.push(A.depthPacking)}function U(F,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),F.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reverseDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),F.push(o.mask)}function R(F){let A=M[F.type],I;if(A){let we=sr[A];I=Tr.clone(we.uniforms)}else I=F.uniforms;return I}function Y(F,A){let I;for(let we=0,fe=h.length;we<fe;we++){let pe=h[we];if(pe.cacheKey===A){I=pe,++I.usedTimes;break}}return I===void 0&&(I=new JM(i,A,F,r),h.push(I)),I}function G(F){if(--F.usedTimes===0){let A=h.indexOf(F);h[A]=h[h.length-1],h.pop(),F.destroy()}}function Z(F){l.remove(F)}function ee(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:R,acquireProgram:Y,releaseProgram:G,releaseShaderCache:Z,programs:h,dispose:ee}}function eb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,p,f,M,T,x){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:p,material:f,groupOrder:M,renderOrder:m.renderOrder,z:T,group:x},i[e]=g):(g.id=m.id,g.object=m,g.geometry=p,g.material=f,g.groupOrder=M,g.renderOrder=m.renderOrder,g.z=T,g.group=x),e++,g}function o(m,p,f,M,T,x){let g=a(m,p,f,M,T,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(m,p,f,M,T,x){let g=a(m,p,f,M,T,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(m,p){t.length>1&&t.sort(m||tb),n.length>1&&n.sort(p||Sg),s.length>1&&s.sort(p||Sg)}function h(){for(let m=e,p=i.length;m<p;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function nb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wg,i.set(n,[a])):s>=r.length?(a=new wg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ib(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new ln};break;case"SpotLight":t={position:new K,direction:new K,color:new ln,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new ln,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new ln,groundColor:new ln};break;case"RectAreaLight":t={color:new ln,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function sb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rb=0;function ab(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ob(i){let e=new ib,t=sb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new K);let s=new K,r=new ai,a=new ai;function o(u){let h=0,m=0,p=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,M=0,T=0,x=0,g=0,k=0,U=0,R=0,Y=0,G=0,Z=0;u.sort(ab);for(let F=0,A=u.length;F<A;F++){let I=u[F],we=I.color,fe=I.intensity,pe=I.distance,Ie=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=we.r*fe,m+=we.g*fe,p+=we.b*fe;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(I.sh.coefficients[Q],fe);Z++}else if(I.isDirectionalLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Ge=I.shadow,ce=t.get(I);ce.shadowIntensity=Ge.intensity,ce.shadowBias=Ge.bias,ce.shadowNormalBias=Ge.normalBias,ce.shadowRadius=Ge.radius,ce.shadowMapSize=Ge.mapSize,n.directionalShadow[f]=ce,n.directionalShadowMap[f]=Ie,n.directionalShadowMatrix[f]=I.shadow.matrix,k++}n.directional[f]=Q,f++}else if(I.isSpotLight){let Q=e.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(we).multiplyScalar(fe),Q.distance=pe,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[T]=Q;let Ge=I.shadow;if(I.map&&(n.spotLightMap[Y]=I.map,Y++,Ge.updateMatrices(I),I.castShadow&&G++),n.spotLightMatrix[T]=Ge.matrix,I.castShadow){let ce=t.get(I);ce.shadowIntensity=Ge.intensity,ce.shadowBias=Ge.bias,ce.shadowNormalBias=Ge.normalBias,ce.shadowRadius=Ge.radius,ce.shadowMapSize=Ge.mapSize,n.spotShadow[T]=ce,n.spotShadowMap[T]=Ie,R++}T++}else if(I.isRectAreaLight){let Q=e.get(I);Q.color.copy(we).multiplyScalar(fe),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=Q,x++}else if(I.isPointLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let Ge=I.shadow,ce=t.get(I);ce.shadowIntensity=Ge.intensity,ce.shadowBias=Ge.bias,ce.shadowNormalBias=Ge.normalBias,ce.shadowRadius=Ge.radius,ce.shadowMapSize=Ge.mapSize,ce.shadowCameraNear=Ge.camera.near,ce.shadowCameraFar=Ge.camera.far,n.pointShadow[M]=ce,n.pointShadowMap[M]=Ie,n.pointShadowMatrix[M]=I.shadow.matrix,U++}n.point[M]=Q,M++}else if(I.isHemisphereLight){let Q=e.get(I);Q.skyColor.copy(I.color).multiplyScalar(fe),Q.groundColor.copy(I.groundColor).multiplyScalar(fe),n.hemi[g]=Q,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=p;let ee=n.hash;(ee.directionalLength!==f||ee.pointLength!==M||ee.spotLength!==T||ee.rectAreaLength!==x||ee.hemiLength!==g||ee.numDirectionalShadows!==k||ee.numPointShadows!==U||ee.numSpotShadows!==R||ee.numSpotMaps!==Y||ee.numLightProbes!==Z)&&(n.directional.length=f,n.spot.length=T,n.rectArea.length=x,n.point.length=M,n.hemi.length=g,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.pointShadow.length=U,n.pointShadowMap.length=U,n.spotShadow.length=R,n.spotShadowMap.length=R,n.directionalShadowMatrix.length=k,n.pointShadowMatrix.length=U,n.spotLightMatrix.length=R+Y-G,n.spotLightMap.length=Y,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=Z,ee.directionalLength=f,ee.pointLength=M,ee.spotLength=T,ee.rectAreaLength=x,ee.hemiLength=g,ee.numDirectionalShadows=k,ee.numPointShadows=U,ee.numSpotShadows=R,ee.numSpotMaps=Y,ee.numLightProbes=Z,n.version=rb++)}function l(u,h){let m=0,p=0,f=0,M=0,T=0,x=h.matrixWorldInverse;for(let g=0,k=u.length;g<k;g++){let U=u[g];if(U.isDirectionalLight){let R=n.directional[m];R.direction.setFromMatrixPosition(U.matrixWorld),s.setFromMatrixPosition(U.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),m++}else if(U.isSpotLight){let R=n.spot[f];R.position.setFromMatrixPosition(U.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(U.matrixWorld),s.setFromMatrixPosition(U.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),f++}else if(U.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(U.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(U.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(U.width*.5,0,0),R.halfHeight.set(0,U.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(U.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(U.matrixWorld),R.position.applyMatrix4(x),p++}else if(U.isHemisphereLight){let R=n.hemi[T];R.direction.setFromMatrixPosition(U.matrixWorld),R.direction.transformDirection(x),T++}}}return{setup:o,setupView:l,state:n}}function Eg(i){let e=new ob(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function lb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Eg(i),e.set(s,[o])):r>=a.length?(o=new Eg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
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
}`;function hb(i,e,t){let n=new Il,s=new Ze,r=new Ze,a=new Bn,o=new Lu({depthPacking:O0}),l=new Du,u={},h=t.maxTextureSize,m={[Hs]:zi,[zi]:Hs,[Ci]:Ci},p=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:cb,fragmentShader:ub}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let M=new Xn;M.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new In(M,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kd;let g=this.type;this.render=function(G,Z,ee){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||G.length===0)return;let F=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),we=i.state;we.setBlending(Vs),we.buffers.color.setClear(1,1,1,1),we.buffers.depth.setTest(!0),we.setScissorTest(!1);let fe=g!==nr&&this.type===nr,pe=g===nr&&this.type!==nr;for(let Ie=0,Q=G.length;Ie<Q;Ie++){let Ge=G[Ie],ce=Ge.shadow;if(ce===void 0){console.warn("THREE.WebGLShadowMap:",Ge,"has no shadow.");continue}if(ce.autoUpdate===!1&&ce.needsUpdate===!1)continue;s.copy(ce.mapSize);let et=ce.getFrameExtents();if(s.multiply(et),r.copy(ce.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,ce.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,ce.mapSize.y=r.y)),ce.map===null||fe===!0||pe===!0){let Tt=this.type!==nr?{minFilter:Ji,magFilter:Ji}:{};ce.map!==null&&ce.map.dispose(),ce.map=new Mi(s.x,s.y,Tt),ce.map.texture.name=Ge.name+".shadowMap",ce.camera.updateProjectionMatrix()}i.setRenderTarget(ce.map),i.clear();let tt=ce.getViewportCount();for(let Tt=0;Tt<tt;Tt++){let on=ce.getViewport(Tt);a.set(r.x*on.x,r.y*on.y,r.x*on.z,r.y*on.w),we.viewport(a),ce.updateMatrices(Ge,Tt),n=ce.getFrustum(),R(Z,ee,ce.camera,Ge,this.type)}ce.isPointLightShadow!==!0&&this.type===nr&&k(ce,ee),ce.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(F,A,I)};function k(G,Z){let ee=e.update(T);p.defines.VSM_SAMPLES!==G.blurSamples&&(p.defines.VSM_SAMPLES=G.blurSamples,f.defines.VSM_SAMPLES=G.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new Mi(s.x,s.y)),p.uniforms.shadow_pass.value=G.map.texture,p.uniforms.resolution.value=G.mapSize,p.uniforms.radius.value=G.radius,i.setRenderTarget(G.mapPass),i.clear(),i.renderBufferDirect(Z,null,ee,p,T,null),f.uniforms.shadow_pass.value=G.mapPass.texture,f.uniforms.resolution.value=G.mapSize,f.uniforms.radius.value=G.radius,i.setRenderTarget(G.map),i.clear(),i.renderBufferDirect(Z,null,ee,f,T,null)}function U(G,Z,ee,F){let A=null,I=ee.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(I!==void 0)A=I;else if(A=ee.isPointLight===!0?l:o,i.localClippingEnabled&&Z.clipShadows===!0&&Array.isArray(Z.clippingPlanes)&&Z.clippingPlanes.length!==0||Z.displacementMap&&Z.displacementScale!==0||Z.alphaMap&&Z.alphaTest>0||Z.map&&Z.alphaTest>0){let we=A.uuid,fe=Z.uuid,pe=u[we];pe===void 0&&(pe={},u[we]=pe);let Ie=pe[fe];Ie===void 0&&(Ie=A.clone(),pe[fe]=Ie,Z.addEventListener("dispose",Y)),A=Ie}if(A.visible=Z.visible,A.wireframe=Z.wireframe,F===nr?A.side=Z.shadowSide!==null?Z.shadowSide:Z.side:A.side=Z.shadowSide!==null?Z.shadowSide:m[Z.side],A.alphaMap=Z.alphaMap,A.alphaTest=Z.alphaTest,A.map=Z.map,A.clipShadows=Z.clipShadows,A.clippingPlanes=Z.clippingPlanes,A.clipIntersection=Z.clipIntersection,A.displacementMap=Z.displacementMap,A.displacementScale=Z.displacementScale,A.displacementBias=Z.displacementBias,A.wireframeLinewidth=Z.wireframeLinewidth,A.linewidth=Z.linewidth,ee.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let we=i.properties.get(A);we.light=ee}return A}function R(G,Z,ee,F,A){if(G.visible===!1)return;if(G.layers.test(Z.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&A===nr)&&(!G.frustumCulled||n.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,G.matrixWorld);let fe=e.update(G),pe=G.material;if(Array.isArray(pe)){let Ie=fe.groups;for(let Q=0,Ge=Ie.length;Q<Ge;Q++){let ce=Ie[Q],et=pe[ce.materialIndex];if(et&&et.visible){let tt=U(G,et,F,A);G.onBeforeShadow(i,G,Z,ee,fe,tt,ce),i.renderBufferDirect(ee,null,fe,tt,G,ce),G.onAfterShadow(i,G,Z,ee,fe,tt,ce)}}}else if(pe.visible){let Ie=U(G,pe,F,A);G.onBeforeShadow(i,G,Z,ee,fe,Ie,null),i.renderBufferDirect(ee,null,fe,Ie,G,null),G.onAfterShadow(i,G,Z,ee,fe,Ie,null)}}let we=G.children;for(let fe=0,pe=we.length;fe<pe;fe++)R(we[fe],Z,ee,F,A)}function Y(G){G.target.removeEventListener("dispose",Y);for(let ee in u){let F=u[ee],A=G.target.uuid;A in F&&(F[A].dispose(),delete F[A])}}}var fb={[Xu]:Zu,[Yu]:Ju,[Ku]:Qu,[ya]:$u,[Zu]:Xu,[Ju]:Yu,[Qu]:Ku,[$u]:ya};function db(i,e){function t(){let X=!1,ct=new Bn,ge=null,Pe=new Bn(0,0,0,0);return{setMask:function(ut){ge!==ut&&!X&&(i.colorMask(ut,ut,ut,ut),ge=ut)},setLocked:function(ut){X=ut},setClear:function(ut,ht,rn,Gn,_i){_i===!0&&(ut*=Gn,ht*=Gn,rn*=Gn),ct.set(ut,ht,rn,Gn),Pe.equals(ct)===!1&&(i.clearColor(ut,ht,rn,Gn),Pe.copy(ct))},reset:function(){X=!1,ge=null,Pe.set(-1,0,0,0)}}}function n(){let X=!1,ct=!1,ge=null,Pe=null,ut=null;return{setReversed:function(ht){if(ct!==ht){let rn=e.get("EXT_clip_control");ct?rn.clipControlEXT(rn.LOWER_LEFT_EXT,rn.ZERO_TO_ONE_EXT):rn.clipControlEXT(rn.LOWER_LEFT_EXT,rn.NEGATIVE_ONE_TO_ONE_EXT);let Gn=ut;ut=null,this.setClear(Gn)}ct=ht},getReversed:function(){return ct},setTest:function(ht){ht?Be(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(ht){ge!==ht&&!X&&(i.depthMask(ht),ge=ht)},setFunc:function(ht){if(ct&&(ht=fb[ht]),Pe!==ht){switch(ht){case Xu:i.depthFunc(i.NEVER);break;case Zu:i.depthFunc(i.ALWAYS);break;case Yu:i.depthFunc(i.LESS);break;case ya:i.depthFunc(i.LEQUAL);break;case Ku:i.depthFunc(i.EQUAL);break;case $u:i.depthFunc(i.GEQUAL);break;case Ju:i.depthFunc(i.GREATER);break;case Qu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=ht}},setLocked:function(ht){X=ht},setClear:function(ht){ut!==ht&&(ct&&(ht=1-ht),i.clearDepth(ht),ut=ht)},reset:function(){X=!1,ge=null,Pe=null,ut=null,ct=!1}}}function s(){let X=!1,ct=null,ge=null,Pe=null,ut=null,ht=null,rn=null,Gn=null,_i=null;return{setTest:function(Rn){X||(Rn?Be(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Rn){ct!==Rn&&!X&&(i.stencilMask(Rn),ct=Rn)},setFunc:function(Rn,es,ps){(ge!==Rn||Pe!==es||ut!==ps)&&(i.stencilFunc(Rn,es,ps),ge=Rn,Pe=es,ut=ps)},setOp:function(Rn,es,ps){(ht!==Rn||rn!==es||Gn!==ps)&&(i.stencilOp(Rn,es,ps),ht=Rn,rn=es,Gn=ps)},setLocked:function(Rn){X=Rn},setClear:function(Rn){_i!==Rn&&(i.clearStencil(Rn),_i=Rn)},reset:function(){X=!1,ct=null,ge=null,Pe=null,ut=null,ht=null,rn=null,Gn=null,_i=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},m={},p=new WeakMap,f=[],M=null,T=!1,x=null,g=null,k=null,U=null,R=null,Y=null,G=null,Z=new ln(0,0,0),ee=0,F=!1,A=null,I=null,we=null,fe=null,pe=null,Ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,Ge=0,ce=i.getParameter(i.VERSION);ce.indexOf("WebGL")!==-1?(Ge=parseFloat(/^WebGL (\d)/.exec(ce)[1]),Q=Ge>=1):ce.indexOf("OpenGL ES")!==-1&&(Ge=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),Q=Ge>=2);let et=null,tt={},Tt=i.getParameter(i.SCISSOR_BOX),on=i.getParameter(i.VIEWPORT),An=new Bn().fromArray(Tt),Ee=new Bn().fromArray(on);function Qe(X,ct,ge,Pe){let ut=new Uint8Array(4),ht=i.createTexture();i.bindTexture(X,ht),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rn=0;rn<ge;rn++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(ct+rn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ht}let Ut={};Ut[i.TEXTURE_2D]=Qe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Be(i.DEPTH_TEST),a.setFunc(ya),Ne(!1),it(zd),Be(i.CULL_FACE),N(Vs);function Be(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function Et(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function Ft(X,ct){return m[X]!==ct?(i.bindFramebuffer(X,ct),m[X]=ct,X===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ct),X===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Kt(X,ct){let ge=f,Pe=!1;if(X){ge=p.get(ct),ge===void 0&&(ge=[],p.set(ct,ge));let ut=X.textures;if(ge.length!==ut.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,rn=ut.length;ht<rn;ht++)ge[ht]=i.COLOR_ATTACHMENT0+ht;ge.length=ut.length,Pe=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(ge)}function tn(X){return M!==X?(i.useProgram(X),M=X,!0):!1}let Le={[Kr]:i.FUNC_ADD,[v0]:i.FUNC_SUBTRACT,[x0]:i.FUNC_REVERSE_SUBTRACT};Le[_0]=i.MIN,Le[y0]=i.MAX;let ze={[M0]:i.ZERO,[qu]:i.ONE,[b0]:i.SRC_COLOR,[hu]:i.SRC_ALPHA,[R0]:i.SRC_ALPHA_SATURATE,[T0]:i.DST_COLOR,[w0]:i.DST_ALPHA,[S0]:i.ONE_MINUS_SRC_COLOR,[yo]:i.ONE_MINUS_SRC_ALPHA,[A0]:i.ONE_MINUS_DST_COLOR,[E0]:i.ONE_MINUS_DST_ALPHA,[C0]:i.CONSTANT_COLOR,[P0]:i.ONE_MINUS_CONSTANT_COLOR,[I0]:i.CONSTANT_ALPHA,[L0]:i.ONE_MINUS_CONSTANT_ALPHA};function N(X,ct,ge,Pe,ut,ht,rn,Gn,_i,Rn){if(X===Vs){T===!0&&(Et(i.BLEND),T=!1);return}if(T===!1&&(Be(i.BLEND),T=!0),X!==Wu){if(X!==x||Rn!==F){if((g!==Kr||R!==Kr)&&(i.blendEquation(i.FUNC_ADD),g=Kr,R=Kr),Rn)switch(X){case _a:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFunc(i.ONE,i.ONE);break;case Hd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case _a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Hd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}k=null,U=null,Y=null,G=null,Z.set(0,0,0),ee=0,x=X,F=Rn}return}ut=ut||ct,ht=ht||ge,rn=rn||Pe,(ct!==g||ut!==R)&&(i.blendEquationSeparate(Le[ct],Le[ut]),g=ct,R=ut),(ge!==k||Pe!==U||ht!==Y||rn!==G)&&(i.blendFuncSeparate(ze[ge],ze[Pe],ze[ht],ze[rn]),k=ge,U=Pe,Y=ht,G=rn),(Gn.equals(Z)===!1||_i!==ee)&&(i.blendColor(Gn.r,Gn.g,Gn.b,_i),Z.copy(Gn),ee=_i),x=X,F=!1}function Bt(X,ct){X.side===Ci?Et(i.CULL_FACE):Be(i.CULL_FACE);let ge=X.side===zi;ct&&(ge=!ge),Ne(ge),X.blending===_a&&X.transparent===!1?N(Vs):N(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let Pe=X.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),$t(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Be(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(X){A!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),A=X)}function it(X){X!==p0?(Be(i.CULL_FACE),X!==I&&(X===zd?i.cullFace(i.BACK):X===m0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),I=X}function Je(X){X!==we&&(Q&&i.lineWidth(X),we=X)}function $t(X,ct,ge){X?(Be(i.POLYGON_OFFSET_FILL),(fe!==ct||pe!==ge)&&(i.polygonOffset(ct,ge),fe=ct,pe=ge)):Et(i.POLYGON_OFFSET_FILL)}function gt(X){X?Be(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function P(X){X===void 0&&(X=i.TEXTURE0+Ie-1),et!==X&&(i.activeTexture(X),et=X)}function S(X,ct,ge){ge===void 0&&(et===null?ge=i.TEXTURE0+Ie-1:ge=et);let Pe=tt[ge];Pe===void 0&&(Pe={type:void 0,texture:void 0},tt[ge]=Pe),(Pe.type!==X||Pe.texture!==ct)&&(et!==ge&&(i.activeTexture(ge),et=ge),i.bindTexture(X,ct||Ut[X]),Pe.type=X,Pe.texture=ct)}function te(){let X=tt[et];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function be(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function De(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function je(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mn(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(X){An.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),An.copy(X))}function xt(X){Ee.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Ee.copy(X))}function Mn(X,ct){let ge=u.get(ct);ge===void 0&&(ge=new WeakMap,u.set(ct,ge));let Pe=ge.get(X);Pe===void 0&&(Pe=i.getUniformBlockIndex(ct,X.name),ge.set(X,Pe))}function cn(X,ct){let Pe=u.get(ct).get(X);l.get(ct)!==Pe&&(i.uniformBlockBinding(ct,Pe,X.__bindingPointIndex),l.set(ct,Pe))}function On(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,tt={},m={},p=new WeakMap,f=[],M=null,T=!1,x=null,g=null,k=null,U=null,R=null,Y=null,G=null,Z=new ln(0,0,0),ee=0,F=!1,A=null,I=null,we=null,fe=null,pe=null,An.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Be,disable:Et,bindFramebuffer:Ft,drawBuffers:Kt,useProgram:tn,setBlending:N,setMaterial:Bt,setFlipSided:Ne,setCullFace:it,setLineWidth:Je,setPolygonOffset:$t,setScissorTest:gt,activeTexture:P,bindTexture:S,unbindTexture:te,compressedTexImage2D:be,compressedTexImage3D:De,texImage2D:lt,texImage3D:st,updateUBOMapping:Mn,uniformBlockBinding:cn,texStorage2D:mn,texStorage3D:Fe,texSubImage2D:Se,texSubImage3D:It,compressedTexSubImage2D:je,compressedTexSubImage3D:Mt,scissor:Wt,viewport:xt,reset:On}}function pb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ze,h=new WeakMap,m,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,S){return f?new OffscreenCanvas(P,S):Mo("canvas")}function T(P,S,te){let be=1,De=gt(P);if((De.width>te||De.height>te)&&(be=te/Math.max(De.width,De.height)),be<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Se=Math.floor(be*De.width),It=Math.floor(be*De.height);m===void 0&&(m=M(Se,It));let je=S?M(Se,It):m;return je.width=Se,je.height=It,je.getContext("2d").drawImage(P,0,0,Se,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+De.width+"x"+De.height+") to ("+Se+"x"+It+")."),je}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+De.width+"x"+De.height+")."),P;return P}function x(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function k(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(P,S,te,be,De=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Se=S;if(S===i.RED&&(te===i.FLOAT&&(Se=i.R32F),te===i.HALF_FLOAT&&(Se=i.R16F),te===i.UNSIGNED_BYTE&&(Se=i.R8)),S===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(Se=i.R8UI),te===i.UNSIGNED_SHORT&&(Se=i.R16UI),te===i.UNSIGNED_INT&&(Se=i.R32UI),te===i.BYTE&&(Se=i.R8I),te===i.SHORT&&(Se=i.R16I),te===i.INT&&(Se=i.R32I)),S===i.RG&&(te===i.FLOAT&&(Se=i.RG32F),te===i.HALF_FLOAT&&(Se=i.RG16F),te===i.UNSIGNED_BYTE&&(Se=i.RG8)),S===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(Se=i.RG8UI),te===i.UNSIGNED_SHORT&&(Se=i.RG16UI),te===i.UNSIGNED_INT&&(Se=i.RG32UI),te===i.BYTE&&(Se=i.RG8I),te===i.SHORT&&(Se=i.RG16I),te===i.INT&&(Se=i.RG32I)),S===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(Se=i.RGB8UI),te===i.UNSIGNED_SHORT&&(Se=i.RGB16UI),te===i.UNSIGNED_INT&&(Se=i.RGB32UI),te===i.BYTE&&(Se=i.RGB8I),te===i.SHORT&&(Se=i.RGB16I),te===i.INT&&(Se=i.RGB32I)),S===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(Se=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(Se=i.RGBA16UI),te===i.UNSIGNED_INT&&(Se=i.RGBA32UI),te===i.BYTE&&(Se=i.RGBA8I),te===i.SHORT&&(Se=i.RGBA16I),te===i.INT&&(Se=i.RGBA32I)),S===i.RGB&&te===i.UNSIGNED_INT_5_9_9_9_REV&&(Se=i.RGB9_E5),S===i.RGBA){let It=De?bl:Tn.getTransfer(be);te===i.FLOAT&&(Se=i.RGBA32F),te===i.HALF_FLOAT&&(Se=i.RGBA16F),te===i.UNSIGNED_BYTE&&(Se=It===Fn?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(Se=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(Se=i.RGB5_A1)}return(Se===i.R16F||Se===i.R32F||Se===i.RG16F||Se===i.RG32F||Se===i.RGBA16F||Se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function R(P,S){let te;return P?S===null||S===ia||S===Pa?te=i.DEPTH24_STENCIL8:S===Ls?te=i.DEPTH32F_STENCIL8:S===Po&&(te=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ia||S===Pa?te=i.DEPTH_COMPONENT24:S===Ls?te=i.DEPTH_COMPONENT32F:S===Po&&(te=i.DEPTH_COMPONENT16),te}function Y(P,S){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ji&&P.minFilter!==Ss?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function G(P){let S=P.target;S.removeEventListener("dispose",G),ee(S),S.isVideoTexture&&h.delete(S)}function Z(P){let S=P.target;S.removeEventListener("dispose",Z),A(S)}function ee(P){let S=n.get(P);if(S.__webglInit===void 0)return;let te=P.source,be=p.get(te);if(be){let De=be[S.__cacheKey];De.usedTimes--,De.usedTimes===0&&F(P),Object.keys(be).length===0&&p.delete(te)}n.remove(P)}function F(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let te=P.source,be=p.get(te);delete be[S.__cacheKey],a.memory.textures--}function A(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(S.__webglFramebuffer[be]))for(let De=0;De<S.__webglFramebuffer[be].length;De++)i.deleteFramebuffer(S.__webglFramebuffer[be][De]);else i.deleteFramebuffer(S.__webglFramebuffer[be]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[be])}else{if(Array.isArray(S.__webglFramebuffer))for(let be=0;be<S.__webglFramebuffer.length;be++)i.deleteFramebuffer(S.__webglFramebuffer[be]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let be=0;be<S.__webglColorRenderbuffer.length;be++)S.__webglColorRenderbuffer[be]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[be]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let te=P.textures;for(let be=0,De=te.length;be<De;be++){let Se=n.get(te[be]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(te[be])}n.remove(P)}let I=0;function we(){I=0}function fe(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function pe(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Ie(P,S){let te=n.get(P);if(P.isVideoTexture&&Je(P),P.isRenderTargetTexture===!1&&P.version>0&&te.__version!==P.version){let be=P.image;if(be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(te,P,S);return}}t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+S)}function Q(P,S){let te=n.get(P);if(P.version>0&&te.__version!==P.version){Ee(te,P,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+S)}function Ge(P,S){let te=n.get(P);if(P.version>0&&te.__version!==P.version){Ee(te,P,S);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+S)}function ce(P,S){let te=n.get(P);if(P.version>0&&te.__version!==P.version){Qe(te,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+S)}let et={[fu]:i.REPEAT,[Yr]:i.CLAMP_TO_EDGE,[du]:i.MIRRORED_REPEAT},tt={[Ji]:i.NEAREST,[N0]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[Ss]:i.LINEAR,[ah]:i.LINEAR_MIPMAP_NEAREST,[na]:i.LINEAR_MIPMAP_LINEAR},Tt={[H0]:i.NEVER,[Z0]:i.ALWAYS,[V0]:i.LESS,[tp]:i.LEQUAL,[G0]:i.EQUAL,[X0]:i.GEQUAL,[W0]:i.GREATER,[q0]:i.NOTEQUAL};function on(P,S){if(S.type===Ls&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ss||S.magFilter===ah||S.magFilter===Kl||S.magFilter===na||S.minFilter===Ss||S.minFilter===ah||S.minFilter===Kl||S.minFilter===na)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,et[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,tt[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Tt[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ji||S.minFilter!==Kl&&S.minFilter!==na||S.type===Ls&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function An(P,S){let te=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",G));let be=S.source,De=p.get(be);De===void 0&&(De={},p.set(be,De));let Se=pe(S);if(Se!==P.__cacheKey){De[Se]===void 0&&(De[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),De[Se].usedTimes++;let It=De[P.__cacheKey];It!==void 0&&(De[P.__cacheKey].usedTimes--,It.usedTimes===0&&F(S)),P.__cacheKey=Se,P.__webglTexture=De[Se].texture}return te}function Ee(P,S,te){let be=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(be=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(be=i.TEXTURE_3D);let De=An(P,S),Se=S.source;t.bindTexture(be,P.__webglTexture,i.TEXTURE0+te);let It=n.get(Se);if(Se.version!==It.__version||De===!0){t.activeTexture(i.TEXTURE0+te);let je=Tn.getPrimaries(Tn.workingColorSpace),Mt=S.colorSpace===Er?null:Tn.getPrimaries(S.colorSpace),mn=S.colorSpace===Er||je===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mn);let Fe=T(S.image,!1,s.maxTextureSize);Fe=$t(S,Fe);let lt=r.convert(S.format,S.colorSpace),st=r.convert(S.type),Wt=U(S.internalFormat,lt,st,S.colorSpace,S.isVideoTexture);on(be,S);let xt,Mn=S.mipmaps,cn=S.isVideoTexture!==!0,On=It.__version===void 0||De===!0,X=Se.dataReady,ct=Y(S,Fe);if(S.isDepthTexture)Wt=R(S.format===Ma,S.type),On&&(cn?t.texStorage2D(i.TEXTURE_2D,1,Wt,Fe.width,Fe.height):t.texImage2D(i.TEXTURE_2D,0,Wt,Fe.width,Fe.height,0,lt,st,null));else if(S.isDataTexture)if(Mn.length>0){cn&&On&&t.texStorage2D(i.TEXTURE_2D,ct,Wt,Mn[0].width,Mn[0].height);for(let ge=0,Pe=Mn.length;ge<Pe;ge++)xt=Mn[ge],cn?X&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,xt.width,xt.height,lt,st,xt.data):t.texImage2D(i.TEXTURE_2D,ge,Wt,xt.width,xt.height,0,lt,st,xt.data);S.generateMipmaps=!1}else cn?(On&&t.texStorage2D(i.TEXTURE_2D,ct,Wt,Fe.width,Fe.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe.width,Fe.height,lt,st,Fe.data)):t.texImage2D(i.TEXTURE_2D,0,Wt,Fe.width,Fe.height,0,lt,st,Fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){cn&&On&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Wt,Mn[0].width,Mn[0].height,Fe.depth);for(let ge=0,Pe=Mn.length;ge<Pe;ge++)if(xt=Mn[ge],S.format!==ds)if(lt!==null)if(cn){if(X)if(S.layerUpdates.size>0){let ut=lp(xt.width,xt.height,S.format,S.type);for(let ht of S.layerUpdates){let rn=xt.data.subarray(ht*ut/xt.data.BYTES_PER_ELEMENT,(ht+1)*ut/xt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,ht,xt.width,xt.height,1,lt,rn)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,xt.width,xt.height,Fe.depth,lt,xt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Wt,xt.width,xt.height,Fe.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else cn?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,xt.width,xt.height,Fe.depth,lt,st,xt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Wt,xt.width,xt.height,Fe.depth,0,lt,st,xt.data)}else{cn&&On&&t.texStorage2D(i.TEXTURE_2D,ct,Wt,Mn[0].width,Mn[0].height);for(let ge=0,Pe=Mn.length;ge<Pe;ge++)xt=Mn[ge],S.format!==ds?lt!==null?cn?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,xt.width,xt.height,lt,xt.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Wt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):cn?X&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,xt.width,xt.height,lt,st,xt.data):t.texImage2D(i.TEXTURE_2D,ge,Wt,xt.width,xt.height,0,lt,st,xt.data)}else if(S.isDataArrayTexture)if(cn){if(On&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Wt,Fe.width,Fe.height,Fe.depth),X)if(S.layerUpdates.size>0){let ge=lp(Fe.width,Fe.height,S.format,S.type);for(let Pe of S.layerUpdates){let ut=Fe.data.subarray(Pe*ge/Fe.data.BYTES_PER_ELEMENT,(Pe+1)*ge/Fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,Fe.width,Fe.height,1,lt,st,ut)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Fe.width,Fe.height,Fe.depth,lt,st,Fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,Fe.width,Fe.height,Fe.depth,0,lt,st,Fe.data);else if(S.isData3DTexture)cn?(On&&t.texStorage3D(i.TEXTURE_3D,ct,Wt,Fe.width,Fe.height,Fe.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Fe.width,Fe.height,Fe.depth,lt,st,Fe.data)):t.texImage3D(i.TEXTURE_3D,0,Wt,Fe.width,Fe.height,Fe.depth,0,lt,st,Fe.data);else if(S.isFramebufferTexture){if(On)if(cn)t.texStorage2D(i.TEXTURE_2D,ct,Wt,Fe.width,Fe.height);else{let ge=Fe.width,Pe=Fe.height;for(let ut=0;ut<ct;ut++)t.texImage2D(i.TEXTURE_2D,ut,Wt,ge,Pe,0,lt,st,null),ge>>=1,Pe>>=1}}else if(Mn.length>0){if(cn&&On){let ge=gt(Mn[0]);t.texStorage2D(i.TEXTURE_2D,ct,Wt,ge.width,ge.height)}for(let ge=0,Pe=Mn.length;ge<Pe;ge++)xt=Mn[ge],cn?X&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,lt,st,xt):t.texImage2D(i.TEXTURE_2D,ge,Wt,lt,st,xt);S.generateMipmaps=!1}else if(cn){if(On){let ge=gt(Fe);t.texStorage2D(i.TEXTURE_2D,ct,Wt,ge.width,ge.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,st,Fe)}else t.texImage2D(i.TEXTURE_2D,0,Wt,lt,st,Fe);x(S)&&g(be),It.__version=Se.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Qe(P,S,te){if(S.image.length!==6)return;let be=An(P,S),De=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+te);let Se=n.get(De);if(De.version!==Se.__version||be===!0){t.activeTexture(i.TEXTURE0+te);let It=Tn.getPrimaries(Tn.workingColorSpace),je=S.colorSpace===Er?null:Tn.getPrimaries(S.colorSpace),Mt=S.colorSpace===Er||It===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let mn=S.isCompressedTexture||S.image[0].isCompressedTexture,Fe=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let Pe=0;Pe<6;Pe++)!mn&&!Fe?lt[Pe]=T(S.image[Pe],!0,s.maxCubemapSize):lt[Pe]=Fe?S.image[Pe].image:S.image[Pe],lt[Pe]=$t(S,lt[Pe]);let st=lt[0],Wt=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),Mn=U(S.internalFormat,Wt,xt,S.colorSpace),cn=S.isVideoTexture!==!0,On=Se.__version===void 0||be===!0,X=De.dataReady,ct=Y(S,st);on(i.TEXTURE_CUBE_MAP,S);let ge;if(mn){cn&&On&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Mn,st.width,st.height);for(let Pe=0;Pe<6;Pe++){ge=lt[Pe].mipmaps;for(let ut=0;ut<ge.length;ut++){let ht=ge[ut];S.format!==ds?Wt!==null?cn?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,0,0,ht.width,ht.height,Wt,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,Mn,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):cn?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,0,0,ht.width,ht.height,Wt,xt,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,Mn,ht.width,ht.height,0,Wt,xt,ht.data)}}}else{if(ge=S.mipmaps,cn&&On){ge.length>0&&ct++;let Pe=gt(lt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Mn,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Fe){cn?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,lt[Pe].width,lt[Pe].height,Wt,xt,lt[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Mn,lt[Pe].width,lt[Pe].height,0,Wt,xt,lt[Pe].data);for(let ut=0;ut<ge.length;ut++){let rn=ge[ut].image[Pe].image;cn?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,0,0,rn.width,rn.height,Wt,xt,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,Mn,rn.width,rn.height,0,Wt,xt,rn.data)}}else{cn?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Wt,xt,lt[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Mn,Wt,xt,lt[Pe]);for(let ut=0;ut<ge.length;ut++){let ht=ge[ut];cn?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,0,0,Wt,xt,ht.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,Mn,Wt,xt,ht.image[Pe])}}}x(S)&&g(i.TEXTURE_CUBE_MAP),Se.__version=De.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ut(P,S,te,be,De,Se){let It=r.convert(te.format,te.colorSpace),je=r.convert(te.type),Mt=U(te.internalFormat,It,je,te.colorSpace),mn=n.get(S),Fe=n.get(te);if(Fe.__renderTarget=S,!mn.__hasExternalTextures){let lt=Math.max(1,S.width>>Se),st=Math.max(1,S.height>>Se);De===i.TEXTURE_3D||De===i.TEXTURE_2D_ARRAY?t.texImage3D(De,Se,Mt,lt,st,S.depth,0,It,je,null):t.texImage2D(De,Se,Mt,lt,st,0,It,je,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),it(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,De,Fe.__webglTexture,0,Ne(S)):(De===i.TEXTURE_2D||De>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&De<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,be,De,Fe.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(P,S,te){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let be=S.depthTexture,De=be&&be.isDepthTexture?be.type:null,Se=R(S.stencilBuffer,De),It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=Ne(S);it(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,Se,S.width,S.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Se,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,P)}else{let be=S.textures;for(let De=0;De<be.length;De++){let Se=be[De],It=r.convert(Se.format,Se.colorSpace),je=r.convert(Se.type),Mt=U(Se.internalFormat,It,je,Se.colorSpace),mn=Ne(S);te&&it(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mn,Mt,S.width,S.height):it(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mn,Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let be=n.get(S.depthTexture);be.__renderTarget=S,(!be.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Ie(S.depthTexture,0);let De=be.__webglTexture,Se=Ne(S);if(S.depthTexture.format===xa)it(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,De,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,De,0);else if(S.depthTexture.format===Ma)it(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,De,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,De,0);else throw new Error("Unknown depthTexture format")}function Ft(P){let S=n.get(P),te=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let be=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),be){let De=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,be.removeEventListener("dispose",De)};be.addEventListener("dispose",De),S.__depthDisposeCallback=De}S.__boundDepthTexture=be}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");Et(S.__webglFramebuffer,P)}else if(te){S.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[be]),S.__webglDepthbuffer[be]===void 0)S.__webglDepthbuffer[be]=i.createRenderbuffer(),Be(S.__webglDepthbuffer[be],P,!1);else{let De=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=S.__webglDepthbuffer[be];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,Se)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Be(S.__webglDepthbuffer,P,!1);else{let be=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,De)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(P,S,te){let be=n.get(P);S!==void 0&&Ut(be.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Ft(P)}function tn(P){let S=P.texture,te=n.get(P),be=n.get(S);P.addEventListener("dispose",Z);let De=P.textures,Se=P.isWebGLCubeRenderTarget===!0,It=De.length>1;if(It||(be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture()),be.__version=S.version,a.memory.textures++),Se){te.__webglFramebuffer=[];for(let je=0;je<6;je++)if(S.mipmaps&&S.mipmaps.length>0){te.__webglFramebuffer[je]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)te.__webglFramebuffer[je][Mt]=i.createFramebuffer()}else te.__webglFramebuffer[je]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){te.__webglFramebuffer=[];for(let je=0;je<S.mipmaps.length;je++)te.__webglFramebuffer[je]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(It)for(let je=0,Mt=De.length;je<Mt;je++){let mn=n.get(De[je]);mn.__webglTexture===void 0&&(mn.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&it(P)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let je=0;je<De.length;je++){let Mt=De[je];te.__webglColorRenderbuffer[je]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[je]);let mn=r.convert(Mt.format,Mt.colorSpace),Fe=r.convert(Mt.type),lt=U(Mt.internalFormat,mn,Fe,Mt.colorSpace,P.isXRRenderTarget===!0),st=Ne(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.RENDERBUFFER,te.__webglColorRenderbuffer[je])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(te.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,be.__webglTexture),on(i.TEXTURE_CUBE_MAP,S);for(let je=0;je<6;je++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)Ut(te.__webglFramebuffer[je][Mt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Mt);else Ut(te.__webglFramebuffer[je],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0);x(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(It){for(let je=0,Mt=De.length;je<Mt;je++){let mn=De[je],Fe=n.get(mn);t.bindTexture(i.TEXTURE_2D,Fe.__webglTexture),on(i.TEXTURE_2D,mn),Ut(te.__webglFramebuffer,P,mn,i.COLOR_ATTACHMENT0+je,i.TEXTURE_2D,0),x(mn)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let je=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(je=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(je,be.__webglTexture),on(je,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)Ut(te.__webglFramebuffer[Mt],P,S,i.COLOR_ATTACHMENT0,je,Mt);else Ut(te.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,je,0);x(S)&&g(je),t.unbindTexture()}P.depthBuffer&&Ft(P)}function Le(P){let S=P.textures;for(let te=0,be=S.length;te<be;te++){let De=S[te];if(x(De)){let Se=k(P),It=n.get(De).__webglTexture;t.bindTexture(Se,It),g(Se),t.unbindTexture()}}}let ze=[],N=[];function Bt(P){if(P.samples>0){if(it(P)===!1){let S=P.textures,te=P.width,be=P.height,De=i.COLOR_BUFFER_BIT,Se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(P),je=S.length>1;if(je)for(let Mt=0;Mt<S.length;Mt++)t.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(De|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(De|=i.STENCIL_BUFFER_BIT)),je){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Mt]);let mn=n.get(S[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mn,0)}i.blitFramebuffer(0,0,te,be,0,0,te,be,De,i.NEAREST),l===!0&&(ze.length=0,N.length=0,ze.push(i.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ze.push(Se),N.push(Se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),je)for(let Mt=0;Mt<S.length;Mt++){t.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Mt]);let mn=n.get(S[Mt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,mn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ne(P){return Math.min(s.maxSamples,P.samples)}function it(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Je(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function $t(P,S){let te=P.colorSpace,be=P.format,De=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||te!==ba&&te!==Er&&(Tn.getTransfer(te)===Fn?(be!==ds||De!==ir)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),S}function gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=fe,this.resetTextureUnits=we,this.setTexture2D=Ie,this.setTexture2DArray=Q,this.setTexture3D=Ge,this.setTextureCube=ce,this.rebindTextures=Kt,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=it}function mb(i,e){function t(n,s=Er){let r,a=Tn.getTransfer(s);if(n===ir)return i.UNSIGNED_BYTE;if(n===lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return i.BYTE;if(n===Xd)return i.SHORT;if(n===Po)return i.UNSIGNED_SHORT;if(n===oh)return i.INT;if(n===ia)return i.UNSIGNED_INT;if(n===Ls)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===Yd)return i.ALPHA;if(n===Kd)return i.RGB;if(n===ds)return i.RGBA;if(n===$d)return i.LUMINANCE;if(n===Jd)return i.LUMINANCE_ALPHA;if(n===xa)return i.DEPTH_COMPONENT;if(n===Ma)return i.DEPTH_STENCIL;if(n===Qd)return i.RED;if(n===uh)return i.RED_INTEGER;if(n===jd)return i.RG;if(n===hh)return i.RG_INTEGER;if(n===fh)return i.RGBA_INTEGER;if(n===$l||n===Jl||n===Ql||n===jl)if(a===Fn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dh||n===ph||n===mh||n===gh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vh||n===xh||n===_h)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vh||n===xh)return a===Fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_h)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yh||n===Mh||n===bh||n===Sh||n===wh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Th)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ah)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ch)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ph)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ih)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===Uh||n===Fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return a===Fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ep||n===Nh||n===Bh||n===Oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gb={type:"move"},nc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,n),g=this._getHandJoint(u,T);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=h.position.distanceTo(m.position),f=.02,M=.005;u.inputState.pinching&&p>f+M?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=f-M&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xb=`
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

}`,Mp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Oi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:vb,fragmentShader:xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new In(new fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bp=class extends Mr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,m=null,p=null,f=null,M=null,T=new Mp,x=t.getContextAttributes(),g=null,k=null,U=[],R=[],Y=new Ze,G=null,Z=new $i;Z.viewport=new Bn;let ee=new $i;ee.viewport=new Bn;let F=[Z,ee],A=new Gu,I=null,we=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ee){let Qe=U[Ee];return Qe===void 0&&(Qe=new nc,U[Ee]=Qe),Qe.getTargetRaySpace()},this.getControllerGrip=function(Ee){let Qe=U[Ee];return Qe===void 0&&(Qe=new nc,U[Ee]=Qe),Qe.getGripSpace()},this.getHand=function(Ee){let Qe=U[Ee];return Qe===void 0&&(Qe=new nc,U[Ee]=Qe),Qe.getHandSpace()};function fe(Ee){let Qe=R.indexOf(Ee.inputSource);if(Qe===-1)return;let Ut=U[Qe];Ut!==void 0&&(Ut.update(Ee.inputSource,Ee.frame,u||a),Ut.dispatchEvent({type:Ee.type,data:Ee.inputSource}))}function pe(){s.removeEventListener("select",fe),s.removeEventListener("selectstart",fe),s.removeEventListener("selectend",fe),s.removeEventListener("squeeze",fe),s.removeEventListener("squeezestart",fe),s.removeEventListener("squeezeend",fe),s.removeEventListener("end",pe),s.removeEventListener("inputsourceschange",Ie);for(let Ee=0;Ee<U.length;Ee++){let Qe=R[Ee];Qe!==null&&(R[Ee]=null,U[Ee].disconnect(Qe))}I=null,we=null,T.reset(),e.setRenderTarget(g),f=null,p=null,m=null,s=null,k=null,An.stop(),n.isPresenting=!1,e.setPixelRatio(G),e.setSize(Y.width,Y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ee){r=Ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ee){o=Ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Ee){u=Ee},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return m},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(Ee){if(s=Ee,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",fe),s.addEventListener("selectstart",fe),s.addEventListener("selectend",fe),s.addEventListener("squeeze",fe),s.addEventListener("squeezestart",fe),s.addEventListener("squeezeend",fe),s.addEventListener("end",pe),s.addEventListener("inputsourceschange",Ie),x.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(Y),s.renderState.layers===void 0){let Qe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Qe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),k=new Mi(f.framebufferWidth,f.framebufferHeight,{format:ds,type:ir,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Qe=null,Ut=null,Be=null;x.depth&&(Be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Qe=x.stencil?Ma:xa,Ut=x.stencil?Pa:ia);let Et={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};m=new XRWebGLBinding(s,t),p=m.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),k=new Mi(p.textureWidth,p.textureHeight,{format:ds,type:ir,depthTexture:new Dl(p.textureWidth,p.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Qe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),An.setContext(s),An.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function Ie(Ee){for(let Qe=0;Qe<Ee.removed.length;Qe++){let Ut=Ee.removed[Qe],Be=R.indexOf(Ut);Be>=0&&(R[Be]=null,U[Be].disconnect(Ut))}for(let Qe=0;Qe<Ee.added.length;Qe++){let Ut=Ee.added[Qe],Be=R.indexOf(Ut);if(Be===-1){for(let Ft=0;Ft<U.length;Ft++)if(Ft>=R.length){R.push(Ut),Be=Ft;break}else if(R[Ft]===null){R[Ft]=Ut,Be=Ft;break}if(Be===-1)break}let Et=U[Be];Et&&Et.connect(Ut)}}let Q=new K,Ge=new K;function ce(Ee,Qe,Ut){Q.setFromMatrixPosition(Qe.matrixWorld),Ge.setFromMatrixPosition(Ut.matrixWorld);let Be=Q.distanceTo(Ge),Et=Qe.projectionMatrix.elements,Ft=Ut.projectionMatrix.elements,Kt=Et[14]/(Et[10]-1),tn=Et[14]/(Et[10]+1),Le=(Et[9]+1)/Et[5],ze=(Et[9]-1)/Et[5],N=(Et[8]-1)/Et[0],Bt=(Ft[8]+1)/Ft[0],Ne=Kt*N,it=Kt*Bt,Je=Be/(-N+Bt),$t=Je*-N;if(Qe.matrixWorld.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.translateX($t),Ee.translateZ(Je),Ee.matrixWorld.compose(Ee.position,Ee.quaternion,Ee.scale),Ee.matrixWorldInverse.copy(Ee.matrixWorld).invert(),Et[10]===-1)Ee.projectionMatrix.copy(Qe.projectionMatrix),Ee.projectionMatrixInverse.copy(Qe.projectionMatrixInverse);else{let gt=Kt+Je,P=tn+Je,S=Ne-$t,te=it+(Be-$t),be=Le*tn/P*gt,De=ze*tn/P*gt;Ee.projectionMatrix.makePerspective(S,te,be,De,gt,P),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert()}}function et(Ee,Qe){Qe===null?Ee.matrixWorld.copy(Ee.matrix):Ee.matrixWorld.multiplyMatrices(Qe.matrixWorld,Ee.matrix),Ee.matrixWorldInverse.copy(Ee.matrixWorld).invert()}this.updateCamera=function(Ee){if(s===null)return;let Qe=Ee.near,Ut=Ee.far;T.texture!==null&&(T.depthNear>0&&(Qe=T.depthNear),T.depthFar>0&&(Ut=T.depthFar)),A.near=ee.near=Z.near=Qe,A.far=ee.far=Z.far=Ut,(I!==A.near||we!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,we=A.far),Z.layers.mask=Ee.layers.mask|2,ee.layers.mask=Ee.layers.mask|4,A.layers.mask=Z.layers.mask|ee.layers.mask;let Be=Ee.parent,Et=A.cameras;et(A,Be);for(let Ft=0;Ft<Et.length;Ft++)et(Et[Ft],Be);Et.length===2?ce(A,Z,ee):A.projectionMatrix.copy(Z.projectionMatrix),tt(Ee,A,Be)};function tt(Ee,Qe,Ut){Ut===null?Ee.matrix.copy(Qe.matrixWorld):(Ee.matrix.copy(Ut.matrixWorld),Ee.matrix.invert(),Ee.matrix.multiply(Qe.matrixWorld)),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.updateMatrixWorld(!0),Ee.projectionMatrix.copy(Qe.projectionMatrix),Ee.projectionMatrixInverse.copy(Qe.projectionMatrixInverse),Ee.isPerspectiveCamera&&(Ee.fov=mu*2*Math.atan(1/Ee.projectionMatrix.elements[5]),Ee.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Ee){l=Ee,p!==null&&(p.fixedFoveation=Ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Ee)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(A)};let Tt=null;function on(Ee,Qe){if(h=Qe.getViewerPose(u||a),M=Qe,h!==null){let Ut=h.views;f!==null&&(e.setRenderTargetFramebuffer(k,f.framebuffer),e.setRenderTarget(k));let Be=!1;Ut.length!==A.cameras.length&&(A.cameras.length=0,Be=!0);for(let Ft=0;Ft<Ut.length;Ft++){let Kt=Ut[Ft],tn=null;if(f!==null)tn=f.getViewport(Kt);else{let ze=m.getViewSubImage(p,Kt);tn=ze.viewport,Ft===0&&(e.setRenderTargetTextures(k,ze.colorTexture,p.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(k))}let Le=F[Ft];Le===void 0&&(Le=new $i,Le.layers.enable(Ft),Le.viewport=new Bn,F[Ft]=Le),Le.matrix.fromArray(Kt.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Kt.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(tn.x,tn.y,tn.width,tn.height),Ft===0&&(A.matrix.copy(Le.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Be===!0&&A.cameras.push(Le)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Ft=m.getDepthInformation(Ut[0]);Ft&&Ft.isValid&&Ft.texture&&T.init(e,Ft,s.renderState)}}for(let Ut=0;Ut<U.length;Ut++){let Be=R[Ut],Et=U[Ut];Be!==null&&Et!==void 0&&Et.update(Be,Qe,u||a)}Tt&&Tt(Ee,Qe),Qe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Qe}),M=null}let An=new Tg;An.setAnimationLoop(on),this.setAnimationLoop=function(Ee){Tt=Ee},this.dispose=function(){}}},Ua=new Ps,_b=new ai;function yb(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,sp(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,k,U,R){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),m(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&f(x,g,R)):g.isMeshMatcapMaterial?(r(x,g),M(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),T(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,k,U):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===zi&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===zi&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let k=e.get(g),U=k.envMap,R=k.envMapRotation;U&&(x.envMap.value=U,Ua.copy(R),Ua.x*=-1,Ua.y*=-1,Ua.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Ua.y*=-1,Ua.z*=-1),x.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(Ua)),x.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,k,U){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*k,x.scale.value=U*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function m(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,k){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zi&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=k.texture,x.transmissionSamplerSize.value.set(k.width,k.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,g){g.matcap&&(x.matcap.value=g.matcap)}function T(x,g){let k=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(k.matrixWorld),x.nearDistance.value=k.shadow.camera.near,x.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(k,U){let R=U.program;n.uniformBlockBinding(k,R)}function u(k,U){let R=s[k.id];R===void 0&&(M(k),R=h(k),s[k.id]=R,k.addEventListener("dispose",x));let Y=U.program;n.updateUBOMapping(k,Y);let G=e.render.frame;r[k.id]!==G&&(p(k),r[k.id]=G)}function h(k){let U=m();k.__bindingPointIndex=U;let R=i.createBuffer(),Y=k.__size,G=k.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,Y,G),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,R),R}function m(){for(let k=0;k<o;k++)if(a.indexOf(k)===-1)return a.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(k){let U=s[k.id],R=k.uniforms,Y=k.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let G=0,Z=R.length;G<Z;G++){let ee=Array.isArray(R[G])?R[G]:[R[G]];for(let F=0,A=ee.length;F<A;F++){let I=ee[F];if(f(I,G,F,Y)===!0){let we=I.__offset,fe=Array.isArray(I.value)?I.value:[I.value],pe=0;for(let Ie=0;Ie<fe.length;Ie++){let Q=fe[Ie],Ge=T(Q);typeof Q=="number"||typeof Q=="boolean"?(I.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,we+pe,I.__data)):Q.isMatrix3?(I.__data[0]=Q.elements[0],I.__data[1]=Q.elements[1],I.__data[2]=Q.elements[2],I.__data[3]=0,I.__data[4]=Q.elements[3],I.__data[5]=Q.elements[4],I.__data[6]=Q.elements[5],I.__data[7]=0,I.__data[8]=Q.elements[6],I.__data[9]=Q.elements[7],I.__data[10]=Q.elements[8],I.__data[11]=0):(Q.toArray(I.__data,pe),pe+=Ge.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,we,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(k,U,R,Y){let G=k.value,Z=U+"_"+R;if(Y[Z]===void 0)return typeof G=="number"||typeof G=="boolean"?Y[Z]=G:Y[Z]=G.clone(),!0;{let ee=Y[Z];if(typeof G=="number"||typeof G=="boolean"){if(ee!==G)return Y[Z]=G,!0}else if(ee.equals(G)===!1)return ee.copy(G),!0}return!1}function M(k){let U=k.uniforms,R=0,Y=16;for(let Z=0,ee=U.length;Z<ee;Z++){let F=Array.isArray(U[Z])?U[Z]:[U[Z]];for(let A=0,I=F.length;A<I;A++){let we=F[A],fe=Array.isArray(we.value)?we.value:[we.value];for(let pe=0,Ie=fe.length;pe<Ie;pe++){let Q=fe[pe],Ge=T(Q),ce=R%Y,et=ce%Ge.boundary,tt=ce+et;R+=et,tt!==0&&Y-tt<Ge.storage&&(R+=Y-tt),we.__data=new Float32Array(Ge.storage/Float32Array.BYTES_PER_ELEMENT),we.__offset=R,R+=Ge.storage}}}let G=R%Y;return G>0&&(R+=Y-G),k.__size=R,k.__cache={},this}function T(k){let U={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(U.boundary=4,U.storage=4):k.isVector2?(U.boundary=8,U.storage=8):k.isVector3||k.isColor?(U.boundary=16,U.storage=12):k.isVector4?(U.boundary=16,U.storage=16):k.isMatrix3?(U.boundary=48,U.storage=48):k.isMatrix4?(U.boundary=64,U.storage=64):k.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k),U}function x(k){let U=k.target;U.removeEventListener("dispose",x);let R=a.indexOf(U.__bindingPointIndex);a.splice(R,1),i.deleteBuffer(s[U.id]),delete s[U.id],delete r[U.id]}function g(){for(let k in s)i.deleteBuffer(s[k]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var Wh=class{constructor(e={}){let{canvas:t=Y0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let M=new Uint32Array(4),T=new Int32Array(4),x=null,g=null,k=[],U=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bi,this.toneMapping=wr,this.toneMappingExposure=1;let R=this,Y=!1,G=0,Z=0,ee=null,F=-1,A=null,I=new Bn,we=new Bn,fe=null,pe=new ln(0),Ie=0,Q=t.width,Ge=t.height,ce=1,et=null,tt=null,Tt=new Bn(0,0,Q,Ge),on=new Bn(0,0,Q,Ge),An=!1,Ee=new Il,Qe=!1,Ut=!1,Be=new ai,Et=new ai,Ft=new K,Kt=new Bn,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function ze(){return ee===null?ce:1}let N=n;function Bt(E,$){return t.getContext(E,$)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",ht,!1),N===null){let $="webgl2";if(N=Bt($,E),N===null)throw Bt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ne,it,Je,$t,gt,P,S,te,be,De,Se,It,je,Mt,mn,Fe,lt,st,Wt,xt,Mn,cn,On,X;function ct(){Ne=new Oy(N),Ne.init(),cn=new mb(N,Ne),it=new Ly(N,Ne,e,cn),Je=new db(N,Ne),it.reverseDepthBuffer&&p&&Je.buffers.depth.setReversed(!0),$t=new Hy(N),gt=new eb,P=new pb(N,Ne,Je,gt,it,cn,$t),S=new Uy(R),te=new By(R),be=new Yx(N),On=new Py(N,be),De=new zy(N,be,$t,On),Se=new Gy(N,De,be,$t),Wt=new Vy(N,it,P),Fe=new Dy(gt),It=new jM(R,S,te,Ne,it,On,Fe),je=new yb(R,gt),Mt=new nb,mn=new lb(Ne),st=new Cy(R,S,te,Je,Se,f,l),lt=new hb(R,Se,it),X=new Mb(N,$t,it,Je),xt=new Iy(N,Ne,$t),Mn=new ky(N,Ne,$t),$t.programs=It.programs,R.capabilities=it,R.extensions=Ne,R.properties=gt,R.renderLists=Mt,R.shadowMap=lt,R.state=Je,R.info=$t}ct();let ge=new bp(R,N);this.xr=ge,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(E){E!==void 0&&(ce=E,this.setSize(Q,Ge,!1))},this.getSize=function(E){return E.set(Q,Ge)},this.setSize=function(E,$,le=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=E,Ge=$,t.width=Math.floor(E*ce),t.height=Math.floor($*ce),le===!0&&(t.style.width=E+"px",t.style.height=$+"px"),this.setViewport(0,0,E,$)},this.getDrawingBufferSize=function(E){return E.set(Q*ce,Ge*ce).floor()},this.setDrawingBufferSize=function(E,$,le){Q=E,Ge=$,ce=le,t.width=Math.floor(E*le),t.height=Math.floor($*le),this.setViewport(0,0,E,$)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(Tt)},this.setViewport=function(E,$,le,ae){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,$,le,ae),Je.viewport(I.copy(Tt).multiplyScalar(ce).round())},this.getScissor=function(E){return E.copy(on)},this.setScissor=function(E,$,le,ae){E.isVector4?on.set(E.x,E.y,E.z,E.w):on.set(E,$,le,ae),Je.scissor(we.copy(on).multiplyScalar(ce).round())},this.getScissorTest=function(){return An},this.setScissorTest=function(E){Je.setScissorTest(An=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(E=!0,$=!0,le=!0){let ae=0;if(E){let J=!1;if(ee!==null){let We=ee.texture.format;J=We===fh||We===hh||We===uh}if(J){let We=ee.texture.type,dt=We===ir||We===ia||We===Po||We===Pa||We===lh||We===ch,vt=st.getClearColor(),At=st.getClearAlpha(),Ot=vt.r,Ht=vt.g,Lt=vt.b;dt?(M[0]=Ot,M[1]=Ht,M[2]=Lt,M[3]=At,N.clearBufferuiv(N.COLOR,0,M)):(T[0]=Ot,T[1]=Ht,T[2]=Lt,T[3]=At,N.clearBufferiv(N.COLOR,0,T))}else ae|=N.COLOR_BUFFER_BIT}$&&(ae|=N.DEPTH_BUFFER_BIT),le&&(ae|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),st.dispose(),Mt.dispose(),mn.dispose(),gt.dispose(),S.dispose(),te.dispose(),Se.dispose(),On.dispose(),X.dispose(),It.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Oo),ge.removeEventListener("sessionend",sc),ti.stop()};function Pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Y=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),Y=!1;let E=$t.autoReset,$=lt.enabled,le=lt.autoUpdate,ae=lt.needsUpdate,J=lt.type;ct(),$t.autoReset=E,lt.enabled=$,lt.autoUpdate=le,lt.needsUpdate=ae,lt.type=J}function ht(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function rn(E){let $=E.target;$.removeEventListener("dispose",rn),Gn($)}function Gn(E){_i(E),gt.remove(E)}function _i(E){let $=gt.get(E).programs;$!==void 0&&($.forEach(function(le){It.releaseProgram(le)}),E.isShaderMaterial&&It.releaseShaderCache(E))}this.renderBufferDirect=function(E,$,le,ae,J,We){$===null&&($=tn);let dt=J.isMesh&&J.matrixWorld.determinant()<0,vt=Us(E,$,le,ae,J);Je.setMaterial(ae,dt);let At=le.index,Ot=1;if(ae.wireframe===!0){if(At=De.getWireframeAttribute(le),At===void 0)return;Ot=2}let Ht=le.drawRange,Lt=le.attributes.position,dn=Ht.start*Ot,Cn=(Ht.start+Ht.count)*Ot;We!==null&&(dn=Math.max(dn,We.start*Ot),Cn=Math.min(Cn,(We.start+We.count)*Ot)),At!==null?(dn=Math.max(dn,0),Cn=Math.min(Cn,At.count)):Lt!=null&&(dn=Math.max(dn,0),Cn=Math.min(Cn,Lt.count));let gi=Cn-dn;if(gi<0||gi===1/0)return;On.setup(J,ae,vt,le,At);let ni,_n=xt;if(At!==null&&(ni=be.get(At),_n=Mn,_n.setIndex(ni)),J.isMesh)ae.wireframe===!0?(Je.setLineWidth(ae.wireframeLinewidth*ze()),_n.setMode(N.LINES)):_n.setMode(N.TRIANGLES);else if(J.isLine){let kt=ae.linewidth;kt===void 0&&(kt=1),Je.setLineWidth(kt*ze()),J.isLineSegments?_n.setMode(N.LINES):J.isLineLoop?_n.setMode(N.LINE_LOOP):_n.setMode(N.LINE_STRIP)}else J.isPoints?_n.setMode(N.POINTS):J.isSprite&&_n.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)_n.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))_n.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let kt=J._multiDrawStarts,Nn=J._multiDrawCounts,yn=J._multiDrawCount,gs=At?be.get(At).bytesPerElement:1,ar=gt.get(ae).currentProgram.getUniforms();for(let Li=0;Li<yn;Li++)ar.setValue(N,"_gl_DrawID",Li),_n.render(kt[Li]/gs,Nn[Li])}else if(J.isInstancedMesh)_n.renderInstances(dn,gi,J.count);else if(le.isInstancedBufferGeometry){let kt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Nn=Math.min(le.instanceCount,kt);_n.renderInstances(dn,gi,Nn)}else _n.render(dn,gi)};function Rn(E,$,le){E.transparent===!0&&E.side===Ci&&E.forceSinglePass===!1?(E.side=zi,E.needsUpdate=!0,zn(E,$,le),E.side=Hs,E.needsUpdate=!0,zn(E,$,le),E.side=Ci):zn(E,$,le)}this.compile=function(E,$,le=null){le===null&&(le=E),g=mn.get(le),g.init($),U.push(g),le.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),E!==le&&E.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights();let ae=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let We=J.material;if(We)if(Array.isArray(We))for(let dt=0;dt<We.length;dt++){let vt=We[dt];Rn(vt,le,J),ae.add(vt)}else Rn(We,le,J),ae.add(We)}),U.pop(),g=null,ae},this.compileAsync=function(E,$,le=null){let ae=this.compile(E,$,le);return new Promise(J=>{function We(){if(ae.forEach(function(dt){gt.get(dt).currentProgram.isReady()&&ae.delete(dt)}),ae.size===0){J(E);return}setTimeout(We,10)}Ne.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let es=null;function ps(E){es&&es(E)}function Oo(){ti.stop()}function sc(){ti.start()}let ti=new Tg;ti.setAnimationLoop(ps),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(E){es=E,ge.setAnimationLoop(E),E===null?ti.stop():ti.start()},ge.addEventListener("sessionstart",Oo),ge.addEventListener("sessionend",sc),this.render=function(E,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera($),$=ge.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,$,ee),g=mn.get(E,U.length),g.init($),U.push(g),Et.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Ee.setFromProjectionMatrix(Et),Ut=this.localClippingEnabled,Qe=Fe.init(this.clippingPlanes,Ut),x=Mt.get(E,k.length),x.init(),k.push(x),ge.enabled===!0&&ge.isPresenting===!0){let We=R.xr.getDepthSensingMesh();We!==null&&Ba(We,$,-1/0,R.sortObjects)}Ba(E,$,0,R.sortObjects),x.finish(),R.sortObjects===!0&&x.sort(et,tt),Le=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Le&&st.addToRenderList(x,E),this.info.render.frame++,Qe===!0&&Fe.beginShadows();let le=g.state.shadowsArray;lt.render(le,E,$),Qe===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=x.opaque,J=x.transmissive;if(g.setupLights(),$.isArrayCamera){let We=$.cameras;if(J.length>0)for(let dt=0,vt=We.length;dt<vt;dt++){let At=We[dt];ac(ae,J,E,At)}Le&&st.render(E);for(let dt=0,vt=We.length;dt<vt;dt++){let At=We[dt];rc(x,E,At,At.viewport)}}else J.length>0&&ac(ae,J,E,$),Le&&st.render(E),rc(x,E,$);ee!==null&&(P.updateMultisampleRenderTarget(ee),P.updateRenderTargetMipmap(ee)),E.isScene===!0&&E.onAfterRender(R,E,$),On.resetDefaultState(),F=-1,A=null,U.pop(),U.length>0?(g=U[U.length-1],Qe===!0&&Fe.setGlobalState(R.clippingPlanes,g.state.camera)):g=null,k.pop(),k.length>0?x=k[k.length-1]:x=null};function Ba(E,$,le,ae){if(E.visible===!1)return;if(E.layers.test($.layers)){if(E.isGroup)le=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update($);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ee.intersectsSprite(E)){ae&&Kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Et);let dt=Se.update(E),vt=E.material;vt.visible&&x.push(E,dt,vt,le,Kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ee.intersectsObject(E))){let dt=Se.update(E),vt=E.material;if(ae&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Kt.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Kt.copy(dt.boundingSphere.center)),Kt.applyMatrix4(E.matrixWorld).applyMatrix4(Et)),Array.isArray(vt)){let At=dt.groups;for(let Ot=0,Ht=At.length;Ot<Ht;Ot++){let Lt=At[Ot],dn=vt[Lt.materialIndex];dn&&dn.visible&&x.push(E,dt,dn,le,Kt.z,Lt)}}else vt.visible&&x.push(E,dt,vt,le,Kt.z,null)}}let We=E.children;for(let dt=0,vt=We.length;dt<vt;dt++)Ba(We[dt],$,le,ae)}function rc(E,$,le,ae){let J=E.opaque,We=E.transmissive,dt=E.transparent;g.setupLightsView(le),Qe===!0&&Fe.setGlobalState(R.clippingPlanes,le),ae&&Je.viewport(I.copy(ae)),J.length>0&&ms(J,$,le),We.length>0&&ms(We,$,le),dt.length>0&&ms(dt,$,le),Je.buffers.depth.setTest(!0),Je.buffers.depth.setMask(!0),Je.buffers.color.setMask(!0),Je.setPolygonOffset(!1)}function ac(E,$,le,ae){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ae.id]===void 0&&(g.state.transmissionRenderTarget[ae.id]=new Mi(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Qi:ir,minFilter:na,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tn.workingColorSpace}));let We=g.state.transmissionRenderTarget[ae.id],dt=ae.viewport||I;We.setSize(dt.z,dt.w);let vt=R.getRenderTarget();R.setRenderTarget(We),R.getClearColor(pe),Ie=R.getClearAlpha(),Ie<1&&R.setClearColor(16777215,.5),R.clear(),Le&&st.render(le);let At=R.toneMapping;R.toneMapping=wr;let Ot=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),g.setupLightsView(ae),Qe===!0&&Fe.setGlobalState(R.clippingPlanes,ae),ms(E,le,ae),P.updateMultisampleRenderTarget(We),P.updateRenderTargetMipmap(We),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Lt=0,dn=$.length;Lt<dn;Lt++){let Cn=$[Lt],gi=Cn.object,ni=Cn.geometry,_n=Cn.material,kt=Cn.group;if(_n.side===Ci&&gi.layers.test(ae.layers)){let Nn=_n.side;_n.side=zi,_n.needsUpdate=!0,rr(gi,le,ae,ni,_n,kt),_n.side=Nn,_n.needsUpdate=!0,Ht=!0}}Ht===!0&&(P.updateMultisampleRenderTarget(We),P.updateRenderTargetMipmap(We))}R.setRenderTarget(vt),R.setClearColor(pe,Ie),Ot!==void 0&&(ae.viewport=Ot),R.toneMapping=At}function ms(E,$,le){let ae=$.isScene===!0?$.overrideMaterial:null;for(let J=0,We=E.length;J<We;J++){let dt=E[J],vt=dt.object,At=dt.geometry,Ot=ae===null?dt.material:ae,Ht=dt.group;vt.layers.test(le.layers)&&rr(vt,$,le,At,Ot,Ht)}}function rr(E,$,le,ae,J,We){E.onBeforeRender(R,$,le,ae,J,We),E.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(R,$,le,ae,E,We),J.transparent===!0&&J.side===Ci&&J.forceSinglePass===!1?(J.side=zi,J.needsUpdate=!0,R.renderBufferDirect(le,$,ae,J,E,We),J.side=Hs,J.needsUpdate=!0,R.renderBufferDirect(le,$,ae,J,E,We),J.side=Ci):R.renderBufferDirect(le,$,ae,J,E,We),E.onAfterRender(R,$,le,ae,J,We)}function zn(E,$,le){$.isScene!==!0&&($=tn);let ae=gt.get(E),J=g.state.lights,We=g.state.shadowsArray,dt=J.state.version,vt=It.getParameters(E,J.state,We,$,le),At=It.getProgramCacheKey(vt),Ot=ae.programs;ae.environment=E.isMeshStandardMaterial?$.environment:null,ae.fog=$.fog,ae.envMap=(E.isMeshStandardMaterial?te:S).get(E.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&E.envMap===null?$.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",rn),Ot=new Map,ae.programs=Ot);let Ht=Ot.get(At);if(Ht!==void 0){if(ae.currentProgram===Ht&&ae.lightsStateVersion===dt)return _t(E,vt),Ht}else vt.uniforms=It.getUniforms(E),E.onBeforeCompile(vt,R),Ht=It.acquireProgram(vt,At),Ot.set(At,Ht),ae.uniforms=vt.uniforms;let Lt=ae.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=Fe.uniform),_t(E,vt),ae.needsLights=ki(E),ae.lightsStateVersion=dt,ae.needsLights&&(Lt.ambientLightColor.value=J.state.ambient,Lt.lightProbe.value=J.state.probe,Lt.directionalLights.value=J.state.directional,Lt.directionalLightShadows.value=J.state.directionalShadow,Lt.spotLights.value=J.state.spot,Lt.spotLightShadows.value=J.state.spotShadow,Lt.rectAreaLights.value=J.state.rectArea,Lt.ltc_1.value=J.state.rectAreaLTC1,Lt.ltc_2.value=J.state.rectAreaLTC2,Lt.pointLights.value=J.state.point,Lt.pointLightShadows.value=J.state.pointShadow,Lt.hemisphereLights.value=J.state.hemi,Lt.directionalShadowMap.value=J.state.directionalShadowMap,Lt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Lt.spotShadowMap.value=J.state.spotShadowMap,Lt.spotLightMatrix.value=J.state.spotLightMatrix,Lt.spotLightMap.value=J.state.spotLightMap,Lt.pointShadowMap.value=J.state.pointShadowMap,Lt.pointShadowMatrix.value=J.state.pointShadowMatrix),ae.currentProgram=Ht,ae.uniformsList=null,Ht}function Qt(E){if(E.uniformsList===null){let $=E.currentProgram.getUniforms();E.uniformsList=Uo.seqWithValue($.seq,E.uniforms)}return E.uniformsList}function _t(E,$){let le=gt.get(E);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function Us(E,$,le,ae,J){$.isScene!==!0&&($=tn),P.resetTextureUnits();let We=$.fog,dt=ae.isMeshStandardMaterial?$.environment:null,vt=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ba,At=(ae.isMeshStandardMaterial?te:S).get(ae.envMap||dt),Ot=ae.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Ht=!!le.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Lt=!!le.morphAttributes.position,dn=!!le.morphAttributes.normal,Cn=!!le.morphAttributes.color,gi=wr;ae.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(gi=R.toneMapping);let ni=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,_n=ni!==void 0?ni.length:0,kt=gt.get(ae),Nn=g.state.lights;if(Qe===!0&&(Ut===!0||E!==A)){let Si=E===A&&ae.id===F;Fe.setState(ae,E,Si)}let yn=!1;ae.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Nn.state.version||kt.outputColorSpace!==vt||J.isBatchedMesh&&kt.batching===!1||!J.isBatchedMesh&&kt.batching===!0||J.isBatchedMesh&&kt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&kt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&kt.instancing===!1||!J.isInstancedMesh&&kt.instancing===!0||J.isSkinnedMesh&&kt.skinning===!1||!J.isSkinnedMesh&&kt.skinning===!0||J.isInstancedMesh&&kt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&kt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&kt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&kt.instancingMorph===!1&&J.morphTexture!==null||kt.envMap!==At||ae.fog===!0&&kt.fog!==We||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Fe.numPlanes||kt.numIntersection!==Fe.numIntersection)||kt.vertexAlphas!==Ot||kt.vertexTangents!==Ht||kt.morphTargets!==Lt||kt.morphNormals!==dn||kt.morphColors!==Cn||kt.toneMapping!==gi||kt.morphTargetsCount!==_n)&&(yn=!0):(yn=!0,kt.__version=ae.version);let gs=kt.currentProgram;yn===!0&&(gs=zn(ae,$,J));let ar=!1,Li=!1,ii=!1,ke=gs.getUniforms(),$n=kt.uniforms;if(Je.useProgram(gs.program)&&(ar=!0,Li=!0,ii=!0),ae.id!==F&&(F=ae.id,Li=!0),ar||A!==E){Je.buffers.depth.getReversed()?(Be.copy(E.projectionMatrix),$0(Be),J0(Be),ke.setValue(N,"projectionMatrix",Be)):ke.setValue(N,"projectionMatrix",E.projectionMatrix),ke.setValue(N,"viewMatrix",E.matrixWorldInverse);let wi=ke.map.cameraPosition;wi!==void 0&&wi.setValue(N,Ft.setFromMatrixPosition(E.matrixWorld)),it.logarithmicDepthBuffer&&ke.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&ke.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),A!==E&&(A=E,Li=!0,ii=!0)}if(J.isSkinnedMesh){ke.setOptional(N,J,"bindMatrix"),ke.setOptional(N,J,"bindMatrixInverse");let Si=J.skeleton;Si&&(Si.boneTexture===null&&Si.computeBoneTexture(),ke.setValue(N,"boneTexture",Si.boneTexture,P))}J.isBatchedMesh&&(ke.setOptional(N,J,"batchingTexture"),ke.setValue(N,"batchingTexture",J._matricesTexture,P),ke.setOptional(N,J,"batchingIdTexture"),ke.setValue(N,"batchingIdTexture",J._indirectTexture,P),ke.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&ke.setValue(N,"batchingColorTexture",J._colorsTexture,P));let ts=le.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&Wt.update(J,le,gs),(Li||kt.receiveShadow!==J.receiveShadow)&&(kt.receiveShadow=J.receiveShadow,ke.setValue(N,"receiveShadow",J.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&($n.envMap.value=At,$n.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&$.environment!==null&&($n.envMapIntensity.value=$.environmentIntensity),Li&&(ke.setValue(N,"toneMappingExposure",R.toneMappingExposure),kt.needsLights&&mi($n,ii),We&&ae.fog===!0&&je.refreshFogUniforms($n,We),je.refreshMaterialUniforms($n,ae,ce,Ge,g.state.transmissionRenderTarget[E.id]),Uo.upload(N,Qt(kt),$n,P)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Uo.upload(N,Qt(kt),$n,P),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&ke.setValue(N,"center",J.center),ke.setValue(N,"modelViewMatrix",J.modelViewMatrix),ke.setValue(N,"normalMatrix",J.normalMatrix),ke.setValue(N,"modelMatrix",J.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Si=ae.uniformsGroups;for(let wi=0,za=Si.length;wi<za;wi++){let Fs=Si[wi];X.update(Fs,gs),X.bind(Fs,gs)}}return gs}function mi(E,$){E.ambientLightColor.needsUpdate=$,E.lightProbe.needsUpdate=$,E.directionalLights.needsUpdate=$,E.directionalLightShadows.needsUpdate=$,E.pointLights.needsUpdate=$,E.pointLightShadows.needsUpdate=$,E.spotLights.needsUpdate=$,E.spotLightShadows.needsUpdate=$,E.rectAreaLights.needsUpdate=$,E.hemisphereLights.needsUpdate=$}function ki(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,$,le){gt.get(E.texture).__webglTexture=$,gt.get(E.depthTexture).__webglTexture=le;let ae=gt.get(E);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=le===void 0,ae.__autoAllocateDepthBuffer||Ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,$){let le=gt.get(E);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(E,$=0,le=0){ee=E,G=$,Z=le;let ae=!0,J=null,We=!1,dt=!1;if(E){let At=gt.get(E);if(At.__useDefaultFramebuffer!==void 0)Je.bindFramebuffer(N.FRAMEBUFFER,null),ae=!1;else if(At.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(At.__hasExternalTextures)P.rebindTextures(E,gt.get(E.texture).__webglTexture,gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Lt=E.depthTexture;if(At.__boundDepthTexture!==Lt){if(Lt!==null&&gt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(dt=!0);let Ht=gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[$])?J=Ht[$][le]:J=Ht[$],We=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?J=gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?J=Ht[le]:J=Ht,I.copy(E.viewport),we.copy(E.scissor),fe=E.scissorTest}else I.copy(Tt).multiplyScalar(ce).floor(),we.copy(on).multiplyScalar(ce).floor(),fe=An;if(Je.bindFramebuffer(N.FRAMEBUFFER,J)&&ae&&Je.drawBuffers(E,J),Je.viewport(I),Je.scissor(we),Je.setScissorTest(fe),We){let At=gt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+$,At.__webglTexture,le)}else if(dt){let At=gt.get(E.texture),Ot=$||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,le||0,Ot)}F=-1},this.readRenderTargetPixels=function(E,$,le,ae,J,We,dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){Je.bindFramebuffer(N.FRAMEBUFFER,vt);try{let At=E.texture,Ot=At.format,Ht=At.type;if(!it.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=E.width-ae&&le>=0&&le<=E.height-J&&N.readPixels($,le,ae,J,cn.convert(Ot),cn.convert(Ht),We)}finally{let At=ee!==null?gt.get(ee).__webglFramebuffer:null;Je.bindFramebuffer(N.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(E,$,le,ae,J,We,dt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){let At=E.texture,Ot=At.format,Ht=At.type;if(!it.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=E.width-ae&&le>=0&&le<=E.height-J){Je.bindFramebuffer(N.FRAMEBUFFER,vt);let Lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Lt),N.bufferData(N.PIXEL_PACK_BUFFER,We.byteLength,N.STREAM_READ),N.readPixels($,le,ae,J,cn.convert(Ot),cn.convert(Ht),0);let dn=ee!==null?gt.get(ee).__webglFramebuffer:null;Je.bindFramebuffer(N.FRAMEBUFFER,dn);let Cn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await K0(N,Cn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,We),N.deleteBuffer(Lt),N.deleteSync(Cn),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,$=null,le=0){E.isTexture!==!0&&(Ia("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1]);let ae=Math.pow(2,-le),J=Math.floor(E.image.width*ae),We=Math.floor(E.image.height*ae),dt=$!==null?$.x:0,vt=$!==null?$.y:0;P.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,le,0,0,dt,vt,J,We),Je.unbindTexture()};let ra=N.createFramebuffer(),Oa=N.createFramebuffer();this.copyTextureToTexture=function(E,$,le=null,ae=null,J=0,We=null){E.isTexture!==!0&&(Ia("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,E=arguments[1],$=arguments[2],We=arguments[3]||0,le=null),We===null&&(J!==0?(Ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),We=J,J=0):We=0);let dt,vt,At,Ot,Ht,Lt,dn,Cn,gi,ni=E.isCompressedTexture?E.mipmaps[We]:E.image;if(le!==null)dt=le.max.x-le.min.x,vt=le.max.y-le.min.y,At=le.isBox3?le.max.z-le.min.z:1,Ot=le.min.x,Ht=le.min.y,Lt=le.isBox3?le.min.z:0;else{let ts=Math.pow(2,-J);dt=Math.floor(ni.width*ts),vt=Math.floor(ni.height*ts),E.isDataArrayTexture?At=ni.depth:E.isData3DTexture?At=Math.floor(ni.depth*ts):At=1,Ot=0,Ht=0,Lt=0}ae!==null?(dn=ae.x,Cn=ae.y,gi=ae.z):(dn=0,Cn=0,gi=0);let _n=cn.convert($.format),kt=cn.convert($.type),Nn;$.isData3DTexture?(P.setTexture3D($,0),Nn=N.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),Nn=N.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),Nn=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);let yn=N.getParameter(N.UNPACK_ROW_LENGTH),gs=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ar=N.getParameter(N.UNPACK_SKIP_PIXELS),Li=N.getParameter(N.UNPACK_SKIP_ROWS),ii=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ni.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ni.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ot),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Lt);let ke=E.isDataArrayTexture||E.isData3DTexture,$n=$.isDataArrayTexture||$.isData3DTexture;if(E.isDepthTexture){let ts=gt.get(E),Si=gt.get($),wi=gt.get(ts.__renderTarget),za=gt.get(Si.__renderTarget);Je.bindFramebuffer(N.READ_FRAMEBUFFER,wi.__webglFramebuffer),Je.bindFramebuffer(N.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let Fs=0;Fs<At;Fs++)ke&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.get(E).__webglTexture,J,Lt+Fs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.get($).__webglTexture,We,gi+Fs)),N.blitFramebuffer(Ot,Ht,dt,vt,dn,Cn,dt,vt,N.DEPTH_BUFFER_BIT,N.NEAREST);Je.bindFramebuffer(N.READ_FRAMEBUFFER,null),Je.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||gt.has(E)){let ts=gt.get(E),Si=gt.get($);Je.bindFramebuffer(N.READ_FRAMEBUFFER,ra),Je.bindFramebuffer(N.DRAW_FRAMEBUFFER,Oa);for(let wi=0;wi<At;wi++)ke?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ts.__webglTexture,J,Lt+wi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ts.__webglTexture,J),$n?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Si.__webglTexture,We,gi+wi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Si.__webglTexture,We),J!==0?N.blitFramebuffer(Ot,Ht,dt,vt,dn,Cn,dt,vt,N.COLOR_BUFFER_BIT,N.NEAREST):$n?N.copyTexSubImage3D(Nn,We,dn,Cn,gi+wi,Ot,Ht,dt,vt):N.copyTexSubImage2D(Nn,We,dn,Cn,Ot,Ht,dt,vt);Je.bindFramebuffer(N.READ_FRAMEBUFFER,null),Je.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else $n?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Nn,We,dn,Cn,gi,dt,vt,At,_n,kt,ni.data):$.isCompressedArrayTexture?N.compressedTexSubImage3D(Nn,We,dn,Cn,gi,dt,vt,At,_n,ni.data):N.texSubImage3D(Nn,We,dn,Cn,gi,dt,vt,At,_n,kt,ni):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,We,dn,Cn,dt,vt,_n,kt,ni.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,We,dn,Cn,ni.width,ni.height,_n,ni.data):N.texSubImage2D(N.TEXTURE_2D,We,dn,Cn,dt,vt,_n,kt,ni);N.pixelStorei(N.UNPACK_ROW_LENGTH,yn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gs),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ar),N.pixelStorei(N.UNPACK_SKIP_ROWS,Li),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ii),We===0&&$.generateMipmaps&&N.generateMipmap(Nn),Je.unbindTexture()},this.copyTextureToTexture3D=function(E,$,le=null,ae=null,J=0){return E.isTexture!==!0&&(Ia("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ae=arguments[1]||null,E=arguments[2],$=arguments[3],J=arguments[4]||0),Ia('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,$,le,ae,J)},this.initRenderTarget=function(E){gt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Je.unbindTexture()},this.resetState=function(){G=0,Z=0,ee=null,Je.reset(),On.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}};var Xh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Es=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Sb=new Ro(-1,1,1,-1,0,1),wp=class extends Xn{constructor(){super(),this.setAttribute("position",new ei([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ei([0,2,0,0,2,0],2))}},wb=new wp,sa=class{constructor(e){this._mesh=new In(wb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Sb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var No=class extends Es{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof hn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tr.clone(e.uniforms),this.material=new hn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new sa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ic=class extends Es{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Zh=class extends Es{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Yh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ze);this._width=n.width,this._height=n.height,t=new Mi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new No(Xh),this.copyPass.material.blending=Vs,this.clock=new Aa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ic!==void 0&&(a instanceof ic?n=!0:a instanceof Zh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kh=class extends Es{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ln}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Ig={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ln(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Bo=class i extends Es{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ze(e.x,e.y):new Ze(256,256),this.clearColor=new ln(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mi(r,a,{type:Qi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let p=new Mi(r,a,{type:Qi});p.texture.name="UnrealBloomPass.h"+m,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new Mi(r,a,{type:Qi});f.texture.name="UnrealBloomPass.v"+m,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Ig;this.highPassUniforms=Tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new Ze(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Xh;this.copyUniforms=Tr.clone(h.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ta,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ln,this.oldClearAlpha=1,this.basic=new wa,this.fsQuad=new sa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new hn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ze(.5,.5)},direction:{value:new Ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new hn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Bo.BlurDirectionX=new Ze(1,0);Bo.BlurDirectionY=new Ze(0,1);var Lg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var $h=class extends Es{constructor(){super();let e=Lg;this.uniforms=Tr.clone(e.uniforms),this.material=new Wl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new sa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tn.getTransfer(this._outputColorSpace)===Fn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ju?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===eh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===th?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ih?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Co&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=K,h=(c,d,v)=>new u(c,d,v),m=Math.PI*2,p=(c,d,v)=>Math.min(v,Math.max(d,c)),f=(c,d,v)=>{let _=p((v-c)/(d-c),0,1);return _*_*(3-2*_)},M=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),T=()=>{let c=0;for(let d=0;d<4;d++)c+=M();return(c-2)*.87},x=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new ln().setRGB(c[0],c[1],c[2],Bi));function g(c,d){c=p(c,0,1)*6;let v=Math.min(5,Math.floor(c));return(d||new ln).copy(x[v]).lerp(x[v+1],c-v)}let k=new ln(1,.97,.92),U=c=>1.47+.15*c,R=1.05,Y={x:0,z:.34};function G(c){let d=[];for(let v=0;v<3;v++){let _=c+v*m/3;d.push([Y.x+R*Math.cos(_),Y.z+R*Math.sin(_)])}return d}function Z(c,d,v,_,C,H){let q=-(c*v+d*_),z=C/H,j=1-z*z*(1-q*q);if(j<0)return null;let se=z*q-Math.sqrt(j);return[z*c+se*v,z*d+se*_]}function ee(c,d){let v=G(c),_=-50,C=0,H=1,q=0,z=!1,j=[];for(let se=0;se<6;se++){let re=null;for(let xe=0;xe<3;xe++){let _e=v[xe],Te=v[(xe+1)%3],Ue=Te[0]-_e[0],ot=Te[1]-_e[1],rt=H*ot-q*Ue;if(Math.abs(rt)<1e-9)continue;let pt=((_e[0]-_)*ot-(_e[1]-C)*Ue)/rt,jt=((_e[0]-_)*q-(_e[1]-C)*H)/rt;if(pt>1e-6&&jt>=0&&jt<=1&&(!re||pt<re.t)){let at=ot,Ye=-Ue,Ve=Math.hypot(at,Ye);at/=Ve,Ye/=Ve;let nt=(_e[0]+Te[0])/2-Y.x,wt=(_e[1]+Te[1])/2-Y.z;at*nt+Ye*wt<0&&(at=-at,Ye=-Ye),re={t:pt,nx:at,nz:Ye,s:jt,k:xe}}}if(!re)return null;if(_+=H*re.t,C+=q*re.t,j.push([_,C,re.s,re.k]),z){let xe=Z(H,q,-re.nx,-re.nz,d,1);if(xe)return{ein:j[0],aus:[_,C],d:xe};let _e=H*re.nx+q*re.nz;H-=2*_e*re.nx,q-=2*_e*re.nz}else{let xe=Z(H,q,re.nx,re.nz,1,d);if(!xe)return null;H=xe[0],q=xe[1],z=!0}}return null}let F=0,A=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let d=ee(c,U(.5));if(!d)continue;let v=Math.atan2(d.d[1],d.d[0]);v>.2&&v<A&&d.ein[2]>.3&&d.ein[2]<.7&&(A=v,F=c)}let I={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},we=c=>p((c-I.geburt[0])/(I.geburt[1]-I.geburt[0]),0,1),fe=I.bruch,pe=I.ideen[1]+8e-4,Ie={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},Q=7,Ge=l?.4:.25,ce=-22,et=[28,45],tt=60,Tt=-18.5,on=-4.6,An=-8.6,Ee=3.6,Qe=1.1,Ut=c=>Ee*(1-.93*f(An,on,c)),Be=ce+.8,Et=Tt-.75,Ft=Et+.3,Kt=2.6,tn=8,Le=1.26,ze=l?1.4:1.9,N=.55,Bt=Ft+Kt+2.45,Ne=c=>Bt+c*Le,it=8.6,Je=1,$t=.35,gt=1.5,P=9.4,S=1,te=P+(Q-1)*S,be=c=>it+(c-3)*Je,De=c=>gt*(c-3)*(c-3)/9,Se=c=>2*gt*(c-3)/(9*Je),It=c=>P+c*S,je=Math.ceil(tt/Ge)+1,Mt=Math.ceil((te+2)/Ge)+1,mn=c=>c/(Q-1),Fe=[];for(let c=0;c<Q;c++)Fe.push(ee(F,U(mn(c))));let lt=Fe[0].ein[0],st=[{s:et[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:et[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];st.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let Wt=new Float32Array(Q),xt=l?te+1.05:te+.15;function Mn(c,d,v){let _=st[c];return d!==_.leit?0:c===st.length-1?1-f(_.unten_s+.6,_.unten_s+3,v):1}let cn=h(),On=h(),X=[0,0,0,0];function ct(c,d,v){let _=d.d[1]/d.d[0],C=d.aus[1],H=d.aus[0],q=be(c),z=It(c),j=2*(H+(q-C)/_)-z,se=Math.max(z-j,.5),re=p((v-j)/se,0,1);return v<=j?(X[0]=C+_*(v-H),X[1]=_):v>=z?(X[0]=q,X[1]=0):(X[0]=C+_*(j-H)+_*(v-j-se*re*re*re*(1-.5*re)),X[1]=_*(1-re*re*(3-2*re))),X[2]=re,X[3]=De(c)*f(j,z+1.5,v),X}function ge(c,d,v,_,C){let H=v[c],q=f(1.5,6,d),z=(H.aus[0]+H.d[0]*d)*(1-q)+d*q,j=ct(c,H,z),se=j[0],re=j[1],xe=j[2],_e=j[3],Te=c===3?0:_e/De(c);_.set(se,-z,_e),C.set(1,re,Se(c)*Te+.42*Math.sin(Math.PI*xe)).normalize();let Ue=c<Q-1?c+1:c-1;j=ct(Ue,v[Ue],z);let ot=Math.max(.012,Math.hypot(j[0]-se,j[3]-_e)/Math.sqrt(1+re*re)*.52),rt=Math.min(ot,$t)*(1+(c===st[0].leit?.78:.55)*Wt[c]*f(P-1.2,P-.2,d)),pt=1-f(.8,1.15,ot/$t);for(let Ye=0;Ye<st.length;Ye++){let Ve=st[Ye],nt=Ye===st.length-1;if(d<Ve.oben_s-7||!nt&&d>Ve.unten_s+6.4)continue;let wt=f(Ve.oben_s-7,Ve.oben_s-.8,d)*(nt?1:1-f(Ve.unten_s+.8,Ve.unten_s+6.4,d)),me=0,Jt=0;for(let Re=0;Re<Q;Re++){let bt=1+1.4*Mn(Ye,Re,d);me+=bt,Re<c&&(Jt+=bt)}let Xt=1+1.4*Mn(Ye,c,d);cn.set(it+((Jt+Xt/2)/me-.5)*Ve.b,-d,-.06),_.lerp(cn,wt),On.set(1,0,0),C.lerp(On,wt).normalize(),rt+=(Xt/me*Ve.b/2*1.02-rt)*wt,pt=Math.max(pt,wt)}let jt=st[1].unten_s+.8,at=p((d-jt)/(tt-.15-jt),0,1);return at>0&&(_.x+=(it-_.x)*at,_.z*=1-at,rt=Math.max(.012,rt*(1-at)*(1+1.8*at))),[rt,pt]}let Pe=new Float32Array(je*Q*4),ut=new Float32Array(je*Q*4),ht=h(),rn=h(),Gn=Fe;function _i(c,d){Gn=c;for(let v=0;v<Q;v++)for(let _=0;_<d;_++){let C=ge(v,_*Ge,c,ht,rn),H=(v*je+_)*4;Pe[H]=ht.x,Pe[H+1]=ht.y,Pe[H+2]=ht.z,Pe[H+3]=C[0],ut[H]=rn.x,ut[H+1]=rn.y,ut[H+2]=rn.z,ut[H+3]=C[1]}}_i(Fe,je);function Rn(c){let d=new wo(c,je,Q,ds,Ls);return d.minFilter=d.magFilter=Ji,d.needsUpdate=!0,d}let es=Rn(Pe),ps=Rn(ut),Oo=!1;function sc(c,d){let[v,_]=st,C=1-Math.exp(-d*7),H=[f(xt,xt+.6,c)*(1-f(v.unten_s+2,v.unten_s+4,c)),f(v.unten_s+5.15,v.unten_s+5.75,c)*(1-f(_.unten_s+2,_.unten_s+4,c))],q=!1;[v.leit,_.leit].forEach((z,j)=>{let se=Wt[z]+(H[j]-Wt[z])*C;Math.abs(H[j]-se)<.002&&(se=H[j]),se!==Wt[z]&&(Wt[z]=se,q=!0)}),_t.uLeitA.value=Wt[v.leit],_t.uLeitB.value=Wt[_.leit],(q||!Oo)&&(Oo=!0,_i(Gn,je),es.needsUpdate=!0,ps.needsUpdate=!0)}let ti=new Wh({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Ba=window.devicePixelRatio||1,rc=Math.min(Ba,l?1.5:2),ac=Math.min(Ba,l?1:1.25),ms=(function(){let c=[rc];[1.5,1.25,1].forEach(_=>{_<c[c.length-1]-.01&&_>=ac-.01&&c.push(_)});let d=c.map(_=>({pr:_,schein:1,menge:1})),v=c[c.length-1];return d.push({pr:v,schein:.62,menge:1},{pr:v,schein:.62,menge:.55}),d})(),rr=1;ti.setPixelRatio(ms[0].pr),ti.setClearColor(0,1);let zn=new Pl,Qt=new $i(45,1,.05,300),_t={uFront:{value:ce},uZeit:{value:0},uMaus:{value:new Ze(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:x},tC:{value:es},tB:{value:ps},uWelle0:{value:new Bn(0,0,0,-99)},uWelle1:{value:new Bn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Bn(0,22,0,0)},uStrahlL:{value:new Bn(0,0,0,0)},uRingL:{value:new Bn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Us=(c,d)=>{let v={};return c.forEach(_=>{v[_]=_t[_]}),Object.assign(v,d||{})},mi={blending:ta,depthWrite:!1,depthTest:!1,transparent:!0},ki=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,ra=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Oa=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,E=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,$=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${je}.0; const float NB = ${Q}.0; const float DS = ${Ge.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${st[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${st[1].leit}.0))) * uLeitB) * smoothstep(${(P-1.2).toFixed(2)}, ${(P-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(P-1.2).toFixed(2)}, ${(P-.2).toFixed(2)}, s); }`;(function(){let c=Q*je*2,d=new Float32Array(c),v=new Float32Array(c),_=new Float32Array(c),C=[];for(let at=0,Ye=0;at<Q;at++)for(let Ve=0;Ve<je;Ve++)for(let nt=0;nt<2;nt++,Ye++)d[Ye]=Ve*Ge,v[Ye]=nt?1:-1,_[Ye]=at;for(let at=0;at<Q;at++)for(let Ye=0;Ye<je-1;Ye++){let Ve=(at*je+Ye)*2;C.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2)}let H=new Xn;H.setAttribute("position",new Yt(new Float32Array(c*3),3)),H.setAttribute("aS",new Yt(d,1)),H.setAttribute("aU",new Yt(v,1)),H.setAttribute("aI",new Yt(_,1)),H.setIndex(C);let q=new In(H,new hn(Object.assign({side:Ci,uniforms:Us(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:ki+ra+$+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:ki+`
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
          gl_FragColor = vec4(c, 1.0); }`},mi)));q.frustumCulled=!1,q.renderOrder=3,zn.add(q),_t.bandHell=q.material.uniforms.uHell;let z=l?900:2600,j=z*2,se=new Float32Array(j),re=new Float32Array(j),xe=new Float32Array(j),_e=new Float32Array(j),Te=new Float32Array(j),Ue=new Float32Array(j);for(let at=0;at<z;at++){let Ye=Math.floor(M()*Q),Ve=M()*tt,nt=(M()*2-1)*.95,wt=1.6+M()*3.4,me=M()*100;for(let Jt=0;Jt<2;Jt++){let Xt=at*2+Jt;se[Xt]=Ye,re[Xt]=Ve,xe[Xt]=nt,_e[Xt]=wt,Te[Xt]=me,Ue[Xt]=Jt}}let ot=new Xn;ot.setAttribute("position",new Yt(new Float32Array(j*3),3)),[["aI",se],["aS0",re],["aU",xe],["aV",_e],["aK",Te],["aEnde",Ue]].forEach(at=>ot.setAttribute(at[0],new Yt(at[1],1)));let rt=at=>new hn(Object.assign({uniforms:Us(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:ki+ra+$+Oa+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${tt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${at?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:at?E+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},mi)),pt=new Sr(ot,rt(!1)),jt=new Qr(ot,rt(!0));pt.frustumCulled=jt.frustumCulled=!1,pt.renderOrder=jt.renderOrder=4,zn.add(pt,jt),_t.flussGroesse=jt.material.uniforms.uGroesse})();let le=(function(){let c=l?240:420,d=c*2,v=new Float32Array(d),_=new Float32Array(d),C=[],H=Ft-.3,q=lt+.02;for(let re=0;re<c;re++)for(let xe=0;xe<2;xe++)v[re*2+xe]=H+(q-H)*re/(c-1),_[re*2+xe]=xe?1:-1;for(let re=0;re<c-1;re++){let xe=re*2;C.push(xe,xe+1,xe+2,xe+1,xe+3,xe+2)}let z=new Xn;z.setAttribute("position",new Yt(new Float32Array(d*3),3)),z.setAttribute("aS",new Yt(v,1)),z.setAttribute("aSeite",new Yt(_,1)),z.setIndex(C);let j=[];for(let re=0;re<tn;re++)j.push(new Bn(99,0,99,0));let se=new In(z,new hn(Object.assign({side:Ci,uniforms:Us(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:j}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:ki+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${tn}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${tn}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(Ft-.06).toFixed(3)}, ${(Ft+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},mi)));return se.frustumCulled=!1,se.renderOrder=6,se.visible=!1,zn.add(se),se})(),ae=.46,J=h(1,0,0),We=h(0,Math.sin(ae),-Math.cos(ae)),dt=h(0,Math.cos(ae),Math.sin(ae)),vt=l?.7:1.02,At=.085,Ot=new In(new fs(2*vt+1.8,2*vt+1.8),new hn(Object.assign({side:Ci,uniforms:{uZeit:_t.uZeit,uR:{value:vt},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:vt+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ki+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},mi)));Ot.rotation.x=-Math.PI/2+ae,Ot.renderOrder=5,Ot.frustumCulled=!1,Ot.visible=!1,zn.add(Ot);let Ht=new In(new fs(1,1),new hn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},mi)));Ht.renderOrder=11,Ht.frustumCulled=!1,Ht.visible=!1,zn.add(Ht);let Lt=new In(new fs(16,16),new hn(Object.assign({side:Ci,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},mi)));Lt.rotation.x=-Math.PI/2+ae,Lt.renderOrder=8,Lt.frustumCulled=!1,Lt.visible=!1,zn.add(Lt);let dn=Ie.linie.map((c,d)=>({text:c,j:d,seite:d%2?-1:1,p:[h(),h(),h(),h()],z:new Bn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Cn=(function(){let c=l?56:90,d=tn*c*2,v=new Float32Array(d),_=new Float32Array(d),C=new Float32Array(d),H=[];for(let se=0,re=0;se<tn;se++)for(let xe=0;xe<c;xe++)for(let _e=0;_e<2;_e++,re++)v[re]=se,_[re]=xe/(c-1),C[re]=_e?1:-1;for(let se=0;se<tn;se++)for(let re=0;re<c-1;re++){let xe=(se*c+re)*2;H.push(xe,xe+1,xe+2,xe+1,xe+3,xe+2)}let q=new Xn;q.setAttribute("position",new Yt(new Float32Array(d*3),3)),q.setAttribute("aJ",new Yt(v,1)),q.setAttribute("aT",new Yt(_,1)),q.setAttribute("aSeite",new Yt(C,1)),q.setIndex(H);let z=se=>dn.map(re=>re.p[se]),j=new In(q,new hn(Object.assign({side:Ci,uniforms:Us(["uFront","uZeit"],{uP0:{value:z(0)},uP1:{value:z(1)},uP2:{value:z(2)},uP3:{value:z(3)},uZ:{value:dn.map(se=>se.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${tn}]; uniform vec3 uP1[${tn}]; uniform vec3 uP2[${tn}]; uniform vec3 uP3[${tn}]; uniform vec4 uZ[${tn}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:ki+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},mi)));return j.frustumCulled=!1,j.renderOrder=6,j.visible=!1,zn.add(j),j})();function gi(c,d,v){let _=1-d,[C,H,q,z]=c.p;return v.set(_*_*_*C.x+3*_*_*d*H.x+3*_*d*d*q.x+d*d*d*z.x,_*_*_*C.y+3*_*_*d*H.y+3*_*d*d*q.y+d*d*d*z.y,_*_*_*C.z+3*_*_*d*H.z+3*_*d*d*q.z+d*d*d*z.z)}function ni(c){dn.forEach(function(d,v){let _=Ne(v),C=(c?.98:1.5)+(c?.1:.2)*(v*7%3)/2,H=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][v]*(c?.45:1),q=(c?1.75:2.05)+.14*(v*5%3),[z,j,se,re]=d.p;re.set(0,-(_-N),0),z.set(d.seite*C,re.y+q,H),j.set(z.x*.42,z.y-.22,z.z*.42),se.copy(re),se.y+=.95})}let _n=Qh();_n.visible=!1;let kt=l?8:16,Nn=14,yn=(function(){let c=kt*(Nn+1)*2,d=new Float32Array(c*3),v=new Float32Array(c*3),_=new Float32Array(c),C=new Float32Array(c),H=new Float32Array(c),q=new Float32Array(c),z=[];for(let xe=0;xe<kt;xe++)for(let _e=0;_e<=Nn;_e++)for(let Te=0;Te<2;Te++){let Ue=(xe*(Nn+1)+_e)*2+Te;_[Ue]=Te?1:-1,C[Ue]=_e/Nn}for(let xe=0;xe<kt;xe++)for(let _e=0;_e<Nn;_e++){let Te=(xe*(Nn+1)+_e)*2;z.push(Te,Te+1,Te+2,Te+1,Te+3,Te+2)}let j=new Xn;j.setAttribute("position",new Yt(d,3).setUsage(Ds)),j.setAttribute("aTan",new Yt(v,3).setUsage(Ds)),j.setAttribute("aSeite",new Yt(_,1)),j.setAttribute("aK",new Yt(C,1)),j.setAttribute("aA",new Yt(H,1).setUsage(Ds)),j.setAttribute("aB",new Yt(q,1).setUsage(Ds)),j.setIndex(z);let se=new In(j,new hn(Object.assign({side:Ci,uniforms:Us(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},mi)));se.frustumCulled=!1,se.renderOrder=7,se.visible=!1,zn.add(se);let re=[];for(let xe=kt-1;xe>=0;xe--)re.push(xe);return{m:se,g:j,pos:d,tan:v,aa:H,bb:q,frei:re}})();function gs(){return yn.frei.length?yn.frei.pop():-1}function ar(c){c.schweif>=0&&(yn.frei.push(c.schweif),c.schweif=-1)}let Li=[-1,-.9,1.5,1.6],ii=l?88:156,ke=[],$n=new Xn,ts=new Float32Array(ii*6),Si=new Float32Array(ii*2),wi=new Float32Array(ii*2),za=new Float32Array(ii*2),Fs=new Float32Array(ii*2);(function(){let c=Ie.ideen,d=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],v=[.24,.36,.48,.9],_=0,C=0;for(let q=0;q<ii;q++){let z=(q+M()*.8)/ii,j=!1,se=z<.55?.26+.58*z/.55:.84+.145*(z-.55)/.45,re,xe,_e;if(j)re=d[q][0],xe=d[q][1],_e=d[q][2];else{let Jt=M()*m,Xt=(.55+.45*M())*(.85+.75*se);re=Math.cos(Jt)*Xt*(l?1:1.3),xe=Math.sin(Jt)*Xt*(l?1.5:1),xe<.12&&(xe=.12+(.12-xe)*.7),_e=T()*1}let Te=se-.25*M()*M(),Ue=M()*m,ot=Math.acos(M()*2-1),rt=(l?1.3:1.75)+Math.pow(M(),.8)*(l?1.25:2.15),pt=h(Math.sin(ot)*Math.cos(Ue)*rt*(l?.85:1.25),Math.cos(ot)*rt,Math.sin(ot)*Math.sin(Ue)*rt);pt.y<0?pt.y*=.4:l&&(pt.y*=1.4);let jt="",at=se>.84?.1+.04*M():.14+.04*M(),Ye=M()*100,Ve=M(),nt=Math.pow(M(),2.6),wt=.62+.45*Ve+1*nt,me=.42+1.9*nt;ke.push({g:se,auf:Math.max(0,se-Te),reise:at,ab:h(re,xe,_e),heim:h(),weit:pt,k:Ye,gr:wt,hell:me,text:jt,versteckt:!j,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),za[q*2+1]=1}ke.forEach(function(q){let z=q.k*.6180339%1;q.geb=p(Math.min(.74*z,.06+1.5*(q.g-q.reise)-.1),0,.74)}),$n.setAttribute("position",new Yt(ts,3).setUsage(Ds)),$n.setAttribute("aA",new Yt(Si,1).setUsage(Ds)),$n.setAttribute("aG",new Yt(wi,1)),$n.setAttribute("aEnde",new Yt(za,1)),$n.setAttribute("aS",new Yt(Fs,1).setUsage(Ds));for(let q=0;q<ii;q++)wi[q*2]=wi[q*2+1]=ke[q].gr;let H=new Float32Array(ii*2);for(let q=0;q<ii;q++)H[q*2]=H[q*2+1]=ke[q].k;$n.setAttribute("aK",new Yt(H,1))})();let Jh=(function(){let c=_=>new hn(Object.assign({uniforms:Us(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:ki+ra+Oa+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${_?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${_?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:_?E+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},mi)),d=new Qr($n,c(!0)),v=new Sr($n,c(!1));return d.frustumCulled=v.frustumCulled=!1,d.renderOrder=v.renderOrder=7,zn.add(d,v),_t.ideenGroesse=d.material.uniforms.uGroesse,{punkte:d,striche:v}})(),ka=(function(){let c=l?3200:8200,d=new Float32Array(c*3),v=new Float32Array(c),_=new Float32Array(c),C=new Float32Array(c);for(let re=0;re<c;re++){let xe=ce-12+M()*(tt-ce+26),_e=xe<3,Te=(_e?5.2:5)+Math.pow(M(),.65)*17,Ue=M()*m;_e&&Math.sin(Ue)*Te>1.2&&(Ue=-Ue),d.set([Math.cos(Ue)*Te+it*f(1,9,xe),-xe,Math.sin(Ue)*Te],re*3),v[re]=M()*100,_[re]=(.2+M()*.42)*(1+1.6*f(0,tt,xe)),C[re]=xe<0?0:f(0,20,xe)*(M()<.55?1:0)}let H=new Xn;H.setAttribute("position",new Yt(d,3)),H.setAttribute("aK",new Yt(v,1)),H.setAttribute("aH",new Yt(_,1)),H.setAttribute("aF",new Yt(C,1));let q={value:1},z=()=>{let re=new Qr(H,new hn(Object.assign({uniforms:Us(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:q,uDa:{value:1}}),vertexShader:ki+ra+Oa+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:E+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},mi)));return re.frustumCulled=!1,re.renderOrder=1,zn.add(re),re},j=z(),se=z();return se.visible=!1,_t.leereGroesse=q,{a:j,b:se}})(),zo=(function(){let c=l?1300:3400,d=l?8:20,v=l?260:620,_=c+d+v,C=new Float32Array(_*3),H=new Float32Array(_),q=new Float32Array(_),z=new Float32Array(_);for(let Te=0;Te<c;Te++){let Ue=M()<.2,ot=Ue?ce-5+M()*(Ft+5-ce+5):ce-3+M()*(lt+.5-ce+3),rt=Ue?3.8+M()*5.4:.3+3.3*M(),pt=M()*m,jt=Math.cos(pt)*rt,at=Math.sin(pt)*rt;at>.8&&Math.abs(jt)<2.4&&(at=-at),C.set([jt,-ot,at],Te*3),H[Te]=M()*100,q[Te]=.35+.9*Math.pow(M(),2.2)}{let Te=(ot,rt)=>{let pt=Math.sin(ot*12.9898+rt*78.233)*43758.5453;return pt-Math.floor(pt)},Ue=(Be+Et)/2;for(let ot=0;ot<d;ot++){let rt=c+ot,pt=Te(ot,1)*2-1,jt=Te(ot,2)*m,at=Math.sqrt(1-pt*pt),Ye=4.3+1.2*Te(ot,3),Ve=at*Math.cos(jt),nt=at*Math.sin(jt)*.8,wt=pt;wt>.55&&(wt=-wt),C.set([Ve*Ye,-Ue+nt*Ye,wt*Ye],rt*3),H[rt]=Te(ot,4)*100,q[rt]=4+3*Te(ot,5)}for(let ot=0;ot<v;ot++){let rt=c+d+ot,pt=Te(ot,6)*m,jt=(Te(ot,7)<.7?.17:.5)*Math.sqrt(Te(ot,8)),at=Ft+.2+Te(ot,9)*(lt+.1-Ft-.2);C.set([Math.cos(pt)*jt,-at,Math.sin(pt)*jt],rt*3),H[rt]=Te(ot,10)*100,q[rt]=1,z[rt]=1}}let j=new Xn;j.setAttribute("position",new Yt(C,3)),j.setAttribute("aK",new Yt(H,1)),j.setAttribute("aH",new Yt(q,1)),j.setAttribute("aT",new Yt(z,1));let se={value:1},re=()=>{let Te=new Qr(j,new hn(Object.assign({uniforms:Us(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:se,uHell:{value:1}}),vertexShader:ki+ra+Oa+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(ae).toFixed(4)}, ${Math.sin(ae).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:E+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},mi)));return Te.frustumCulled=!1,Te.renderOrder=2,zn.add(Te),Te},xe=re(),_e=re();return _e.visible=!1,_t.staubGroesse=se,{a:xe,b:_e}})(),Ha=new In(new Gl(150,40,20),new hn({side:zi,depthWrite:!1,depthTest:!1,blending:ta,transparent:!0,uniforms:Us(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ki+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));Ha.renderOrder=0,Ha.frustumCulled=!1,zn.add(Ha);function Qh(){let c=new In(new fs(1,1),new hn(Object.assign({uniforms:{uZeit:_t.uZeit,uSp:_t.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Ze(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:ki+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},mi)));return c.frustumCulled=!1,c.renderOrder=9,zn.add(c),c}function jh(c,d,v,_,C){let H=c.material.uniforms,q=2*(_*3.2+36);H.uKern.value=v,H.uHof.value=_,H.uPx.value=q,c.position.copy(d),c.scale.setScalar(q*C)}let Va=Qh(),oc=Qh(),Ep=h(it,-tt,0),Ar=1,Ga=new tr;Ga.position.set(Y.z,-Y.x,0);let Wa=G(F).map(c=>new Ze(c[1]-Y.z,-(c[0]-Y.x))),Tp=(function(){let c=new To(Wa),d=new Vl(c,{depth:2*Ar-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return d.translate(0,0,-Ar+.07),d.computeVertexNormals(),d})(),Ap=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,ef=new Mi(4,4,{type:Qi,depthBuffer:!1}),aa=new hn({transparent:!0,depthWrite:!1,depthTest:!1,side:Hs,uniforms:{tHinter:{value:ef.texture},uAufl:{value:new Ze(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new K},uZeit:_t.uZeit,uSp:_t.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:ki+Ap+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Rp=new hn(Object.assign({side:zi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Ap+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},mi)),ko=new In(Tp,aa),tf=new In(Tp,Rp);ko.renderOrder=12,tf.renderOrder=8;let Ho=(function(){let c=[],d=[],v=[];for(let z=0;z<3;z++){let j=Wa[z],se=Wa[(z+1)%3];v.push([j.x,j.y,Ar,se.x,se.y,Ar])}for(let z=0;z<3;z++){let j=Wa[z];v.push([j.x,j.y,Ar,j.x,j.y,-Ar])}for(let z=0;z<3;z++){let j=Wa[z],se=Wa[(z+1)%3];v.push([j.x,j.y,-Ar,se.x,se.y,-Ar])}let _=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],C=[.18,.36,.54,.7,.7,.7,.82,.91,1];v.forEach((z,j)=>{let se=j<3?_[j]:j<6?.54:[.7,.8,.9][j-6],re=j<3?C[j]:j<6?.7:[.8,.9,1][j-6];c.push(...z),d.push(se,re)});let H=new Xn;H.setAttribute("position",new ei(c,3)),H.setAttribute("aL",new ei(d,1));let q=new Sr(H,new hn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},mi)));return q.renderOrder=13,q})();Ga.add(tf,ko,Ho),zn.add(Ga);let qa=new Xn,nf=new Float32Array((Q+1)*2*3),sf=new Float32Array((Q+1)*2*3),rf=new Float32Array((Q+1)*2),lc=new ln;{let c=[];for(let d=0;d<Q;d++){let v=d*2;c.push(v,v+1,v+2,v+1,v+3,v+2)}qa.setIndex(c);for(let d=0;d<=Q;d++)g((d-.5)/(Q-1),lc).lerp(k,.35),sf.set([1,.97,.92],d*6),sf.set([lc.r,lc.g,lc.b],d*6+3),rf[d*2]=0,rf[d*2+1]=1}qa.setAttribute("position",new Yt(nf,3).setUsage(Ds)),qa.setAttribute("color",new Yt(sf,3)),qa.setAttribute("aD",new Yt(rf,1));let Vo=new In(qa,new hn(Object.assign({side:Ci,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:_t.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},mi)));Vo.frustumCulled=!1,Vo.renderOrder=10,zn.add(Vo);function Cp(c){for(let v=0;v<=Q;v++){let _=c[Math.min(v,Q-1)],C=c[Math.max(v-1,0)],H=(v/Q-.5)*2*.07;nf.set([_.ein[1]+H,-_.ein[0],0],v*6);let q=(_.aus[1]+C.aus[1])/2,z=-(_.aus[0]+C.aus[0])/2,j=v===0?_.aus[1]-(c[1].aus[1]-_.aus[1])*.5:v===Q?C.aus[1]+(C.aus[1]-c[Q-2].aus[1])*.5:q,se=v===0?-_.aus[0]+(c[1].aus[0]-_.aus[0])*.5:v===Q?-C.aus[0]-(C.aus[0]-c[Q-2].aus[0])*.5:z;nf.set([j,se,0],v*6+3)}qa.attributes.position.needsUpdate=!0}Cp(Fe),aa.uniforms.uEin.value.set(Fe[0].ein[1],-Fe[0].ein[0],0);let Rr=h((Fe[0].aus[1]+Fe[Q-1].aus[1])/2,-(Fe[0].aus[0]+Fe[Q-1].aus[0])/2,0),or=new In(new fs(15,15),new hn(Object.assign({uniforms:{uZeit:_t.uZeit,uSp:_t.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:ki+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},mi)));or.position.copy(Rr),or.frustumCulled=!1,or.renderOrder=14,zn.add(or);let Gs=new In(new fs(56,56),new hn(Object.assign({side:Ci,uniforms:{uSp:_t.uSp,uZeit:_t.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ki+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},mi)));Gs.position.copy(Rr),Gs.frustumCulled=!1,Gs.renderOrder=14,zn.add(Gs);let Pp=[ko,or,Gs];function Dg(c){let d=[];for(let v=0;v<Q;v++)d.push(ee(c,U(mn(v)))||Fe[v]);_i(d,Mt),es.needsUpdate=!0,ps.needsUpdate=!0,Cp(d)}let Ug=new Xl,cc=null;function Fg(){return cc||(cc=new Promise(function(c){try{let d=navigator.userAgent,v=/^((?!chrome|android).)*safari/i.test(d),_=v?+(d.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||v&&_<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(C){let H=document.createElement("canvas");H.width=1,H.height=2;let q=H.getContext("2d");q.drawImage(C,0,0);let z=q.getImageData(0,0,1,1).data;c(z[2]>200&&z[0]<50)},function(){c(!1)})}catch{c(!1)}}),cc)}function uc(c,d){let v=new Oi;v.colorSpace=Bi,v.anisotropy=4;let _=function(){let q=function(){try{ti.initTexture(v)}catch{}};window.requestIdleCallback?requestIdleCallback(q,{timeout:1500}):setTimeout(q,60)},C=function(){Ug.load(c,function(q){v.image=q.image,v.flipY=!0,v.needsUpdate=!0,_()})},H=function(){Fg().then(function(q){if(!q){C();return}fetch(c).then(function(z){if(!z.ok)throw new Error(z.status);return z.blob()}).then(function(z){return createImageBitmap(z,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(z){v.image=z,v.flipY=!1,v.needsUpdate=!0,_()}).catch(C)})};return d>0?setTimeout(H,d):H(),v}let hc=new wo(new Uint8Array([6,7,10,255]),1,1);hc.needsUpdate=!0,st.forEach(function(c){let d=new tr;d.position.set(it,-c.s,0),zn.add(d);let v=new In(new fs(c.b,c.h),new hn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Wu,blendSrc:qu,blendDst:yo,uniforms:{uBild:{value:hc},uBild2:{value:hc},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:_t.uZeit,uSp:_t.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ki+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));v.renderOrder=15,v.frustumCulled=!1;let _=new In(new fs(c.b+5,c.h+5),new hn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Ze(c.b/(c.b+5),c.h/(c.h+5))},uZeit:_t.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},mi)));_.position.z=-.08,_.renderOrder=2,_.frustumCulled=!1,d.add(_,v);let C=new In(Gs.geometry,Gs.material.clone());C.position.z=-.12,C.renderOrder=14,C.frustumCulled=!1,C.visible=!1,d.add(C),c.ring=C,c.moment=-99,c.gruppe=d,c.flaeche=v.material.uniforms,c.schein=_.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let af=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),Cr=[],fc=0,dc=0,Ng=uc(af[0]);st[0].flaeche.uBild.value=Ng;let Bg=uc("/assets/img/ref-golf-film.webp");st[1].flaeche.uBild.value=Bg;let ns=null,Go=null;function Og(){ns||(ns=document.createElement("video"),ns.muted=!0,ns.loop=!0,ns.playsInline=!0,ns.setAttribute("playsinline",""),ns.preload="auto",ns.src="/assets/img/ref-golf-film.mp4",ns.addEventListener("playing",function(){Go||(Go=new Ll(ns),Go.colorSpace=Bi,st[1].flaeche.uBild2.value=Go)}))}let zg=new Mi(4,4,{type:Qi,samples:l?0:4}),oa=new Yh(ti,zg);oa.addPass(new Kh(zn,Qt));let vs=new Bo(new Ze(256,256),.5,.6,.78);oa.addPass(vs),(function(){let c=[1.36,2.45,3.53,4.6,5.7];vs.separableBlurMaterials.forEach(d=>d.dispose()),vs.separableBlurMaterials=c.map(function(d){let v=Math.ceil(d*3)+1,_=vs.getSeperableBlurMaterial(v),C=[];for(let H=0;H<v;H++)C.push(Math.exp(-.5*H*H/(d*d)));return _.uniforms.gaussianCoefficients.value=C,_}),vs.threshold=.6,vs.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=vs.compositeMaterial;vs.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Ze(1,1))};let d=(C,H)=>`bik(blurTexture${C}, vUv, uTexel[${H}])`,v=C=>`texture2D(blurTexture${C}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${v(1)} + bloomFactors[1] * ${l?v(2):d(2,1)} + bloomFactors[2] * ${d(3,2)}
        + bloomFactors[3] * ${d(4,3)} + bloomFactors[4] * ${d(5,4)}); }`,c.needsUpdate=!0;let _=vs.setSize.bind(vs);vs.setSize=function(C,H){_(Math.max(8,Math.round(C*rr)),Math.max(8,Math.round(H*rr))),vs.renderTargetsVertical.forEach((q,z)=>{c.uniforms.uTexel.value[z].set(1/q.width,1/q.height)})}})(),ti.toneMapping=Co,ti.toneMappingExposure=1,oa.addPass(new $h);let of=new No({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});oa.addPass(of);function kg(c){let d=c==="p",v=d?4:8,_=null,C,H,q,z,j,se,re,xe,_e,Te,Ue,ot=[],rt=!1,pt=!1,jt=!1,at=0,Ye=0;try{rt=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ve=d?.8:.5,nt=()=>rt||jt?0:Ve*(1-.8*at)*(1-.85*Ye),wt=Ce=>440*Math.pow(2,(Ce-69)/12),me=0,Jt=0,Xt=0,Re=0,bt=0,Ct=0,bn=0,kn=0,pn=0;function Zn(Ce,ve){let O=Math.floor(_.sampleRate*Ce),qe=_.createBuffer(2,O,_.sampleRate);for(let Gt=0;Gt<2;Gt++){let zt=qe.getChannelData(Gt);for(let En=0;En<O;En++)zt[En]=(Math.random()*2-1)*(ve?Math.pow(1-En/O,ve):1)}return qe}let Ln={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Jn=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],ss=["F","C","Dm","Bb"],sn={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},ys=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Js=60/76/4,oi=0,Ts=0,Qn="Dm",Qs=!0,qt=0,pr=0,Dn=0,Gi=[],Pn=[38,45,50,52,57,62,64,69],an=[38,45,50,54,57,62,64,69],Yn=[38,45,50,54,57,62,66,69],ne=[33,45,52,57,61,64,69,73],Oe=[Yn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],ne],mt=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],ue=0,St=0,Kn=0,Dt=2.5,si=-1,vi=0,li=0,xi=0,Ri=0,ci=0,pi=0,Sn=d?Ln.Dm.pad:Pn;function en(){let Ce=window.AudioContext||window.webkitAudioContext;if(!Ce)return!1;_=(function(){try{return new Ce(l?{latencyHint:"playback"}:{})}catch{return new Ce}})(),C=_.createGain(),C.gain.value=0;let ve=_.createDynamicsCompressor();ve.threshold.value=-16,ve.ratio.value=4,ve.attack.value=.01,ve.release.value=.3,q=_.createAnalyser(),q.fftSize=1024,C.connect(ve),ve.connect(q),q.connect(_.destination),H=_.createConvolver(),H.buffer=Zn(4.2,2.4);let O=_.createGain();O.gain.value=.55,H.connect(O),O.connect(C),j=_.createBiquadFilter(),j.type="lowpass",j.frequency.value=220,j.Q.value=.4,j.connect(C),j.connect(H),z=_.createGain(),z.gain.value=1,z.connect(j),se=_.createOscillator(),se.frequency.value=5,re=_.createGain(),re.gain.value=0,se.connect(re),re.connect(z.gain),se.start();for(let zt=0;zt<v;zt++){let En=_.createGain();En.gain.value=0,En.connect(z);let ui=[-6,7].map(function(Hi){let oe=_.createOscillator();return oe.type="sawtooth",oe.frequency.value=wt(Sn[zt]),oe.detune.value=Hi+(zt-v/2)*1.3,oe.connect(En),oe.start(),oe}),Fi=_.createOscillator(),xn=_.createGain();Fi.frequency.value=.05+zt*.021,xn.gain.value=.008,Fi.connect(xn),xn.connect(En.gain),Fi.start(),ot.push({g:En,os:ui})}Ue=Zn(2,0);let qe=_.createBufferSource();qe.buffer=Ue,qe.loop=!0,_e=_.createBiquadFilter(),_e.type="bandpass",_e.frequency.value=500,_e.Q.value=.7,xe=_.createGain(),xe.gain.value=0,qe.connect(_e),_e.connect(xe),xe.connect(C),xe.connect(H);let Gt=_.createBiquadFilter();return Gt.type="highpass",Gt.frequency.value=4200,Te=_.createGain(),Te.gain.value=0,qe.connect(Gt),Gt.connect(Te),Te.connect(C),Te.connect(H),qe.start(),!0}function Zt(Ce,ve,O){Sn=Ce,ot.forEach((qe,Gt)=>qe.os.forEach(zt=>zt.frequency.setTargetAtTime(wt(Ce[Gt]),O,ve)))}function he(Ce,ve,O){ot.forEach((qe,Gt)=>qe.g.gain.setTargetAtTime(Ce[Gt]||0,O,ve))}function de(Ce,ve,O,qe,Gt,zt,En){if(!pt||rt||!(ve>0))return;let ui=Math.max(_.currentTime,O||0),Fi=wt(Ce),xn=qe||1.6,Hi=Gt||.006,oe=_.createGain();oe.gain.setValueAtTime(1e-4,ui),oe.gain.exponentialRampToValueAtTime(ve,ui+Hi),oe.gain.exponentialRampToValueAtTime(1e-4,ui+Hi+xn);let Nt=_.createBiquadFilter();Nt.type="lowpass",Nt.frequency.value=Math.min(9e3,Fi*(zt||4)),Nt.Q.value=.3,Nt.connect(oe);let Hn=_.createOscillator();Hn.type=En||"triangle",Hn.frequency.value=Fi,Hn.connect(Nt);let ls=_.createOscillator(),Xi=_.createGain();ls.type="sine",ls.frequency.value=Fi*2,Xi.gain.value=.16,ls.connect(Xi),Xi.connect(Nt);let cl=oe;if(_.createStereoPanner){let hl=_.createStereoPanner();hl.pan.value=Math.random()-.5,oe.connect(hl),cl=hl}let ul=_.createGain();ul.gain.value=.55,cl.connect(ul),ul.connect(C),cl.connect(H),Hn.start(ui),ls.start(ui),Hn.stop(ui+Hi+xn+.1),ls.stop(ui+Hi+xn+.1)}function Me(Ce,ve,O,qe){if(!pt||rt||!(ve>0))return;let Gt=Math.max(_.currentTime,O||0),zt=_.createOscillator(),En=_.createGain();zt.type="sine",zt.frequency.value=wt(Ce),En.gain.setValueAtTime(1e-4,Gt),En.gain.exponentialRampToValueAtTime(ve,Gt+.012),En.gain.exponentialRampToValueAtTime(1e-4,Gt+qe),zt.connect(En),En.connect(C),zt.start(Gt),zt.stop(Gt+qe+.1)}function Ke(Ce,ve,O,qe,Gt,zt,En){if(!pt||rt||!(Ce>0))return;let ui=Math.max(_.currentTime,ve||0),Fi=En||.01,xn=_.createBufferSource(),Hi=_.createBiquadFilter(),oe=_.createGain();xn.buffer=Ue,xn.loop=!0,Hi.type=qe,Hi.frequency.value=Gt,Hi.Q.value=zt||.7,oe.gain.setValueAtTime(1e-4,ui),oe.gain.exponentialRampToValueAtTime(Ce,ui+Fi),oe.gain.exponentialRampToValueAtTime(1e-4,ui+Fi+O),xn.connect(Hi),Hi.connect(oe),oe.connect(C),oe.connect(H),xn.start(ui),xn.stop(ui+Fi+O+.1)}function Pt(){if(rt||!_&&!en())return!1;if(_.state==="suspended"&&_.resume(),!pt){pt=!0,C.gain.setTargetAtTime(nt(),_.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Wn(){return me<=1?"Dm":me===2?"As":me===3?Jn[Xt]:me===4?"Cs":ss[Math.floor(Math.max(0,Dn-1)/2)%4]}function Wi(Ce){let ve=Ts%16;ve===0&&me===5&&Dn++;let O=Wn();(O!==Qn||Qs)&&(Qn=O,Qs=!1,Zt(Ln[Qn].pad,.012,Ce));let qe=Ln[Qn],Gt=1-Ct;if(Gi.length){let zt=Gi.shift();de(zt[0],zt[1],Ce,zt[2]),zt[3]&&de(zt[3],zt[1]*.5,Ce+Js,zt[2])}else if(qt>0&&me<=2){qt--;let zt=p(Math.floor(Jt*ys.length)+[0,1,0,2][pr++%4]-1,0,ys.length-1);de(ys[zt],.05+.04*Jt,Ce,1.1)}if(me===0)ve%8===0&&Math.random()<.5&&de(qe.toene[Math.floor(Math.random()*4)],.04,Ce,2.6);else if(me===1)ve%8===0&&!qt&&Math.random()<.5&&de(qe.toene[Math.floor(Math.random()*3)]-12,.04,Ce,2.4);else if(me===2)ve%4===0&&de(ve%8?69:57,.03+.05*bt,Ce,.9),ve%8===0&&Me(33,.08+.1*bt,Ce,.8);else if(me===3||me===4){(ve===0||ve===8)&&Me(qe.pad[0]<34?qe.pad[0]+12:qe.pad[0],.12+.012*Xt,Ce,1.4);let zt=me===4&&Re>.5&&bn>.2;if(bn>.06?zt||ve%2===0:ve%4===0&&Math.random()<.6){let En=pr++;de(qe.toene[[0,1,2,3,2,1][En%6]]+(me===4&&En%12>5?12:0),(.028+.03*bn)*(1+.5*Re),Ce,1)}me===4&&ve%4===0&&Me(36,.05+.12*Re,Ce,.5)}else{(ve===0||ve===8||ve===14)&&Me(qe.pad[0]+12,(ve===14?.1:.16)*(.4+.6*Gt),Ce,1.3),(ve===0||ve===8)&&bn>.05&&Me(31,.16*Math.min(1,bn*2)*Gt,Ce,.22);let zt=pr++;if((bn>.06?ve%2===0:ve%4===0)&&de(qe.toene[[0,2,1,3,2,1,3,2][zt%8]]+(zt%16>7?12:0),(.022+.03*bn)*(.3+.7*Gt),Ce,1.1),ve===0||ve===8){let En=sn[Qn];En&&de(En[Math.max(0,Dn-1)%2*2+(ve?1:0)],.05*(.5+.5*Gt),Ce,2.6,.03,3)}}Ts++}function qi(Ce,ve){if(kn+=Ce,kn>.15){kn=0;let O=me===0?240:me===1?240+420*Jt:me===2?700+500*bt:me===3?900+150*Xt:me===4?2100+1500*Re:500+2900*(1-.75*Ct),qe=me<=1?.6+.3*Jt:me===2?.95:me===3?.8+.04*Xt:me===4?1.1+.2*Re:1.15-.45*Ct;j.frequency.setTargetAtTime(O+2400*pn,ve,.4),he([.1,.085,.075,.065].map(Gt=>Gt*qe),.6,ve)}for(oi<ve-.5&&(oi=ve+.02);oi<ve+.14;)Wi(oi),oi+=Js}function ri(Ce,ve){let O=me===4?f(.93,1,Re):0;if(pi-=Ce,me===5){if(xi+=li,xi>1e3&&pi<=0){xi=0,ue=(ue+1)%Oe.length;let Gt=1-.7*Ct;Me(Oe[ue][0]+12,.12*Gt,ve,1.8),de(Oe[ue][7]+12,.04*Gt,ve,3,.08,3),pn=Math.max(pn,.25*Gt)}}else xi=0;me===5||me===3?(Ri+=li,Ri>130&&(Ri=0,de(Sn[2+[0,2,1,3,2,4,3,5][ci++%8]]+12,(.018+.03*bn)*(1-.6*Ct)*(me===3?.7:1),ve,1.8,.02,3))):Ri=0;let qe=me<=2?Pn:me===3?Xt>=5?Yn:Xt>=2?an:Pn:me===4?ne:Oe[ue];if(qe!==Sn&&Zt(qe,.015,ve),kn+=Ce,kn>.12){kn=0;let Gt=me===2||me===4?1:.72+.6*bn,zt=[.085,.075,.07,.06,.055,.05,.045,.04],En=zt.map(function(Fi,xn){let Hi=me===0?xn<2?.5:0:me===1?xn<2?.5+.3*Jt:p(Jt*7-(xn-2),0,1)*.9:me===2?1+.15*bt:me===3?1+.05*Xt:me===4?(1.25+.35*Re)*(1-.75*O):(1.2-.6*Ct)*(xn>5?.8:1);return Fi*Hi*Gt});he(En,me===4?.25:.4,ve);let ui=me===0?200:me===1?200+700*Jt:me===2?950+400*bt:me===3?1100+170*Xt:me===4?(2400+2200*Re)*(1-.6*O):600+2200*(1-.7*Ct);j.frequency.setTargetAtTime(ui*.6*(.8+.55*bn)+1300*pn,ve,me===4?.2:.35),re.gain.setTargetAtTime(me===4?.3*Re*(1-O):0,ve,.2),se.frequency.setTargetAtTime(5+5*Re,ve,.3),Te.gain.setTargetAtTime(me===4?.02*Re*(1-O):me===5?.005*(1-Ct):0,ve,.3)}me===4&&(Kn-=Ce,Kn<=0&&(Kn=.62-.36*Re,Me(33,(.06+.16*Re)*(1-O),ve,.28))),Dt-=Ce,Dt<=0&&me!==4&&me!==2&&(Dt=me===5?2+Math.random()*3:3.5+Math.random()*4,de(Sn[3+Math.floor(Math.random()*5)]+12,(me===5?.028:.018)*(1-.5*Ct),ve,3.2,.12,3))}return{start:Pt,laeuft:()=>pt&&!rt,aus:()=>rt,schalte(){rt=!rt;try{sessionStorage.setItem("lw-ton",rt?"aus":"an")}catch{}return rt?(_&&C.gain.setTargetAtTime(0,_.currentTime,.15),pt=!1):Pt(),!rt},takt(Ce,ve,O,qe,Gt){if(!pt||rt)return;let zt=_.currentTime;Math.abs((Gt||0)-at)>.02&&(at=Gt||0,jt||C.gain.setTargetAtTime(nt(),zt,2.2)),me=qe?5:ve<I.ideen[0]?0:ve<I.ring[0]?1:ve<I.zuend?2:ve<I.linie?3:4,ve<I.loesungen-.02?Xt=0:ve>=I.linie&&(Xt=8),ve<I.ideen[0]?Jt=0:ve>=I.ring[0]&&(Jt=1),Re=f(I.linie,fe,ve),bt=f(I.ring[0],I.zuend,ve),Ct=f(.84,.97,ve);let En=Math.min(1,Math.abs(O)*9);if(bn+=(En-bn)*(1-Math.exp(-Ce*4)),pn*=Math.exp(-Ce*.55),xe.gain.setTargetAtTime(En*(d?.06:.1),zt,.12),_e.frequency.setTargetAtTime(350+En*1500,zt,.2),!vi){let ui=document.querySelector(".lw-weg");vi=Math.max(4e3,(ui?ui.offsetHeight:0)-innerHeight)}li=si<0?0:Math.abs(ve-si)*vi,si=ve,d?qi(Ce,zt):ri(Ce,zt)},ereignis(Ce,ve){if(!pt||rt)return;let O=_.currentTime;if(d)if(Ce==="idee")Jt=p(ve,0,1);else if(Ce==="wunsch"){let qe=p(Math.floor(Jt*ys.length),0,ys.length-1);Ke(.05,O,.035,"bandpass",2600,1,.003),de(ys[qe],.095,O,2.2,.004),de(ys[qe]+7,.045,O+.09,2.2)}else if(Ce==="ring")Qs=!0,de(69,.07,O,3,.05),de(76,.04,O+.1,2.8,.05);else if(Ce==="enger")Ke(.035,O,1,"bandpass",1400,.8,2.2);else if(Ce==="zuenden2")me=3,Xt=0,Ts=0,oi=O+.03,Qs=!0,Me(34,.42,O,2.4),Me(46,.2,O,2),Ke(.1,O,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((qe,Gt)=>de(qe,.07,O+.035*Gt,3.4)),pn=.4;else if(Ce==="muendung"){Xt=Math.max(Xt,Math.min(8,ve+1)),Qs=!0;let qe=Ln[Jn[Xt]];de(qe.toene[3]+12,.055,O,2.6,.02),Me(qe.pad[0]<34?qe.pad[0]+12:qe.pad[0],.14,O,1.6)}else if(Ce==="bruch")me=5,Dn=0,Ts=0,oi=O+.03,Qs=!0,pr=0,Me(29,.5,O,3.2),Me(41,.3,O,2.8),Ke(.12,O,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((qe,Gt)=>de(qe,.075,O+.03*Gt,4.2)),pn=1;else if(Ce==="bahn")Gi.length<4&&Gi.push([[65,67,69,72,74,77,81][ve%7],.06,2.2]);else if(Ce==="werk"){let qe=Ln[Qn];Me(qe.pad[0]+12,.25,O,2.2),Ke(.05,O,2,"highpass",2500,.5,.25),qe.toene.concat([qe.toene[0]+12,qe.toene[2]+12]).forEach((Gt,zt)=>de(Gt+12,.055,O+.04*zt,3.6)),pn=.5}else Ce==="welle"?Gi.length<3&&Gi.push([Ln[Qn].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ce==="zuenden"?(de(74,.09,O,2.6),de(81,.05,O+.12,2.4)):Ce==="funke"?(de(62,.08,O,2.6),de(69,.06,O+.14,2.6),de(74,.05,O+.28,2.8)):Ce==="feld"?(de(77,.04,O,2.4),de(81,.03,O+.12,2.4)):Ce==="tipp"&&de([72,74,77,79,81,84][ve%6],.018,O,.7);else if(Ce==="idee")Jt=p(ve,0,1);else if(Ce==="wunsch"){let qe=mt[p(Math.floor(Jt*mt.length),0,mt.length-1)];Ke(.05,O,.035,"bandpass",2600,1,.003),de(qe,.09,O,2.6,.006,3),de(qe+7,.04,O+.08,2.4,.01,3),z.gain.setTargetAtTime(1.18,O,.03),z.gain.setTargetAtTime(1,O+.09,.22)}else Ce==="ring"?(de(69,.05,O,3.6,.45,2.5),de(76,.03,O+.1,3.4,.5,2.5)):Ce==="enger"?Ke(.05,O,1,"bandpass",1400,.8,2.2):Ce==="zuenden2"?(Me(26,.5,O,2.6),Me(38,.3,O,2.2),Ke(.14,O,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((qe,Gt)=>de(qe,.05,O+.02*Gt,4,.15,2.5)),pn=.5):Ce==="muendung"?(Xt=Math.max(Xt,Math.min(8,ve+1)),de([62,64,66,69,71,74,76,78][ve%8],.055,O,3.2,.18,2.5),Me(38,.1,O,1.6)):Ce==="bruch"?(me=5,ue=0,St=0,Me(26,.6,O,3.6),Me(38,.35,O,3.2),Ke(.07,O,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((qe,Gt)=>de(qe,.05,O+.015*Gt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(qe=>de(qe[0],.075,O+qe[1],qe[2],.07,3.5)),pn=1):Ce==="bahn"?(ue=[0,2,1,3,0,2,3][ve%7],pi=2.5,xi=0,Me(Oe[ue][0]+12,.16,O,2),Ke(.03,O,1.2,"highpass",2200,.5,.15),de([62,66,69,74,78,81,86][ve%7],.06,O,2.8,.05,3),de(Oe[ue][5]+12,.035,O+.12,2.6,.05,3),pn=Math.max(pn,.4)):Ce==="werk"?(ue=0,pi=4,xi=0,Me(26,.42,O,3),Me(38,.3,O,2.6),Ke(.05,O,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((qe,Gt)=>de(qe,.045,O+.015*Gt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(qe=>de(qe[0],.06,O+qe[1],qe[2],.07,3.5)),pn=.8):Ce==="welle"?de(Sn[4+Math.floor(Math.random()*4)]+12,.035,O,2.6,.06,2.5):Ce==="zuenden"?(de(74,.06,O,2.8,.02,3),de(81,.03,O+.1,2.6,.02,3)):Ce==="funke"?(de(62,.05,O,3,.05,3),de(69,.04,O+.15,3,.05,3),de(74,.035,O+.3,3,.05,3)):Ce==="feld"?(de(74,.03,O,2.4,.03,3),de(81,.02,O+.12,2.4,.03,3)):Ce==="tipp"&&de([74,76,78,81,83,86][ve%6],.014,O,.7,.02,2.5)},ducke(Ce){jt=Ce,_&&pt&&C.gain.setTargetAtTime(nt(),_.currentTime,Ce?.25:.8)},pegel(){if(!q)return 0;let Ce=new Float32Array(q.fftSize);q.getFloatTimeDomainData(Ce);let ve=0;for(let O=0;O<Ce.length;O++)ve+=Ce[O]*Ce[O];return Math.sqrt(ve/Ce.length)},zustand(){return _?_.state:"keiner"},leiser(){return at},stille(Ce){Math.abs(Ce-Ye)<.01||(Ye=Ce,_&&pt&&!jt&&C.gain.setTargetAtTime(nt(),_.currentTime,.6))},stilleWert(){return Ye}}}let un=r==="p"||r==="q"?kg(r):(function(c){let d=null,v,_,C,H,q=[],z,j,se=!1,re=!1,xe=!1,_e=0,Te=0,Ue=0,ot=0,rt=1.5;try{se=sessionStorage.getItem("lw-ton")==="aus"}catch{}let pt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],jt=c==="x"||c==="y",at=c==="v"||c==="w"||jt,Ye=c==="z"||c==="zz",Ve=c==="zz",nt=c==="x"||Ye?"t":c==="y"?"w":c,wt=nt==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:nt==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:nt==="t"?[pt[2],pt[3],pt[0],pt[1]]:nt==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:pt,me=nt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:nt==="u"||nt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Jt=nt==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:nt==="u"||nt==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Xt=nt==="t"?41:nt==="w"?40:38,Re=nt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:nt==="u"||nt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],bt=1,Ct=0,bn=null,kn=-1,pn=null,Zn=null,Ln=0,Jn=c==="s"||c==="t"||c==="u"||at||Ye,ss=c==="r"||Jn,sn=1,ys=.55,Js=0,oi=()=>se||xe?0:ys*(1-.8*_e)*(1-.85*Js)*(1-.75*Ln),Ts={};function Qn(y,w){let b=y+"/"+(w||0);if(Ts[b])return Ts[b];let L=Math.floor(d.sampleRate*y),D=Ts[b]=d.createBuffer(2,L,d.sampleRate);for(let B=0;B<2;B++){let W=D.getChannelData(B);for(let ie=0;ie<L;ie++)W[ie]=(Math.random()*2-1)*(w?Math.pow(1-ie/L,w):1)}return D}function Qs(){let y=window.AudioContext||window.webkitAudioContext;if(!y)return!1;d=(function(){try{return new y(l?{latencyHint:"playback"}:{})}catch{return new y}})(),v=d.createGain(),v.gain.value=0;let w=d.createDynamicsCompressor();w.threshold.value=-16,w.ratio.value=4,w.attack.value=.01,w.release.value=.3,H=d.createAnalyser(),H.fftSize=1024,v.connect(w),w.connect(H),H.connect(d.destination),C=d.createConvolver(),C.buffer=Qn(l?2.4:3.8,2.6);let b=d.createGain();b.gain.value=.6,C.connect(b),b.connect(v),_=d.createBiquadFilter(),_.type="lowpass",_.frequency.value=230,_.Q.value=.5,_.connect(v),_.connect(C),wt[0].forEach(function(D,B){let W=d.createGain();W.gain.value=0,W.connect(_);let ie=[-7,6].map(function(Xe){let $e=d.createOscillator();return $e.type="sawtooth",$e.frequency.value=D,$e.detune.value=Xe+(B-2)*1.5,$e.connect(W),$e.start(),$e}),ye=d.createOscillator(),Ae=d.createGain();ye.frequency.value=.05+B*.023,Ae.gain.value=.012,ye.connect(Ae),Ae.connect(W.gain),ye.start(),q.push({g:W,os:ie})});let L=d.createBufferSource();return L.buffer=Qn(2,0),L.loop=!0,j=d.createBiquadFilter(),j.type="bandpass",j.frequency.value=500,j.Q.value=.7,z=d.createGain(),z.gain.value=0,L.connect(j),j.connect(z),z.connect(v),z.connect(C),L.start(),bn=Qn(.05,1.5),ss&&(pn=Qn(.3,2),Zn=Qn(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(D=>Qn(D[0],D[1])),!0}function qt(y,w,b,L,D){if(!re||se)return;let B=d.currentTime+(b||0),W=L||2.4;y*=sn;let ie=d.createGain();ie.gain.setValueAtTime(0,B),ie.gain.linearRampToValueAtTime(w,B+.008),ie.gain.exponentialRampToValueAtTime(1e-4,B+W);let ye=d.createOscillator();ye.type="sine",ye.frequency.value=y,ye.connect(ie);let Ae=d.createOscillator(),Xe=d.createGain();Ae.type="sine",Ae.frequency.value=y*2.76,Xe.gain.value=.22,Ae.connect(Xe),Xe.connect(ie);let $e=ie;D&&($e=d.createGain(),ie.connect($e),D.push({g:$e,von:B,bis:B+W}));let V=$e;if(d.createStereoPanner){let yt=d.createStereoPanner();yt.pan.value=Math.random()*1.4-.7,$e.connect(yt),V=yt}let He=d.createGain();He.gain.value=.45,V.connect(He),He.connect(v),V.connect(C),ye.start(B),Ae.start(B),ye.stop(B+W+.1),Ae.stop(B+W+.1)}function pr(y,w){if(!re||se)return;let b=d.currentTime;qt(y,w,0,1.1),y<900&&qt(y*2,w*.5,0,.8);let L=d.createBufferSource(),D=d.createBiquadFilter(),B=d.createGain();L.buffer=bn,D.type="bandpass",D.frequency.value=2600,D.Q.value=1,B.gain.setValueAtTime(w*1.1,b),B.gain.exponentialRampToValueAtTime(1e-4,b+.04),L.connect(D),D.connect(B),B.connect(v),L.start(b)}let Dn=y=>440*Math.pow(2,(y-69)/12)*sn,Gi=y=>Math.max(d.currentTime,y||0),Pn=nt==="v"?[43,40,36,38]:nt==="w"?[45,49,50,52]:nt==="t"?[41,36,38,34]:nt==="u"?[38,36,43,45]:[38,34,41,36],an=[38,41,43,45],Yn=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],ne=60/(nt==="u"?104:nt==="w"?80:92)/2,Oe=0,mt=0,ue=0,St=0,Kn=0,Dt=0,si=0,vi=-1,li=0,xi=0,Ri=0,ci=0,pi=0,Sn=-1,en=-1,Zt=0,he=0,de=0,Me=0,Ke=0,Pt=0,Wn=0,Wi=0,qi=0,ri=[],Ce=!1;function ve(y,w){Ue=y;let b=Gi(w);q.forEach((L,D)=>L.os.forEach(function(B){B.frequency.cancelScheduledValues(b),B.frequency.setTargetAtTime(wt[y][D]*sn,b,.04)}))}function O(y,w,b,L,D,B){if(ri.length>40){let yt=d?d.currentTime:0;ri=ri.filter(gn=>gn.bis>yt)}if(!re||se||!(w>0))return;w*=2.8;let W=Gi(b),ie=Dn(y),ye=D||.07,Ae=Math.max(.2,L||1.2),Xe=d.createGain();Xe.gain.setValueAtTime(1e-4,W),Xe.gain.linearRampToValueAtTime(w,W+ye),Xe.gain.setTargetAtTime(w*.7,W+ye,.35),Xe.gain.setTargetAtTime(1e-4,W+Ae,.18);let $e=d.createBiquadFilter();$e.type="lowpass",$e.Q.value=.4,$e.frequency.value=Math.min(B?3200:2400,ie*(B||3.2)),$e.connect(Xe),[[ie,"sawtooth",.5],[ie,"triangle",.6],[ie/2,"triangle",.45]].forEach(function(yt){let gn=d.createOscillator(),Vn=d.createGain();gn.type=yt[1],gn.frequency.value=yt[0],Vn.gain.value=yt[2],gn.connect(Vn),Vn.connect($e),gn.start(W),gn.stop(W+Ae+1.3)});let V=d.createGain();Xe.connect(V),ri.push({g:V,von:W,bis:W+Ae+1.4});let He=d.createGain();He.gain.value=.5,V.connect(He),He.connect(v),V.connect(C)}function qe(y){ri.forEach(w=>{w.bis>y&&w.g.gain.setTargetAtTime(0,y,.045)}),ri=[]}let Gt=l?.45:.25,zt=[],En=0,ui=-9;function Fi(y,w,b){if(!(w<d.currentTime+.03)&&(zt.push({g:y,von:w,bis:b}),zt.length>120)){let L=d.currentTime;zt=zt.filter(D=>D.von>L)}}function xn(y){zt.forEach(function(w){w.von>y+.012&&(w.g.gain.cancelScheduledValues(y),w.g.gain.setValueAtTime(0,y))}),zt=[],ri=ri.filter(function(w){return w.von>y+.012?(w.g.gain.cancelScheduledValues(y),w.g.gain.setValueAtTime(0,y),!1):!0})}function Hi(y){for(Me<y-.5&&(Me=y+.02);Me<y-.06;)Ke%8===0&&(Ke>>3)%4===0&&Pt++,Ke++,Me+=ne;for(;Me<y+Gt;)(Ye?Vv:jt?zv:at?Fv:c==="t"?Rv:c==="u"?Pv:hl)(Me),Me+=ne}function oe(y,w,b){if(!re||se||!(w>0))return;w*=1.3;let L=Gi(b),D=Dn(y),B=d.createOscillator(),W=d.createOscillator(),ie=d.createGain(),ye=d.createGain();B.type="sine",B.frequency.value=D,W.type="sine",W.frequency.value=D*2,ie.gain.value=.5,W.connect(ie),ie.connect(ye),B.connect(ye),ye.gain.setValueAtTime(1e-4,L),ye.gain.exponentialRampToValueAtTime(w,L+.005),ye.gain.exponentialRampToValueAtTime(1e-4,L+1.1);let Ae=d.createGain();Ae.gain.value=.4,ye.connect(v),ye.connect(Ae),Ae.connect(C),B.start(L),W.start(L),B.stop(L+1.2),W.stop(L+1.2);let Xe=d.createBufferSource(),$e=d.createBiquadFilter(),V=d.createGain();Xe.buffer=pn,$e.type="lowpass",$e.frequency.value=260,$e.Q.value=.7,V.gain.setValueAtTime(w*1.2,L),V.gain.exponentialRampToValueAtTime(1e-4,L+.22),Xe.connect($e),$e.connect(V),V.connect(v),Xe.start(L),Fi(ye,L,L+1.2),Fi(V,L,L+.3)}function Nt(y,w,b){if(!re||se||!(w>0))return;w*=2.6;let L=Gi(b),D=Dn(y),B=d.createGain(),W=d.createBiquadFilter();B.gain.setValueAtTime(1e-4,L),B.gain.exponentialRampToValueAtTime(w,L+.01),B.gain.exponentialRampToValueAtTime(1e-4,L+.24),W.type="lowpass",W.frequency.value=1e3,W.Q.value=.5,W.connect(B),[[D,.6],[D*2,.3]].forEach(function(ye){let Ae=d.createOscillator(),Xe=d.createGain();Ae.type="sawtooth",Ae.frequency.value=ye[0],Xe.gain.value=ye[1],Ae.connect(Xe),Xe.connect(W),Ae.start(L),Ae.stop(L+.3)});let ie=d.createGain();ie.gain.value=.6,B.connect(ie),ie.connect(v),B.connect(C),Fi(B,L,L+.3)}function Hn(y,w){if(!re||se||!(y>0))return;let b=Gi(w),L=d.createBufferSource(),D=d.createBiquadFilter(),B=d.createGain();L.buffer=bn,D.type="bandpass",D.frequency.value=1500,D.Q.value=.6,B.gain.setValueAtTime(y,b),B.gain.exponentialRampToValueAtTime(1e-4,b+.045),L.connect(D),D.connect(B),B.connect(v),B.connect(C),L.start(b),Fi(B,b,b+.1)}function ls(y,w,b){if(!re||se)return;let L=Gi(w),D=d.createBufferSource(),B=d.createBiquadFilter(),W=d.createGain();D.buffer=Zn,D.loop=!0,B.type="bandpass",B.frequency.value=2600,B.Q.value=.4,W.gain.setValueAtTime(1e-4,L),W.gain.exponentialRampToValueAtTime(y,L+b),W.gain.exponentialRampToValueAtTime(1e-4,L+b+.08),D.connect(B),B.connect(W),W.connect(v),W.connect(C),D.start(L),D.stop(L+b+.2)}function Xi(y,w,b,L,D,B,W){(W||Yn)[y].forEach(function(ie){O(ie[0],L,w+ie[1]*b,ie[2]*b*.95),B&&O(ie[0]-12,L*.55,w+ie[1]*b,ie[2]*b*.95,.06,4.2),D&&qt(Dn(ie[0]+12)/sn,L*.5,Math.max(0,w+ie[1]*b-d.currentTime),2.2,ri)})}function cl(y,w,b,L,D,B){if(!li){let $e=document.querySelector(".lw-weg");li=Math.max(4e3,($e?$e.offsetHeight:0)-innerHeight)}let W=vi<0?0:w-vi,ie=Math.abs(W)*li,ye=W>0;vi=w,si=w,Oe=L?5:w<I.ideen[0]?0:w<I.ring[0]?1:w<I.zuend?2:w<I.linie?3:4,w<I.loesungen-.02?mt=0:w>=I.linie&&(mt=8),w<I.ideen[0]?Ct=0:w>=I.ring[0]&&(Ct=1),ue=Oe===4?p((w-I.linie)/(fe-I.linie),0,1):0,St=f(.84,.97,w),Kn+=(B-Kn)*(1-Math.exp(-y*4));let Ae=Math.min(1,Kn*1.6);Dt+=(Ae-Dt)*(1-Math.exp(-y*(Ae>Dt?5:.7))),Jn&&D<Wn&&(Dt=Math.max(Dt,.7));let Xe=Oe===4&&!Jn?f(.93,.985,ue):0;(Math.abs(Xe-Ln)>.03||Xe===0!=(Ln===0))&&(Ln=Xe,xe||v.gain.setTargetAtTime(oi(),D,.08)),c==="r"?ul(ie,ye,D):Hi(D)}function ul(y,w,b){if(Oe===0||Oe===2)Ue!==0&&b>he&&ve(0),Zt=0;else if(Oe===1){let D=Math.min(3,Math.floor(Ct*4));D!==Zt&&(Zt=D,ve(D),w&&(O(Pn[D]+12,.05,0,2.8,.25),oe(Pn[D],.12)))}let L=-1;if(Oe===4&&ue<.93&&(L=Math.min(31,Math.floor(ue/.93*32))),L!==Sn){if(L>=0&&w&&b-pi>.05){pi=b;let D=L>>3;D!==en&&(en=D,ve([0,2,1,0][D]),O([69,72,74,76][D],.06+.012*D,0,2.4,.12),oe(an[D],.22+.06*D)),Nt(an[D]+(L%2?12:0),(.05+.05*ue)*(L%4===0?1.3:1)),L%4===2&&oe(an[D],.08+.12*ue),L===26&&ls(.05,0,1.2)}Sn=L}if(Oe!==4&&(en=-1),(Oe===3||Oe===5)&&b>he){xi+=y;let D=Oe===3?115:95*(1+1.5*St);if(xi>=D&&(xi=0,b-pi>.07)){pi=b;let B=Ri%16,W=1-.65*St;Oe===5&&B===0&&Ri>0&&(ci=(ci+1)%4,ve(ci),oe(Pn[ci],.2*W),St<.3&&b-de>1.7&&(de=b,Xi(ci,b+.02,.36,.06,!1))),Nt(Pn[Ue]+[0,12,7,12][B%4],Oe===3?.03+.03*Kn:(.035+.045*Kn)*W),Ri++}}else xi=0}function hl(y){let w=Ke%8,b=(Ke>>3)%4;w===0&&b===0&&Pt++;let L=Oe===0||Oe===2||Oe===4&&ue>.55,D=L?0:b,B=Pn[D],W=Dt,ie=1-.7*St;if(w===0&&D!==Ue&&ve(D,y),Oe===0)w===0&&oe(38,.04,y);else if(Oe===1)w===0&&(oe(B,.07+.1*W,y),O(B+12,.023+.016*Ct,y,ne*7,.3)),W>.12&&Nt(B+(w%2?12:0),.02+.035*W,y);else if(Oe===2){let ye=f(I.ring[0],I.zuend,si);w%2===0&&oe(w%4?45:38,.06+.2*ye,y),Nt(38+(w%2?12:0),.03+.05*ye,y),w===0&&O(57,.04+.03*ye,y,ne*7,.2)}else if(Oe===3)w===0?oe(B,.16+.1*W,y):w===4&&oe(B,.07+.06*W,y),Nt(B+(w%2?12:0),.03+.04*W,y),w===0&&mt>=[1,3,5,7][b]&&Xi(b,y,ne*2,.05+.03*W+.004*mt,mt>=7);else if(Oe===4){let ye=ue;if(Ln<.5){w===0||w===4||ye>.5&&(w===3||w===6)?oe(B,(w===0?.2:.12)+.14*ye,y):ye>.72&&oe(38,.05+.5*(ye-.72),y),ye>.84&&oe(38,.04+.45*(ye-.72),y+ne/2),Nt(B+(w%2?12:0),.045+.05*ye,y),ye>.3&&(Hn(.012+.035*ye,y),Hn(.008+.025*ye,y+ne/2));let Ae=Math.min(3,Math.floor(ye*4));if(Ae!==en||w===0&&y-qi>ne*3.5){let Xe=Ae!==en;en=Ae,qi=y,O([69,72,74,76][Ae],.06+.04*ye,y,ne*(Xe&&w?5:7.5),.1),Ae===3&&(O(64,.05,y,ne*7.5,.12),O(57,.05,y,ne*7.5,.12))}}}else{let ye=(.25+.75*W)*ie,Ae=[.4,0,0,.16,.28,0,.2,0][w],Xe=Pt===1&&Ce,$e=Math.abs(y-ui)>.05;Ae&&$e&&(St<.6||w===0)&&oe(B,Ae*ye,y),Xe&&w===0&&oe(B-12,.19*ye,y),St<.6&&$e&&Nt(B+(w%2?12:0),(.03+.05*W)*ie,y),w===0&&(Pt%2===1&&St<.5?Xi(b,y,ne*2,(.05+.05*W)*ie,!0,Xe):O(B+24,(.035+.02*W)*ie,y,ne*7.5,.25)),Pt%2===0&&(w===2||w===5)&&St<.6&&qt(me[4+Ke*3%6],.03*ye,Math.max(0,y-d.currentTime),2)}Oe!==4&&(en=-1),Ke++}let no=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Jf=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Tv=[69,67,74,76],Av=[[66,67,71,74],[69,72,74,76]],Dm=[0,7,12,0,7,12,0,7],Um=[1.4,.8,.85,1.25,.8,.85,1.25,.8],Bc=0;function fl(y,w,b,L,D){Nt(y+12+Dm[L],w*Um[L],b),D&&Nt(y+24+Dm[L],w*Um[L]*.45,b)}function Qf(y){let w=Math.max(y,Me);for(;w-ne>y+.01;)w-=ne;if(w-Wi>ne*.9){Wi=w;let b=Pn[Ue]||Pn[0];oe(b>46?b-12:b,.14,w),Nt(b+12,.07,w)}}function kr(y,w){let b=d.createBufferSource(),L=d.createBiquadFilter(),D=d.createGain();b.buffer=Qn(1.3,1.8),L.type="highpass",L.frequency.value=3200,L.Q.value=.5,D.gain.setValueAtTime(1e-4,y),D.gain.exponentialRampToValueAtTime(w,y+.03),D.gain.exponentialRampToValueAtTime(1e-4,y+1.25),b.connect(L),L.connect(D),D.connect(v),D.connect(C),b.start(y)}function Rv(y){let w=Ke%8,b=(Ke>>3)%4;w===0&&b===0&&Pt++,sn!==1&&Oe!==5&&w===0&&(sn=1,Ue=-1);let L=Oe===0||Oe===2?0:Oe===4&&ue>.55?1:b,D=Pn[L],B=Dt,W=1-.7*St;if(w===0&&L!==Ue&&ve(L,y),Oe===0)w===0&&oe(41,.04,y);else if(Oe===1)w===0&&(oe(D,.07+.1*B,y),O(D+12,.023+.016*Ct,y,ne*7,.3),O(D+19,.011+.01*Ct,y,ne*7,.4)),B>.12&&Nt(D+(w%2?12:0),.02+.035*B,y);else if(Oe===2){let ie=f(I.ring[0],I.zuend,si);w%2===0&&oe(w%4?36:41,.06+.2*ie,y),Nt(41+(w%2?12:0),.03+.05*ie,y),w===0&&O(60,.04+.03*ie,y,ne*7,.2)}else if(Oe===3)w===0?oe(D,.16+.1*B,y):w===4&&oe(D,.07+.06*B,y),Nt(D+[0,12,7,12][w%4],.03+.04*B,y),w===0&&mt>=[1,3,5,7][b]&&Xi(b,y,ne*2,.05+.03*B+.004*mt,mt>=7,!1,no);else if(Oe===4){let ie=ue;w===0||w===4||ie>.5&&(w===3||w===6)?oe(D,(w===0?.2:.12)+.14*ie,y):ie>.72&&oe(36,.05+.5*(ie-.72),y),ie>.84&&oe(36,.04+.45*(ie-.72),y+ne/2),Nt(D+(w%2?12:0),.045+.05*ie,y),ie>.3&&(Hn(.012+.035*ie,y),Hn(.008+.025*ie,y+ne/2));let ye=Math.min(3,Math.floor(ie*4));if(ye!==en||w===0&&y-qi>ne*3.5){let Ae=ye!==en;en=ye,qi=y,O([67,72,74,76][ye],.06+.04*ie,y,ne*(Ae&&w?5:7.5),.1),ye===3&&(O(72,.042,y,ne*7.5,.12),O(67,.042,y,ne*7.5,.12),O(60,.036,y,ne*7.5,.12))}}else{let ie=(.25+.75*B)*W,ye=[.42,0,0,.14,.28,0,.2,.1][w],Ae=Pt===1&&Ce,Xe=Pt%2===1;ye&&(St<.6||w===0)&&oe(D,ye*ie,y),Ae&&w===0&&oe(D-12,.19*ie,y),St<.6&&Nt(D+[0,12,7,12][w%4],(.03+.05*B)*W,y),w===0&&(St<.5?(O(D+12,(.026+.02*B)*W,y,ne*7.5,.2,4.5),Xi(b,y,ne*2,(.05+.05*B)*W,Xe||Ae,!Xe||Ae,Xe?no:Jf)):O(D+24,(.035+.02*B)*W,y,ne*7.5,.25))}Oe!==4&&(en=-1),Ke++}function Cv(y,w,b){let L=ne*2;if(y==="ring")O(48,.05,0,3.2,.3),O(55,.04,0,3.2,.3),oe(48,.22);else if(y==="muendung")mt=Math.max(mt,Math.min(8,w+1)),Qf(b);else if(y==="zuenden2")sn=1,xn(b),mt=0,Oe=3,Ke=0,Me=b+.03,oe(29,.28),Xi(0,b+.04,L,.08,!0,!1,no);else if(y==="bruch"){let D=b+2*L;sn=1,xn(b),qe(b),Oe=5,Ke=0,Pt=0,Ce=!0,Me=D,Dt=Math.max(Dt,.8),Wn=D+8*L,en=-1,Ln=0,xe||v.gain.setTargetAtTime(oi(),b,.015),ve(0,b),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(B=>O(B[0],B[1],b+.015,L*2.3,.045,B[2])),oe(41,.3,b+.015),oe(41,.15,b+L),Nt(41,.07,b+L),oe(48,.2,b+1.5*L),Nt(48,.08,b+1.5*L),oe(48,.25,b+1.75*L),Nt(53,.09,b+1.75*L),ls(.035,b+.9*L,1.05*L)}else if(y==="werk"){let D=b+2*L;xn(b),qe(b),sn=w?Math.pow(2,2/12):1,Ke=0,Pt=0,Ce=!0,Me=D,Dt=Math.max(Dt,.7),Wn=D+8*L,ve(0,b),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(B=>O(B[0],B[1],b+.012,L*2.2,.04,B[2])),oe(41,.4,b+.012),oe(29,.2,b+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(B=>qt(Dn(B[0])/sn,B[1],.015,4.5)),kr(b,.06),oe(36,.14,b+L),oe(36,.19,b+1.5*L),Nt(48,.07,b+1.5*L),oe(36,.25,b+1.75*L),Nt(48,.09,b+1.75*L),ls(.03,b+.9*L,1.05*L)}}function Pv(y){let w=Ke%8,b=(Ke>>3)%4;w===0&&b===0&&Pt++;let L=Oe===0||Oe===2||Oe===4&&ue>.55,D=L?0:b,B=Pn[D],W=Dt,ie=1-.7*St,ye=w===0||w===3||w===6;if(w===0&&D!==Ue&&ve(D,y),Oe===0)w===0&&oe(38,.04,y);else if(Oe===1)w===0&&(oe(B,.07+.1*W,y),O(B+12,.022+.015*Ct,y,ne*7,.3),O(B+19,.013+.012*Ct,y,ne*7,.4)),W>.12&&fl(B,.018+.03*W,y,w);else if(Oe===2){let Ae=f(I.ring[0],I.zuend,si);ye&&oe(38,.06+.2*Ae,y),fl(38,.03+.045*Ae,y,w),w===0&&(O(57,.04+.03*Ae,y,ne*7,.2),O(50,.03+.02*Ae,y,ne*7,.2))}else if(Oe===3){if(w===0?oe(B,.16+.1*W,y):ye&&oe(B,.06+.06*W,y),fl(B,.028+.038*W,y,w,mt>=5),w===0&&mt>=[1,3,5,7][b]){let Ae=Tv[b];O(Ae,.045+.03*W+.004*mt,y,ne*7.5,.2,4),O(Ae-12,.03+.015*W,y,ne*7.5,.25,4),mt>=7&&qt(Dn(Ae+12)/sn,.03,Math.max(0,y-d.currentTime),2.6,ri)}}else if(Oe===4){let Ae=ue;ye?oe(B,(w===0?.2:.11)+.14*Ae,y):Ae>.72&&oe(38,.05+.5*(Ae-.72),y),Ae>.84&&oe(38,.04+.45*(Ae-.72),y+ne/2),fl(B,.04+.045*Ae,y,w,Ae>.4),Ae>.3&&(Hn(.012+.035*Ae,y),Hn(.008+.025*Ae,y+ne/2));let Xe=Math.min(3,Math.floor(Ae*4));if(Xe!==en||w===0&&y-qi>ne*3.5){let $e=Xe!==en;en=Xe,qi=y,O([69,71,74,76][Xe],.06+.04*Ae,y,ne*($e&&w?5:7.5),.1),Xe===3&&(O(69,.05,y,ne*7.5,.12),O(62,.05,y,ne*7.5,.12))}}else{let Ae=(.25+.75*W)*ie,Xe=[.44,0,0,.24,0,0,.3,0][w],$e=Pt===1&&Ce,V=$e||Bc>0;if(Xe&&(St<.6||w===0)&&oe(B,Xe*Ae,y),w===0&&($e||W>.5)&&oe(B-12,.17*Ae,y),St<.6&&(fl(B,(.03+.045*W)*ie,y,w,V||W>.35),W>.3&&w%2&&Hn(.008+.02*W,y)),w===0){let He=Av[(Pt+1)%2][b],yt=(.05+.045*W)*ie;St<.5?(O(He,yt,y,ne*7.6,.16,4),O(He-12,yt*.6,y,ne*7.6,.2,4.2),O(B+12,yt*.5,y,ne*7.6,.25,4.5),(V||Pt%2===0)&&qt(Dn(He+12)/sn,yt*.5,Math.max(0,y-d.currentTime),3,ri)):O(B+24,(.035+.02*W)*ie,y,ne*7.5,.25)}}Oe!==4&&(en=-1),Ke++}function Iv(y,w,b){let L=ne*2;if(y==="ring")O(45,.05,0,3.2,.3),O(52,.04,0,3.2,.3),oe(45,.22);else if(y==="muendung")mt=Math.max(mt,Math.min(8,w+1)),Qf(b);else if(y==="zuenden2")xn(b),mt=0,Oe=3,Ke=0,Me=b+.03,Bc=0,oe(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(D=>O(D[0],D[1],b+.04,L*3.4,.08,4));else if(y==="bruch"){let D=b+2*L;xn(b),qe(b),Oe=5,Ke=0,Pt=0,Ce=!0,Bc=0,Me=D,Dt=Math.max(Dt,.8),Wn=D+8*L,en=-1,Ln=0,xe||v.gain.setTargetAtTime(oi(),b,.015),ve(0,b),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(B=>O(B[0],B[1],b+.015,L*2.3,.045,B[2])),oe(38,.3,b+.015),Nt(50,.06,b+L),Nt(57,.075,b+1.5*L),Nt(62,.09,b+1.75*L),Hn(.03,b+1.5*L),Hn(.04,b+1.75*L),ls(.035,b+.9*L,1.05*L)}else if(y==="werk"){let D=b+2*L;xn(b),qe(b),Ke=0,Pt=0,Ce=!0,Bc=w?1:0,Me=D,Dt=Math.max(Dt,.7),Wn=D+8*L,ve(0,b),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(B=>O(B[0],B[1],b+.012,L*2.6,.03,B[2])),oe(38,.42,b+.012),oe(26,.24,b+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(B=>qt(Dn(B[0])/sn,B[1],.015,5)),kr(b,.055),Hn(.025,b+1.5*L),Hn(.035,b+1.75*L),ls(.03,b+.8*L,1.15*L)}}let qn=at?c==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;qn&&!qn.episch&&(qn.episch=qn.sanft);let Lv=I.werk1[0]+.68*(I.werk1[1]-I.werk1[0]),Dv=I.werk2[0]+.68*(I.werk2[1]-I.werk2[0]),Zi=0,io=y=>y>46?y-12:y,Uv=y=>y.map(w=>[w[0]-12,w[1],w[2]]);function jf(){let y=si;if(y<I.werk1[0]-.01?Zi=0:y>I.werk2[1]+.012?Zi=2:y>I.werk1[1]+.012?Zi=y<I.werk2[0]-.01?1:Math.max(1,Zi):Zi=Math.min(1,Zi),Oe<2)return{m:Oe,e:0};if(Oe<4)return{m:2,e:0};if(Oe===4)return{m:3,e:ue,halt:ue>.86};if(Zi===0){let w=p((y-fe)/(Lv-fe),0,1);return{m:4,e:.4+.6*w,halt:w>.9}}if(Zi===1){let w=p((y-I.werk1[2])/(Dv-I.werk1[2]),0,1);return w>.08?{m:4,e:.4+.56*w,halt:w>.82}:{m:5,e:0}}return{m:5,e:0}}function rs(y,w,b,L){if(ri.length>60){let $e=d?d.currentTime:0;ri=ri.filter(V=>V.bis>$e)}if(!re||se||!(w>0))return;w*=2.2;let D=Gi(b),B=Dn(y),W=Math.max(.3,L||1.2),ie=d.createGain(),ye=d.createBiquadFilter();ie.gain.setValueAtTime(1e-4,D),ie.gain.linearRampToValueAtTime(w,D+.014),ie.gain.setTargetAtTime(w*.28,D+.014,.32),ie.gain.setTargetAtTime(1e-4,D+W,.22),ye.type="lowpass",ye.Q.value=.3,ye.frequency.value=Math.min(1900,B*3.6),ye.connect(ie),[[B,"triangle",.75],[B,"sine",.4],[B*2,"sine",.16]].forEach(function($e){let V=d.createOscillator(),He=d.createGain();V.type=$e[1],V.frequency.value=$e[0],He.gain.value=$e[2],V.connect(He),He.connect(ye),V.start(D),V.stop(D+W+1.4)});let Ae=d.createGain();ie.connect(Ae),ri.push({g:Ae,von:D,bis:D+W+1.4});let Xe=d.createGain();Xe.gain.value=.55,Ae.connect(Xe),Xe.connect(v),Ae.connect(C)}function cs(y,w,b,L,D,B,W){let ie=ne*2;y.forEach(function(ye){let Ae=w+ye[1]*ie,Xe=ye[2]*ie*.95;L===1?rs(ye[0],b,Ae,Xe+.4):O(ye[0],b,Ae,Xe,.07,W),D&&O(ye[0]-12,b*D,Ae,Xe,.06,4.2),B&&qt(Dn(ye[0]+12)/sn,b*B,Math.max(0,Ae-d.currentTime),2.2,ri)})}function Fv(y){let w=Ke%8,b=(Ke>>3)%8,L=b%4;w===0&&b===0&&Pt++;let D=jf(),B=Dt,W=1-.7*St,ie=c==="v",ye=Oe===5?qn.hub:1;sn!==ye&&w===0&&(sn=ye,Ue=-1);let Ae=D.m<2?0:D.halt?qn.dom:(D.m===4||D.m===3&&D.e>.6?qn.epischF:qn.sanftF)[L],Xe=Pn[Ae],$e=io(Xe);if(w===0&&Ae!==Ue&&ve(Ae,y),w===0){let V=D.m<2?1:D.m===2?.85:D.m===3?.9+.25*D.e:D.m===4?.6+.55*D.e:.42;Math.abs(V-bt)>.04&&(bt=V,js(D.m===5?.5:1.1))}if(D.m===0)w===0&&oe($e,.04,y);else if(D.m===1)w===0&&(oe($e,.06+.08*B,y),O(Xe+12,.02+.014*Ct,y,ne*7,.3),O(Xe+19,.01+.01*Ct,y,ne*7,.4));else if(D.m===2||D.m===5){let V=D.m===2&&Oe===3,He=D.m===5?.5*W:Oe===2?1.1:.74+.035*mt,yt=(.5+.5*B)*He;w===0&&(O(Xe+12,.022*yt,y,ne*7.6,.3,3.6),V&&oe($e,(.05+.07*B)*He,y),ie?cs(qn.sanft[b],y,(.044+.03*B)*He,0,0,V&&mt>=4?.4:0,3.2):cs(qn.sanft[b],y,(.052+.03*B)*He,1,0,0)),ie?(B>.1||V)&&Nt(Xe+[0,7,12,7,12,7,12,7][w],(.012+.028*B)*He,y):(w%2===0&&qn.tasten[Ae].forEach(gn=>rs(gn,(.014+.012*B)*He*(w===0?1.2:.85),y,ne*1.8)),V&&mt>=4&&B>.1&&Nt(Xe+(w%2?12:0),(.008+.02*B)*He,y))}else if(D.m===3){let V=D.e,He=(.5+.5*B)*(1.15+.5*V),yt=1-f(.15,.55,V);w===0||w===4||V>.6&&(w===3||w===6)?oe($e,((w===0?.1:.06)+.16*V)*He,y):D.halt&&oe($e,(.05+.5*(V-.72))*He,y),V>.93&&oe($e,(.04+.45*(V-.72))*He,y+ne/2),Nt(Xe+(w%2?12:0),(.028+.06*V)*He,y),V>.5&&(Hn((.008+.03*V)*He,y),V>.8&&Hn((.006+.02*V)*He,y+ne/2)),!ie&&w%2===0&&!D.halt&&qn.tasten[Ae].forEach(gn=>rs(gn,.02*He*(w===0?1.2:.85),y,ne*1.8)),w===0&&(O(Xe+12,(.03+.03*V)*He,y,ne*7.6,.25,4),D.halt?qn.halt.forEach((gn,Vn)=>O(gn,(.045+.04*V)*He*(Vn===2?1:.8),y,ne*7.6,.1)):ie?(yt>.05&&cs(qn.sanft[b],y,(.04+.025*B)*yt,0,0,0,3.2),V>.6?cs(qn.episch[L],y,(.03+.05*V)*He,0,.5,0):V>.3?cs(Uv(qn.episch[L%2]),y,(.036+.04*V)*He,0,0,0,4):L%2===0&&cs([[50,0,1],[55,1,3]],y,(.034+.03*V)*He,0,0,0,4)):(cs(qn.sanft[b],y,.056*He,1,0,0),V>.45?cs(qn.sanft[b],y,(.02+.05*V)*He,0,V>.7?.5:0,0):V>.12&&cs([[qn.sanft[b][0][0]-12,0,2]],y,(.03+.03*V)*He,0,0,0,4)))}else{let V=D.e,He=Pt===1&&Ce,yt=(.3+.7*B)*(.6+V),gn=[1,0,0,V>.45?.45:0,.6,0,V>.45?.5:0,V>.7?.3:0][w];D.halt?(oe($e,(w===0?.2:.06+.3*(V-.5))*yt,y),V>.93&&oe($e,(.05+.3*(V-.5))*yt,y+ne/2)):gn&&oe($e,.34*gn*yt,y),w===0&&(He||V>.7)&&$e-12>=28&&oe($e-12,.16*yt,y),Nt(Xe+(w%2?12:0),(.03+.05*V)*yt,y),V>.55&&Nt(Xe+12+[0,7,12,7][w%4],(.018+.03*V)*yt,y),V>.8&&Nt(Xe+(w%2?0:12),(.02+.03*V)*yt,y+ne/2),V>.6&&(w%2&&Hn((.01+.03*V)*yt,y),V>.85&&Hn((.008+.02*V)*yt,y+ne/2)),!ie&&w%2===0&&qn.tasten[Ae].forEach(Vn=>rs(Vn,.02*yt,y,ne*1.8)),w===0&&(O(Xe+12,(.026+.02*V)*yt,y,ne*7.6,.2,4.5),D.halt?qn.halt.forEach((Vn,As)=>{O(Vn,(.045+.035*V)*yt,y,ne*7.6,.1),As===2&&O(Vn+12,(.03+.03*V)*yt,y,ne*7.6,.1)}):cs(qn.episch[b],y,(.05+.05*V)*yt,0,He||V>.5?.55:0,He||V>.66?.5:0))}Ke++}function Nv(y,w,b){let L=ne*2,D=qn.klang,B=io(Pn[0]);y==="ring"?(xn(b),qe(b),Ke=0,Pt=0,Me=b+.03,ve(0,b),qn.tasten&&D.slice(0,6).forEach((W,ie)=>rs(W,.034,b+.03+ie*.09,3)),D.slice(0,6).forEach((W,ie)=>O(W,(.06-.004*ie)*(qn.tasten?.6:1),b+.02+ie*.06,L*4.5,.35,3.8)),oe(B,.28,b+.02)):y==="muendung"?(mt=Math.max(mt,Math.min(8,w+1)),Qf(b)):y==="zuenden2"?(sn=1,xn(b),qe(b),mt=0,Oe=3,Ke=0,Pt=0,Me=b+.03,ve(0,b),oe(B,.24,b+.02),O(D[0],.042,b+.02,L*4,.12,4),O(D[1],.03,b+.02,L*4,.12,4)):y==="bruch"?(xn(b),qe(b),sn=qn.hub,Oe=5,Zi=0,Ke=0,Pt=0,Ce=!0,Me=b+.02,Dt=Math.max(Dt,.8),Wn=b+8*L,en=-1,Ln=0,xe||v.gain.setTargetAtTime(oi(),b,.015),ve(0,b),[[D[0],.034,5.5],[D[1],.024,5],[D[2],.032,5],[D[3],.026,4.5],[D[4],.024,4]].forEach(W=>O(W[0],W[1],b+.015,L*3.2,.045,W[2])),B-12>=28&&oe(B-12,.2,b+.015),kr(b,.04)):y==="werk"&&(xn(b),qe(b),Zi=w+1,Ke=0,Pt=0,Ce=!1,Me=b+4*L,Wn=0,bt=.42,js(.45),ve(0,b),D.forEach((W,ie)=>O(W,[.042,.03,.042,.034,.034,.04,.034,.03,.034][ie],b+.012,L*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][ie])),oe(B,.46,b+.012),B-12>=28&&oe(B-12,.26,b+.012),qn.glocken.forEach((W,ie)=>qt(Dn(W)/sn,[.09,.075,.065,.05][ie],.015,5)),kr(b,.065))}let Un=!jt&&!Ye?null:c!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:no.concat(Jf)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Bv=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],Oc=-99;function ed(y,w,b,L,D){let B=Un.tasten[y],W=[B[0],B[1],B[2],B[1],B[0]+12,B[1],B[2],B[1]][w],ie=b*(w===0?1.25:w===4?1.1:.8);rs(W,ie,L,ne*2.4),D>0&&rs(W+12,ie*D*.7,L,ne*2)}function Fm(y,w,b,L,D){let B=Bv[w%4][b];if(B<0||!(L>0))return;let W=Un.tasten[y],ie=[W[0]+24,W[1]+24,W[2]+24,W[0]+36,W[1]+36][B];qt(Dn(ie)/sn,L,Math.max(0,D-d.currentTime),2.6,ri),rs(ie-12,L*(b%4===0?.55:.4),D,ne*3)}function Ov(y,w){let b=Math.max(w,Me);for(;b-ne>w+.01;)b-=ne;if(b<Wi+ne*.9&&(b=Wi+ne),b>w+ne*6)return;Wi=b;let L=Un.lsg[Math.max(0,Math.min(7,y))],D=Math.max(0,b-d.currentTime);rs(L,.09,b,1.7),rs(L-12,.04,b,1.5),qt(Dn(L+12)/sn,.075,D,3.2),qt(Dn(L+19)/sn,.028,D+ne,2.4),y>=7&&qt(Dn(L+24)/sn,.03,D+2*ne,3.2),oe(io(Pn[Ue]||Pn[0]),.06,b)}function zv(y){let w=Ke%8,b=(Ke>>3)%8,L=b%4;w===0&&b===0&&Pt++;let D=jf(),B=Dt,W=1-.7*St,ie=Oe===5?Un.hub:1;sn!==ie&&w===0&&(sn=ie,Ue=-1);let ye=D.m===3&&D.e>.55,Ae=D.m<2?0:D.halt||ye?Un.dom:Un.folge[L],Xe=Pn[Ae],$e=io(Xe);if(w===0&&Ae!==Ue&&ve(Ae,y),w===0){let V=D.m<2?.5:D.m===2?.3:D.m===3?.3+.25*D.e:D.m===4?.32+.28*D.e:.1;Math.abs(V-bt)>.03&&(bt=V,js(D.m===5?.5:1.1))}if(D.m===0)w===0&&oe($e,.04,y);else if(D.m===1)w===0&&(oe($e,.05+.07*B,y),O(Xe+12,.018+.012*Ct,y,ne*7,.3,3.4)),w%2===0&&Ct>.3&&rs(Un.tasten[0][(w>>1)%3],.01+.014*Ct,y,ne*2.4);else if(D.m===2){let V=Oe===3,He=V?.82+.04*mt:.9,yt=(.6+.4*B)*He;ed(Ae,w,(.02+.012*B)*He,y,0),w===0&&(O(Xe+12,.02*yt,y,ne*7.6,.3,3.4),V&&oe($e,(.05+.06*B)*He,y),cs(Un.mel[b],y,(.056+.028*B)*He,Un.wie,Un.wie?V&&mt>=4?.35:0:V&&mt>=6?.4:0,Un.wie||V&&mt>=3?.4:.22,3.2)),V&&mt>=2&&Nt(Xe+(w%2?12:0),(.006+.004*mt+.016*B)*He,y),V&&mt>=5&&w===4&&oe($e,.045*He,y)}else if(D.m===3){let V=D.e,He=(.55+.45*B)*(1.15+.75*V)*(Un.wie?1.35:1);if(w===0||w===4||V>.5&&(w===3||w===6)?oe($e,((w===0?.12:.07)+.16*V)*He,y):V>.72&&oe($e,(.04+.5*(V-.72))*He,y),V>.86&&oe($e,(.04+.45*(V-.72))*He,y+ne/2),Nt(Xe+(w%2?12:0),(.03+.06*V)*He,y),V>.4&&Nt(Xe+12+[0,7,12,7][w%4],(.012+.035*V)*He,y),V>.82&&Nt(Xe+(w%2?0:12),(.02+.03*V)*He,y+ne/2),V>.3&&(Hn((.01+.03*V)*He,y),V>.6&&Hn((.006+.022*V)*He,y+ne/2)),ed(Ae,w,(.022+.014*V)*He,y,V>.3?V:0),!ye)w===0&&(O(Xe+12,(.03+.03*V)*He,y,ne*7.6,.25,3.8),cs(Un.mel[b],y,(.06+.04*V)*He,Un.wie,Un.wie?0:.3+.5*V,.4,3.4),Un.wie&&V>.15&&cs(Un.mel[b],y,(.02+.07*V)*He,0,V>.35?.5:0,0,3.4));else{let yt=Math.min(3,Math.floor((V-.55)/.45*4));if(yt!==en||w===0&&y-qi>ne*3.5){let gn=yt!==en,Vn=ne*(gn&&w?5:7.5),As=Un.steig[yt];en=yt,qi=y,O(As,(.065+.045*V)*He,y,Vn,.1),O(As-12,(.04+.03*V)*He,y,Vn,.1,4.2),gn&&qt(Dn(As+12)/sn,.04,Math.max(0,y-d.currentTime),2.4,ri),yt>=2&&O(Un.halt[0]-12,.04*He,y,Vn,.12,4),yt===3&&Un.halt.forEach(qv=>O(qv,.044*He,y,Vn,.12))}}}else if(D.m===4){let V=D.e,He=Pt===1&&Ce,yt=(.3+.7*B)*(.75+1.25*V),gn=[1,0,0,V>.45?.45:0,.6,0,V>.45?.5:0,V>.7?.3:0][w];D.halt?(oe($e,(w===0?.2:.06+.3*(V-.5))*yt,y),V>.93&&oe($e,(.05+.3*(V-.5))*yt,y+ne/2)):gn&&oe($e,.34*gn*yt,y),w===0&&(He||V>.7)&&$e-12>=28&&oe($e-12,.16*yt,y),Nt(Xe+(w%2?12:0),(.03+.05*V)*yt,y),V>.55&&Nt(Xe+12+[0,7,12,7][w%4],(.018+.03*V)*yt,y),V>.8&&Nt(Xe+(w%2?0:12),(.02+.03*V)*yt,y+ne/2),V>.6&&(w%2&&Hn((.01+.03*V)*yt,y),V>.85&&Hn((.008+.02*V)*yt,y+ne/2)),D.halt||ed(Ae,w,.026*yt,y,.7),w===0&&(O(Xe+12,(.02+.014*V)*yt,y,ne*7.6,.2,3.6),D.halt?Un.halt.forEach((Vn,As)=>{O(Vn,(.045+.035*V)*yt,y,ne*7.6,.1),As===2&&O(Vn+12,(.03+.03*V)*yt,y,ne*7.6,.1)}):cs(Un.mel[b],y,(.052+.05*V)*yt,0,He||V>.5?.55:.25,He||V>.66?.5:.28))}else{let V=f(0,8*ne,y-Oc),He=(.62+.38*B)*W*(.4+.6*V);Fm(Ae,b,w,.085*He,y),w===0&&(O(Xe+12,.019*He,y,ne*7.6,.4,3.2),rs(Un.tasten[Ae][0],.032*He,y,ne*6),rs(Un.tasten[Ae][2],.022*He,y,ne*6))}ye||(en=-1),Ke++}function kv(y,w,b){let L=ne*2,D=Un.klang,B=io(Pn[0]);y==="ring"?(xn(b),qe(b),Ke=0,Pt=0,Me=b+2*L,ve(0,b),D.slice(1,8).forEach((W,ie)=>rs(W,(Un.wie?.05:.04)+.003*ie,b+.03+ie*.085,3.2)),qt(Dn(D[8])/sn,.055,.03+7*.085,3.4),D.slice(0,5).forEach((W,ie)=>O(W,.034-.003*ie,b+.02+ie*.06,L*4,.35,3.6)),oe(B,.26,b+.02)):y==="muendung"?(mt=Math.max(mt,Math.min(8,w+1)),Ov(w,b)):y==="zuenden2"?(sn=1,xn(b),qe(b),mt=0,Oe=3,Ke=0,Pt=0,Me=b+.03,ve(0,b),oe(B,.22,b+.02),O(D[0],.036,b+.02,L*4,.12,3.8),O(D[1],.026,b+.02,L*4,.12,3.8)):y==="bruch"?(xn(b),qe(b),sn=Un.hub,Oe=5,Zi=0,Ke=0,Pt=0,Ce=!0,Me=b+.02,Dt=Math.max(Dt,.8),Wn=b+8*L,en=-1,Ln=0,xe||v.gain.setTargetAtTime(oi(),b,.015),ve(0,b),[[D[0],.034,5],[D[1],.024,4.6],[D[2],.032,4.6],[D[3],.026,4.2],[D[4],.024,4]].forEach(W=>O(W[0],W[1],b+.015,L*3.2,.045,W[2])),B-12>=28&&oe(B-12,.2,b+.015),kr(b,.04)):y==="werk"&&(xn(b),qe(b),Zi=w+1,Ke=0,Pt=0,Ce=!1,Me=b+2*L,Wn=0,Oc=b,bt=.1,js(.45),ve(0,b),D.forEach((W,ie)=>O(W,[.04,.028,.04,.034,.034,.04,.034,.03,.034][ie],b+.012,L*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][ie])),oe(B,.46,b+.012),B-12>=28&&oe(B-12,.26,b+.012),Un.glocken.forEach((W,ie)=>qt(Dn(W)/sn,[.09,.075,.065,.05][ie],.015,5)),kr(b,.065))}let Nm=Math.pow(2,2/12);function Hv(y,w){let b=Math.max(w,Me);for(;b-ne>w+.01;)b-=ne;if(b<Wi+ne*.9&&(b=Wi+ne),b>w+ne*6)return;Wi=b;let L=Un.lsg[Math.max(0,Math.min(7,y))],D=Math.max(0,b-d.currentTime);O(L,.062,b,.9,.025,5),O(L-12,.03,b,.8,.03,4.4),qt(Dn(L+12)/sn,.07,D,2.8),y>=7&&qt(Dn(L+19)/sn,.03,D+ne,2.6),oe(io(Pn[Ue]||Pn[0]),.09,b)}function Vv(y){let w=Ke%8,b=(Ke>>3)%8,L=b%4;w===0&&b===0&&Pt++;let D=jf(),B=Dt,W=1-.7*St,ie=Oe===5&&Zi>=2?Nm:1;sn!==ie&&w===0&&(sn=ie,Ue=-1);let ye=Oe===4&&ue>.55,Ae=Oe===5&&D.m===4&&D.halt,Xe=Oe===0||Oe===2?0:ye||Ae?1:L,$e=Pn[Xe];if(w===0&&Xe!==Ue&&ve(Xe,y),w===0){let V=Oe<4?.45:Oe===4?.4+.22*ue:D.m===4?.34+(Ve?.32:.22)*D.e:.12;Math.abs(V-bt)>.03&&(bt=V,js(D.m===5?.5:1.1))}if(Oe===0)w===0&&oe(41,.04,y);else if(Oe===1)w===0&&(oe($e,.07+.1*B,y),O($e+12,.023+.016*Ct,y,ne*7,.3),O($e+19,.011+.01*Ct,y,ne*7,.4)),B>.12&&Nt($e+(w%2?12:0),.02+.035*B,y);else if(Oe===2){let V=f(I.ring[0],I.zuend,si);w%2===0&&oe(w%4?36:41,.06+.2*V,y),Nt(41+(w%2?12:0),.03+.05*V,y),w===0&&O(60,.04+.03*V,y,ne*7,.2)}else if(Oe===3){let V=.86+.035*mt;w===0?oe($e,(.14+.1*B)*V,y):w===4&&oe($e,(.06+.06*B)*V,y),Nt($e+[0,12,7,12][w%4],(.028+.04*B)*V,y),w===0&&(O($e+12,.02*V,y,ne*7.5,.25,3.6),Xi(L,y,ne*2,(.056+.03*B)*V,b===0||mt>=3,Ve&&mt>=6,no))}else if(Oe===4){let V=ue,He=Ve?1.08+.32*V:1;w===0||w===4||V>.5&&(w===3||w===6)?oe($e,((w===0?.2:.12)+.14*V)*He,y):V>.72&&oe(36,(.05+.5*(V-.72))*He,y),V>.84&&oe(36,(.04+.45*(V-.72))*He,y+ne/2),Nt($e+(w%2?12:0),(.045+.05*V)*He,y),V>.3&&(Hn(.012+.035*V,y),Hn(.008+.025*V,y+ne/2)),Ve&&V>.4&&Nt($e+12+[0,7,12,7][w%4],(.018+.04*V)*He,y+ne/2);let yt=Math.min(3,Math.floor(V*4));if(yt!==en||w===0&&y-qi>ne*3.5){let gn=yt!==en,Vn=ne*(gn&&w?5:7.5),As=[67,72,74,76][yt];en=yt,qi=y,O(As,(.06+.04*V)*He,y,Vn,.1),Ve&&(O(As-12,(.04+.03*V)*He,y,Vn,.1,4.4),yt>=1&&O(48,.04*He,y,Vn,.12,4.6),gn&&oe(36,.3*He,y)),yt===3&&(O(72,.042*He,y,Vn,.12),O(67,.042*He,y,Vn,.12),O(60,.036*He,y,Vn,.12),Ve&&O(79,.03*He,y,Vn,.12))}}else if(D.m===4){let V=D.e,He=Pt===1&&Ce&&b<4,yt=b<4,gn=(.3+.7*B)*W*(Ve?.82+.78*V:.72+.62*V),Vn=[.42,0,0,V>.5?.22:.14,.28,0,.2,V>.7?.24:.1][w];Ae?(oe(36,(w===0?.22:.06+.34*(V-.5))*gn,y),(V>.93||Ve)&&oe(36,(.04+.3*(V-.5))*gn,y+ne/2)):Vn&&oe($e,Vn*1.1*gn,y),w===0&&!Ae&&(He||V>.7||Ve)&&oe($e-12,.17*gn,y),Nt($e+[0,12,7,12][w%4],(.03+.05*V)*gn,y),V>(Ve?.5:.62)&&Nt($e+12+[0,7,12,7][w%4],(.016+.03*V)*gn,y+ne/2),V>.6&&(w%2&&Hn((.01+.03*V)*gn,y),V>.85&&Hn((.008+.02*V)*gn,y+ne/2)),w===0&&(O($e+12,(.026+.02*V)*gn,y,ne*7.5,.2,4.5),Ve&&O($e+19,(.014+.014*V)*gn,y,ne*7.5,.25,4.2),Ae?([60,64,67].forEach(As=>O(As,(.045+.035*V)*gn,y,ne*7.5,.1)),O(76,(.03+.03*V)*gn,y,ne*7.5,.1),Ve&&O(79,(.024+.02*V)*gn,y,ne*7.5,.1)):Xi(L,y,ne*2,(.05+.042*V)*gn,yt||He,!yt||He||Ve&&V>.5,yt?no:Jf))}else{let V=f(0,8*ne,y-Oc),He=(.62+.38*B)*W*(.4+.6*V);Fm(Xe,b,w,(Ve?.078:.068)*He,y),w===0&&(O($e+12,.021*He,y,ne*7.6,.4,3.2),O($e+24,.011*He,y,ne*7.6,.5,3.2))}Oe!==4&&(en=-1),Ke++}function Gv(y,w,b){let L=ne*2;if(y==="ring")Un.klang.slice(0,6).forEach((D,B)=>rs(D,.034,b+.03+B*.09,3)),Un.klang.slice(0,6).forEach((D,B)=>O(D,(.05-.004*B)*.7,b+.02+B*.06,L*4,.35,3.8)),oe(41,.26,b+.02);else if(y==="muendung")mt=Math.max(mt,Math.min(8,w+1)),Hv(w,b);else if(y==="zuenden2")sn=1,xn(b),qe(b),mt=0,Oe=3,Ke=0,Pt=0,Me=b+.03,Dt=Math.max(Dt,.7),Wn=b+4*L,oe(29,.28,b+.02);else if(y==="bruch"){let D=b+(Ve?4:2)*L;if(sn=1,xn(b),qe(b),Oe=5,Zi=0,Ke=0,Pt=0,Ce=!0,Me=D,Dt=Math.max(Dt,Ve?.85:.8),Wn=D+8*L,en=-1,Ln=0,xe||v.gain.setTargetAtTime(oi(),b,.015),ve(0,b),!Ve)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(B=>O(B[0],B[1],b+.015,L*2.3,.045,B[2])),oe(41,.3,b+.015),oe(41,.15,b+L),Nt(41,.07,b+L),oe(48,.2,b+1.5*L),Nt(48,.08,b+1.5*L),oe(48,.25,b+1.75*L),Nt(53,.09,b+1.75*L),ls(.035,b+.9*L,1.05*L);else{bt=.66,js(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(W=>O(W[0],W[1],b+.015,L*1.8,.045,W[2])),oe(41,.34,b+.015),oe(29,.22,b+.015),kr(b,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(W){let ie=b+W[1]*L;O(W[0],W[3],ie,W[2]*L*.95,.04,4.6),O(W[0]-12,W[3]*.6,ie,W[2]*L*.95,.05,4.6),oe(W[0]===60?36:41,.2+.06*W[1],ie),Nt(W[0]-24,.07,ie)}),O(53,.04,b+2*L,L*.95,.05,5),O(41,.04,b+2*L,L*.95,.05,5.5);let B=b+3*L;ve(1,B),O(72,.09,B,L*.98,.04,4.4),O(60,.05,B,L*.98,.05,4.6),[36,48,55,64].forEach(W=>O(W,.04,B,L*.98,.05,5));for(let W=0;W<4;W++)oe(36,.14+.07*W,B+W*ne/2),Nt(36+(W%2?12:0),.06+.012*W,B+W*ne/2);ls(.04,B+.05,L*.9)}}else y==="werk"&&(xn(b),qe(b),Zi=w+1,sn=w?Nm:1,Ke=0,Pt=0,Ce=!1,Me=b+2*L,Wn=0,Oc=b,bt=.12,js(.45),ve(0,b),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(D=>O(D[0],D[1]*(Ve?1.12:1),b+.012,L*2.6,.04,D[2])),oe(41,.42,b+.012),oe(29,.22,b+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(D=>qt(Dn(D[0])/sn,D[1],.015,4.5)),kr(b,.06))}function Wv(y,w,b){if(Ye){Gv(y,w,b);return}if(jt){kv(y,w,b);return}if(at){Nv(y,w,b);return}if(c==="t"){Cv(y,w,b);return}if(c==="u"){Iv(y,w,b);return}if(y==="ring"?(O(45,.05,0,3.2,.3),O(52,.04,0,3.2,.3),oe(45,.22)):y==="muendung"&&(mt=Math.max(mt,Math.min(8,w+1))),y==="werk"&&c==="r"&&(oe(38,.45),oe(26,.25),w===0?(ve(3),[48,55,64].forEach(L=>O(L,.06,0,3,.1))):(ve(0),[50,57,62].forEach(L=>O(L,.06,0,3,.1))),ci=Ue,Ri=1,de=b),c==="r"){if(y==="zuenden2")mt=0,ve(0),oe(38,.45),oe(26,.28),Xi(0,b+.06,.3,.085,!0),de=b;else if(y==="muendung"){let L=w%4;ve(L),oe(Pn[L],w>=4?.3:.16),Xi(L,b+.03,.27,w>=4?.08:.06,w>=4),de=b,Ri=0}else if(y==="bruch"){Oe=5,Ri=0,ci=0,xi=0;let L=.7,D=4*L,B=b+.3;he=B+4*D+2.5;for(let ie=0;ie<4;ie++){let ye=B+ie*D;ve(ie,ye),Xi(ie,ye,L,.1,!0),oe(Pn[ie],.42,ye),oe(Pn[ie],.2,ye+2*L),oe(Pn[ie],.14,ye+3.5*L);for(let Ae=0;Ae<8;Ae++)Nt(Pn[ie]+(Ae%2?12:0),.05,ye+Ae*L/2)}let W=B+4*D;ve(0,W),O(74,.11,W,3.2),O(62,.08,W,3.2),oe(38,.5,W),oe(26,.3,W),qt(Dn(86),.06,W-d.currentTime,4)}}else if(y==="zuenden2")xn(b),mt=0,Oe=3,Ke=0,Me=b+.03,oe(26,.28),Xi(0,b+.04,ne*2,.08,!0);else if(y==="muendung"){let L=Math.max(b,Me);for(;L-ne>b+.01;)L-=ne;L-Wi>ne*.9&&(Wi=L,oe(Pn[Ue],.14,L),Nt(Pn[Ue]+12,.07,L))}else if(y==="bruch"){let L=ne*2,D=b+2*L;xn(b),Oe=5,Ke=0,Pt=0,Ce=!0,Me=D,Dt=Math.max(Dt,.8),Wn=D+8*L,en=-1,qe(b),Ln=0,xe||v.gain.setTargetAtTime(oi(),b,.015),ve(0,b),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(B=>O(B[0],B[1],b+.015,L*2.3,.045,B[2])),oe(38,.3,b+.015),oe(38,.15,b+L),Nt(38,.07,b+L),oe(45,.2,b+1.5*L),Nt(45,.08,b+1.5*L),oe(45,.25,b+1.75*L),Nt(50,.09,b+1.75*L),ls(.035,b+.9*L,1.05*L)}else if(y==="werk"){let L=ne*2,D=Pn[Ue]||38,B=0;for(let W=Me-ne;W>b+.012;W-=ne)B++;xn(b),qe(b);for(let W=1;W<=B;W++)(Ke-W)%32===0&&Pt--;Ke=Math.max(0,Ke-B),Me=b+.012,ui=Me,Ce=!1,Dt=Math.max(Dt,.6),Wn=b+4*L,[[D,.05,5.5],[D+12,.06,5],[D+19,.05,5],[D+24,.06,4],[D+31,.045,3.4],[D+36,.05,3.2]].forEach(W=>O(W[0],W[1],b+.012,L*2.1,.04,W[2])),oe(D,.4,b+.012),oe(D-12,.2,b+.012),[[D+36,.085],[D+43,.07],[D+48,.055]].forEach((W,ie)=>qt(Dn(W[0]),W[1],.015+ie*.012,4.2));{let W=d.createBufferSource(),ie=d.createBiquadFilter(),ye=d.createGain();W.buffer=Qn(1.3,1.8),ie.type="highpass",ie.frequency.value=2600,ie.Q.value=.5,ye.gain.setValueAtTime(1e-4,b),ye.gain.exponentialRampToValueAtTime(.055,b+.03),ye.gain.exponentialRampToValueAtTime(1e-4,b+1.2),W.connect(ie),ie.connect(ye),ye.connect(v),ye.connect(C),W.start(b)}}}function js(y){if(!d)return;let w=d.currentTime,b=[.17,.13,.1*Te,.085*Te,.07*Te];q.forEach((L,D)=>{L.g.gain.setTargetAtTime(b[D]*bt,w,y||1.4)}),_.frequency.setTargetAtTime(230+2500*Math.pow(Te,1.4),w,1)}function Bm(){if(se||!d&&!Qs())return!1;if(d.state==="suspended"&&d.resume(),!re){re=!0,v.gain.setTargetAtTime(oi(),d.currentTime,.9),js();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Jn&&!En&&(En=setInterval(function(){re&&!se&&!xe&&!document.hidden&&d.state==="running"&&vi>=0&&Hi(d.currentTime)},90)),!0}return{start:Bm,laeuft:()=>re&&!se,aus:()=>se,voraus:()=>d&&Jn?+(Me-d.currentTime).toFixed(3):null,schalte(){se=!se;try{sessionStorage.setItem("lw-ton",se?"aus":"an")}catch{}return se?(d&&v.gain.setTargetAtTime(0,d.currentTime,.15),re=!1):Bm(),!se},takt(y,w,b,L,D){if(!re||se)return;let B=d.currentTime;Math.abs((D||0)-_e)>.02&&(_e=D||0,xe||v.gain.setTargetAtTime(oi(),B,2.2));let W=(jt?.55:Ye?.62:1)*(L?(.35+.65*f(fe+.005,.62,w))*(1-.72*f(.84,.97,w))*((at||Ye)&&Zi?.5:1):at&&w>=I.ring[0]?.2+.12*f(I.linie,fe,w):0);Math.abs(W-Te)>.02&&(Te=W,js());let ie=Math.min(1,Math.abs(b)*9);z.gain.setTargetAtTime(ie*.16,B,.12),j.frequency.setTargetAtTime(350+ie*1500,B,.2),ss&&cl(y,w,b,L,B,ie);{let ye=w>=I.eng[0]&&w<I.zuend?Math.floor((w-I.eng[0])/(I.zuend-I.eng[0])*6):-1;ye>kn&&ye>=0&&b>0&&(qt(Jt[ye],.03+.006*ye,0,1.3),ss&&oe(ye%2?Xt+7:Xt,.1+.035*ye)),kn=ye}if(ot+=y,!ss&&ot>13&&(ot=0,Ue=(Ue+1)%wt.length,q.forEach((ye,Ae)=>ye.os.forEach(Xe=>Xe.frequency.setTargetAtTime(wt[Ue][Ae],B,1.3)))),rt-=y*(1+ie*2),rt<=0){rt=((L?.7:1.8)+Math.random()*(L?1.9:3.2))*(1+2.5*_e);let ye=L?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);(at||Ye)&&w>=I.ring[0]||qt(me[ye]*(Ue===1&&!ss?.943874:1),(L?.05:.035)*(1-.5*_e),0,3)}},ereignis(y,w){if(!re||se)return;let b=d.currentTime;if(ss&&Wv(y,w,b),y==="bruch"){let L=d.createOscillator(),D=d.createGain();L.type="sine",L.frequency.setValueAtTime(96,b),L.frequency.exponentialRampToValueAtTime(30,b+1.5);let B=at?.36:Jn?.6:1;D.gain.setValueAtTime(.9*B,b),D.gain.exponentialRampToValueAtTime(1e-4,b+2),L.connect(D),D.connect(v),L.start(b),L.stop(b+2.1);let W=d.createBufferSource(),ie=d.createBiquadFilter(),ye=d.createGain();W.buffer=Qn(1.6,1.5),ie.type="lowpass",ie.frequency.setValueAtTime(8e3,b),ie.frequency.exponentialRampToValueAtTime(160,b+1.4),ye.gain.value=.4*B,W.connect(ie),ie.connect(ye),ye.connect(v),ye.connect(C),W.start(b),(nt==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:nt==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:c==="u"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((Ae,Xe)=>qt(Ae,(at?.07:.11)*(B<1?.7:1),.03+Xe*.07,4.5)),Te=.5,js()}else if(y==="werk"&&!Jn){let L=d.createOscillator(),D=d.createGain();L.type="sine",L.frequency.setValueAtTime(110,b),L.frequency.exponentialRampToValueAtTime(41,b+1.2),D.gain.setValueAtTime(.55,b),D.gain.exponentialRampToValueAtTime(1e-4,b+1.6),L.connect(D),D.connect(v),L.start(b),L.stop(b+1.7);let B=d.createBufferSource(),W=d.createBiquadFilter(),ie=d.createGain();B.buffer=Qn(1.3,1.8),W.type="lowpass",W.frequency.setValueAtTime(400,b),W.frequency.exponentialRampToValueAtTime(5200,b+.5),ie.gain.value=.16,B.connect(W),W.connect(ie),ie.connect(v),ie.connect(C),B.start(b),(c==="s"?w?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:w?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((ye,Ae)=>qt(ye,.1-Ae*.012,.04+Ae*.09,4.2))}else if(y==="ring"){nt==="w"?(qt(1318.51,.075,0,3.6),qt(2637.02,.03,.02,3),qt(1760,.035,.09,3.2)):(qt(1174.66,.075,0,3.6),qt(2349.32,.04,.02,3),qt(1760,.035,.09,3.2));let L=d.createBufferSource(),D=d.createBiquadFilter(),B=d.createGain();L.buffer=Qn(1.1,1.6),D.type="bandpass",D.Q.value=1.1,D.frequency.value=1500,B.gain.setValueAtTime(1e-4,b),B.gain.exponentialRampToValueAtTime(.04,b+.12),B.gain.exponentialRampToValueAtTime(1e-4,b+1),L.connect(D),D.connect(B),B.connect(v),B.connect(C),L.start(b)}else if(y==="enger")qt(nt==="w"?659.25:587.33,.03,.1,2);else if(y==="zuenden2"){let L=d.createOscillator(),D=d.createOscillator(),B=d.createGain();L.type="sine",D.type="sine",L.frequency.value=nt==="v"?98:nt==="w"?110:65.41,D.frequency.value=L.frequency.value*2;let W=d.createGain();W.gain.value=.3,D.connect(W),W.connect(B),B.gain.setValueAtTime(1e-4,b),B.gain.exponentialRampToValueAtTime(.4,b+.02),B.gain.exponentialRampToValueAtTime(1e-4,b+1.4),L.connect(B),B.connect(v),B.connect(C),L.start(b),D.start(b),L.stop(b+1.5),D.stop(b+1.5);let ie=d.createBufferSource(),ye=d.createBiquadFilter(),Ae=d.createGain();ie.buffer=Qn(.7,3),ye.type="lowpass",ye.frequency.value=1500,ye.Q.value=.5,Ae.gain.value=.13,ie.connect(ye),ye.connect(Ae),Ae.connect(v),Ae.connect(C),ie.start(b),(nt==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((Xe,$e)=>qt(Xe[0],Xe[1],.02+$e*.045,4.2))}else if(y==="muendung"&&!jt&&!Ye){let L=me[2+w%8];qt(L,.05,0,3.4),qt(L*1.5,.018,.06,2.6);let D=d.createOscillator(),B=d.createGain();D.type="sine",D.frequency.value=L/4,B.gain.setValueAtTime(1e-4,b),B.gain.exponentialRampToValueAtTime(.07,b+.12),B.gain.exponentialRampToValueAtTime(1e-4,b+1.6),D.connect(B),B.connect(v),D.start(b),D.stop(b+1.7)}else if(y==="zuenden")qt(1174.66,.11,0,3.6),qt(2349.32,.035,.015,2.2),qt(1760,.045,.11,3.2);else if(y==="welle")qt(me[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(y==="tipp")qt(me[4+w%9],.016,0,.8);else if(y==="funke")qt(1174.66,.09,0,3),qt(1760,.06,.12,3.4);else if(y==="feld")qt(1174.66,.045,0,2.6),qt(1760,.03,.12,2.8);else if(y==="bahn")qt(me[2+w%7],.04,0,2.2);else if(y==="idee")Ct=p(w,0,1);else if(y==="wunsch"){let L=Re[Math.min(Re.length-1,Math.floor(Ct*Re.length))];pr(L,.13),qt(L*1.5,.04,.07,2.2)}},ducke(y){xe=y,d&&re&&v.gain.setTargetAtTime(oi(),d.currentTime,y?Jn?.7:.25:.8)},pegel(){if(!H)return 0;let y=new Float32Array(H.fftSize);H.getFloatTimeDomainData(y);let w=0;for(let b=0;b<y.length;b++)w+=y[b]*y[b];return Math.sqrt(w/y.length)},zustand(){return d?d.state:"keiner"},messer(){return H},leiser(){return _e},stille(y){Math.abs(y-Js)<.01||(Js=y,d&&re&&!xe&&v.gain.setTargetAtTime(oi(),d.currentTime,.6))},stilleWert(){return Js}}})(r);function lr(c){let d=c.length,v=[];for(let _=0;_<d;_++){let C=c[Math.max(0,_-1)],H=c[Math.min(d-1,_+1)],q=(H[1]-C[1])/(H[0]-C[0]);if(_>0&&_<d-1){let z=(c[_][1]-C[1])/(c[_][0]-C[0]),j=(H[1]-c[_][1])/(H[0]-c[_][0]);q=z*j<=0?0:Math.sign(z)*Math.min(Math.abs(q),3*Math.abs(z),3*Math.abs(j))}v.push(q)}return function(_){let C=0;for(;C<d-2&&_>c[C+1][0];)C++;let H=c[C],q=c[C+1],z=q[0]-H[0],j=p((_-H[0])/z,0,1),se=j*j,re=se*j;return(2*re-3*se+1)*H[1]+(re-2*se+j)*z*v[C]+(-2*re+3*se)*q[1]+(re-se)*z*v[C+1]}}let Hg=1.35,Ip=.25,lf=[5,5],cf=null,Wo=null,Lp=null,Dp=null,Up=null,Fp=null,Np=null,Bp=null,Op=null,Xa=45,Vg=112;function Gg(){let c=Qt.aspect,d=Math.tan(Xa*Math.PI/360),v=c<.8;lf=st.map(Ue=>Math.max(Ue.b/((v?.94:.7)*2*d*c),Ue.h/(.62*2*d)));let[_,C]=st,H=lf,q=tt,z=I,j=v?1.25:1;Wo=lr([[0,ce],[z.auftakt,ce+.1],[z.ideen[0],Be],[.106,Be+(Et-Be)*.205],[.13,Be+(Et-Be)*.494],[.152,Be+(Et-Be)*.759],[z.ideen[1],Et],[z.zuend,Ft],[z.schuss,Ft+Kt],[z.loesungen,Ft+Kt+.55],[z.linie,Ne(tn-1)+.35],[.32,-2.3],[.347,-1.15],[z.eintritt,lt-.05],[z.bruch,0],[.378,3.4],[.392,5.2],[z.faecher,7.6],[z.lenken[0],P],[z.lenken[1],te],[z.bahnen,te+2.2],[.62,_.oben_s-2.8],[z.werk1[0],_.oben_s],[z.werk1[1],_.unten_s+.4],[z.werk1[2],_.unten_s+1.3],[z.andere,_.unten_s+4.8],[.762,C.oben_s-3.85],[z.werk2[0],C.oben_s],[z.werk2[1],C.unten_s+.4],[z.werk2[2],C.unten_s+1.3],[.875,C.unten_s+5],[.915,q-2.5],[z.schluss,q],[.945,q+1.5],[1,q+3]]);let se=v?.74:1,re=[[0,.05,4.4],[z.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[z.ideen[1],.03,6.4],[.1815,-.02,5.95],[z.zuend,-.06,5],[z.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Ue=>[Ue[0],Wo(Ue[0])-Ue[1]*2*Ue[2]*se*d,Ue[2]*se]),xe=Ue=>[Ue,Wo(Ue)-Hg];cf=lr(re.map(Ue=>[Ue[0],Ue[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],xe(.408),xe(z.faecher),xe(z.lenken[0]),xe(z.lenken[1]),xe(z.bahnen),xe(.62),[.638,_.s-2.9],[z.werk1[1],_.s-.12],[z.werk1[2],_.s+.45],xe(z.andere),xe(.762),[.779,C.s-3],[z.werk2[1],C.s-.12],[z.werk2[2],C.s+.45],xe(.875),[.915,q-3.2],[.935,q-.1],[1,q]]));let _e=v?(6*Je+1.6)/(2*d*c):Math.max(p(innerHeight/(224*d)*.93,6.4,9.2),4.9/(d*c)),Te=6.2;Vg=v?0:112,Lp=lr(re.map(Ue=>[Ue[1],Ue[2]]).concat([[-3.3,6.3*se],[-1.6,(v?5.3:6)*j],[-.4,(v?5.35:5.45)*j],[1.5,5.6*j],[4.2,_e*.94],[6.5,_e],[_.s-6.2,_e],[_.s-1.6,H[0]],[_.s+.8,H[0]],[_.s+5.5,_e],[C.s-6.5,_e],[C.s-1.6,H[1]],[C.s+.8,H[1]],[q-2,Te],[q,Te]])),Dp=lr([[ce-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[q,0]]),Up=lr([[ce-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[_.s-5.5,.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,.5],[C.s-5.5,.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,.5],[q-6,.5],[q-1,0],[q,0]]),Fp=lr([[ce-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[_.s-5.5,1.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,1.5],[C.s-5.5,1.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,1.5],[q-6,1.5],[q-1,0],[q,0]]),Ic=Im(),Np=lr([[ce-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,it],[q,it]]),Bp=lr([[ce-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,it],[q,it]]),Op=lr([[ce-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[_.s-4,.42],[_.s-1.2,.24],[_.s+.8,.24],[_.s+5,.42],[C.s-4,.42],[C.s-1.2,.24],[C.s+.8,.24],[C.s+5,.42],[q-3,.4],[q-.5,.17],[q,.17]]),Ip=.04*2*4.5*se*d*c,_t.uRadK.value=v?.85:1,ni(v),iv()}let Vi=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let d=c.getAttribute("data-lw-st").split(",");return{el:c,von:+d[0],bis:+d[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(v=>({el:v,ab:+v.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),zp=Vi.find(c=>c.ort==="anfrage"),pc=zp?zp.von:.935;function kp(c){let d=Vi.length?Vi[0].ort:"";return Vi.forEach(v=>{v.ort&&c>=v.von-.004&&(d=v.ort)}),d}l&&Vi.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let Hp=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),mc=e.querySelector(".lw-weg"),Za=0;function Vp(){return Za||(Za=Math.max(1,(mc?mc.offsetHeight:i.scrollHeight)-innerHeight)),Za}window.addEventListener("resize",function(){Za=0}),window.addEventListener("load",function(){Za=0});let qo=1,Wg=0;function qg(){if(qo>Vi.length||Wg++%3)return;let c=qo>1?Vi[qo-1]:null,d=Vi[qo]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),d&&!(d.sicht>0)&&(d.el.style.visibility="visible",d.el.style.opacity=".012"),qo++}let Gp=-9,Wp=-9,qp=0;function Xg(c,d){let v=innerHeight;Math.abs(c-Gp)<1e-6&&Math.abs(d-Wp)<.004&&v===qp||(Gp=c,Wp=d,qp=v,Vi.forEach((_,C)=>{let H=_.dv||(_.dv=1/xf(_.von)),q=_.db||(_.db=1/xf(_.bis)),z=_.von<=0?1:f(_.von-.004*H,_.von+.012*H,c),j=_.bis>=1?1:1-f(_.bis-.012*q,_.bis+.004*q,c),se=Math.min(z,j);if(se<=0&&_.sicht===0&&!(_.bleibt&&c>_.bis&&c<_.bis+.06))return;let re=se;if(_.bleibt){let _e=1-f(_.bis+.03*q,_.bis+.044*q,c),Te=Math.min(z,_e);re=Math.max(se,Te);let Ue=re>.001?se/re:0;_.el.style.setProperty("--lw-rest",Ue.toFixed(3)),_.el.style.setProperty("--lw-glanz",p((Te-se)*1.4,0,1).toFixed(3))}if(_.sicht=re,_.el.style.opacity=re.toFixed(3),l){let _e=re>.001;_e!==_.daV&&(_.daV=_e,_.el.style.visibility=_e?"":"hidden")}let xe=C===0?-f(0,I.auftakt*1.12,c)*.12*v:(j-z)*.07*v+((_.von+_.bis)/2-c)*60;_.el.style.transform="translate3d("+(_.ort==="anfrage"?0:-d*9).toFixed(1)+"px,"+xe.toFixed(1)+"px,0)",_.el.classList.toggle("lw-da",se>.6),_.spaet.forEach(_e=>{_e.el.style.opacity=(f(_e.ab,_e.ab+.014/xf(_e.ab),c)*(_.bleibt&&re>.001?se/re:1)).toFixed(3)})}),Hp.forEach(_=>{let C=+_.getAttribute("data-lw-sprung");_.setAttribute("aria-current",Math.abs(c-C)<.06?"true":"false")}))}function gc(c,d){window.scrollTo({top:_f(c)*Vp(),behavior:d?"auto":"smooth"})}Vi.forEach((c,d)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||gc(d===0?0:(c.von+c.bis)/2,!0)})}),Hp.forEach(c=>{c.addEventListener("click",function(){gc(+c.getAttribute("data-lw-sprung"))})});let Xp=document.querySelector("#menue [data-kontakt]");Xp&&Xp.addEventListener("click",function(c){c.preventDefault(),gc(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let d=kp(Math.max(0,nn));d==="loesungen"&&!/\/lichtwerk\/([o-z]{1,2}\/)?$/.test(c.getAttribute("href").split("#")[0])&&(d="linie"),c.href=c.getAttribute("href").split("#")[0]+(d&&d!=="anfang"?"#zu="+d:"")})});let Xo=e.querySelector(".lw-weiter"),uf=Xo?Xo.querySelector("span"):null,Zp=performance.now(),hf=!1,ff=0,Eb=e.querySelector(".lw-start"),Ws=null;function Pr(){let c=un.laeuft();i.classList.toggle("lw-ton-an",c),Ws&&(Ws.setAttribute("aria-pressed",c?"true":"false"),Ws.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),Ws.title=c?"Musik aus":"Musik an")}function df(){i.classList.add("lw-gewaehlt"),ff=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(Ws=document.createElement("button"),Ws.type="button",Ws.className="rund lw-ton",Ws.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(Ws,c.firstChild),Ws.addEventListener("click",function(){un.laeuft()||un.aus()?un.schalte():un.start(),Pr(),df()}));let d=e.querySelector("[data-lw-los]"),v=e.querySelector("[data-lw-leise]");d&&d.addEventListener("click",function(){un.aus()?un.schalte():un.start(),Pr(),df(),un.ereignis("funke"),_t.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),v&&v.addEventListener("click",function(){un.aus()||un.schalte(),Pr(),df()});let _="";try{_=sessionStorage.getItem("lw-ton")||""}catch{}if(_&&i.classList.add("lw-gewaehlt"),_==="an"){un.start();let C=function(){un.start(),Pr(),window.removeEventListener("pointerdown",C,!0),window.removeEventListener("keydown",C,!0)};window.addEventListener("pointerdown",C,!0),window.addEventListener("keydown",C,!0)}Pr()})();let pf=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Ei=e.querySelector(".lw-live"),mf=Ei?Ei.querySelector("iframe"):null,Zg=Ei?Ei.querySelector("[data-lw-live-name]"):null,Yg=Ei?Ei.querySelector("[data-lw-live-neu]"):null,xs=!1;function Yp(c){let d=st[c],v=pf[c];if(!Ei||xs)return;let _=v.getBoundingClientRect();Ei.style.setProperty("--x",_.left+"px"),Ei.style.setProperty("--y",_.top+"px"),Ei.style.setProperty("--w",_.width+"px"),Ei.style.setProperty("--h",_.height+"px"),Zg.textContent=d.name,Yg.href=d.url.split("?")[0],mf.title="Website "+d.name,mf.src=d.url,Ei.hidden=!1,Ei.offsetWidth,Ei.classList.add("lw-auf"),i.classList.add("lw-fest"),xs=!0,un.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+d.name);let C=Ei.querySelector("[data-lw-live-zu]");C&&C.focus()}function vc(c){if(xs){if(xs=!1,Ei.classList.remove("lw-auf"),i.classList.remove("lw-fest"),un.ducke(!1),setTimeout(function(){xs||(Ei.hidden=!0,mf.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Hf.getDelta(),ff=performance.now()+7e3}}if(pf.forEach((c,d)=>{c.addEventListener("click",function(){un.start(),Pr(),Yp(d)})}),Ei){let c=Ei.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){vc(!1)})}window.addEventListener("popstate",function(){vc(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&xs&&vc(!1)});let Ir=e.querySelector("form"),Ya=0,Kg=0;function $g(){if(!Ir)return;let c=v=>{let _=Ir.querySelector('[name="'+v+'"]');return _&&_.value.trim()?1:0},d=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");d>Ya&&un.ereignis("feld"),Ya=d,Ir.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}Ir&&(Ir.addEventListener("input",function(){_t.uPuls.value=Math.min(1,_t.uPuls.value+.5),un.ereignis("tipp",Kg++),$g()}),Ir.addEventListener("focusin",function(){_t.uPuls.value=Math.max(_t.uPuls.value,.6),un.start(),Pr()}));let gf=!1,Lr=0,nn=-1,Zo=0,Ti=0,Dr=0,Ur=0,cr=0,Fr=0,Nr=!1,qs=null,Kp=0,la=0,Br=0,Yo=0;window.addEventListener("wheel",function(c){!xs&&c.deltaX&&(Br=p(Br+c.deltaX*.0018,-1,1)),!xs&&nn>.985&&c.deltaY&&(Xs=p(Xs+c.deltaY*.0011,0,1))},{passive:!0});let Xs=0,xc=null;window.addEventListener("touchstart",function(c){xc=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(xc===null||!c.touches[0]||nn<.985)return;let d=c.touches[0].clientY;Xs=p(Xs+(xc-d)*.0025,0,1),xc=d},{passive:!0}),document.addEventListener("keydown",function(c){nn<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Xs=p(Xs+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Xs=p(Xs-.15,0,1)))}),document.addEventListener("keydown",function(c){xs||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?Br=p(Br-.55,-1,1):c.key==="ArrowRight"&&(Br=p(Br+.55,-1,1)))});let $p=1960,Jp=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Jg=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Qp=c=>d=>{let v=0;for(;v<c.length-2&&d>c[v+1][0];)v++;let _=c[v],C=c[v+1];return _[1]+(C[1]-_[1])*f(_[0],C[0],d)},vf=Qp(l?Jg:Jp),Zs={r:$p/1400},ur=4e3,Ys=new Float64Array(ur+1);{let c=1/ur,d=C=>{let H=0,q=C(0);for(let z=1;z<=ur;z++){let j=C(z*c);H+=(q+j)*c/2,q=j}return H};Zs.f=1+(Zs.r-1)/d(Qp(Jp));let v=0,_=vf(0);for(let C=1;C<=ur;C++){let H=vf(C*c);v+=(_+H)*c/2,_=H,Ys[C]=v}if(l){Zs.r=1+(Zs.f-1)*v;let C=Zs.r*1400-$p;if(mc&&C>.5){let H=document.createElement("div");H.style.height=C.toFixed(1)+"vh",mc.appendChild(H),Za=0}}for(let C=0;C<=ur;C++)Ys[C]=C*c+(Zs.f-1)*Ys[C]}function xf(c){return 1+(Zs.f-1)*vf(c)}function _f(c){let d=p(c,0,1)*ur,v=Math.min(ur-1,Math.floor(d));return p((Ys[v]+(Ys[v+1]-Ys[v])*(d-v))/Zs.r,0,1)}function Qg(c){let d=p(c,0,1)*Zs.r,v=0,_=ur;for(;_-v>1;){let C=v+_>>1;Ys[C]<=d?v=C:_=C}return p((v+(d-Ys[v])/Math.max(1e-12,Ys[_]-Ys[v]))/ur,0,1)}function _c(){Lr=qs!==null?qs:Qg(p((window.scrollY||i.scrollTop)/Vp(),0,1))}window.addEventListener("scroll",function(){_c(),Zp=performance.now(),(window.scrollY||0)>30&&(hf=!0,Lr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let hr=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let d=c.clientX/innerWidth*2-1,v=c.clientY/innerHeight*2-1;if(Kp+=Math.hypot(d-Dr,v-Ur),Dr=d,Ur=v,Nr=!0,gf=c.pointerType==="mouse",hr&&c.pointerType==="mouse"){hr.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",hr.classList.add("lw-an");let _=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;hr.classList.toggle("lw-tauchen",!!(_&&_.hasAttribute("data-lw-tauch"))),hr.classList.toggle("lw-klick",!!(_&&!_.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Nr=!1,hr&&hr.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Nr=!1)});let yc=new Zl,Tb=h(),Ns=h(),jp=new Cs,Ka=h();function jg(c,d,v){return yc.setFromCamera({x:c,y:-d},Qt),Qt.getWorldDirection(Ns),jp.setFromNormalAndCoplanarPoint(Ns,Ka),yc.ray.intersectPlane(jp,v)}window.addEventListener("pointerdown",function(c){if(xs)return;let d=c.target;if(d&&d.closest&&d.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let v=jg(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());v&&(_t.uWelle1.value.set(v.x,v.y,v.z,_t.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!un.aus()&&(un.start(),Pr()),un.ereignis("welle"))});let em=e.querySelector(".lw-buehne"),as={w:0,h:0,pr:0,sch:0};function yf(){let c=em.clientWidth||innerWidth,d=em.clientHeight||innerHeight,v=c/d,_=ti.getPixelRatio(),C=d;l&&as.w===c&&as.pr===_&&as.sch===rr&&Math.abs(d-as.h)<as.h*.22&&(C=as.h),(as.w!==c||as.h!==C||as.pr!==_||as.sch!==rr)&&(as.w=c,as.h=C,as.pr=_,as.sch=rr,ti.setSize(c,C,!1),oa.setPixelRatio(_),oa.setSize(c,C),ef.setSize(Math.max(2,Math.round(c*_*(l?.5:.75))),Math.max(2,Math.round(C*_*(l?.5:.75))))),aa.uniforms.uAufl.value.set(c*_,C*_),Qt.aspect=v,Xa=v>=1.25?45:p(2*Math.atan(Math.tan(27*Math.PI/180)/v)*180/Math.PI,45,92),Qt.fov=Xa,Qt.updateProjectionMatrix();let H=C*_;_t.uSeit.value=v,_t.uTanH.value=Math.tan(Xa*Math.PI/360),_t.uBildPx.value=H,_t.leereGroesse.value=H*.012,_t.staubGroesse.value=H*.014,_t.ideenGroesse.value=H*.028,_t.flussGroesse.value=H*.01,Gg(),nn=-1,$a.forEach(q=>{q.breit=0})}let tm=e.querySelector(".lw-schilder"),$a=[],Ko=h();function Mc(c,d){let v=document.createElement("span");v.className="lw-schild"+(d?" "+d:""),v.innerHTML=c,tm&&tm.appendChild(v);let _={el:v,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(C,H,q){let z=p(C||0,0,1),j=1;if(_.k=1,z>.004){Ko.copy(_.ort).applyMatrix4(Qt.matrixWorldInverse);let se=-Ko.z;if(se<.3)z=0;else{z*=f(_.nah*.5,_.nah,se)*(1-f(_.fern*.7,_.fern,se)),j=_.fest?1:p(5.5/se,_.kMin||.55,_.kMax||1.3),_.zug&&(j*=1-.3*_.zug),_.k=j,Ko.applyMatrix4(Qt.projectionMatrix),_.breit||(_.breit=Math.max(v.offsetWidth,_.platz?_.platz.offsetWidth:0)||1);let re=_.breit*j/2;_.x=_.randX?_.randX>0?innerWidth-16-re:16+re:p((Ko.x*.5+.5)*innerWidth+(H||0)+_.seite*(re+_.luft),re+10,innerWidth-re-10),_.y=(-Ko.y*.5+.5)*innerHeight+(q||0)+_.hoch,z*=f(l?112:64,l?150:104,_.y)}}if(z<=.004){_.da&&(_.da=!1,v.style.opacity="0",v.style.visibility="hidden");return}_.da||(_.da=!0,v.style.visibility="visible"),v.style.opacity=z.toFixed(3),v.style.transform="translate3d("+_.x.toFixed(1)+"px,"+_.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+j.toFixed(3)+")"}};return $a.push(_),_}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){$a.forEach(c=>{c.breit=0})});let bc=e.querySelector(".lw-satzpunkt"),Ja=Vi.length?Vi[0].el:null,fi=h(),$o=h(),Ab=h(),Di=h(),ca=0,Rb=0,Cb=0,Pb=0,ev=-1,ua=0,Ib=0,nm=0,im=0,sm=0,Or=h(),rm=h(),Lb=h(),os=h(),am=h(),Qa=new bi,om=new bi;function Db(c,d){if(ca<.3)return-1;let v=-1,_=l?38:26;for(let C=0;C<ii;C++){let H=ke[C];if(H.sx<-900)continue;let q=Math.hypot(H.sx-c,H.sy-d);q<_&&(_=q,v=C)}return v}let tv=null,Ub=6,Sc=-9,Mf=.5,bf=2.2,wc=-1,lm=0,Sf=!1,cm=0,um=0,Fb=null,ja=-9,wf=-99,Ef=0,hm=.8,nv=.02,fm=.095,Ui=0,Bs=0,ha=0,Ec=vt,fa=null,Ks=-99,Tf=-99,Af=null,dm=new bi,pm=new bi,Rf=h(),mm=new bi,Jo=0,eo=0,Cf=-9,gm=!1,Qo=h(0,-Ft,0),jo=0,el=0;function vm(c,d){let v=f(ce+.05,ce+.7,c)*(1-f(Be+.9,Et-.45,c));return d.set(Math.sin((c-ce)*1.9)*Ip*v,-c,0)}function Nb(c,d,v){yc.setFromCamera({x:c/innerWidth*2-1,y:-(d/innerHeight*2-1)},Qt);let _=yc.ray;return Math.abs(_.direction.z)<1e-5?null:v.copy(_.direction).multiplyScalar(-_.origin.z/_.direction.z).add(_.origin)}function iv(){ke.forEach(function(c){vm(Be+(Et-Be)*c.g,c.heim).add(c.ab)})}let tl=Mc(Ie.funke,l?"lw-marke lw-mittig":"lw-marke");l?tl.hoch=30:(tl.seite=1,tl.luft=20),tl.wo=function(){return tl.ort.copy(fi),f(I.funke[0]+.001,I.funke[0]+.012,nn)*(1-f(I.funke[1]-.01,I.funke[1]+.001,nn))};function Tc(c,d){let v=Mc(c,"lw-wunsch");return v.kMin=.98,l?(v.seite=d?1:-1,v.luft=-22,v.hoch=-19,v.kMax=1):(v.seite=d?1:-1,v.luft=13,v.el.classList.add(d?"lw-nach-rechts":"lw-nach-links")),v}let xm=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',sv=Ie.fest.slice(),Ac=[];function rv(){let c=sv.shift();if(!c){let d=Ie.versteckt.filter(v=>Ac.indexOf(v)<0);c=d[Math.floor(Math.random()*d.length)]||Ie.versteckt[0]}return Ac.push(c),Ac.length>10&&Ac.shift(),c}let av=[];for(let c=0;c<6;c++){let d=Tc("",!0);d.el.classList.add("lw-versteckt"),d.pt=-1,d.a=0,d.ziel=0,d.rechts=null,d.wo=function(){if(d.pt<0||d.a<.004)return 0;let v=ke[d.pt];d.ort.copy(v.ort);let _=v.sx>=innerWidth/2;return _!==d.rechts&&(d.rechts=_,d.seite=_?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",_),d.el.classList.toggle("lw-nach-links",!_))),d.a},av.push(d)}let Ai=ke.map((c,d)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,d)),Pf=(function(){let c=Ie.versteckt.slice();for(let d=c.length-1;d>0;d--){let v=Math.floor(M()*(d+1)),_=c[d];c[d]=c[v],c[v]=_}return Ie.fest.concat(c).map(function(d){let v=Tc(xm(d),!0);v.el.classList.add("lw-versteckt"),v.text=d,v.id=null,v.hoch0=v.hoch;let _=null;return v.wo=function(){let C=v.id;return!C||C.lbl<.004?(_=null,v.zug=0,0):(v.ort.copy(C.ort),_===null&&(_=C.sx>=is||C.sx<-900,v.seite=l?0:_?1:-1,v.breit=0,l||(v.el.classList.toggle("lw-nach-rechts",_),v.el.classList.toggle("lw-nach-links",!_)),v.el.classList.remove("lw-plopp"),v.el.offsetWidth,v.el.classList.add("lw-plopp")),v.hoch=v.hoch0+(C.schieb||0),v.zug=C.zug||0,C.lbl*(C.dimm===void 0?1:C.dimm)*f(_s-8,_s-34,C.sy+v.hoch+12))},v})})(),Rc=()=>Pf.find(c=>!c.id)||Pf.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Pf.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,d)=>(c.id.seit||0)-(d.id.seit||0))[0];function ov(c){if(c.schild)return!0;let d=Rc();return d?(d.id&&(d.id.schild=null,d.id.spruch=null),d.id=c,c.schild=d,c.spruch=d.text,!0):!1}ke.forEach(function(c){if(!c.text)return;let d=Tc(c.text,c.ab.x>0);if(!c.versteckt){d.wo=function(){return d.ort.copy(c.ort),c.sicht};return}d.el.classList.add("lw-versteckt");let v=null,_=!1;d.wo=function(){if(c.sicht<.004)return _=!1,0;_||(_=!0,d.el.innerHTML=xm(rv()),d.breit=0),d.ort.copy(c.ort);let C=c.sx>=innerWidth/2;return C!==v&&(v=C,d.seite=C?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",C),d.el.classList.toggle("lw-nach-links",!C))),c.sicht}});let is=0,fr=0,If=Vi.find(c=>c.ort==="ideen")||null,_m=If?If.el.querySelector("h2"):null,_s=600,lv=["funke","linie","loesungen"].map(c=>Vi.find(d=>d.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function cv(){let c=_m?_m.getBoundingClientRect().top-(If.sicht<.5?innerHeight*.075:0):innerHeight*.74;lv.forEach(d=>{d.s.sicht>.03&&(c=Math.min(c,d.h2.getBoundingClientRect().top))}),_s=c}function Lf(c,d){let v=innerWidth,_=innerHeight;if(c.sx<-900)return!1;let C=c.schild||Rc(),H=(C&&(C.breit||C.el.offsetWidth)||230)*p(5.5/Math.max(.5,_t.uFokus.value-c.nah),.98,1.3);if(l)return(d?c.vz<.3||c.nah<.35||c.sy<172||c.sy>_s-60:c.vz<.1||c.sy<120||c.sy>_s-26)?!1:!(Math.abs(c.sy-19-fr)<32&&Math.abs(p(c.sx,H/2+10,v-H/2-10)-is)<H/2+22);if(d){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(_*.69,_s-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>_s-30||c.sx<8||c.sx>v-8)return!1;let q=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=is;if((q?v-c.sx:c.sx)<13+H+(d?18:0))return!1;let z=q?c.sx:c.sx-13-H,j=q?c.sx+13+H:c.sx;return!(Math.abs(c.sy-fr)<34&&is>z-26&&is<j+26)}function uv(c){let d=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=_s-26&&c.sx>20&&c.sx<d-20;if(c.sy<80||c.sy>_s-30||c.sx<8||c.sx>d-8)return!1;let v=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?d-c.sx:c.sx)>=13+v*.9}let ym=new bi,Df=h(),Mm=h(),nl=h();function hv(c){let d=ua;if(d<.05)return 1.5;Mm.set(os.x/d,os.y/d,0),Df.copy(c.weit).applyQuaternion(Qa);let v=innerHeight/(2*Math.tan(Qt.fov*Math.PI/360)),_=_t.uFokus.value,C=Math.max(.01,Df.length()),H=0;for(let q=1;q<=6;q++){let z=q*.25;ym.setFromAxisAngle(Mm,d*z),nl.copy(Df).applyQuaternion(ym);let j=v/Math.max(1,_-nl.z),se=is+nl.x*j,re=fr-nl.y*j;if(nl.z/C<.06||re<96||re>_s-36||se<40||se>innerWidth-40)break;H=z}return H}function fv(c){let d=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>_s-56)return!1;if(l)return!0;let v=c.schild||Rc(),_=(v&&(v.breit||v.el.offsetWidth)||230)*1.06,C=c.sx>=is;if((C?d-c.sx:c.sx)<13+_+10)return!1;let H=C?c.sx:c.sx-13-_,q=C?c.sx+13+_:c.sx;return!(Math.abs(c.sy-fr)<34&&is>H-26&&is<q+26)}function dv(c){let d=c.schild||Rc(),v=(d&&d.breit||230)*1.1,_=c.sx>=is,C=l?p(c.sx,v/2+10,innerWidth-v/2-10)-v/2:_?c.sx:c.sx-15-v,H=C+v+(l?0:15),q=c.sy+(l?-19:0);for(let z=0;z<Ai.length;z++){let j=ke[Ai[z]];if(j===c||!(j.zeigen&&j.t===0||j.lbl>.02)||j.sx<-900)continue;if(Math.abs(j.sy-c.sy)<26&&Math.abs(j.sx-c.sx)<70)return!1;let se=j.schild;if(!se)continue;let re=(se.breit||230)*(se.k||1)/2,xe=se.da?se.x:j.sx+(se.seite||0)*(re+13),_e=se.da?se.y:j.sy;if(Math.abs(_e-q)<42&&C<xe+re+16&&H>xe-re-16)return!1}return!0}function bm(c){let d=c.schild;if(!d||c.sx<-900)return 0;let v=(d.breit||230)*(d.k||1)/2,_=(d.seite||0)*(v+(d.luft||13));for(let C=0;C<Ai.length;C++){let H=ke[Ai[C]];if(H===c||!(H.lbl>.03)||!H.schild||!H.schild.da)continue;let q=H.schild,z=q.breit*(q.k||1)/2;for(let j=1;j<=5;j++){let se=j/6,re=c.sx+(is-c.sx)*se+_,xe=c.sy+(fr-c.sy)*se+(d.hoch||0);if(Math.abs(re-q.x)<v+z+10&&Math.abs(xe-q.y)<30)return 0}}return 1}dn.forEach(function(c,d){let v=Tc(c.text,c.seite>0),_=Ne(d),C=d===0,H=d===tn-1;v.el.classList.add("lw-antwort","lw-zufluss"),c.schild=v,l?(v.randX=c.seite,v.hoch=-34,v.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(v.luft=6,v.hoch=2),v.wo=function(){let q=_t.uFront.value,z=q-_;return!(nn>I.zuend)||z<-ze-Le||z>1.6?0:(v.ort.copy(c.p[0]),l?(C?f(-ze+.05,-ze+.3,z):f(-Le-.02,-Le+.08,z))*(1-(H?f(.25,.5,z):f(-.08,.02,z))):f(-ze,-ze+.28,z)*(1-f(.9,1.3,z)))}});let pv=1.9,Sm=.14,mv=.96,gv=2.2,wm=.995,Uf=c=>wm-fm-c*nv,Em=-9,Tm=0;function vv(c,d,v){let _=Math.tan(Qt.fov*Math.PI/360),C=p(v,ce,lt);vm(C,$o),Qt.getWorldDirection(Ns);let H=2*Math.max(.5,Di.copy($o).sub(Qt.position).dot(Ns))*_/innerHeight,q=1-f(Be+.9,Et-.45,C);$o.x+=cr*20*H*q*la,$o.y-=Fr*12*H*q*la,fi.copy($o),di.copy(fi).project(Qt),is=(di.x*.5+.5)*innerWidth,fr=(-di.y*.5+.5)*innerHeight;let z=Va.material.uniforms,j=1,se=0,re=2.4,xe=d*.045/I.auftakt,_e=Math.exp(-Math.pow((xe-.036)/.0055,2));um<.034&&xe>=.034&&xe<.05&&Ti>0&&(un.ereignis("zuenden"),Sc=Rt,Mf=Rt*7.31%1),um=xe,xe<.05?(j=f(.031,.037,xe),se=0,re=2.4,bc&&(bc.style.opacity=(1-f(.016,.025,xe)).toFixed(3)),Ja&&(Ja.style.setProperty("--lw-weg",f(.004,.026,xe).toFixed(3)),Ja.style.setProperty("--lw-fort",f(.002,.012,xe).toFixed(3))),Sf=!1):Sf||(Sf=!0,bc&&(bc.style.opacity="0"),Ja&&(Ja.style.setProperty("--lw-weg","1"),Ja.style.setProperty("--lw-fort","1")));let Te=(v-Be)/(Et-Be),Ue=we(d),ot=Ue>0&&d<pe;Ef=Te;let rt=!ot&&d>=pe?ii:0,pt=0,jt=0,at=0,Ye=!1;{let an=p((d-I.ring[0])/(I.ring[1]-I.ring[0]),0,1);ha=1-(1-an)*(1-an)*(1-an)}{let an=p((d-I.eng[0])/(I.zuend-I.eng[0]),0,1);Ui=an*an*(.55+.45*an)}if(Bs=f(I.zuend-.003,I.zuend+.0015,d),Ec=(At+(vt-At)*Math.pow(1-Ui,1.25))*(.1+.9*ha),ot){let an=_t.uZug.value*.18/(Et-Be),Yn=f(.03,.4,Math.abs(_t.uZug.value)),ne=f(.3,1,Ue)*(1-f(pe-.0035,pe-4e-4,d));ca=f(Li[0],Li[1],Te)*(1-f(Li[2],Li[3],Te));{let mt=Nr?Dr-nm:0,ue=Nr?Ur-im:0;nm=Dr,im=Ur;let St=Math.abs(mt)<.4&&Math.abs(ue)<.4?1:0,Kn=1-Math.exp(-c*5),Dt=Math.max(c,.008),si=1-Math.exp(-c*9);jo+=(Dr-jo)*si,el+=(Ur-el)*si;let vi=Math.max(Math.abs(jo),Math.abs(el)),li=Math.hypot(jo,el)||1,xi=pv*Math.pow(p((vi-Sm)/(mv-Sm),0,1),gv)*la*(gf?1:0),Ri=(-(mt/Dt)*1.35*St-jo/li*xi-Yo*1+(l?.3:.03))*ne,ci=(-(ue/Dt)*1.35*St-el/li*xi-p(Ti*22,-.5,.5)*ne*(1-f(.45,.62,Te)))*ne;os.x+=(ci-os.x)*Kn,os.y+=(Ri-os.y)*Kn;{let Sn=Math.hypot(os.x,os.y);Sn>3.4&&os.multiplyScalar(3.4/Sn)}let pi=Math.hypot(os.x,os.y);pi>1e-5&&(am.set(os.x/pi,os.y/pi,0),om.setFromAxisAngle(am,pi*c),Qa.premultiply(om).normalize(),sm+=pi*c),ua=pi}Qt.getWorldDirection(Ns),rm.copy(Qt.position).sub(fi).normalize(),Rf.set(0,-v,0),dm.copy(mm).invert().premultiply(zr),mm.copy(zr);let Oe=yn;for(let mt=0;mt<ii;mt++){let ue=ke[mt],St=p((Te-(ue.g-ue.reise))/ue.reise,0,1);St>0&&!ue.los&&(ue.flugMit=!!(ue.zeigen&&ue.schild));let Kn=St>0&&ue.flugMit,Dt=Kn?St*(.55+.45*St):St*St*(.3+.7*St);if(ue.eFlug=Dt,St>0&&St<1){(ue.eAlt===null||ue.eAlt===void 0)&&(ue.eAlt=Dt,ue.ev=0,ue.bew=0);let Sn=(Dt-ue.eAlt)/Math.max(c,.001),en=Math.sign(ue.ev)*f(.05,.25,Math.abs(ue.ev));ue.eAlt=Dt,ue.ev+=(Sn-ue.ev)*(1-Math.exp(-c*6)),ue.bew+=(en-ue.bew)*(1-Math.exp(-c*(en*ue.bew>=0&&Math.abs(en)>Math.abs(ue.bew)?7:4.5)))}else ue.eAlt=null,ue.ev=0,ue.bew=0;let si=f(ue.geb,ue.geb+.26,Ue);ue.eb=si;let vi=.8+.2*Math.sin(Rt*(.45+ue.k%.9)+ue.k)+.55*Math.pow(Math.max(0,Math.sin(Rt*(.11+ue.k*7.7%.09)+ue.k*3.1)),60),li=si*(1-f(.88,1,St)),xi=.024*(1-Dt);if(Or.copy(ue.heim),!ue.text||ue.versteckt){di.copy(fi).addScaledVector(ue.weit,1+.6*(1-si)*(1-si)),Or.lerp(di,ca);let Sn=ue.weit.dot(rm),en=Sn/Math.max(.01,ue.weit.length());ue.dvz=(ue.dvz||0)+((en-(ue.vz||0))/Math.max(c,.001)-(ue.dvz||0))*(1-Math.exp(-c*4)),ue.vz=en,ue.nah=Sn}if(St>0){if(ue.los||(ue.los=h().copy(Or),ue.tVor=St,ue.tBew=Rt,St<.7&&(ue.flugMit||ue.hell>1.2)&&(ue.schweif=gs())),St>ue.tVor+1e-6&&(ue.tBew=Rt),Kn){let Sn=f(0,.4,St)*p((St-ue.tVor)/Math.max(c,.001)/.25,0,1);Sn>.001&&(pm.identity().slerp(dm,Sn),ue.los.sub(Rf).applyQuaternion(pm).add(Rf))}ue.tVor=St,Or.copy(ue.los)}else ue.los=null,ue.flugMit=!1;if((St<=0||St>=1)&&ue.schweif>=0){let Sn=ue.schweif*(Nn+1)*2;for(let en=0;en<(Nn+1)*2;en++)Oe.aa[Sn+en]=0;ar(ue)}ue.t=St;let Ri=Math.exp(-Math.max(0,Rt-ue.klick)*1.6),ci=p(St-an/ue.reise,0,1);ue.ort.set(Or.x+Math.sin(Rt*.33+ue.k)*xi,Or.y+Math.sin(Rt*.29+ue.k*1.7)*xi,Or.z).lerp(fi,Dt);{let Sn=Kn?ci*(.55+.45*ci):ci*ci*(.3+.7*ci);Di.copy(Or).lerp(fi,Sn)}if(ue.schweif>=0&&ue.los){let Sn=Math.abs(ue.bew||0),en=(ue.bew||0)<0,Zt=(Kn?.24:.17)*f(0,.7,Sn),he=li*f(0,.09,St)*(1-f(.8,.97,St))*(Kn?.62:.2*Math.min(1.5,ue.hell))*f(0,.45,Sn),de=(Kn?7.5:4.2)*(l?.8:1);dr.copy(fi).sub(ue.los).normalize();for(let Me=0;Me<=Nn;Me++){let Ke=(ue.schweif*(Nn+1)+Me)*2,Pt=Me*Zt/Nn,Wn=en?Math.min(1,Dt+Pt):Math.max(0,Dt-Pt);di.copy(ue.los).lerp(fi,Wn),Oe.pos.set([di.x,di.y,di.z,di.x,di.y,di.z],Ke*3),Oe.tan.set([dr.x,dr.y,dr.z,dr.x,dr.y,dr.z],Ke*3),Oe.aa[Ke]=Oe.aa[Ke+1]=(en?Dt+Pt<1:Dt>Pt)?he:0,Oe.bb[Ke]=Oe.bb[Ke+1]=de*(1-.82*Me/Nn)}Ye=!0}li>.05?(di.copy(ue.ort).project(Qt),ue.sx=(di.x*.5+.5)*innerWidth,ue.sy=(-di.y*.5+.5)*innerHeight):ue.sx=-999,ue.hov=ue.lbl,ts.set([ue.ort.x,ue.ort.y,ue.ort.z,Di.x,Di.y,Di.z],mt*6);let pi=ue.schweif>=0&&St>0?f(0,.12,St)*f(0,.5,Math.abs(ue.bew||0)):0;Si[mt*2]=li*ue.hell*(vi+1.3*Dt)*(1+1.4*ue.hov+2.2*Ri+(Kn?.9:.5)*pi),Si[mt*2+1]=li*ue.hell*(St>0&&St<1?1:0)*Yn*(ue.schweif>=0?.35:1),wi[mt*2]=ue.gr*(1+.6*ue.hov+.9*Ri+(Kn?.35:.15)*pi),Fs[mt*2]=Fs[mt*2+1]=Math.min(1,ue.hov*1.6+(Kn?1:0)),ue.sicht=ue.versteckt?ue.hov*li:f(ue.auf,ue.auf+.07,Te)*(1-f(.55,.92,St)),rt+=f(0,.028,Te-ue.g);{let Sn=(Te-ue.g)/.06;Sn>0&&Sn<1&&(pt+=Math.sin(Sn*Math.PI)*(1-Sn))}Te>=ue.g&&jt++,St>=.94&&at++}pt=Math.min(pt,1.1),eo+=(pt-eo)*(1-Math.exp(-c*5)),pt=eo;{let mt=l?2:6,ue=1-Math.exp(-c*7),St=Te>hm,Kn=innerWidth,Dt=ua<.5,si=Dt?1.5:.7;cv(),Te<hm-.02&&ke.forEach(Zt=>{Zt.fin=!1}),Ai.forEach(Zt=>{let he=ke[Zt];he.t>=.985?he.zeigen&&(he.zeigen=!1,he.sperre=Rt+2):he.t>0&&he.t<.9&&Ti<0&&he.flugMit&&!he.zeigen&&he.schild&&he.schild.id===he?(he.zeigen=!0,he.seit=Rt,he.dimm=1):he.zeigen&&he.t===0&&!(St&&he.fin?he.sx>0&&he.sx<Kn&&he.sy>60&&he.sy<_s-24&&he.vz>-.3:Rt-he.seit<si?uv(he):Lf(he,!1))&&(he.zeigen=!1,he.fin=!1,he.sperre=Rt+1.2)}),Te<ja-.02&&(ja=-9);let vi=-1,li=9;for(let Zt=0;Zt<ii;Zt++){let he=ke[Zt],de=he.g-he.reise;he.t===0&&de>Te&&de<li&&(li=de,vi=Zt)}let xi=(Zt,he)=>bm(ke[he])-bm(ke[Zt])||ke[Zt].seit-ke[he].seit,Ri=Zt=>!Ai.some(he=>ke[he].fin&&ke[he].finPlatz===Zt&&(ke[he].zeigen||ke[he].t>0&&ke[he].t<1));if(St){let Zt=Ai.filter(he=>{let de=ke[he];return de.zeigen&&de.t===0&&!de.fin}).sort(xi);for(let he=Zt.length-1;he>=0;he--){let de=ke[Zt[he]],Me=0;for(;Me<mt&&!(Ri(Me)&&Uf(Me)>=Te+.003);)Me++;let Ke=Me<mt?Uf(Me):Te+.003,Pt=Math.min(fm,wm-Ke);if(Pt<.03){de.zeigen=!1;continue}de.g=Ke+Pt,de.reise=Pt,de.fin=!0,de.finPlatz=Me<mt?Me:-1}}else if(vi>=0&&!ke[vi].zeigen&&li-Te<.03&&Ti>0&&li-ja>.055){let Zt=Ai.filter(de=>ke[de].t>0&&ke[de].t<.985&&ke[de].flugMit&&ke[de].schild).map(de=>ke[de].schild.seite),he=Ai.filter(de=>{let Me=ke[de];return Me.zeigen&&Me.t===0&&Me.lbl>.5&&Rt-Me.seit>.9&&(l?!Zt.length:Zt.indexOf(Me.schild.seite)<0)}).sort(xi)[0];if(he!==void 0){let de=ke[vi],Me=ke[he];[de.g,Me.g]=[Me.g,de.g],[de.reise,Me.reise]=[Me.reise,de.reise],Me.reise=.17,Me.g=li+.17,ja=li}}let ci=Ai.filter(Zt=>{let he=ke[Zt];return he.zeigen&&he.t===0||he.lbl>.02&&(!l||he.t===0)}).length,pi=Dt?Ue<.95?.4:.22:.14,Sn=!St;if(St)for(let Zt=0;Zt<mt;Zt++)Ri(Zt)&&Uf(Zt)>=Te+.03&&(Sn=!0);let en=St&&!Sn&&ci<2;if(en&&(Sn=!0),ci<mt&&Sn&&Ue>.2&&Rt-Cf>pi){let Zt=Ai.filter(he=>{let de=ke[he];return!de.zeigen&&de.t===0&&de.eb>.55&&!(de.sperre>Rt)&&(St&&!en||de.g-de.reise-Te>(en?.015:.035))&&(Dt?Lf(de,!0):fv(de)&&(de.dauer=hv(de))>=(ci<2?.5:.75))}).sort((he,de)=>Dt?ke[de].nah-ke[he].nah:ke[de].dauer-ke[he].dauer||ke[de].nah-ke[he].nah);for(let he=0;he<Zt.length&&ci<mt&&Rt-Cf>pi;he++){let de=ke[Zt[he]];if(dv(de)&&ov(de)&&(de.zeigen=!0,de.seit=Rt,de.schieb=0,de.dimm=1,de.fin=en,de.finPlatz=-1,de.vzMin=Dt?.1:-.02,ci++,Cf=Rt,ua>.2&&Rt-Em>.28&&(Em=Rt,un.ereignis("tipp",Zt[he])),!St)){let Me=null;for(let Ke=0;Ke<ii;Ke++){let Pt=ke[Ke];!Pt.zeigen&&Pt.t===0&&(!Me||Pt.g-Pt.reise>Me.g-Me.reise)&&(Me=Pt)}Me&&Me.g-Me.reise>de.g-de.reise&&([de.g,Me.g]=[Me.g,de.g],[de.reise,Me.reise]=[Me.reise,de.reise])}}}ke.forEach(Zt=>{Zt.vorn=0}),Ai.forEach(Zt=>{let he=ke[Zt];he.dimmZ=1,he.schiebZ=0});{let Zt=Ai.filter(he=>ke[he].lbl>.03&&ke[he].schild&&ke[he].schild.da);Zt.forEach(he=>{let de=ke[he],Me=de.schild,Ke=Me.breit*(Me.k||1)/2+14,Pt=11*(Me.k||1)+14;Math.abs(is-Me.x)<Ke&&Math.abs(fr-Me.y)<Pt&&(de.dimmZ=0,de.t>0&&(de.wegF=!0))});for(let he=0;he<Zt.length;he++)for(let de=he+1;de<Zt.length;de++){let Me=ke[Zt[he]],Ke=ke[Zt[de]],Pt=Me.schild,Wn=Ke.schild,Wi=Pt.y-(Me.schieb||0),qi=Wn.y-(Ke.schieb||0),ri=Me.t>0&&Rt-(Me.tBew||-9)<.4,Ce=Ke.t>0&&Rt-(Ke.tBew||-9)<.4,ve=ri||Ce;if(Math.abs(Pt.x-Wn.x)>(Pt.breit*(Pt.k||1)+Wn.breit*(Wn.k||1))/2+(ve?34:12)||Math.abs(Wi-qi)>=(ve?62:44))continue;if(ve){(ri&&Ce?Me.t>Ke.t?Me:Ke:ri?Ke:Me).dimmZ=0;continue}let O=(44-Math.abs(Wi-qi))/2,qe=Wi<=qi?Me:Ke,Gt=qe===Me?Ke:Me;if(qe.schiebZ-=O,Gt.schiebZ+=O,Math.abs(Pt.y-Wn.y)<(Dt?21:34)&&Math.abs(Pt.x-Wn.x)<(Pt.breit*(Pt.k||1)+Wn.breit*(Wn.k||1))/2+(Dt?-4:10)){let zt=Me.seit>Ke.seit?Me:Ke;zt.dimmZ=0,Dt||(zt.dimm=Math.min(zt.dimm===void 0?1:zt.dimm,.5))}}Ai.forEach(he=>{let de=ke[he];de.t>0&&de.wegF?de.dimmZ=0:de.t===0&&(de.wegF=!1)})}Jo=0,Ai.forEach(Zt=>{let he=ke[Zt];he.dimm=(he.dimm===void 0?1:he.dimm)+(he.dimmZ-(he.dimm===void 0?1:he.dimm))*(1-Math.exp(-c*(he.dimmZ<he.dimm?15:9))),he.schieb=(he.schieb||0)+(he.schiebZ-(he.schieb||0))*(1-Math.exp(-c*5));let de=he.zeigen?(he.t>0?1:he.fin?f(-.35,-.05,he.vz):f(he.vzMin===void 0?.1:he.vzMin,(he.vzMin===void 0?.1:he.vzMin)+.2,he.vz))*f(.3,.7,ca):0;if(he.lbl+=(de-he.lbl)*ue,he.t>0){let Me=he.sx>-900?Math.hypot(he.sx-is,he.sy-fr):0;(he.d0===null||he.d0===void 0)&&(he.d0=Math.max(Me,40));let Ke=Math.min(f(.08,.26,Me/he.d0),f(22,58,Me))*(1-f(.9,.975,he.t));Ke*=1-f(.15,.5,Di.copy(he.ort).distanceTo(Qt.position)-fi.distanceTo(Qt.position)),he.lbl=Math.min(he.lbl,Ke),he.zug=1-Ke}else he.d0=null,he.zug=0;he.vorn=he.lbl,he.zeigen&&he.t>0&&(he.mit=!0),he.mit&&he.t<.985&&(Jo=Math.max(Jo,f(.8,.985,he.t))),he.mit&&he.t>=.95?(he.mit=!1,Ti>0&&!he.wTon&&(he.wTon=!0,wf=Rt,un.ereignis("wunsch",Zt))):he.t===0&&(he.mit=!1,he.wTon=!1)})}$n.attributes.position.needsUpdate=!0,$n.attributes.aA.needsUpdate=!0,$n.attributes.aG.needsUpdate=!0,$n.attributes.aS.needsUpdate=!0,Jh.striche.material.uniforms.uStrich.value=Yn,(Ye||Oe.m.visible)&&["position","aTan","aA","aB"].forEach(mt=>{Oe.g.attributes[mt].needsUpdate=!0}),Oe.m.visible=Ye,at>wc&&wc>=0&&Ti>0&&Rt-lm>.075&&(lm=Rt,un.ereignis("idee",at/ii)),wc=at}else wc=Te<=-.02?0:ii,ca=0,ev=-1,ja=-9,Jo=0,ua=0,os.set(0,0,0),eo*=Math.exp(-c*1.6),d<pe&&(eo=0),pt=eo,yn.m.visible&&(yn.m.visible=!1,yn.aa.fill(0),ke.forEach(ar)),Ai.forEach(an=>{let Yn=ke[an];Yn.zeigen=!1,Yn.lbl=0,Yn.mit=!1,Yn.zug=0});Jh.punkte.visible=Jh.striche.visible=ot;{let an=ot&&ca>.5&&!l;an!==gm&&(gm=an,i.classList.toggle("lw-o-wolke",an))}fa!==null&&fa<I.ring[0]&&d>=I.ring[0]&&d<I.eng[0]&&Ti>0&&(Tf=Rt,un.ereignis("ring")),fa!==null&&fa<I.eng[0]+.003&&d>=I.eng[0]+.003&&Ti>0&&un.ereignis("enger"),fa!==null&&fa<I.zuend&&d>=I.zuend&&Ti>0&&(Ks=Rt,_t.uWelle0.value.set(Qo.x,Qo.y,Qo.z,Rt),un.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),fa=d;let Ve=Rt-Ks,nt=Ks>0&&Ve>=0&&Ve<4,wt=nt?(1-Math.exp(-Ve*30))*Math.exp(-Ve*3):0,me=Rt-Tf,Jt=Tf>0&&me>=0&&me<3&&d<I.zuend?(1-Math.exp(-me*20))*Math.exp(-me*2.4):0,Xt=Ot.material.uniforms;Ot.visible=ha>.002&&Bs<1&&d<I.zuend+.004,Ot.visible&&(Ot.position.copy(fi),Xt.uR.value=Ec,Xt.uB.value=(l?.019:.0165)*(1-.4*Ui)+.005,Xt.uA.value=f(0,.22,ha)*(.8+2*Ui*Ui+.55*Jt)*(1-Bs),Xt.uEng.value=Ui,Xt.uInnen.value=.1*ha+1.25*Math.pow(Ui,1.5));let Re=Ht.material.uniforms;if(Ht.visible=nt||Ui>.02&&Bs<1,Ht.visible){let an=nt?Qo:fi,Yn=2*Math.max(.5,Di.copy(an).sub(Qt.position).dot(Ns))*_/innerHeight;Ht.position.copy(an),Re.uPx.value=l?620:900,Ht.scale.setScalar(Re.uPx.value*Yn),Re.uA.value=nt?Ve:-1,Re.uEng.value=Ui*Ui*(1-Bs)}if(Lt.visible=nt&&Ve<1,Lt.visible){let an=Lt.material.uniforms;Lt.position.copy(Qo),an.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-Ve*4.5)),an.uB.value=.012+.03*Ve,an.uA.value=Math.exp(-Ve*5.5)*.55*(1-Math.exp(-Ve*40))}let bt=le.material.uniforms,Ct=d>I.zuend,bn=0,kn=-1,pn=0,Zn=0;if(dn.forEach(function(an,Yn){let ne=Ne(Yn),Oe=Ct?p((v-(ne-ze))/ze,0,1):0;an.z.set(Oe*Oe*(3-2*Oe)*.55+Oe*.45,f(ne+.05,ne+1.05,v),f(ne-ze+.3,ne-.2,v)*(1-f(ne+.9,ne+2.7,v)),Ct?f(ne-ze,ne-ze+.32,v):0);let mt=Ct?f(ne,ne+.32,v):0;bn+=mt,Af!==null&&Af<ne&&v>=ne&&Ti>0&&Ct?(an.blitzZeit=Rt,an.tAn=-99,un.ereignis("muendung",Yn)):v<ne-.05&&(an.blitzZeit=-99,an.tAn=-99);let ue=Rt-an.blitzZeit,St=an.blitzZeit>0&&ue>=0&&ue<4,Kn=St?Math.exp(-ue*2.1)*(1-Math.exp(-ue*16)):0,Dt=ne-N,si=St?Dt+ue*2.6:99;if(an.blitz=Ct?.45*Math.exp(-Math.pow((v-ne)/.38,2))+.9*Kn:0,St&&si>=v-.05&&an.tAn<0&&(an.tAn=Rt),bt.uKom.value[Yn].set(Dt,mt,si,St?Math.exp(-ue*.9)*(1-Math.exp(-ue*25))*(1-f(v-.1,v+.3,si))*1.1:0),an.tAn>0){let vi=Rt-an.tAn;vi<2.5&&(Zn=Math.max(Zn,(1-Math.exp(-vi*14))*Math.exp(-vi*2.4)))}an.blitz>pn&&(pn=an.blitz,kn=Yn)}),Af=v,Cn.visible=Ct&&v>Ne(0)-ze-.05&&v<Ne(tn-1)+2.8,_n.visible=pn>.01,_n.visible){let an=dn[kn],Yn=_n.material.uniforms,ne=2*Math.max(.5,Di.copy(an.p[3]).sub(Qt.position).dot(Ns))*_/innerHeight;Yn.uStark.value=Math.min(.9,.75*pn),Yn.uUnruhe.value=.15,Yn.uGlimm.value=0,Yn.uSplit.value.set(9,0),Yn.uBunt.value=0,Yn.uWeich.value=1,jh(_n,an.p[3],1.4+1.4*pn,(15+26*pn)*(l?.7:1),ne)}let Ln=2*Math.max(.5,Math.hypot(Qt.position.x,Qt.position.z))*_/innerHeight;le.visible=d>=I.zuend-.001&&v>Ft+.005&&v<30,le.visible&&(bt.uKern.value=(l?1.3:1.55)*Ln,bt.uEnde.value=v,bt.uAn.value=1,bt.uZuend.value=nt?Math.exp(-Ve*5)*.6:0,bt.uBreit.value=Math.min(1.8,((bt.uKern.value*(1+tn*bt.uSchritt.value)*2.7+2*Ln)*2+4*Ln)*2.8*3.4));let Jn=rt/ii,ss=f(Ft,on,v),sn=1-f(.5,.9,Jn),ys=Math.abs(Ti);bf-=c,(bf<=0||ys>.02&&cm<=.02&&Rt-Sc>.7)&&sn>0&&j>.9&&(Sc=Rt,Mf=Rt*7.31%1,bf=3+Rt*3.7%1*1.4),cm=ys;let Js=Rt-Sc;z.uSplit.value.set(sn>0?Js:9,Mf);let oi=Rt-wf,Ts=Math.max(Jo,oi>=0&&oi<3.5?Math.exp(-oi*2.3):0)*1.45;z.uGlimm.value=(Math.exp(-Js*5)*.55+Math.min(.6,ys*7))*(.35+.65*sn)+pt*.7+_t.uPuls.value*.5+_e*1.4+Ts*1.05+Jt*.9+Ui*Ui*(1-Bs)*.8+wt*1.2+Zn*.9,z.uGlimm.value+=.7*f(.92,1,Jn)*(1-Bs),z.uUnruhe.value=(1-.62*Jn)*(1-.5*ss)+Ui*(1-Bs)*.5,z.uFlach.value=se,z.uStark.value=j*(1-f(-.2,4,v)*.85);let Qn=f(I.zuend-.0015,I.zuend+.0025,d),Qs=1-.5*Math.pow(Ui,1.4),qt=f(.92,1,Jn)*(1-Qn),pr=(xe<.05?re:2.4+4.6*Jn+.6*ss+pt*.9)*(1+.9*_e+.36*Ts+.3*Jt+.25*Zn),Dn=(13+37*Jn+14*ss)*(1+pt*.12+1.5*_e+.42*Ts+.3*Jt+.18*Zn)*(l?.65:1)*Qs*(1+.3*qt),Gi=(2.2+.22*bn)*(1+.35*Zn)*(l?.85:1),Pn=(13+1.6*bn)*(1+.45*Zn+.35*wt)*(l?.75:1);jh(Va,fi,pr+(Gi-pr)*Qn,Dn+(Pn-Dn)*Qn,H),Va.visible=z.uStark.value>.002,z.uWarm.value=f(0,.3,Jn)*(1-Qn)*(1-.6*Ui),_t.uFunkeL.value.set(fi.x,fi.y,fi.z,z.uStark.value*(.6+.9*Jn+.5*Jt+.5*Ui*(1-Bs)+1.6*wt+.6*Zn)),_t.uRingL.value.set(fi.x,fi.y,fi.z,Ec),_t.uRingHell.value=Ot.visible?f(0,.5,ha)*(.35+2*Ui)*(1-Bs):0,_t.uStrahlL.value.set(Ft,v,le.visible?(.42+.085*bn)*(1+1.5*wt):0,bt.uKern.value*(1+bt.uSchritt.value*bn)*2.7+2*Ln),Tm=bn}st.forEach(function(c){let d=c.b/2+.04,v=c.h/2+.04,_=[],C=[];[[0,v,d,v,0,.25],[d,v,d,-v,.25,.7],[d,-v,0,-v,.7,1]].forEach(z=>{[1,-1].forEach(j=>{_.push(z[0]*j,z[1],0,z[2]*j,z[3],0),C.push(z[4],z[5])})});let H=new Xn;H.setAttribute("position",new ei(_,3)),H.setAttribute("aL",new ei(C,1));let q=new Sr(H,Ho.material.clone());q.renderOrder=16,q.frustumCulled=!1,c.gruppe.add(q),c.rahmen=q.material.uniforms});let Am=Ie.farben.map(function(c,d){let v=Mc("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");v.fest=!0,v.platz=v.el.querySelector("i"),v.platzA=-1,v.sicht=0;let _={};return g(mn(d)).getRGB(_,Bi),v.el.style.setProperty("--lw-f","rgb("+[_.r,_.g,_.b].map(C=>Math.round((C*.42+.58)*255)).join(",")+")"),v.wo=function(){return v.sicht},v}),to=[],Ff=[],Rm=new Float32Array(Q),Nf=new Float32Array(Q),Bf=h(),Cc=h(),di=h(),dr=h();for(let c=0;c<Q;c++)to.push(h()),Ff.push({x:0,y:0,w:0});let il=new Xn,Cm=new Float32Array(Q*6),Of=new Float32Array(Q*2);il.setAttribute("position",new Yt(Cm,3).setUsage(Ds)),il.setAttribute("aA",new Yt(Of,1).setUsage(Ds));let Pc=new Sr(il,new hn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},mi)));Pc.frustumCulled=!1,Pc.renderOrder=5,zn.add(Pc);let zf=-1,Pm=0,Ic=1.4,Lc=null;function Im(){let c=Math.tan(Xa*Math.PI/360),d=Qt.aspect<.8;!Lc&&Ir&&(Lc=Ir.closest(".lw-text"));let v=Lc?Lc.offsetTop:0;return(v>20?1-2*Math.max(d?120:96,v-(d?26:58))/innerHeight:d?.7:.53)*6.2*c}function xv(c,d){let v=Math.tan(Qt.fov*Math.PI/360),[_,C]=st;if(d>4.7&&d<C.oben_s-3){Qt.getWorldDirection(Ns),Bf.setFromMatrixColumn(Qt.matrixWorld,0),Cc.setFromMatrixColumn(Qt.matrixWorld,1);let se=0;for(let _e=0;_e<Q;_e++){let Te=Ff[_e];ge(_e,d,Gn,to[_e],dr),Te.w=2*Math.max(.5,Di.copy(to[_e]).sub(Qt.position).dot(Ns))*v/innerHeight,Di.copy(to[_e]).project(Qt),Te.x=(Di.x*.5+.5)*innerWidth,Te.y=(-Di.y*.5+.5)*innerHeight,se=Math.max(se,Te.y),ge(_e,d+.85,Gn,di,dr),di.project(Qt),Rm[_e]=(di.x*.5+.5)*innerWidth}let re=se+(l?46:70);for(let _e=0;_e<Q;_e++)Nf[_e]=p(Rm[_e],70,innerWidth-70);let xe=1-f(te+2.6,te+4.2,d);for(let _e=0;_e<Q;_e++){let Te=Am[_e],Ue=Ff[_e],ot=It(_e),rt=l?4.9+.5*_e:5+.29*_e,pt,jt;if(l)pt=f(ot-.83,ot-.63,d)*(_e<Q-1?1-f(ot-.05,ot+.13,d):1-f(ot+.35,ot+.7,d)),jt=f(ot-.83,ot-.63,d);else{pt=f(ot-.95,ot-.45,d)*xe,jt=f(ot-.4,ot-.15,d)*(_e<Q-1?1-f(ot+S-.65,ot+S-.42,d):1)*(1-f(te+1.6,te+2.6,d));let Ve=p(Math.round((d-P)/S),0,Q-1),nt=f(P-1.2,P-.7,d)*(1-f(te+.4,te+1.2,d));_e!==Ve&&(pt*=1-.55*nt)}let at=_e===_.leit?f(xt+.05,xt+1.05,d)*(1-f(_.oben_s-3.9,_.oben_s-2.7,d)):_e===C.leit?f(_.unten_s+5.2,_.unten_s+6.2,d)*(1-f(C.oben_s-3.9,C.oben_s-2.7,d)):0;pt=Math.max(pt,at),jt=Math.max(jt,f(.5,1,at));{let Ve=at>.02?_e===_.leit?_.leitText:C.leitText:Ie.farben[_e][1];Te.platz.textContent!==Ve&&(Te.el.classList.toggle("lw-leit",at>.02),Te.platz.textContent=Ve,Te.breit=Math.max(Te.el.offsetWidth,Te.platz.offsetWidth)+8||0)}Te.sicht=pt,Te.ort.copy(to[_e]).addScaledVector(Bf,(Nf[_e]-Ue.x)*Ue.w).addScaledVector(Cc,(Ue.y-re)*Ue.w),Math.abs(jt-Te.platzA)>.004&&(Te.platzA=jt,Te.platz.style.opacity=jt.toFixed(3));let Ye=(re-15-Ue.y-10)/Math.max(1,re-Ue.y);Di.copy(to[_e]).addScaledVector(Cc,-10*Ue.w),di.copy(Di).addScaledVector(Bf,(Nf[_e]-Ue.x)*Ue.w*Ye).addScaledVector(Cc,-(re-15-Ue.y-10)*Ue.w),Cm.set([Di.x,Di.y,Di.z,di.x,di.y,di.z],_e*6),Of[_e*2]=pt*.22,Of[_e*2+1]=pt*.8}il.attributes.position.needsUpdate=!0,il.attributes.aA.needsUpdate=!0}else for(let se=0;se<Q;se++)Am[se].sicht=0;Pc.visible=!1;let q=p(Math.floor((d-P)/S)+1,0,Q);q>zf&&zf>=0&&Ti>0&&Rt-Pm>.09&&(Pm=Rt,un.ereignis("bahn",q-1)),zf=q;let z=f(tt-1.5,tt+1.2,d),j=oc.material.uniforms;if(oc.visible=z>.001,oc.visible){Qt.getWorldDirection(Ns);let se=2*Math.max(.5,Di.copy(Ep).sub(Qt.position).dot(Ns))*v/innerHeight;Ic+=(Im()-Ic)*(1-Math.exp(-c*5)),j.uStark.value=z,j.uGlimm.value=_t.uPuls.value*.7,j.uUnruhe.value=.8-.1*Ya,j.uBunt.value=.6+.1*Ya,jh(oc,Ep,3.2+Ya*1.5+_t.uPuls.value*1.2,(24+Ya*13)*(l?.7:1),se)}}window.addEventListener("resize",yf),yf(),_c();let sl=r==="z"?1:r==="zz"?2:0,rl=null,Dc=-1,kf=sl?(function(){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)return null;let v=getComputedStyle(t).zIndex;c.setAttribute("aria-hidden","true"),c.className="lw-funken",c.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(v==="auto"?"":"z-index:"+v),t.insertAdjacentElement("afterend",c);let _=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],C=_.map(function(Ye){let Ve=document.createElement("canvas"),nt=96,wt=nt/2,me=Ve.getContext("2d");Ve.width=Ve.height=nt;let Jt=function(Xt,Re,bt,Ct,bn){let kn=me.createRadialGradient(0,0,0,0,0,bt);kn.addColorStop(0,Ct),kn.addColorStop(.3,bn),kn.addColorStop(1,"rgba(0,0,0,0)"),me.save(),me.translate(wt,wt),me.scale(Xt,Re),me.fillStyle=kn,me.beginPath(),me.arc(0,0,bt,0,6.2832),me.fill(),me.restore()};return me.globalCompositeOperation="lighter",Jt(1,1,wt*.5,"#ffffff",Ye),Jt(1,.085,wt,"#ffffff",Ye),Jt(.085,1,wt,"#ffffff",Ye),Ve}),H=[],q=1,z=0,j=0,se=!0,re=0,xe=Math.random(),_e=0,Te=0,Ue=0,ot=function(){q=Math.min(l?1.25:1.5,window.devicePixelRatio||1),z=innerWidth,j=innerHeight,c.width=Math.round(z*q),c.height=Math.round(j*q),se=!0};ot(),window.addEventListener("resize",ot);let rt=(Ye,Ve)=>Ye+(Ve-Ye)*Math.random(),pt=(sl===2?120:64)*(l?.6:1),jt=sl===2?1.3:1;function at(Ye,Ve){let nt=Ye[2]-Ye[0],wt=Ye[3]-Ye[1],me=Ve%1*2*(nt+wt);return me<nt?[me-nt/2,-wt/2]:me<nt+wt?[nt/2,me-nt-wt/2]:me<2*nt+wt?[nt/2-(me-nt-wt),wt/2]:[-nt/2,wt/2-(me-2*nt-wt)]}return{stoss(Ye){let Ve=Ye[2]-Ye[0],nt=Ye[3]-Ye[1],wt=Math.hypot(Ve,nt)/2;Te=(Ye[0]+Ye[2])/2,Ue=(Ye[1]+Ye[3])/2;for(let me=0;me<pt;me++){let Jt=Math.random()*6.2832,Xt=rt(.42,1.12)*wt*(Math.random()<.2?1.2:1),Re=rt(1.7,2.6);H.push({x:Math.cos(Jt)*Ve*.04,y:Math.sin(Jt)*nt*.04,vx:Math.cos(Jt)*Xt*Re,vy:Math.sin(Jt)*Xt*Re*.8-rt(0,30),zug:Re,fall:rt(18,46)*jt,r:rt(8,17)*(Math.random()<.14?1.6:1)*jt*(l?.8:1),alt:-rt(0,.12),leben:rt(1.3,2.5),f:me%_.length,ph:Math.random()*6.28,fl:rt(7,15),a:rt(.65,1)})}},bild(Ye,Ve,nt){if(Ve&&(Te=(Ve[0]+Ve[2])/2,Ue=(Ve[1]+Ve[3])/2),Ve&&nt){if(re-=Ye,re<=0){re=(sl===2?.1:.2)*rt(.5,1.5);let wt;if(Math.random()<.45){let me=Math.random()*6.2832,Jt=l?12.5:14.4,Xt=Math.min(Ve[2]-Ve[0],Jt*22)/2+rt(6,22),Re=Jt*1.25+rt(6,16);wt=[Math.cos(me)*Xt,(Ve[3]-Ve[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-Jt*1.25+Math.sin(me)*Re]}else wt=at(Ve,Math.random());H.push({x:wt[0],y:wt[1],vx:wt[0]*.012,vy:wt[1]*.012-4,zug:1,fall:0,r:rt(8,15)*jt*(l?.8:1),alt:0,leben:rt(1,1.7),f:Math.floor(Math.random()*_.length),ph:Math.random()*6.28,fl:rt(5,9),a:rt(.6,.95)})}if(sl===2&&(xe=(xe+Ye/4.4)%1,_e-=Ye,_e<=0)){_e=.014;let wt=at(Ve,xe);H.push({x:wt[0],y:wt[1],vx:0,vy:0,zug:1,fall:0,r:rt(9,15),alt:0,leben:rt(.4,.7),f:Math.random()<.5?7:Math.floor(xe*7),ph:0,fl:0,a:.85})}}if(!H.length){se||(d.setTransform(1,0,0,1,0,0),d.clearRect(0,0,c.width,c.height),se=!0);return}se=!1,d.setTransform(q,0,0,q,0,0),d.clearRect(0,0,z,j),d.globalCompositeOperation="lighter",H.length>320&&H.splice(0,H.length-320);for(let wt=H.length-1;wt>=0;wt--){let me=H[wt];if(me.alt+=Ye,me.alt>=me.leben){H.splice(wt,1);continue}if(me.alt<0)continue;let Jt=Math.exp(-Ye*me.zug);me.vx*=Jt,me.vy=me.vy*Jt+me.fall*Ye,me.x+=me.vx*Ye,me.y+=me.vy*Ye;let Xt=me.alt/me.leben,Re=me.a*Math.min(1,me.alt*14)*(Xt>.55?1-(Xt-.55)/.45:1)*(me.fl?.62+.38*Math.sin(me.ph+me.alt*me.fl):1),bt=me.r*(1-.35*Xt);Re<=.01||(d.globalAlpha=Re,d.drawImage(C[me.f],Te+me.x-bt,Ue+me.y-bt,bt*2,bt*2))}d.globalAlpha=1}}})():null,Hf=new Aa,al=F,Vf=!0,Gf=!document.hidden,Rt=0,ol=null,Uc=-99,Wf=null,Fc=0,Lm=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Gf=!document.hidden,Gf&&(Hf.getDelta(),Nc(1500),Vt.letzt=0,requestAnimationFrame(Yf))}),window.addEventListener("resize",function(){Nc(1500)});let qf=h(),$s=h(),ll=h(),Xf=h(),zr=new bi,_v=new bi,yv=new bi,Mv=new Ps,Zf=h(),bv=new bi;function Sv(c,d){let v=1-f(-1.5,1.5,c),_=d&&nn<I.zuend?1-f(pe+.0015,I.zuend-.005,nn):0,C=d?1-_:1;ka.a.material.uniforms.uDa.value=C,ka.b.visible=_>.002,ka.b.material.uniforms.uDa.value=_,zo.a.visible=v*C>.001,zo.a.material.uniforms.uHell.value=v*C,zo.b.visible=v*_>.002,zo.b.material.uniforms.uHell.value=v*_,_>.002&&(Zf.set(0,-c,0),[ka.b,zo.b].forEach(function(H){H.quaternion.copy(Qa),H.position.copy(Zf).applyQuaternion(Qa).negate().add(Zf)})),Ha.quaternion.copy(d?Qa:bv)}function Yf(){if(!Gf)return;requestAnimationFrame(Yf);let c=Math.min(Hf.getDelta(),.05);if(xs)return;Rt+=c,nn<0?(nn=Lr,Zo=nn):nn+=(Lr-nn)*(1-Math.exp(-c*6.5)),Math.abs(Lr-nn)<2e-5&&(nn=Lr),Ti+=((nn-Zo)/Math.max(c,.001)-Ti)*(1-Math.exp(-c*8)),Zo=nn;let d=cf(nn),v=Wo(nn);sc(v,Vf?9:c),Fc+=((v-(Wf===null?v:Wf))/Math.max(c,.001)-Fc)*(1-Math.exp(-c*10)),Wf=v,_t.uZug.value=p(Fc*.11,-1.3,1.3),_t.uFront.value=v,_t.uZeit.value=Rt,of.uniforms.uZeit.value=Rt%10,_t.uPuls.value*=Math.exp(-c*2.2),_t.uFluss.value+=c*(.85+1.25*Math.max(0,Fc)),_t.uNebel.value=1-f(-3,2,v),Ha.visible=_t.uNebel.value>.001,cr+=(Dr-cr)*(1-Math.exp(-c*3.5)),Fr+=(Ur-Fr)*(1-Math.exp(-c*3.5)),la+=((Nr?1:0)-la)*(1-Math.exp(-c*5)),_t.uMausAn.value=la,Nr&&_t.uMaus.value.set(Dr,-Ur),Br*=Math.exp(-c*1.4),Yo+=(Br-Yo)*(1-Math.exp(-c*5));let _=p(cr+Yo,-1.4,1.4);Xg(nn,_),qg(),ol===null?v>=0&&i.classList.add("lw-gebrochen"):ol<0&&v>=0?(Uc=Rt,i.classList.add("lw-gebrochen"),_t.uWelle0.value.set(Rr.x,Rr.y,Rr.z,Rt),un.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):v<-.3&&ol>=-.3&&i.classList.remove("lw-gebrochen"),ol=v,Lm!==null&&(Uc=Rt-Lm,_t.uWelle0.value.set(Rr.x,Rr.y,Rr.z,Uc));let C=Rt-Uc,H=C<6?Math.exp(-C*1.7):0,q=C<2?Math.exp(-C*11):0,z=C<3?Math.exp(-C*2.4)*(1-Math.exp(-C*22)):0,j=f(-2,-1.3,v),se=f(-1.5,-1,v)*(1-f(14,22,v)),re=.44*(1-f(-1.6,-.9,v)),xe=Math.exp(-Math.pow((v+.86)/.1,2));Ho.material.uniforms.uZeichne.value=j,Ho.material.uniforms.uAn.value=1-f(12,20,v)*.9+xe*1.5,Ho.visible=j>0&&v<24,aa.uniforms.uLicht.value=se,Rp.uniforms.uLicht.value=se,aa.uniforms.uBruch.value=H,aa.uniforms.uGlut.value=f(lt-2.5,lt+.1,v)*(1-f(10,20,v)*.7)+H*1.2,aa.uniforms.uFarbig.value=f(-.1,.3,v),ko.visible=tf.visible=se>.002,Vo.material.uniforms.uInnen.value=p((v-lt)/-lt,0,1)*1.15,Vo.visible=v>lt&&v<26;let _e=f(-2,-1.3,v)*(1-f(.6,3.5,v)),Te=F+(Math.sin(Rt*.5)*.012+cr*.13)*_e;Math.abs(Te-al)>1e-5&&(al+=(Te-al)*(1-Math.exp(-c*7)),Dg(al)),Ga.rotation.z=al-F+re,Ga.rotation.x=Fr*.1*_e,Ga.rotation.y=Math.sin(Rt*.3)*.03+cr*.06*_e,or.material.uniforms.uBruch.value=H,or.material.uniforms.uGrell.value=q,or.material.uniforms.uRest.value=f(-.05,.4,v)*(1-f(3,7,v)),or.visible=v>-.1&&v<8,Gs.material.uniforms.uR.value=C*.16,Gs.material.uniforms.uA.value=C<5?Math.exp(-C*1.1)*1.4:0,Gs.visible=C<5,_t.bandHell.value=1+H*.9;let Ue=-1,ot=-1,rt=0,pt=0;if(st.forEach((Re,bt)=>{let Ct=p((v-Re.oben_s)/(Re.unten_s+.4-Re.oben_s),0,1),bn=f(Re.s+1,Re.s+2.6,d),kn=f(Re.oben_s-2.2,Re.oben_s-.3,v);Re.auf=Ct,Re.fern=bn,Re.flaeche.uAuf.value=Ct,Re.schein.uAn.value=f(.1,1,Ct),Re.rahmen.uZeichne.value=kn,Re.rahmen.uAn.value=1-.8*f(.05,.9,Ct),Re.gruppe.visible=kn>0&&d<Re.s+9,Ct>.985&&bn<.03&&(Ue=bt),Ct>.3&&bn<.6&&(ot=bt),Ct>.805&&!Re.fertig?(Re.fertig=!0,ol!==null&&Ti>1e-5&&(Re.moment=Rt,_t.uWelle0.value.set(it,-Re.s,0,Rt),_t.uWelle1.value.set(it,-Re.s,0,Rt),un.ereignis("werk",bt),Dc=bt)):Ct<.5&&(Re.fertig=!1);let pn=Rt-Re.moment,Zn=pn<3?Math.exp(-pn*3.2)*(1-Math.exp(-pn*30)):0;Re.flaeche.uBlitz.value=Zn,Re.schein.uAn.value*=1+2.6*Zn,Re.ring.visible=pn<4.5,Re.ring.visible&&(Re.ring.material.uniforms.uR.value=pn*.2+.12,Re.ring.material.uniforms.uA.value=Math.exp(-pn*1.2)*1.1),rt=Math.max(rt,Zn),pt=Math.max(pt,pn<3?Math.exp(-pn*2.6)*(1-Math.exp(-pn*22)):0);let Ln=Ue===bt?1:0;Re.gruppe.rotation.y+=(cr*.09*Ln-Re.gruppe.rotation.y)*(1-Math.exp(-c*4)),Re.gruppe.rotation.x+=(Fr*.06*Ln-Re.gruppe.rotation.x)*(1-Math.exp(-c*4))}),v>et[0]-9&&!Cr.length&&(Cr=af.map(Re=>uc(Re,0))),Ue===0&&Cr.length){dc+=c;let Re=st[0].flaeche;dc>4.2?(Re.uBild.value=Cr[fc],fc=(fc+1)%Cr.length,Re.uBild2.value=Cr[fc],Re.uMisch.value=0,dc=0):Re.uBild2.value!==hc&&(Re.uMisch.value=f(3,4.2,dc))}if(v>et[1]-12&&Og(),ns){let Re=st[1].auf>.5&&st[1].fern<.6;if(Re&&ns.paused){let Ct=ns.play();Ct&&Ct.catch&&Ct.catch(function(){})}else!Re&&!ns.paused&&ns.pause();let bt=st[1].flaeche;bt.uMisch.value+=((Go&&Re?1:0)-bt.uMisch.value)*(1-Math.exp(-c*3))}let jt=Ks>0&&Rt-Ks>=0&&Rt-Ks<2?Math.exp(-(Rt-Ks)*9)*.6:0;vs.strength=.5+.22*f(.3,1,nn)+q*.9+H*.2+rt*.45+jt*.5,of.uniforms.uSaum.value=7e-4*f(-.5,.5,v)+H*.012+Math.min(.004,Math.abs(Ti)*.02)*f(-.6,.4,v);let at=Op(d),Ye=Rt-Ks,Ve=Ks>0&&Ye>=0&&Ye<3?Math.exp(-Ye*2.6)*(1-Math.exp(-Ye*22)):0,nt=Lp(d)+z*1.3+pt*.55+Ve*.45,wt=Dp(d)+_*.3*at+Math.sin(Rt*.17)*.015*at,me=Up(d)-Fr*.5*at+Math.sin(Rt*.23)*.03*at;if($s.set(Bp(d)+Math.sin(wt)*nt,-d+me,Math.cos(wt)*nt),Ka.set(Np(d)+_*.42*at,-d-Fp(d)-f(tt-6,tt-1,d)*Ic-Fr*.2*at,0),z>.001&&($s.x+=Math.sin(C*41)*.05*z,$s.y+=Math.cos(C*53)*.05*z),Ve>.001&&($s.x+=Math.sin(Ye*37)*.025*Ve,$s.y+=Math.cos(Ye*47)*.03*Ve),l){let Re=st[0],bt=f(xt-.2,xt+1.3,v)*(1-f(Re.oben_s-7,Re.oben_s-3.2,v))*1.05;$s.x-=bt,Ka.x-=bt}{let Re=f(.15,.85,we(nn)),bt=nn>=pe,Ct=Re*la*(1-f(I.eng[0],I.zuend-.002,nn));zr.identity(),Xf.set(0,1,0),Re>.001&&nn<I.zuend&&(ll.set(0,-v,0),bt||zr.slerp(_v.copy(Qa).invert(),Re),zr.multiply(yv.setFromEuler(Mv.set(Fr*.05*Ct,cr*.07*Ct,0))),$s.sub(ll).applyQuaternion(zr).add(ll),Ka.sub(ll).applyQuaternion(zr).add(ll),Xf.applyQuaternion(zr)),Sv(v,bt)}Qt.position.copy($s),Qt.up.copy(Xf),Qt.lookAt(Ka),Ha.position.copy($s),_t.uFokus.value=$s.distanceTo(Ka);let Jt=f(I.zuend-.004,I.zuend+.004,nn)*(1-f(fe-.01,fe+.02,nn));Qt.rotateZ(p(Ti*1.4,-.07,.07)*(1-.7*f(1,6,d))*(1-Jt)-_*.055*at*(1-.6*Jt));let Xt=Xa+p(Math.abs(Ti)*70,0,7)+z*6+pt*3.5+Ve*2.5;Math.abs(Qt.fov-Xt)>.01&&(Qt.fov+=(Xt-Qt.fov)*(1-Math.exp(-c*6)),Qt.updateProjectionMatrix()),Qt.updateMatrixWorld(),vv(c,nn,v),xv(c,v);for(let Re=0;Re<$a.length;Re++){let bt=$a[Re];bt.wo&&bt.zeige(bt.wo())}if(rl=null,pf.forEach((Re,bt)=>{let Ct=st[bt],bn=ot===bt;if(bn){Ct.gruppe.updateMatrixWorld();let kn=1e9,pn=1e9,Zn=-1e9,Ln=-1e9;for(let Jn=0;Jn<4;Jn++){qf.set((Jn%2?.5:-.5)*Ct.b,(Jn<2?.5:-.5)*Ct.h,0).applyMatrix4(Ct.gruppe.matrixWorld).project(Qt);let ss=(qf.x*.5+.5)*innerWidth,sn=(-qf.y*.5+.5)*innerHeight;kn=Math.min(kn,ss),pn=Math.min(pn,sn),Zn=Math.max(Zn,ss),Ln=Math.max(Ln,sn)}Re.style.left=kn+"px",Re.style.top=pn+"px",Re.style.width=Zn-kn+"px",Re.style.height=Ln-pn+"px",rl=[kn,pn,Zn,Ln]}Re.hidden===bn&&(Re.hidden=!bn,!bn&&hr&&hr.classList.remove("lw-tauchen"))}),kf&&(Dc>=0&&(rl&&ot===Dc&&kf.stoss(rl),Dc=-1),kf.bild(c,rl,ot>=0&&st[ot].fertig&&!xs)),Xo){let Re=performance.now(),bt=Re-Zp,Ct=!hf&&nn<.02,bn=Re<ff&&bt>250,kn=ca>.5&&nn<pe,pn=(Ct||bn||bt>(kn?900:1800)&&nn<pc-.04)&&!xs&&nn<pc-.005;if(Xo.classList.toggle("lw-an",pn),Xo.classList.toggle("lw-gross",Ct||bn||kn&&bt>2600),uf){let Zn=Ct?"Nach unten scrollen":ot>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";uf.textContent!==Zn&&(uf.textContent=Zn)}}nn<pc-.01&&(Xs*=Math.exp(-c*.8)),un.stille(Xs),un.takt(c,nn,Ti,v>=0,f(.86,pc+.02,nn)),ko.visible&&(Pp.forEach(Re=>{Re.userData.s=Re.visible,Re.visible=!1}),ti.setRenderTarget(ef),ti.clear(),ti.render(zn,Qt),ti.setRenderTarget(null),Pp.forEach(Re=>{Re.visible=Re.userData.s})),oa.render(c),Vf&&(Vf=!1,i.classList.add("lw-bereit"),Nc(l?5e3:3500),setTimeout(function(){Cr.length||(Cr=af.map((bt,Ct)=>uc(bt,Ct*450)))},3200)),wv()}let Vt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function Nc(c){Vt.ruhBis=Math.max(Vt.ruhBis,performance.now()+c),Vt.t=0,Vt.n=0}function Kf(c){let d=Vt.stufe,v=ms[d],_=ms[c],C=performance.now();if(c>d&&C-Vt.hochZeit<2e4&&(Vt.gesperrt[d]=!0),c<d&&(Vt.hochZeit=C),Vt.stufe=c,Vt.gut=0,Vt.schlecht=0,Vt.wechsel++,i.setAttribute("data-lw-stufe",c),_t.uMenge.value=_.menge,_.pr!==v.pr||_.schein!==v.schein){rr=_.schein,ti.setPixelRatio(_.pr);let H=nn;yf(),nn=H,Zo=H}Nc(1500)}function wv(){let c=performance.now(),d=Vt.letzt?(c-Vt.letzt)/1e3:0;if(Vt.letzt=c,!d||c<Vt.ruhBis){Vt.t=0,Vt.n=0;return}if(d>.2){Vt.t=0,Vt.n=0;return}if(Vt.t+=d,Vt.n++,Vt.t<2)return;let v=Vt.n/Vt.t;Vt.bps=v,Vt.t=0,Vt.n=0,Vt.pruef&&(v<Vt.pruef*1.1&&(Vt.fest=!0),Vt.pruef=0),v<(l?42:30)?(Vt.gut=0,++Vt.schlecht>=(l?2:3)&&Vt.stufe<ms.length-1&&!Vt.fest&&(Kf(Vt.stufe+1),Vt.pruef=v)):v>50?(Vt.schlecht=0,++Vt.gut>=(l?8:5)&&Vt.stufe>0&&!Vt.gesperrt[Vt.stufe-1]&&(Vt.fest=!1,Kf(Vt.stufe-1))):(Vt.schlecht=0,Vt.gut=0)}n.has("p")&&(qs=p(parseFloat(n.get("p"))||0,0,1),Lr=qs);let $f=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Ev={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if($f&&qs===null){let c=Vi.find(d=>d.ort===$f[1])||Vi.find(d=>d.ort===Ev[$f[1]]);c&&c.von>0&&(gc((c.von+c.bis)/2,!0),_c(),hf=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:nn,ort:kp(Math.max(0,nn)),tau:cf(Math.max(0,nn)),front:_t.uFront.value,leicht:l,abstand:lf,ton:un.zustand(),pegel:un.pegel(),voraus:un.voraus?un.voraus():null,tonAn:un.laeuft(),leiser:un.leiser(),neigung:cr+Yo,sEin:lt,funke:[fi.x,fi.y,fi.z],punktOk:tv}},wolke:function(){return ke.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Ai.map(c=>[+ke[c].vz.toFixed(2),+(ke[c].g-ke[c].reise).toFixed(3),+ke[c].t.toFixed(2),Math.round(ke[c].sx),Math.round(ke[c].sy),ke[c].zeigen?1:0,+ke[c].lbl.toFixed(2),+(ke[c].nah||0).toFixed(2),(ke[c].spruch||"").replace(/<[^>]+>/g,""),+(ke[c].bew||0).toFixed(2),ke[c].schweif])},wolkeStand:function(){return{g:(Wo(Math.max(0,nn))-Be)/(Et-Be),geburt:we(Math.max(0,nn)),wunschLetzt:ja,wunschAb:wf,zeit:Rt,roh:_f(Math.max(0,nn)),dehnF:Zs.f}},roh:function(c){return _f(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+ua.toFixed(2)};return Ai.forEach(d=>{let v=ke[d];if(v.zeigen){c.zeigen++;return}if(v.t>0){c.fliegt++;return}if(v.sperre>Rt){c.sperre++;return}if(!(v.g-v.reise-Ef>.035)){c.baldLos++;return}if(!Lf(v,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return Ai.forEach(d=>{let v=ke[d],_=v.schild;if(!_||!_.da)return;let C=+_.el.style.opacity;if(!(C>.05))return;let H=_.el.getBoundingClientRect();c.push({text:(v.spruch||"").replace(/<[^>]+>/g,""),a:+C.toFixed(2),x0:Math.round(H.left),y0:Math.round(H.top),x1:Math.round(H.right),y1:Math.round(H.bottom),t:+v.t.toFixed(2),vz:+v.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(_s),funke:[Math.round(is),Math.round(fr)],tempo:+ua.toFixed(3),g:+Ef.toFixed(3),winkel:+sm.toFixed(3),punkte:ke.filter(d=>d.sx>-900).length}},zuendung:function(){return{ringDa:+ha.toFixed(3),kEng:+Ui.toFixed(3),koll:+Bs.toFixed(3),rRing:+Ec.toFixed(3),ring:Ot.visible,front:+_t.uFront.value.toFixed(3),sZuend:Ft,zuendZeit:Ks,strahl:le.visible,eingemuendet:+Tm.toFixed(2),funke:[Va.visible,+Va.material.uniforms.uStark.value.toFixed(3),+Va.scale.x.toFixed(4)],zufluesse:dn.map(c=>[+Ne(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:le.material.uniforms.uKom.value.map(c=>c.toArray().map(d=>+d.toFixed(2))),hand:nn>=pe,umweltGedreht:ka.b.visible?+ka.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=ms[Vt.stufe];return{stufe:Vt.stufe,von:ms.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Vt.bps),wechsel:Vt.wechsel,gesperrt:Object.keys(Vt.gesperrt).join(",")}},stufe:function(c){return Kf(p(c|0,0,ms.length-1)),ms[Vt.stufe]},szene:zn,oeffne:Yp,zu:vc,klang:un,schild:Mc,schilder:$a,kamera:Qt,zeiger:function(c,d){Dr=c,Ur=d,Nr=!0,gf=!0,Kp+=.05},setze:function(c,d){if(c===null){qs=null,_c();return}qs=p(+c||0,0,1),Lr=qs,d&&(nn=qs,Zo=qs)}},(function(){let d=[],v=[],_=null;try{zn.traverse(function(C){C.visible||(d.push(C),C.visible=!0),C.frustumCulled&&(v.push(C),C.frustumCulled=!1)}),_=new Mi(32,32,{type:Qi}),ti.setRenderTarget(_),ti.render(zn,Qt)}catch(C){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",C)}finally{try{ti.setRenderTarget(null),_&&_.dispose()}catch{}d.forEach(function(C){C.visible=!1}),v.forEach(function(C){C.frustumCulled=!0})}})(),requestAnimationFrame(Yf)})();
