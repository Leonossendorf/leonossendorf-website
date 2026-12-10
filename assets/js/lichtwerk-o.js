/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var t0=0,Ad=1,n0=2;var Rd=1,i0=2,Zs=3,Ls=0,Bi=1,Ti=2,Ds=0,pa=1,Xr=2,Cd=3,Pd=4,Nu=5,kr=100,s0=101,r0=102,a0=103,o0=104,l0=200,Bu=201,c0=202,u0=203,iu=204,fo=205,h0=206,f0=207,d0=208,p0=209,m0=210,g0=211,v0=212,x0=213,_0=214,Ou=0,zu=1,ku=2,ma=3,Hu=4,Vu=5,Gu=6,Wu=7,Id=0,y0=1,M0=2,mr=0,qu=1,Xu=2,Zu=3,Yu=4,b0=5,Ku=6,bo=7;var Ld=300,Sa=301,wa=302,$u=303,Ju=304,Hl=306,su=1e3,zr=1001,ru=1002,Xi=1003,S0=1004;var Vl=1005;var fs=1006,Qu=1007;var Zr=1008;var Ys=1009,Dd=1010,Ud=1011,So=1012,ju=1013,Yr=1014,Ms=1015,Zi=1016,eh=1017,th=1018,Ea=1020,Fd=35902,Nd=1021,Bd=1022,ss=1023,Od=1024,zd=1025,da=1026,ga=1027,kd=1028,nh=1029,Hd=1030,ih=1031;var sh=1033,Gl=33776,Wl=33777,ql=33778,Xl=33779,rh=35840,ah=35841,oh=35842,lh=35843,ch=36196,uh=37492,hh=37496,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,vh=37813,xh=37814,_h=37815,yh=37816,Mh=37817,bh=37818,Sh=37819,wh=37820,Eh=37821,Zl=36492,Th=36494,Ah=36495,Vd=36283,Rh=36284,Ch=36285,Ph=36286;var pl=2300,au=2301,nu=2302,md=2400,gd=2401,vd=2402;var w0=3200,E0=3201;var T0=0,A0=1,gr="",Fi="srgb",va="srgb-linear",ml="linear",Fn="srgb";var fa=7680;var xd=519,R0=512,C0=513,P0=514,Gd=515,I0=516,L0=517,D0=518,U0=519,_d=35044,bs=35048;var Wd="300 es",qs=2e3,gl=2001,fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gf=Math.PI/180,ou=180/Math.PI;function wo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gi[i&255]+Gi[i>>8&255]+Gi[i>>16&255]+Gi[i>>24&255]+"-"+Gi[e&255]+Gi[e>>8&255]+"-"+Gi[e>>16&15|64]+Gi[e>>24&255]+"-"+Gi[t&63|128]+Gi[t>>8&255]+"-"+Gi[t>>16&255]+Gi[t>>24&255]+Gi[n&255]+Gi[n>>8&255]+Gi[n>>16&255]+Gi[n>>24&255]).toLowerCase()}function Mn(i,e,t){return Math.max(e,Math.min(t,i))}function Ev(i,e){return(i%e+e)%e}function Wf(i,e,t){return(1-t)*i+t*e}function al(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ts(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mn(this.x,e.x,t.x),this.y=Mn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mn(this.x,e,t),this.y=Mn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],m=n[7],p=n[2],f=n[5],y=n[8],S=s[0],x=s[3],g=s[6],B=s[1],I=s[4],T=s[7],q=s[2],H=s[5],G=s[8];return r[0]=a*S+o*B+l*q,r[3]=a*x+o*I+l*H,r[6]=a*g+o*T+l*G,r[1]=u*S+h*B+m*q,r[4]=u*x+h*I+m*H,r[7]=u*g+h*T+m*G,r[2]=p*S+f*B+y*q,r[5]=p*x+f*I+y*H,r[8]=p*g+f*T+y*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=h*a-o*u,p=o*l-h*r,f=u*r-a*l,y=t*m+n*p+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=m*S,e[1]=(s*u-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=p*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qf.makeScale(e,t)),this}rotate(e){return this.premultiply(qf.makeRotation(-e)),this}translate(e,t){return this.premultiply(qf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qf=new hn;function qd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function F0(){let i=po("canvas");return i.style.display="block",i}var Em={};function Ta(i){i in Em||(Em[i]=!0,console.warn(i))}function N0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function B0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function O0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Tm=new hn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Am=new hn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tv(){let i={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fn&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fn&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gr?ml:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[va]:{primaries:e,whitePoint:n,transfer:ml,toXYZ:Tm,fromXYZ:Am,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fi},outputColorSpaceConfig:{drawingBufferColorSpace:Fi}},[Fi]:{primaries:e,whitePoint:n,transfer:Fn,toXYZ:Tm,fromXYZ:Am,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fi}}}),i}var En=Tv();function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ja,lu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ja===void 0&&(Ja=po("canvas")),Ja.width=e.width,Ja.height=e.height;let n=Ja.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ja}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hr(t[n]/255)*255):t[n]=hr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Av=0,vl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=wo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xf(s[a].image)):r.push(Xf(s[a]))}else r=Xf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rv=0,Ni=class i extends fr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zr,s=zr,r=fs,a=Zr,o=ss,l=Ys,u=i.DEFAULT_ANISOTROPY,h=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=wo(),this.name="",this.source=new vl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new hn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case su:e.x=e.x-Math.floor(e.x);break;case zr:e.x=e.x<0?0:1;break;case ru:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case su:e.y=e.y-Math.floor(e.y);break;case zr:e.y=e.y<0?0:1;break;case ru:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ni.DEFAULT_IMAGE=null;Ni.DEFAULT_MAPPING=Ld;Ni.DEFAULT_ANISOTROPY=1;var Bn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],m=l[8],p=l[1],f=l[5],y=l[9],S=l[2],x=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-S)<.01&&Math.abs(y-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+S)<.1&&Math.abs(y+x)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(u+1)/2,T=(f+1)/2,q=(g+1)/2,H=(h+p)/4,G=(m+S)/4,J=(y+x)/4;return I>T&&I>q?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=H/n,r=G/n):T>q?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=H/s,r=J/s):q<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(q),n=G/r,s=J/r),this.set(n,s,r,t),this}let B=Math.sqrt((x-y)*(x-y)+(m-S)*(m-S)+(p-h)*(p-h));return Math.abs(B)<.001&&(B=1),this.x=(x-y)/B,this.y=(m-S)/B,this.z=(p-h)/B,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mn(this.x,e.x,t.x),this.y=Mn(this.y,e.y,t.y),this.z=Mn(this.z,e.z,t.z),this.w=Mn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mn(this.x,e,t),this.y=Mn(this.y,e,t),this.z=Mn(this.z,e,t),this.w=Mn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cu=class extends fr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Bn(0,0,e,t),this.scissorTest=!1,this.viewport=new Bn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ni(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends cu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xl=class extends Ni{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uu=class extends Ni{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],m=n[s+3],p=r[a+0],f=r[a+1],y=r[a+2],S=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=y,e[t+3]=S;return}if(m!==S||l!==p||u!==f||h!==y){let x=1-o,g=l*p+u*f+h*y+m*S,B=g>=0?1:-1,I=1-g*g;if(I>Number.EPSILON){let q=Math.sqrt(I),H=Math.atan2(q,g*B);x=Math.sin(x*H)/q,o=Math.sin(o*H)/q}let T=o*B;if(l=l*x+p*T,u=u*x+f*T,h=h*x+y*T,m=m*x+S*T,x===1-o){let q=1/Math.sqrt(l*l+u*u+h*h+m*m);l*=q,u*=q,h*=q,m*=q}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],m=r[a],p=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*m+l*f-u*p,e[t+1]=l*y+h*p+u*m-o*f,e[t+2]=u*y+h*f+o*p-l*m,e[t+3]=h*y-o*m-l*p-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),m=o(r/2),p=l(n/2),f=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"YXZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"ZXY":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"ZYX":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"YZX":this._x=p*h*m+u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m-p*f*y;break;case"XZY":this._x=p*h*m-u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m+p*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],m=t[10],p=n+o+m;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),m=Math.sin((1-t)*h)/u,p=Math.sin(t*h)/u;return this._w=a*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*u+a*m-o*h,this.y=n+l*h+o*u-r*m,this.z=s+l*m+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mn(this.x,e.x,t.x),this.y=Mn(this.y,e.y,t.y),this.z=Mn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mn(this.x,e,t),this.y=Mn(this.y,e,t),this.z=Mn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zf.copy(this).projectOnVector(e),this.sub(Zf)}reflect(e){return this.sub(Zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zf=new X,Rm=new _i,Hr=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cs):Cs.fromBufferAttribute(r,a),Cs.applyMatrix4(e.matrixWorld),this.expandByPoint(Cs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ic.copy(n.boundingBox)),Ic.applyMatrix4(e.matrixWorld),this.union(Ic)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cs),Cs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ol),Lc.subVectors(this.max,ol),Qa.subVectors(e.a,ol),ja.subVectors(e.b,ol),eo.subVectors(e.c,ol),Lr.subVectors(ja,Qa),Dr.subVectors(eo,ja),la.subVectors(Qa,eo);let t=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-la.z,la.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,la.z,0,-la.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-la.y,la.x,0];return!Yf(t,Qa,ja,eo,Lc)||(t=[1,0,0,0,1,0,0,0,1],!Yf(t,Qa,ja,eo,Lc))?!1:(Dc.crossVectors(Lr,Dr),t=[Dc.x,Dc.y,Dc.z],Yf(t,Qa,ja,eo,Lc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ar=[new X,new X,new X,new X,new X,new X,new X,new X],Cs=new X,Ic=new Hr,Qa=new X,ja=new X,eo=new X,Lr=new X,Dr=new X,la=new X,ol=new X,Lc=new X,Dc=new X,ca=new X;function Yf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ca.fromArray(i,r);let o=s.x*Math.abs(ca.x)+s.y*Math.abs(ca.y)+s.z*Math.abs(ca.z),l=e.dot(ca),u=t.dot(ca),h=n.dot(ca);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Cv=new Hr,ll=new X,Kf=new X,Vr=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ll.subVectors(e,this.center);let t=ll.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ll,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ll.copy(e.center).add(Kf)),this.expandByPoint(ll.copy(e.center).sub(Kf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},or=new X,$f=new X,Uc=new X,Ur=new X,Jf=new X,Fc=new X,Qf=new X,xa=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$f.copy(e).add(t).multiplyScalar(.5),Uc.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub($f);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Uc),o=Ur.dot(this.direction),l=-Ur.dot(Uc),u=Ur.lengthSq(),h=Math.abs(1-a*a),m,p,f,y;if(h>0)if(m=a*l-o,p=a*o-l,y=r*h,m>=0)if(p>=-y)if(p<=y){let S=1/h;m*=S,p*=S,f=m*(m+a*p+2*o)+p*(a*m+p+2*l)+u}else p=r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p=-r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p<=-y?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u):p<=y?(m=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+u):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy($f).addScaledVector(Uc,p),f}intersectSphere(e,t){or.subVectors(e.center,this.origin);let n=or.dot(this.direction),s=or.dot(or)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,n,s,r){Jf.subVectors(t,e),Fc.subVectors(n,e),Qf.crossVectors(Jf,Fc);let a=this.direction.dot(Qf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ur.subVectors(this.origin,e);let l=o*this.direction.dot(Fc.crossVectors(Ur,Fc));if(l<0)return null;let u=o*this.direction.dot(Jf.cross(Ur));if(u<0||l+u>a)return null;let h=-o*Ur.dot(Qf);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class i{constructor(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x)}set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=m,g[14]=p,g[3]=f,g[7]=y,g[11]=S,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/to.setFromMatrixColumn(e,0).length(),r=1/to.setFromMatrixColumn(e,1).length(),a=1/to.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*h,f=a*m,y=o*h,S=o*m;t[0]=l*h,t[4]=-l*m,t[8]=u,t[1]=f+y*u,t[5]=p-S*u,t[9]=-o*l,t[2]=S-p*u,t[6]=y+f*u,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,f=l*m,y=u*h,S=u*m;t[0]=p+S*o,t[4]=y*o-f,t[8]=a*u,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=S+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,f=l*m,y=u*h,S=u*m;t[0]=p-S*o,t[4]=-a*m,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=S-p*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,f=a*m,y=o*h,S=o*m;t[0]=l*h,t[4]=y*u-f,t[8]=p*u+S,t[1]=l*m,t[5]=S*u+p,t[9]=f*u-y,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,f=a*u,y=o*l,S=o*u;t[0]=l*h,t[4]=S-p*m,t[8]=y*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*m+y,t[10]=p-S*m}else if(e.order==="XZY"){let p=a*l,f=a*u,y=o*l,S=o*u;t[0]=l*h,t[4]=-m,t[8]=u*h,t[1]=p*m+S,t[5]=a*h,t[9]=f*m-y,t[2]=y*m-f,t[6]=o*h,t[10]=S*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pv,e,Iv)}lookAt(e,t,n){let s=this.elements;return us.subVectors(e,t),us.lengthSq()===0&&(us.z=1),us.normalize(),Fr.crossVectors(n,us),Fr.lengthSq()===0&&(Math.abs(n.z)===1?us.x+=1e-4:us.z+=1e-4,us.normalize(),Fr.crossVectors(n,us)),Fr.normalize(),Nc.crossVectors(us,Fr),s[0]=Fr.x,s[4]=Nc.x,s[8]=us.x,s[1]=Fr.y,s[5]=Nc.y,s[9]=us.y,s[2]=Fr.z,s[6]=Nc.z,s[10]=us.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],m=n[5],p=n[9],f=n[13],y=n[2],S=n[6],x=n[10],g=n[14],B=n[3],I=n[7],T=n[11],q=n[15],H=s[0],G=s[4],J=s[8],L=s[12],w=s[1],C=s[5],ge=s[9],re=s[13],ce=s[2],ye=s[6],K=s[10],Fe=s[14],se=s[3],qe=s[7],Xe=s[11],gt=s[15];return r[0]=a*H+o*w+l*ce+u*se,r[4]=a*G+o*C+l*ye+u*qe,r[8]=a*J+o*ge+l*K+u*Xe,r[12]=a*L+o*re+l*Fe+u*gt,r[1]=h*H+m*w+p*ce+f*se,r[5]=h*G+m*C+p*ye+f*qe,r[9]=h*J+m*ge+p*K+f*Xe,r[13]=h*L+m*re+p*Fe+f*gt,r[2]=y*H+S*w+x*ce+g*se,r[6]=y*G+S*C+x*ye+g*qe,r[10]=y*J+S*ge+x*K+g*Xe,r[14]=y*L+S*re+x*Fe+g*gt,r[3]=B*H+I*w+T*ce+q*se,r[7]=B*G+I*C+T*ye+q*qe,r[11]=B*J+I*ge+T*K+q*Xe,r[15]=B*L+I*re+T*Fe+q*gt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],m=e[6],p=e[10],f=e[14],y=e[3],S=e[7],x=e[11],g=e[15];return y*(+r*l*m-s*u*m-r*o*p+n*u*p+s*o*f-n*l*f)+S*(+t*l*f-t*u*p+r*a*p-s*a*f+s*u*h-r*l*h)+x*(+t*u*m-t*o*f-r*a*m+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*m+t*o*p+s*a*m-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=e[9],p=e[10],f=e[11],y=e[12],S=e[13],x=e[14],g=e[15],B=m*x*u-S*p*u+S*l*f-o*x*f-m*l*g+o*p*g,I=y*p*u-h*x*u-y*l*f+a*x*f+h*l*g-a*p*g,T=h*S*u-y*m*u+y*o*f-a*S*f-h*o*g+a*m*g,q=y*m*l-h*S*l-y*o*p+a*S*p+h*o*x-a*m*x,H=t*B+n*I+s*T+r*q;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/H;return e[0]=B*G,e[1]=(S*p*r-m*x*r-S*s*f+n*x*f+m*s*g-n*p*g)*G,e[2]=(o*x*r-S*l*r+S*s*u-n*x*u-o*s*g+n*l*g)*G,e[3]=(m*l*r-o*p*r-m*s*u+n*p*u+o*s*f-n*l*f)*G,e[4]=I*G,e[5]=(h*x*r-y*p*r+y*s*f-t*x*f-h*s*g+t*p*g)*G,e[6]=(y*l*r-a*x*r-y*s*u+t*x*u+a*s*g-t*l*g)*G,e[7]=(a*p*r-h*l*r+h*s*u-t*p*u-a*s*f+t*l*f)*G,e[8]=T*G,e[9]=(y*m*r-h*S*r-y*n*f+t*S*f+h*n*g-t*m*g)*G,e[10]=(a*S*r-y*o*r+y*n*u-t*S*u-a*n*g+t*o*g)*G,e[11]=(h*o*r-a*m*r-h*n*u+t*m*u+a*n*f-t*o*f)*G,e[12]=q*G,e[13]=(h*S*s-y*m*s+y*n*p-t*S*p-h*n*x+t*m*x)*G,e[14]=(y*o*s-a*S*s-y*n*l+t*S*l+a*n*x-t*o*x)*G,e[15]=(a*m*s-h*o*s+h*n*l-t*m*l-a*n*p+t*o*p)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,m=o+o,p=r*u,f=r*h,y=r*m,S=a*h,x=a*m,g=o*m,B=l*u,I=l*h,T=l*m,q=n.x,H=n.y,G=n.z;return s[0]=(1-(S+g))*q,s[1]=(f+T)*q,s[2]=(y-I)*q,s[3]=0,s[4]=(f-T)*H,s[5]=(1-(p+g))*H,s[6]=(x+B)*H,s[7]=0,s[8]=(y+I)*G,s[9]=(x-B)*G,s[10]=(1-(p+S))*G,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=to.set(s[0],s[1],s[2]).length(),a=to.set(s[4],s[5],s[6]).length(),o=to.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ps.copy(this);let u=1/r,h=1/a,m=1/o;return Ps.elements[0]*=u,Ps.elements[1]*=u,Ps.elements[2]*=u,Ps.elements[4]*=h,Ps.elements[5]*=h,Ps.elements[6]*=h,Ps.elements[8]*=m,Ps.elements[9]*=m,Ps.elements[10]*=m,t.setFromRotationMatrix(Ps),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=qs){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),p=(n+s)/(n-s),f,y;if(o===qs)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===gl)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qs){let l=this.elements,u=1/(t-e),h=1/(n-s),m=1/(a-r),p=(t+e)*u,f=(n+s)*h,y,S;if(o===qs)y=(a+r)*m,S=-2*m;else if(o===gl)y=r*m,S=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},to=new X,Ps=new ai,Pv=new X(0,0,0),Iv=new X(1,1,1),Fr=new X,Nc=new X,us=new X,Cm=new ai,Pm=new _i,_s=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],m=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pm.setFromEuler(this),this.setFromQuaternion(Pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lv=0,Im=new X,no=new _i,lr=new ai,Bc=new X,cl=new X,Dv=new X,Uv=new _i,Lm=new X(1,0,0),Dm=new X(0,1,0),Um=new X(0,0,1),Fm={type:"added"},Fv={type:"removed"},io={type:"childadded",child:null},jf={type:"childremoved",child:null},ns=class i extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new _s,n=new _i,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ai},normalMatrix:{value:new hn}}),this.matrix=new ai,this.matrixWorld=new ai,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(Lm,e)}rotateY(e){return this.rotateOnAxis(Dm,e)}rotateZ(e){return this.rotateOnAxis(Um,e)}translateOnAxis(e,t){return Im.copy(e).applyQuaternion(this.quaternion),this.position.add(Im.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lm,e)}translateY(e){return this.translateOnAxis(Dm,e)}translateZ(e){return this.translateOnAxis(Um,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bc.copy(e):Bc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(cl,Bc,this.up):lr.lookAt(Bc,cl,this.up),this.quaternion.setFromRotationMatrix(lr),s&&(lr.extractRotation(s.matrixWorld),no.setFromRotationMatrix(lr),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fm),io.child=e,this.dispatchEvent(io),io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fv),jf.child=e,this.dispatchEvent(jf),jf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fm),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,e,Dv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,Uv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let m=l[u];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),m=a(e.shapes),p=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ns.DEFAULT_UP=new X(0,1,0);ns.DEFAULT_MATRIX_AUTO_UPDATE=!0;ns.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Is=new X,cr=new X,ed=new X,ur=new X,so=new X,ro=new X,Nm=new X,td=new X,nd=new X,id=new X,sd=new Bn,rd=new Bn,ad=new Bn,Or=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Is.subVectors(e,t),s.cross(Is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Is.subVectors(s,t),cr.subVectors(n,t),ed.subVectors(e,t);let a=Is.dot(Is),o=Is.dot(cr),l=Is.dot(ed),u=cr.dot(cr),h=cr.dot(ed),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,f=(u*l-o*h)*p,y=(a*h-o*l)*p;return r.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ur.x),l.addScaledVector(a,ur.y),l.addScaledVector(o,ur.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return sd.setScalar(0),rd.setScalar(0),ad.setScalar(0),sd.fromBufferAttribute(e,t),rd.fromBufferAttribute(e,n),ad.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sd,r.x),a.addScaledVector(rd,r.y),a.addScaledVector(ad,r.z),a}static isFrontFacing(e,t,n,s){return Is.subVectors(n,t),cr.subVectors(e,t),Is.cross(cr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Is.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Is.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;so.subVectors(s,n),ro.subVectors(r,n),td.subVectors(e,n);let l=so.dot(td),u=ro.dot(td);if(l<=0&&u<=0)return t.copy(n);nd.subVectors(e,s);let h=so.dot(nd),m=ro.dot(nd);if(h>=0&&m<=h)return t.copy(s);let p=l*m-h*u;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(so,a);id.subVectors(e,r);let f=so.dot(id),y=ro.dot(id);if(y>=0&&f<=y)return t.copy(r);let S=f*u-l*y;if(S<=0&&u>=0&&y<=0)return o=u/(u-y),t.copy(n).addScaledVector(ro,o);let x=h*y-f*m;if(x<=0&&m-h>=0&&f-y>=0)return Nm.subVectors(r,s),o=(m-h)/(m-h+(f-y)),t.copy(s).addScaledVector(Nm,o);let g=1/(x+S+p);return a=S*g,o=p*g,t.copy(n).addScaledVector(so,a).addScaledVector(ro,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},Oc={h:0,s:0,l:0};function od(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=En.workingColorSpace){if(e=Ev(e,1),t=Mn(t,0,1),n=Mn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=od(a,r,e+1/3),this.g=od(a,r,e),this.b=od(a,r,e-1/3)}return En.toWorkingColorSpace(this,s),this}setStyle(e,t=Fi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fi){let n=z0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fi){return En.fromWorkingColorSpace(Wi.copy(this),e),Math.round(Mn(Wi.r*255,0,255))*65536+Math.round(Mn(Wi.g*255,0,255))*256+Math.round(Mn(Wi.b*255,0,255))}getHexString(e=Fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.fromWorkingColorSpace(Wi.copy(this),t);let n=Wi.r,s=Wi.g,r=Wi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let m=a-o;switch(u=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=En.workingColorSpace){return En.fromWorkingColorSpace(Wi.copy(this),t),e.r=Wi.r,e.g=Wi.g,e.b=Wi.b,e}getStyle(e=Fi){En.fromWorkingColorSpace(Wi.copy(this),e);let t=Wi.r,n=Wi.g,s=Wi.b;return e!==Fi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(Oc);let n=Wf(Nr.h,Oc.h,t),s=Wf(Nr.s,Oc.s,t),r=Wf(Nr.l,Oc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wi=new tn;tn.NAMES=z0;var Nv=0,dr=class extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=wo(),this.name="",this.type="Material",this.blending=pa,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=fo,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tn(0,0,0),this.blendAlpha=0,this.depthFunc=ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pa&&(n.blending=this.blending),this.side!==Ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==iu&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==kr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ma&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_a=class extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=Id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vi=new X,zc=new ze,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_d,this.updateRanges=[],this.gpuType=Ms,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zc.fromBufferAttribute(this,t),zc.applyMatrix3(e),this.setXY(t,zc.x,zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix3(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=al(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ts(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=al(t,this.array)),t}setX(e,t){return this.normalized&&(t=ts(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=al(t,this.array)),t}setY(e,t){return this.normalized&&(t=ts(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=al(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ts(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=al(t,this.array)),t}setW(e,t){return this.normalized&&(t=ts(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ts(t,this.array),n=ts(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ts(t,this.array),n=ts(n,this.array),s=ts(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ts(t,this.array),n=ts(n,this.array),s=ts(s,this.array),r=ts(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_d&&(e.usage=this.usage),e}};var _l=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yl=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Jn=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bv=0,vs=new ai,ld=new ns,ao=new X,hs=new Hr,ul=new Hr,Ui=new X,qn=class i extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qd(e)?yl:_l)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new hn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vs.makeRotationFromQuaternion(e),this.applyMatrix4(vs),this}rotateX(e){return vs.makeRotationX(e),this.applyMatrix4(vs),this}rotateY(e){return vs.makeRotationY(e),this.applyMatrix4(vs),this}rotateZ(e){return vs.makeRotationZ(e),this.applyMatrix4(vs),this}translate(e,t,n){return vs.makeTranslation(e,t,n),this.applyMatrix4(vs),this}scale(e,t,n){return vs.makeScale(e,t,n),this.applyMatrix4(vs),this}lookAt(e){return ld.lookAt(e),ld.updateMatrix(),this.applyMatrix4(ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hs.setFromBufferAttribute(r),this.morphTargetsRelative?(Ui.addVectors(this.boundingBox.min,hs.min),this.boundingBox.expandByPoint(Ui),Ui.addVectors(this.boundingBox.max,hs.max),this.boundingBox.expandByPoint(Ui)):(this.boundingBox.expandByPoint(hs.min),this.boundingBox.expandByPoint(hs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(hs.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ul.setFromBufferAttribute(o),this.morphTargetsRelative?(Ui.addVectors(hs.min,ul.min),hs.expandByPoint(Ui),Ui.addVectors(hs.max,ul.max),hs.expandByPoint(Ui)):(hs.expandByPoint(ul.min),hs.expandByPoint(ul.max))}hs.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ui));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Ui.fromBufferAttribute(o,u),l&&(ao.fromBufferAttribute(e,u),Ui.add(ao)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let J=0;J<n.count;J++)o[J]=new X,l[J]=new X;let u=new X,h=new X,m=new X,p=new ze,f=new ze,y=new ze,S=new X,x=new X;function g(J,L,w){u.fromBufferAttribute(n,J),h.fromBufferAttribute(n,L),m.fromBufferAttribute(n,w),p.fromBufferAttribute(r,J),f.fromBufferAttribute(r,L),y.fromBufferAttribute(r,w),h.sub(u),m.sub(u),f.sub(p),y.sub(p);let C=1/(f.x*y.y-y.x*f.y);isFinite(C)&&(S.copy(h).multiplyScalar(y.y).addScaledVector(m,-f.y).multiplyScalar(C),x.copy(m).multiplyScalar(f.x).addScaledVector(h,-y.x).multiplyScalar(C),o[J].add(S),o[L].add(S),o[w].add(S),l[J].add(x),l[L].add(x),l[w].add(x))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let J=0,L=B.length;J<L;++J){let w=B[J],C=w.start,ge=w.count;for(let re=C,ce=C+ge;re<ce;re+=3)g(e.getX(re+0),e.getX(re+1),e.getX(re+2))}let I=new X,T=new X,q=new X,H=new X;function G(J){q.fromBufferAttribute(s,J),H.copy(q);let L=o[J];I.copy(L),I.sub(q.multiplyScalar(q.dot(L))).normalize(),T.crossVectors(H,L);let C=T.dot(l[J])<0?-1:1;a.setXYZW(J,I.x,I.y,I.z,C)}for(let J=0,L=B.length;J<L;++J){let w=B[J],C=w.start,ge=w.count;for(let re=C,ce=C+ge;re<ce;re+=3)G(e.getX(re+0)),G(e.getX(re+1)),G(e.getX(re+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,u=new X,h=new X,m=new X;if(e)for(let p=0,f=e.count;p<f;p+=3){let y=e.getX(p+0),S=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,x),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),o.add(h),l.add(h),u.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,m=o.normalized,p=new u.constructor(l.length*h),f=0,y=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)p[y++]=u[f++]}return new Ot(p,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,m=u.length;h<m;h++){let p=u[h],f=e(p,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let m=0,p=u.length;m<p;m++){let f=u[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],m=r[u];for(let p=0,f=m.length;p<f;p++)h.push(m[p].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bm=new ai,ua=new xa,kc=new Vr,Om=new X,Hc=new X,Vc=new X,Gc=new X,cd=new X,Wc=new X,zm=new X,qc=new X,Dn=class extends ns{constructor(e=new qn,t=new _a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wc.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],m=r[l];h!==0&&(cd.fromBufferAttribute(m,e),a?Wc.addScaledVector(cd,h):Wc.addScaledVector(cd.sub(t),h))}t.add(Wc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(r),ua.copy(e.ray).recast(e.near),!(kc.containsPoint(ua.origin)===!1&&(ua.intersectSphere(kc,Om)===null||ua.origin.distanceToSquared(Om)>(e.far-e.near)**2))&&(Bm.copy(r).invert(),ua.copy(e.ray).applyMatrix4(Bm),!(n.boundingBox!==null&&ua.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ua)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,S=p.length;y<S;y++){let x=p[y],g=a[x.materialIndex],B=Math.max(x.start,f.start),I=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let T=B,q=I;T<q;T+=3){let H=o.getX(T),G=o.getX(T+1),J=o.getX(T+2);s=Xc(this,g,e,n,u,h,m,H,G,J),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let x=y,g=S;x<g;x+=3){let B=o.getX(x),I=o.getX(x+1),T=o.getX(x+2);s=Xc(this,a,e,n,u,h,m,B,I,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,S=p.length;y<S;y++){let x=p[y],g=a[x.materialIndex],B=Math.max(x.start,f.start),I=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let T=B,q=I;T<q;T+=3){let H=T,G=T+1,J=T+2;s=Xc(this,g,e,n,u,h,m,H,G,J),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let x=y,g=S;x<g;x+=3){let B=x,I=x+1,T=x+2;s=Xc(this,a,e,n,u,h,m,B,I,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Ov(i,e,t,n,s,r,a,o){let l;if(e.side===Bi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ls,o),l===null)return null;qc.copy(o),qc.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(qc);return u<t.near||u>t.far?null:{distance:u,point:qc.clone(),object:i}}function Xc(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,Hc),i.getVertexPosition(l,Vc),i.getVertexPosition(u,Gc);let h=Ov(i,e,t,n,Hc,Vc,Gc,zm);if(h){let m=new X;Or.getBarycoord(zm,Hc,Vc,Gc,m),s&&(h.uv=Or.getInterpolatedAttribute(s,o,l,u,m,new ze)),r&&(h.uv1=Or.getInterpolatedAttribute(r,o,l,u,m,new ze)),a&&(h.normal=Or.getInterpolatedAttribute(a,o,l,u,m,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c:u,normal:new X,materialIndex:0};Or.getNormal(Hc,Vc,Gc,p.normal),h.face=p,h.barycoord=m}return h}var go=class i extends qn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],m=[],p=0,f=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jn(u,3)),this.setAttribute("normal",new Jn(h,3)),this.setAttribute("uv",new Jn(m,2));function y(S,x,g,B,I,T,q,H,G,J,L){let w=T/G,C=q/J,ge=T/2,re=q/2,ce=H/2,ye=G+1,K=J+1,Fe=0,se=0,qe=new X;for(let Xe=0;Xe<K;Xe++){let gt=Xe*C-re;for(let jt=0;jt<ye;jt++){let Rn=jt*w-ge;qe[S]=Rn*B,qe[x]=gt*I,qe[g]=ce,u.push(qe.x,qe.y,qe.z),qe[S]=0,qe[x]=0,qe[g]=H>0?1:-1,h.push(qe.x,qe.y,qe.z),m.push(jt/G),m.push(1-Xe/J),Fe+=1}}for(let Xe=0;Xe<J;Xe++)for(let gt=0;gt<G;gt++){let jt=p+gt+ye*Xe,Rn=p+gt+ye*(Xe+1),ve=p+(gt+1)+ye*(Xe+1),He=p+(gt+1)+ye*Xe;l.push(jt,Rn,He),l.push(Rn,ve,He),se+=6}o.addGroup(f,se,L),f+=se,p+=Fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Aa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yi(i){let e={};for(let t=0;t<i.length;t++){let n=Aa(i[t]);for(let s in n)e[s]=n[s]}return e}function zv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:En.workingColorSpace}var vr={clone:Aa,merge:Yi},kv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kv,this.fragmentShader=Hv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Aa(e.uniforms),this.uniformsGroups=zv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ml=class extends ns{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ai,this.projectionMatrix=new ai,this.projectionMatrixInverse=new ai,this.coordinateSystem=qs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Br=new X,km=new ze,Hm=new ze,qi=class extends Ml{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ou*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ou*2*Math.atan(Math.tan(Gf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,t){return this.getViewBounds(e,km,Hm),t.subVectors(Hm,km)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},oo=-90,lo=1,hu=class extends ns{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qi(oo,lo,e,t);s.layers=this.layers,this.add(s);let r=new qi(oo,lo,e,t);r.layers=this.layers,this.add(r);let a=new qi(oo,lo,e,t);a.layers=this.layers,this.add(a);let o=new qi(oo,lo,e,t);o.layers=this.layers,this.add(o);let l=new qi(oo,lo,e,t);l.layers=this.layers,this.add(l);let u=new qi(oo,lo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===qs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(m,p,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},bl=class extends Ni{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Sa,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fu=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fs}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new go(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Aa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bi,blending:Ds});r.uniforms.tEquirect.value=t;let a=new Dn(s,r),o=t.minFilter;return t.minFilter===Zr&&(t.minFilter=fs),new hu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Sl=class extends ns{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var vo=class extends Ni{constructor(e=null,t=1,n=1,s,r,a,o,l,u=Xi,h=Xi,m,p){super(null,a,o,l,u,h,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ud=new X,Vv=new X,Gv=new hn,xs=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ud.subVectors(n,t).cross(Vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ud),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gv.getNormalMatrix(e),s=this.coplanarPoint(ud).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ha=new Vr,Zc=new X,wl=class{constructor(e=new xs,t=new xs,n=new xs,s=new xs,r=new xs,a=new xs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qs){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],m=s[6],p=s[7],f=s[8],y=s[9],S=s[10],x=s[11],g=s[12],B=s[13],I=s[14],T=s[15];if(n[0].setComponents(l-r,p-u,x-f,T-g).normalize(),n[1].setComponents(l+r,p+u,x+f,T+g).normalize(),n[2].setComponents(l+a,p+h,x+y,T+B).normalize(),n[3].setComponents(l-a,p-h,x-y,T-B).normalize(),n[4].setComponents(l-o,p-m,x-S,T-I).normalize(),t===qs)n[5].setComponents(l+o,p+m,x+S,T+I).normalize();else if(t===gl)n[5].setComponents(o,m,S,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ha.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ha.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ha)}intersectsSprite(e){return ha.center.set(0,0,0),ha.radius=.7071067811865476,ha.applyMatrix4(e.matrixWorld),this.intersectsSphere(ha)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zc.x=s.normal.x>0?e.max.x:e.min.x,Zc.y=s.normal.y>0?e.max.y:e.min.y,Zc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var du=class extends dr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pu=new X,mu=new X,Vm=new ai,hl=new xa,Yc=new Vr,hd=new X,Gm=new X,gu=class extends ns{constructor(e=new qn,t=new du){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pu.fromBufferAttribute(t,s-1),mu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pu.distanceTo(mu);e.setAttribute("lineDistance",new Jn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,e.ray.intersectsSphere(Yc)===!1)return;Vm.copy(s).invert(),hl.copy(e.ray).applyMatrix4(Vm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let S=f,x=y-1;S<x;S+=u){let g=h.getX(S),B=h.getX(S+1),I=Kc(this,e,hl,l,g,B);I&&t.push(I)}if(this.isLineLoop){let S=h.getX(y-1),x=h.getX(f),g=Kc(this,e,hl,l,S,x);g&&t.push(g)}}else{let f=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let S=f,x=y-1;S<x;S+=u){let g=Kc(this,e,hl,l,S,S+1);g&&t.push(g)}if(this.isLineLoop){let S=Kc(this,e,hl,l,y-1,f);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(pu.fromBufferAttribute(a,s),mu.fromBufferAttribute(a,r),t.distanceSqToSegment(pu,mu,hd,Gm)>n)return;hd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(hd);if(!(l<e.near||l>e.far))return{distance:l,point:Gm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Wm=new X,qm=new X,pr=class extends gu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wm.fromBufferAttribute(t,s),qm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wm.distanceTo(qm);e.setAttribute("lineDistance",new Jn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vu=class extends dr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xm=new ai,yd=new xa,$c=new Vr,Jc=new X,Gr=class extends ns{constructor(e=new qn,t=new vu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$c.copy(n.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;Xm.copy(s).invert(),yd.copy(e.ray).applyMatrix4(Xm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,m=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let y=p,S=f;y<S;y++){let x=u.getX(y);Jc.fromBufferAttribute(m,x),Zm(Jc,x,l,s,e,t,this)}}else{let p=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let y=p,S=f;y<S;y++)Jc.fromBufferAttribute(m,y),Zm(Jc,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zm(i,e,t,n,s,r,a){let o=yd.distanceSqToPoint(i);if(o<t){let l=new X;yd.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xs=class extends ns{constructor(){super(),this.isGroup=!0,this.type="Group"}},El=class extends Ni{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:fs,this.magFilter=r!==void 0?r:fs,this.generateMipmaps=!1;let h=this;function m(){h.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Tl=class extends Ni{constructor(e,t,n,s,r,a,o,l,u,h=da){if(h!==da&&h!==ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===da&&(n=Yr),n===void 0&&h===ga&&(n=Ea),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xi,this.minFilter=l!==void 0?l:Xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ds=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ze:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new X,s=[],r=[],a=[],o=new X,l=new ai;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new X)}r[0]=new X,a[0]=new X;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Mn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,y))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Mn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xo=class extends ds{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ze){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,f=u-this.aY;l=p*h-f*m+this.aX,u=p*m+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xu=class extends xo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,m){let p=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Qc=new X,fd=new Zd,dd=new Zd,pd=new Zd,_u=class extends ds{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(Qc.subVectors(s[0],s[1]).add(s[0]),u=Qc);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(m),f),S=Math.pow(m.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f);S<1e-4&&(S=1),y<1e-4&&(y=S),x<1e-4&&(x=S),fd.initNonuniformCatmullRom(u.x,m.x,p.x,h.x,y,S,x),dd.initNonuniformCatmullRom(u.y,m.y,p.y,h.y,y,S,x),pd.initNonuniformCatmullRom(u.z,m.z,p.z,h.z,y,S,x)}else this.curveType==="catmullrom"&&(fd.initCatmullRom(u.x,m.x,p.x,h.x,this.tension),dd.initCatmullRom(u.y,m.y,p.y,h.y,this.tension),pd.initCatmullRom(u.z,m.z,p.z,h.z,this.tension));return n.set(fd.calc(l),dd.calc(l),pd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ym(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Wv(i,e){let t=1-i;return t*t*e}function qv(i,e){return 2*(1-i)*i*e}function Xv(i,e){return i*i*e}function fl(i,e,t,n){return Wv(i,e)+qv(i,t)+Xv(i,n)}function Zv(i,e){let t=1-i;return t*t*t*e}function Yv(i,e){let t=1-i;return 3*t*t*i*e}function Kv(i,e){return 3*(1-i)*i*i*e}function $v(i,e){return i*i*i*e}function dl(i,e,t,n,s){return Zv(i,e)+Yv(i,t)+Kv(i,n)+$v(i,s)}var Al=class extends ds{constructor(e=new ze,t=new ze,n=new ze,s=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dl(e,s.x,r.x,a.x,o.x),dl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yu=class extends ds{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dl(e,s.x,r.x,a.x,o.x),dl(e,s.y,r.y,a.y,o.y),dl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends ds{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mu=class extends ds{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends ds{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fl(e,s.x,r.x,a.x),fl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends ds{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fl(e,s.x,r.x,a.x),fl(e,s.y,r.y,a.y),fl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends ds{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Ym(o,l.x,u.x,h.x,m.x),Ym(o,l.y,u.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ze().fromArray(s))}return this}},Md=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:_u,CubicBezierCurve:Al,CubicBezierCurve3:yu,EllipseCurve:xo,LineCurve:Rl,LineCurve3:Mu,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:bu,SplineCurve:Pl}),Su=class extends ds{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Md[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Md[s.type]().fromJSON(s))}return this}},Il=class extends Su{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rl(this.currentPoint.clone(),new ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Cl(this.currentPoint.clone(),new ze(e,t),new ze(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Al(this.currentPoint.clone(),new ze(e,t),new ze(n,s),new ze(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new xo(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var _o=class extends Il{constructor(e){super(e),this.uuid=wo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Il().fromJSON(s))}return this}},Jv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=k0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,m,p,f;if(n&&(r=nx(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let y=t;y<s;y+=t)m=i[y],p=i[y+1],m<o&&(o=m),p<l&&(l=p),m>u&&(u=m),p>h&&(h=p);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return Ll(r,a,t,o,l,f,0),a}};function k0(i,e,t,n,s){let r,a;if(s===dx(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Km(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Km(r,i[r],i[r+1],a);return a&&Ih(a,a.next)&&(Ul(a),a=a.next),a}function ya(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ih(t,t.next)||oi(t.prev,t,t.next)===0)){if(Ul(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ll(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ox(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?jv(i,n,s,r):Qv(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Ul(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=ex(ya(i),e,t),Ll(i,e,t,n,s,r,2)):a===2&&tx(i,e,t,n,s,r):Ll(ya(i),e,t,n,s,r,1);break}}}function Qv(i){let e=i.prev,t=i,n=i.next;if(oi(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<u?o:u:l<u?l:u,p=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=p&&y.y>=m&&y.y<=f&&co(s,o,r,l,a,u,y.x,y.y)&&oi(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function jv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(oi(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,m=r.y,p=a.y,f=o<l?o<u?o:u:l<u?l:u,y=h<m?h<p?h:p:m<p?m:p,S=o>l?o>u?o:u:l>u?l:u,x=h>m?h>p?h:p:m>p?m:p,g=bd(f,y,e,t,n),B=bd(S,x,e,t,n),I=i.prevZ,T=i.nextZ;for(;I&&I.z>=g&&T&&T.z<=B;){if(I.x>=f&&I.x<=S&&I.y>=y&&I.y<=x&&I!==s&&I!==a&&co(o,h,l,m,u,p,I.x,I.y)&&oi(I.prev,I,I.next)>=0||(I=I.prevZ,T.x>=f&&T.x<=S&&T.y>=y&&T.y<=x&&T!==s&&T!==a&&co(o,h,l,m,u,p,T.x,T.y)&&oi(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;I&&I.z>=g;){if(I.x>=f&&I.x<=S&&I.y>=y&&I.y<=x&&I!==s&&I!==a&&co(o,h,l,m,u,p,I.x,I.y)&&oi(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;T&&T.z<=B;){if(T.x>=f&&T.x<=S&&T.y>=y&&T.y<=x&&T!==s&&T!==a&&co(o,h,l,m,u,p,T.x,T.y)&&oi(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function ex(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ih(s,r)&&H0(s,n,n.next,r)&&Dl(s,r)&&Dl(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ul(n),Ul(n.next),n=i=r),n=n.next}while(n!==i);return ya(n)}function tx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ux(a,o)){let l=V0(a,o);a=ya(a,a.next),l=ya(l,l.next),Ll(a,e,t,n,s,r,0),Ll(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nx(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=k0(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(cx(u));for(s.sort(ix),r=0;r<s.length;r++)t=sx(s[r],t);return t}function ix(i,e){return i.x-e.x}function sx(i,e){let t=rx(i,e);if(!t)return e;let n=V0(t,i);return ya(n,n.next),ya(t,t.next)}function rx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,m;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&co(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),Dl(t,i)&&(m<h||m===h&&(t.x>s.x||t.x===s.x&&ax(s,t)))&&(s=t,h=m)),t=t.next;while(t!==o);return s}function ax(i,e){return oi(i.prev,i,e.prev)<0&&oi(e.next,i,i.next)<0}function ox(i,e,t,n){let s=i;do s.z===0&&(s.z=bd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function bd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function co(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ux(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!hx(i,e)&&(Dl(i,e)&&Dl(e,i)&&fx(i,e)&&(oi(i.prev,i,e.prev)||oi(i,e.prev,e))||Ih(i,e)&&oi(i.prev,i,i.next)>0&&oi(e.prev,e,e.next)>0)}function oi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ih(i,e){return i.x===e.x&&i.y===e.y}function H0(i,e,t,n){let s=eu(oi(i,e,t)),r=eu(oi(i,e,n)),a=eu(oi(t,n,i)),o=eu(oi(t,n,e));return!!(s!==r&&a!==o||s===0&&jc(i,t,e)||r===0&&jc(i,n,e)||a===0&&jc(t,i,n)||o===0&&jc(t,e,n))}function jc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function eu(i){return i>0?1:i<0?-1:0}function hx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&H0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Dl(i,e){return oi(i.prev,i,i.next)<0?oi(i,e,i.next)>=0&&oi(i,i.prev,e)>=0:oi(i,e,i.prev)<0||oi(i,i.next,e)<0}function fx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function V0(i,e){let t=new Sd(i.i,i.x,i.y),n=new Sd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Km(i,e,t,n){let s=new Sd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ul(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sd(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ho=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];$m(e),Jm(n,e);let a=e.length;t.forEach($m);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Jm(n,t[l]);let o=Jv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function $m(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Jm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fl=class i extends qn{constructor(e=new _o([new ze(.5,.5),new ze(-.5,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new Jn(s,3)),this.setAttribute("uv",new Jn(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,B=t.UVGenerator!==void 0?t.UVGenerator:px,I,T=!1,q,H,G,J;g&&(I=g.getSpacedPoints(h),T=!0,p=!1,q=g.computeFrenetFrames(h,!1),H=new X,G=new X,J=new X),p||(x=0,f=0,y=0,S=0);let L=o.extractPoints(u),w=L.shape,C=L.holes;if(!ho.isClockWise(w)){w=w.reverse();for(let be=0,Le=C.length;be<Le;be++){let D=C[be];ho.isClockWise(D)&&(C[be]=D.reverse())}}let re=ho.triangulateShape(w,C),ce=w;for(let be=0,Le=C.length;be<Le;be++){let D=C[be];w=w.concat(D)}function ye(be,Le,D){return Le||console.error("THREE.ExtrudeGeometry: vec does not exist"),be.clone().addScaledVector(Le,D)}let K=w.length,Fe=re.length;function se(be,Le,D){let Et,Ce,Ye,ke=be.x-Le.x,kt=be.y-Le.y,st=D.x-be.x,R=D.y-be.y,M=ke*ke+kt*kt,Q=ke*R-kt*st;if(Math.abs(Q)>Number.EPSILON){let pe=Math.sqrt(M),Ee=Math.sqrt(st*st+R*R),me=Le.x-kt/pe,Mt=Le.y+ke/pe,Ve=D.x-R/Ee,pt=D.y+st/Ee,pn=((Ve-me)*R-(pt-Mt)*st)/(ke*R-kt*st);Et=me+ke*pn-be.x,Ce=Mt+kt*pn-be.y;let Te=Et*Et+Ce*Ce;if(Te<=2)return new ze(Et,Ce);Ye=Math.sqrt(Te/2)}else{let pe=!1;ke>Number.EPSILON?st>Number.EPSILON&&(pe=!0):ke<-Number.EPSILON?st<-Number.EPSILON&&(pe=!0):Math.sign(kt)===Math.sign(R)&&(pe=!0),pe?(Et=-kt,Ce=ke,Ye=Math.sqrt(M)):(Et=ke,Ce=kt,Ye=Math.sqrt(M/2))}return new ze(Et/Ye,Ce/Ye)}let qe=[];for(let be=0,Le=ce.length,D=Le-1,Et=be+1;be<Le;be++,D++,Et++)D===Le&&(D=0),Et===Le&&(Et=0),qe[be]=se(ce[be],ce[D],ce[Et]);let Xe=[],gt,jt=qe.concat();for(let be=0,Le=C.length;be<Le;be++){let D=C[be];gt=[];for(let Et=0,Ce=D.length,Ye=Ce-1,ke=Et+1;Et<Ce;Et++,Ye++,ke++)Ye===Ce&&(Ye=0),ke===Ce&&(ke=0),gt[Et]=se(D[Et],D[Ye],D[ke]);Xe.push(gt),jt=jt.concat(gt)}for(let be=0;be<x;be++){let Le=be/x,D=f*Math.cos(Le*Math.PI/2),Et=y*Math.sin(Le*Math.PI/2)+S;for(let Ce=0,Ye=ce.length;Ce<Ye;Ce++){let ke=ye(ce[Ce],qe[Ce],Et);Ie(ke.x,ke.y,-D)}for(let Ce=0,Ye=C.length;Ce<Ye;Ce++){let ke=C[Ce];gt=Xe[Ce];for(let kt=0,st=ke.length;kt<st;kt++){let R=ye(ke[kt],gt[kt],Et);Ie(R.x,R.y,-D)}}}let Rn=y+S;for(let be=0;be<K;be++){let Le=p?ye(w[be],jt[be],Rn):w[be];T?(G.copy(q.normals[0]).multiplyScalar(Le.x),H.copy(q.binormals[0]).multiplyScalar(Le.y),J.copy(I[0]).add(G).add(H),Ie(J.x,J.y,J.z)):Ie(Le.x,Le.y,0)}for(let be=1;be<=h;be++)for(let Le=0;Le<K;Le++){let D=p?ye(w[Le],jt[Le],Rn):w[Le];T?(G.copy(q.normals[be]).multiplyScalar(D.x),H.copy(q.binormals[be]).multiplyScalar(D.y),J.copy(I[be]).add(G).add(H),Ie(J.x,J.y,J.z)):Ie(D.x,D.y,m/h*be)}for(let be=x-1;be>=0;be--){let Le=be/x,D=f*Math.cos(Le*Math.PI/2),Et=y*Math.sin(Le*Math.PI/2)+S;for(let Ce=0,Ye=ce.length;Ce<Ye;Ce++){let ke=ye(ce[Ce],qe[Ce],Et);Ie(ke.x,ke.y,m+D)}for(let Ce=0,Ye=C.length;Ce<Ye;Ce++){let ke=C[Ce];gt=Xe[Ce];for(let kt=0,st=ke.length;kt<st;kt++){let R=ye(ke[kt],gt[kt],Et);T?Ie(R.x,R.y+I[h-1].y,I[h-1].x+D):Ie(R.x,R.y,m+D)}}}ve(),He();function ve(){let be=s.length/3;if(p){let Le=0,D=K*Le;for(let Et=0;Et<Fe;Et++){let Ce=re[Et];mt(Ce[2]+D,Ce[1]+D,Ce[0]+D)}Le=h+x*2,D=K*Le;for(let Et=0;Et<Fe;Et++){let Ce=re[Et];mt(Ce[0]+D,Ce[1]+D,Ce[2]+D)}}else{for(let Le=0;Le<Fe;Le++){let D=re[Le];mt(D[2],D[1],D[0])}for(let Le=0;Le<Fe;Le++){let D=re[Le];mt(D[0]+K*h,D[1]+K*h,D[2]+K*h)}}n.addGroup(be,s.length/3-be,0)}function He(){let be=s.length/3,Le=0;St(ce,Le),Le+=ce.length;for(let D=0,Et=C.length;D<Et;D++){let Ce=C[D];St(Ce,Le),Le+=Ce.length}n.addGroup(be,s.length/3-be,1)}function St(be,Le){let D=be.length;for(;--D>=0;){let Et=D,Ce=D-1;Ce<0&&(Ce=be.length-1);for(let Ye=0,ke=h+x*2;Ye<ke;Ye++){let kt=K*Ye,st=K*(Ye+1),R=Le+Et+kt,M=Le+Ce+kt,Q=Le+Ce+st,pe=Le+Et+st;wt(R,M,Q,pe)}}}function Ie(be,Le,D){l.push(be),l.push(Le),l.push(D)}function mt(be,Le,D){zt(be),zt(Le),zt(D);let Et=s.length/3,Ce=B.generateTopUV(n,s,Et-3,Et-2,Et-1);Wt(Ce[0]),Wt(Ce[1]),Wt(Ce[2])}function wt(be,Le,D,Et){zt(be),zt(Le),zt(Et),zt(Le),zt(D),zt(Et);let Ce=s.length/3,Ye=B.generateSideWallUV(n,s,Ce-6,Ce-3,Ce-2,Ce-1);Wt(Ye[0]),Wt(Ye[1]),Wt(Ye[3]),Wt(Ye[1]),Wt(Ye[2]),Wt(Ye[3])}function zt(be){s.push(l[be*3+0]),s.push(l[be*3+1]),s.push(l[be*3+2])}function Wt(be){r.push(be.x),r.push(be.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Md[s.type]().fromJSON(s)),new i(n,e.options)}},px={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new ze(r,a),new ze(o,l),new ze(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],m=e[n*3+2],p=e[s*3],f=e[s*3+1],y=e[s*3+2],S=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new ze(a,1-l),new ze(u,1-m),new ze(p,1-y),new ze(S,1-g)]:[new ze(o,1-l),new ze(h,1-m),new ze(f,1-y),new ze(x,1-g)]}};function mx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var is=class i extends qn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,m=e/o,p=t/l,f=[],y=[],S=[],x=[];for(let g=0;g<h;g++){let B=g*p-a;for(let I=0;I<u;I++){let T=I*m-r;y.push(T,-B,0),S.push(0,0,1),x.push(I/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let B=0;B<o;B++){let I=B+u*g,T=B+u*(g+1),q=B+1+u*(g+1),H=B+1+u*g;f.push(I,T,H),f.push(T,q,H)}this.setIndex(f),this.setAttribute("position",new Jn(y,3)),this.setAttribute("normal",new Jn(S,3)),this.setAttribute("uv",new Jn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nl=class i extends qn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],m=new X,p=new X,f=[],y=[],S=[],x=[];for(let g=0;g<=n;g++){let B=[],I=g/n,T=0;g===0&&a===0?T=.5/t:g===n&&l===Math.PI&&(T=-.5/t);for(let q=0;q<=t;q++){let H=q/t;m.x=-e*Math.cos(s+H*r)*Math.sin(a+I*o),m.y=e*Math.cos(a+I*o),m.z=e*Math.sin(s+H*r)*Math.sin(a+I*o),y.push(m.x,m.y,m.z),p.copy(m).normalize(),S.push(p.x,p.y,p.z),x.push(H+T,1-I),B.push(u++)}h.push(B)}for(let g=0;g<n;g++)for(let B=0;B<t;B++){let I=h[g][B+1],T=h[g][B],q=h[g+1][B],H=h[g+1][B+1];(g!==0||a>0)&&f.push(I,T,H),(g!==n-1||l<Math.PI)&&f.push(T,q,H)}this.setIndex(f),this.setAttribute("position",new Jn(y,3)),this.setAttribute("normal",new Jn(S,3)),this.setAttribute("uv",new Jn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bl=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wu=class extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eu=class extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tu(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ma=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tu=class extends Ma{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:md,endingEnd:md}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gd:r=e,o=2*t-n;break;case vd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gd:a=e,l=2*n-t;break;case vd:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,f=this._weightNext,y=(n-t)/(s-t),S=y*y,x=S*y,g=-p*x+2*p*S-p*y,B=(1+p)*x+(-1.5-2*p)*S+(-.5+p)*y+1,I=(-1-f)*x+(1.5+f)*S+.5*y,T=f*x-f*S;for(let q=0;q!==o;++q)r[q]=g*a[h+q]+B*a[u+q]+I*a[l+q]+T*a[m+q];return r}},Au=class extends Ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),m=1-h;for(let p=0;p!==o;++p)r[p]=a[u+p]*m+a[l+p]*h;return r}},Ru=class extends Ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ys=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tu(t,this.TimeBufferType),this.values=tu(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tu(e.times,Array),values:tu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pl:t=this.InterpolantFactoryMethodDiscrete;break;case au:t=this.InterpolantFactoryMethodLinear;break;case nu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pl;case this.InterpolantFactoryMethodLinear:return au;case this.InterpolantFactoryMethodSmooth:return nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&gx(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let m=o*n,p=m-n,f=m+n;for(let y=0;y!==n;++y){let S=t[m+y];if(S!==t[p+y]||S!==t[f+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ys.prototype.TimeBufferType=Float32Array;ys.prototype.ValueBufferType=Float32Array;ys.prototype.DefaultInterpolation=au;var Wr=class extends ys{constructor(e,t,n){super(e,t,n)}};Wr.prototype.ValueTypeName="bool";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=pl;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends ys{};Cu.prototype.ValueTypeName="color";var Pu=class extends ys{};Pu.prototype.ValueTypeName="number";var Iu=class extends Ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)_i.slerpFlat(r,0,a,u-o,a,u,l);return r}},Ol=class extends ys{InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}};Ol.prototype.ValueTypeName="quaternion";Ol.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends ys{constructor(e,t,n){super(e,t,n)}};qr.prototype.ValueTypeName="string";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=pl;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends ys{};Lu.prototype.ValueTypeName="vector";var wd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Du=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=u.length;m<p;m+=2){let f=u[m],y=u[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},G0=new Du,yo=class{constructor(e){this.manager=e!==void 0?e:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uu=class extends yo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wd.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=po("img");function l(){h(),wd.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){h(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var zl=class extends yo{constructor(e){super(e)}load(e,t,n,s){let r=new Ni,a=new Uu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Mo=class extends Ml{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Fu=class extends qi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ba=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Qm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Qm(){return performance.now()}var Yd="\\[\\]\\.:\\/",vx=new RegExp("["+Yd+"]","g"),Kd="[^"+Yd+"]",xx="[^"+Yd.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",Kd),yx=/(WCOD+)?/.source.replace("WCOD",xx),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kd),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kd),Sx=new RegExp("^"+_x+yx+Mx+bx+"$"),wx=["material","materials","bones","map"],Ed=class{constructor(e,t,n){let s=n||$n.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$n=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(e){let t=Sx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$n.Composite=Ed;$n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$n.prototype.GetterByBindingType=[$n.prototype._getValue_direct,$n.prototype._getValue_array,$n.prototype._getValue_arrayElement,$n.prototype._getValue_toArray];$n.prototype.SetterByBindingTypeAndVersioning=[[$n.prototype._setValue_direct,$n.prototype._setValue_direct_setNeedsUpdate,$n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$n.prototype._setValue_array,$n.prototype._setValue_array_setNeedsUpdate,$n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$n.prototype._setValue_arrayElement,$n.prototype._setValue_arrayElement_setNeedsUpdate,$n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$n.prototype._setValue_fromArray,$n.prototype._setValue_fromArray_setNeedsUpdate,$n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gb=new Float32Array(1);var jm=new ai,kl=class{constructor(e,t,n=0,s=1/0){this.ray=new xa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jm),this}intersectObject(e,t=!0,n=[]){return Td(e,this,n,t),n.sort(e0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Td(e[s],this,n,t);return n.sort(e0),n}};function e0(i,e){return i.distance-e.distance}function Td(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Td(r[a],e,t,!0)}}function $d(i,e,t,n){let s=Ex(n);switch(t){case Nd:return i*e;case Od:return i*e;case zd:return i*e*2;case kd:return i*e/s.components*s.byteLength;case nh:return i*e/s.components*s.byteLength;case Hd:return i*e*2/s.components*s.byteLength;case ih:return i*e*2/s.components*s.byteLength;case Bd:return i*e*3/s.components*s.byteLength;case ss:return i*e*4/s.components*s.byteLength;case sh:return i*e*4/s.components*s.byteLength;case Gl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ql:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:case lh:return Math.max(i,16)*Math.max(e,8)/4;case rh:case oh:return Math.max(i,8)*Math.max(e,8)/2;case ch:case uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Th:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vd:case Rh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ch:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ex(i){switch(i){case Ys:case Dd:return{byteLength:1,components:1};case So:case Ud:case Zi:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case Yr:case ju:case Ms:return{byteLength:4,components:1};case Fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function dg(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ax(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,m=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,u){let h=l.array,m=l.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,h);else{m.sort((f,y)=>f.start-y.start);let p=0;for(let f=1;f<m.length;f++){let y=m[p],S=m[f];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++p,m[p]=S)}m.length=p+1;for(let f=0,y=m.length;f<y;f++){let S=m[f];i.bufferSubData(u,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cx=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,Fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jx=`#define PI 3.141592653589793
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
} // validated`,Qx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jx=`vec3 transformedNormal = objectNormal;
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
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s_="gl_FragColor = linearToOutputTexel( gl_FragColor );",r_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m_=`#ifdef USE_GRADIENTMAP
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
}`,g_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,M_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E_=`PhysicalMaterial material;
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
#endif`,T_=`struct PhysicalMaterial {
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
}`,A_=`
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B_=`#if defined( USE_POINTS_UV )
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
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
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
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,J_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f1=`float getShadowMask() {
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
}`,d1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,v1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R1=`uniform sampler2D t2D;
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`#include <common>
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
}`,U1=`#if DEPTH_PACKING == 3200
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
}`,F1=`#define DISTANCE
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
}`,N1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`uniform float scale;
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
}`,k1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,V1=`uniform vec3 diffuse;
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
}`,G1=`#define LAMBERT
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
}`,W1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,X1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,Y1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,$1=`#define PHONG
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
}`,J1=`#define STANDARD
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
}`,Q1=`#define STANDARD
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
}`,j1=`#define TOON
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
}`,ey=`#define TOON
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
}`,ty=`uniform float size;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 color;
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
}`,ry=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,gn={alphahash_fragment:Rx,alphahash_pars_fragment:Cx,alphamap_fragment:Px,alphamap_pars_fragment:Ix,alphatest_fragment:Lx,alphatest_pars_fragment:Dx,aomap_fragment:Ux,aomap_pars_fragment:Fx,batching_pars_vertex:Nx,batching_vertex:Bx,begin_vertex:Ox,beginnormal_vertex:zx,bsdfs:kx,iridescence_fragment:Hx,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Wx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:Xx,color_fragment:Zx,color_pars_fragment:Yx,color_pars_vertex:Kx,color_vertex:$x,common:Jx,cube_uv_reflection_fragment:Qx,defaultnormal_vertex:jx,displacementmap_pars_vertex:e_,displacementmap_vertex:t_,emissivemap_fragment:n_,emissivemap_pars_fragment:i_,colorspace_fragment:s_,colorspace_pars_fragment:r_,envmap_fragment:a_,envmap_common_pars_fragment:o_,envmap_pars_fragment:l_,envmap_pars_vertex:c_,envmap_physical_pars_fragment:y_,envmap_vertex:u_,fog_vertex:h_,fog_pars_vertex:f_,fog_fragment:d_,fog_pars_fragment:p_,gradientmap_pars_fragment:m_,lightmap_pars_fragment:g_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:x_,lights_pars_begin:__,lights_toon_fragment:M_,lights_toon_pars_fragment:b_,lights_phong_fragment:S_,lights_phong_pars_fragment:w_,lights_physical_fragment:E_,lights_physical_pars_fragment:T_,lights_fragment_begin:A_,lights_fragment_maps:R_,lights_fragment_end:C_,logdepthbuf_fragment:P_,logdepthbuf_pars_fragment:I_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:D_,map_fragment:U_,map_pars_fragment:F_,map_particle_fragment:N_,map_particle_pars_fragment:B_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:z_,morphinstance_vertex:k_,morphcolor_vertex:H_,morphnormal_vertex:V_,morphtarget_pars_vertex:G_,morphtarget_vertex:W_,normal_fragment_begin:q_,normal_fragment_maps:X_,normal_pars_fragment:Z_,normal_pars_vertex:Y_,normal_vertex:K_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:J_,clearcoat_normal_fragment_maps:Q_,clearcoat_pars_fragment:j_,iridescence_pars_fragment:e1,opaque_fragment:t1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:s1,dithering_fragment:r1,dithering_pars_fragment:a1,roughnessmap_fragment:o1,roughnessmap_pars_fragment:l1,shadowmap_pars_fragment:c1,shadowmap_pars_vertex:u1,shadowmap_vertex:h1,shadowmask_pars_fragment:f1,skinbase_vertex:d1,skinning_pars_vertex:p1,skinning_vertex:m1,skinnormal_vertex:g1,specularmap_fragment:v1,specularmap_pars_fragment:x1,tonemapping_fragment:_1,tonemapping_pars_fragment:y1,transmission_fragment:M1,transmission_pars_fragment:b1,uv_pars_fragment:S1,uv_pars_vertex:w1,uv_vertex:E1,worldpos_vertex:T1,background_vert:A1,background_frag:R1,backgroundCube_vert:C1,backgroundCube_frag:P1,cube_vert:I1,cube_frag:L1,depth_vert:D1,depth_frag:U1,distanceRGBA_vert:F1,distanceRGBA_frag:N1,equirect_vert:B1,equirect_frag:O1,linedashed_vert:z1,linedashed_frag:k1,meshbasic_vert:H1,meshbasic_frag:V1,meshlambert_vert:G1,meshlambert_frag:W1,meshmatcap_vert:q1,meshmatcap_frag:X1,meshnormal_vert:Z1,meshnormal_frag:Y1,meshphong_vert:K1,meshphong_frag:$1,meshphysical_vert:J1,meshphysical_frag:Q1,meshtoon_vert:j1,meshtoon_frag:ey,points_vert:ty,points_frag:ny,shadow_vert:iy,shadow_frag:sy,sprite_vert:ry,sprite_frag:ay},nt={common:{diffuse:{value:new tn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new hn}},envmap:{envMap:{value:null},envMapRotation:{value:new hn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new hn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new hn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new hn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new hn},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new hn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new hn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new hn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new hn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0},uvTransform:{value:new hn}},sprite:{diffuse:{value:new tn(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}}},Ks={basic:{uniforms:Yi([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:gn.meshbasic_vert,fragmentShader:gn.meshbasic_frag},lambert:{uniforms:Yi([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new tn(0)}}]),vertexShader:gn.meshlambert_vert,fragmentShader:gn.meshlambert_frag},phong:{uniforms:Yi([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new tn(0)},specular:{value:new tn(1118481)},shininess:{value:30}}]),vertexShader:gn.meshphong_vert,fragmentShader:gn.meshphong_frag},standard:{uniforms:Yi([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gn.meshphysical_vert,fragmentShader:gn.meshphysical_frag},toon:{uniforms:Yi([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new tn(0)}}]),vertexShader:gn.meshtoon_vert,fragmentShader:gn.meshtoon_frag},matcap:{uniforms:Yi([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:gn.meshmatcap_vert,fragmentShader:gn.meshmatcap_frag},points:{uniforms:Yi([nt.points,nt.fog]),vertexShader:gn.points_vert,fragmentShader:gn.points_frag},dashed:{uniforms:Yi([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gn.linedashed_vert,fragmentShader:gn.linedashed_frag},depth:{uniforms:Yi([nt.common,nt.displacementmap]),vertexShader:gn.depth_vert,fragmentShader:gn.depth_frag},normal:{uniforms:Yi([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:gn.meshnormal_vert,fragmentShader:gn.meshnormal_frag},sprite:{uniforms:Yi([nt.sprite,nt.fog]),vertexShader:gn.sprite_vert,fragmentShader:gn.sprite_frag},background:{uniforms:{uvTransform:{value:new hn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gn.background_vert,fragmentShader:gn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new hn}},vertexShader:gn.backgroundCube_vert,fragmentShader:gn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gn.cube_vert,fragmentShader:gn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gn.equirect_vert,fragmentShader:gn.equirect_frag},distanceRGBA:{uniforms:Yi([nt.common,nt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gn.distanceRGBA_vert,fragmentShader:gn.distanceRGBA_frag},shadow:{uniforms:Yi([nt.lights,nt.fog,{color:{value:new tn(0)},opacity:{value:1}}]),vertexShader:gn.shadow_vert,fragmentShader:gn.shadow_frag}};Ks.physical={uniforms:Yi([Ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new hn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new hn},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new hn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new hn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new hn},sheen:{value:0},sheenColor:{value:new tn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new hn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new hn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new hn},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new hn},attenuationDistance:{value:0},attenuationColor:{value:new tn(0)},specularColor:{value:new tn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new hn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new hn},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new hn}}]),vertexShader:gn.meshphysical_vert,fragmentShader:gn.meshphysical_frag};var Lh={r:0,b:0,g:0},Ra=new _s,oy=new ai;function ly(i,e,t,n,s,r,a){let o=new tn(0),l=r===!0?0:1,u,h,m=null,p=0,f=null;function y(I){let T=I.isScene===!0?I.background:null;return T&&T.isTexture&&(T=(I.backgroundBlurriness>0?t:e).get(T)),T}function S(I){let T=!1,q=y(I);q===null?g(o,l):q&&q.isColor&&(g(q,1),T=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,a):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(I,T){let q=y(T);q&&(q.isCubeTexture||q.mapping===Hl)?(h===void 0&&(h=new Dn(new go(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Aa(Ks.backgroundCube.uniforms),vertexShader:Ks.backgroundCube.vertexShader,fragmentShader:Ks.backgroundCube.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(H,G,J){this.matrixWorld.copyPosition(J.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ra.copy(T.backgroundRotation),Ra.x*=-1,Ra.y*=-1,Ra.z*=-1,q.isCubeTexture&&q.isRenderTargetTexture===!1&&(Ra.y*=-1,Ra.z*=-1),h.material.uniforms.envMap.value=q,h.material.uniforms.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(oy.makeRotationFromEuler(Ra)),h.material.toneMapped=En.getTransfer(q.colorSpace)!==Fn,(m!==q||p!==q.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=q,p=q.version,f=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):q&&q.isTexture&&(u===void 0&&(u=new Dn(new is(2,2),new ln({name:"BackgroundMaterial",uniforms:Aa(Ks.background.uniforms),vertexShader:Ks.background.vertexShader,fragmentShader:Ks.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=q,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=En.getTransfer(q.colorSpace)!==Fn,q.matrixAutoUpdate===!0&&q.updateMatrix(),u.material.uniforms.uvTransform.value.copy(q.matrix),(m!==q||p!==q.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=q,p=q.version,f=i.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null))}function g(I,T){I.getRGB(Lh,Xd(i)),n.buffers.color.setClear(Lh.r,Lh.g,Lh.b,T,a)}function B(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(I,T=1){o.set(I),l=T,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,g(o,l)},render:S,addToRenderList:x,dispose:B}}function cy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(w,C,ge,re,ce){let ye=!1,K=m(re,ge,C);r!==K&&(r=K,u(r.object)),ye=f(w,re,ge,ce),ye&&y(w,re,ge,ce),ce!==null&&e.update(ce,i.ELEMENT_ARRAY_BUFFER),(ye||a)&&(a=!1,T(w,C,ge,re),ce!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function l(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function m(w,C,ge){let re=ge.wireframe===!0,ce=n[w.id];ce===void 0&&(ce={},n[w.id]=ce);let ye=ce[C.id];ye===void 0&&(ye={},ce[C.id]=ye);let K=ye[re];return K===void 0&&(K=p(l()),ye[re]=K),K}function p(w){let C=[],ge=[],re=[];for(let ce=0;ce<t;ce++)C[ce]=0,ge[ce]=0,re[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:ge,attributeDivisors:re,object:w,attributes:{},index:null}}function f(w,C,ge,re){let ce=r.attributes,ye=C.attributes,K=0,Fe=ge.getAttributes();for(let se in Fe)if(Fe[se].location>=0){let Xe=ce[se],gt=ye[se];if(gt===void 0&&(se==="instanceMatrix"&&w.instanceMatrix&&(gt=w.instanceMatrix),se==="instanceColor"&&w.instanceColor&&(gt=w.instanceColor)),Xe===void 0||Xe.attribute!==gt||gt&&Xe.data!==gt.data)return!0;K++}return r.attributesNum!==K||r.index!==re}function y(w,C,ge,re){let ce={},ye=C.attributes,K=0,Fe=ge.getAttributes();for(let se in Fe)if(Fe[se].location>=0){let Xe=ye[se];Xe===void 0&&(se==="instanceMatrix"&&w.instanceMatrix&&(Xe=w.instanceMatrix),se==="instanceColor"&&w.instanceColor&&(Xe=w.instanceColor));let gt={};gt.attribute=Xe,Xe&&Xe.data&&(gt.data=Xe.data),ce[se]=gt,K++}r.attributes=ce,r.attributesNum=K,r.index=re}function S(){let w=r.newAttributes;for(let C=0,ge=w.length;C<ge;C++)w[C]=0}function x(w){g(w,0)}function g(w,C){let ge=r.newAttributes,re=r.enabledAttributes,ce=r.attributeDivisors;ge[w]=1,re[w]===0&&(i.enableVertexAttribArray(w),re[w]=1),ce[w]!==C&&(i.vertexAttribDivisor(w,C),ce[w]=C)}function B(){let w=r.newAttributes,C=r.enabledAttributes;for(let ge=0,re=C.length;ge<re;ge++)C[ge]!==w[ge]&&(i.disableVertexAttribArray(ge),C[ge]=0)}function I(w,C,ge,re,ce,ye,K){K===!0?i.vertexAttribIPointer(w,C,ge,ce,ye):i.vertexAttribPointer(w,C,ge,re,ce,ye)}function T(w,C,ge,re){S();let ce=re.attributes,ye=ge.getAttributes(),K=C.defaultAttributeValues;for(let Fe in ye){let se=ye[Fe];if(se.location>=0){let qe=ce[Fe];if(qe===void 0&&(Fe==="instanceMatrix"&&w.instanceMatrix&&(qe=w.instanceMatrix),Fe==="instanceColor"&&w.instanceColor&&(qe=w.instanceColor)),qe!==void 0){let Xe=qe.normalized,gt=qe.itemSize,jt=e.get(qe);if(jt===void 0)continue;let Rn=jt.buffer,ve=jt.type,He=jt.bytesPerElement,St=ve===i.INT||ve===i.UNSIGNED_INT||qe.gpuType===ju;if(qe.isInterleavedBufferAttribute){let Ie=qe.data,mt=Ie.stride,wt=qe.offset;if(Ie.isInstancedInterleavedBuffer){for(let zt=0;zt<se.locationSize;zt++)g(se.location+zt,Ie.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let zt=0;zt<se.locationSize;zt++)x(se.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Rn);for(let zt=0;zt<se.locationSize;zt++)I(se.location+zt,gt/se.locationSize,ve,Xe,mt*He,(wt+gt/se.locationSize*zt)*He,St)}else{if(qe.isInstancedBufferAttribute){for(let Ie=0;Ie<se.locationSize;Ie++)g(se.location+Ie,qe.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=qe.meshPerAttribute*qe.count)}else for(let Ie=0;Ie<se.locationSize;Ie++)x(se.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Rn);for(let Ie=0;Ie<se.locationSize;Ie++)I(se.location+Ie,gt/se.locationSize,ve,Xe,gt*He,gt/se.locationSize*Ie*He,St)}}else if(K!==void 0){let Xe=K[Fe];if(Xe!==void 0)switch(Xe.length){case 2:i.vertexAttrib2fv(se.location,Xe);break;case 3:i.vertexAttrib3fv(se.location,Xe);break;case 4:i.vertexAttrib4fv(se.location,Xe);break;default:i.vertexAttrib1fv(se.location,Xe)}}}}B()}function q(){J();for(let w in n){let C=n[w];for(let ge in C){let re=C[ge];for(let ce in re)h(re[ce].object),delete re[ce];delete C[ge]}delete n[w]}}function H(w){if(n[w.id]===void 0)return;let C=n[w.id];for(let ge in C){let re=C[ge];for(let ce in re)h(re[ce].object),delete re[ce];delete C[ge]}delete n[w.id]}function G(w){for(let C in n){let ge=n[C];if(ge[w.id]===void 0)continue;let re=ge[w.id];for(let ce in re)h(re[ce].object),delete re[ce];delete ge[w.id]}}function J(){L(),a=!0,r!==s&&(r=s,u(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:J,resetDefaultState:L,dispose:q,releaseStatesOfGeometry:H,releaseStatesOfProgram:G,initAttributes:S,enableAttribute:x,disableUnusedAttributes:B}}function uy(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,m){m!==0&&(i.drawArraysInstanced(n,u,h,m),t.update(h,n,m))}function o(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,m);let f=0;for(let y=0;y<m;y++)f+=h[y];t.update(f,n,1)}function l(u,h,m,p){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<u.length;y++)a(u[y],h[y],p[y]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,p,0,m);let y=0;for(let S=0;S<m;S++)y+=h[S]*p[S];t.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let G=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(G){return!(G!==ss&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(G){let J=G===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(G!==Ys&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==Ms&&!J)}function l(G){if(G==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),B=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),q=y>0,H=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:B,maxVaryings:I,maxFragmentUniforms:T,vertexTextures:q,maxSamples:H}}function fy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new xs,o=new hn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let f=m.length!==0||p||n!==0||s;return s=p,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=h(m,p,0)},this.setState=function(m,p,f){let y=m.clippingPlanes,S=m.clipIntersection,x=m.clipShadows,g=i.get(m);if(!s||y===null||y.length===0||r&&!x)r?h(null):u();else{let B=r?0:n,I=B*4,T=g.clippingState||null;l.value=T,T=h(y,p,I,f);for(let q=0;q!==I;++q)T[q]=t[q];g.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=B}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,p,f,y){let S=m!==null?m.length:0,x=null;if(S!==0){if(x=l.value,y!==!0||x===null){let g=f+S*4,B=p.matrixWorldInverse;o.getNormalMatrix(B),(x===null||x.length<g)&&(x=new Float32Array(g));for(let I=0,T=f;I!==S;++I,T+=4)a.copy(m[I]).applyMatrix4(B,o),a.normal.toArray(x,T),x[T+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}function dy(i){let e=new WeakMap;function t(a,o){return o===$u?a.mapping=Sa:o===Ju&&(a.mapping=wa),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===$u||o===Ju)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new fu(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var To=4,W0=[.125,.215,.35,.446,.526,.582],Ia=20,Jd=new Mo,q0=new tn,Qd=null,jd=0,ep=0,tp=!1,Pa=(1+Math.sqrt(5))/2,Eo=1/Pa,X0=[new X(-Pa,Eo,0),new X(Pa,Eo,0),new X(-Eo,0,Pa),new X(Eo,0,Pa),new X(0,Pa,-Eo),new X(0,Pa,Eo),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Fh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Qd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qd,jd,ep),this._renderer.xr.enabled=tp,e.scissorTest=!1,Dh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sa||e.mapping===wa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fs,minFilter:fs,generateMipmaps:!1,type:Zi,format:ss,colorSpace:va,depthBuffer:!1},s=Z0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Z0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=py(r)),this._blurMaterial=my(r,e,t)}return s}_compileMaterial(e){let t=new Dn(this._lodPlanes[0],e);this._renderer.compile(t,Jd)}_sceneToCubeUV(e,t,n,s){let o=new qi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,p=h.toneMapping;h.getClearColor(q0),h.toneMapping=mr,h.autoClear=!1;let f=new _a({name:"PMREM.Background",side:Bi,depthWrite:!1,depthTest:!1}),y=new Dn(new go,f),S=!1,x=e.background;x?x.isColor&&(f.color.copy(x),e.background=null,S=!0):(f.color.copy(q0),S=!0);for(let g=0;g<6;g++){let B=g%3;B===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):B===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let I=this._cubeSize;Dh(s,B*I,g>2?I:0,I,I),h.setRenderTarget(s),S&&h.render(y,o),h.render(e,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=m,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Sa||e.mapping===wa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=K0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Y0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Dn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Dh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Jd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=X0[(s-r-1)%X0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new Dn(this._lodPlanes[s],u),p=u.uniforms,f=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ia-1),S=r/y,x=isFinite(r)?1+Math.floor(h*S):Ia;x>Ia&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ia}`);let g=[],B=0;for(let G=0;G<Ia;++G){let J=G/S,L=Math.exp(-J*J/2);g.push(L),G===0?B+=L:G<x&&(B+=2*L)}for(let G=0;G<g.length;G++)g[G]=g[G]/B;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:I}=this;p.dTheta.value=y,p.mipInt.value=I-n;let T=this._sizeLods[s],q=3*T*(s>I-To?s-I+To:0),H=4*(this._cubeSize-T);Dh(t,q,H,3*T,2*T),l.setRenderTarget(t),l.render(m,Jd)}};function py(i){let e=[],t=[],n=[],s=i,r=i-To+1+W0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-To?l=W0[a-i+To-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,m=1+u,p=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,y=6,S=3,x=2,g=1,B=new Float32Array(S*y*f),I=new Float32Array(x*y*f),T=new Float32Array(g*y*f);for(let H=0;H<f;H++){let G=H%3*2/3-1,J=H>2?0:-1,L=[G,J,0,G+2/3,J,0,G+2/3,J+1,0,G,J,0,G+2/3,J+1,0,G,J+1,0];B.set(L,S*y*H),I.set(p,x*y*H);let w=[H,H,H,H,H,H];T.set(w,g*y*H)}let q=new qn;q.setAttribute("position",new Ot(B,S)),q.setAttribute("uv",new Ot(I,x)),q.setAttribute("faceIndex",new Ot(T,g)),e.push(q),s>To&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Z0(i,e,t){let n=new xi(i,e,t);return n.texture.mapping=Hl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function my(i,e,t){let n=new Float32Array(Ia),s=new X(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Ia,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hp(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Y0(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hp(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function K0(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function hp(){return`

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
	`}function gy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===$u||l===Ju,h=l===Sa||l===wa;if(u||h){let m=e.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Fh(i)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Fh(i)),m=u?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function vy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xy(i,e,t,n){let s={},r=new WeakMap;function a(m){let p=m.target;p.index!==null&&e.remove(p.index);for(let y in p.attributes)e.remove(p.attributes[y]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(m,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(m){let p=m.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function u(m){let p=[],f=m.index,y=m.attributes.position,S=0;if(f!==null){let B=f.array;S=f.version;for(let I=0,T=B.length;I<T;I+=3){let q=B[I+0],H=B[I+1],G=B[I+2];p.push(q,H,H,G,G,q)}}else if(y!==void 0){let B=y.array;S=y.version;for(let I=0,T=B.length/3-1;I<T;I+=3){let q=I+0,H=I+1,G=I+2;p.push(q,H,H,G,G,q)}}else return;let x=new(qd(p)?yl:_l)(p,1);x.version=S;let g=r.get(m);g&&e.remove(g),r.set(m,x)}function h(m){let p=r.get(m);if(p){let f=m.index;f!==null&&p.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function _y(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function u(p,f,y){y!==0&&(i.drawElementsInstanced(n,f,r,p*a,y),t.update(f,n,y))}function h(p,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,y);let x=0;for(let g=0;g<y;g++)x+=f[g];t.update(x,n,1)}function m(p,f,y,S){if(y===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)u(p[g]/a,f[g],S[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,S,0,y);let g=0;for(let B=0;B<y;B++)g+=f[B]*S[B];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function yy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function My(i,e,t){let n=new WeakMap,s=new Bn;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==m){let L=function(){G.dispose(),n.delete(o),o.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],B=o.morphAttributes.color||[],I=0;f===!0&&(I=1),y===!0&&(I=2),S===!0&&(I=3);let T=o.attributes.position.count*I,q=1;T>e.maxTextureSize&&(q=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let H=new Float32Array(T*q*4*m),G=new xl(H,T,q,m);G.type=Ms,G.needsUpdate=!0;let J=I*4;for(let w=0;w<m;w++){let C=x[w],ge=g[w],re=B[w],ce=T*q*4*w;for(let ye=0;ye<C.count;ye++){let K=ye*J;f===!0&&(s.fromBufferAttribute(C,ye),H[ce+K+0]=s.x,H[ce+K+1]=s.y,H[ce+K+2]=s.z,H[ce+K+3]=0),y===!0&&(s.fromBufferAttribute(ge,ye),H[ce+K+4]=s.x,H[ce+K+5]=s.y,H[ce+K+6]=s.z,H[ce+K+7]=0),S===!0&&(s.fromBufferAttribute(re,ye),H[ce+K+8]=s.x,H[ce+K+9]=s.y,H[ce+K+10]=s.z,H[ce+K+11]=re.itemSize===4?s.w:1)}}p={count:m,texture:G,size:new ze(T,q)},n.set(o,p),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<u.length;S++)f+=u[S];let y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function by(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,m=e.get(l,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return m}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var pg=new Ni,$0=new Tl(1,1),mg=new xl,gg=new uu,vg=new bl,J0=[],Q0=[],j0=new Float32Array(16),eg=new Float32Array(9),tg=new Float32Array(4);function Ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=J0[s];if(r===void 0&&(r=new Float32Array(s),J0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ai(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ri(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bh(i,e){let t=Q0[e];t===void 0&&(t=new Int32Array(e),Q0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ai(t,e))return;i.uniform2fv(this.addr,e),Ri(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ai(t,e))return;i.uniform3fv(this.addr,e),Ri(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ai(t,e))return;i.uniform4fv(this.addr,e),Ri(t,e)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ai(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ri(t,e)}else{if(Ai(t,n))return;tg.set(n),i.uniformMatrix2fv(this.addr,!1,tg),Ri(t,n)}}function Ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ai(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ri(t,e)}else{if(Ai(t,n))return;eg.set(n),i.uniformMatrix3fv(this.addr,!1,eg),Ri(t,n)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ai(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ri(t,e)}else{if(Ai(t,n))return;j0.set(n),i.uniformMatrix4fv(this.addr,!1,j0),Ri(t,n)}}function Py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ai(t,e))return;i.uniform2iv(this.addr,e),Ri(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ai(t,e))return;i.uniform3iv(this.addr,e),Ri(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ai(t,e))return;i.uniform4iv(this.addr,e),Ri(t,e)}}function Uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ai(t,e))return;i.uniform2uiv(this.addr,e),Ri(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ai(t,e))return;i.uniform3uiv(this.addr,e),Ri(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ai(t,e))return;i.uniform4uiv(this.addr,e),Ri(t,e)}}function Oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($0.compareFunction=Gd,r=$0):r=pg,t.setTexture2D(e||r,s)}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gg,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vg,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mg,s)}function Vy(i){switch(i){case 5126:return Sy;case 35664:return wy;case 35665:return Ey;case 35666:return Ty;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return Iy;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Uy;case 36294:return Fy;case 36295:return Ny;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Hy}}function Gy(i,e){i.uniform1fv(this.addr,e)}function Wy(i,e){let t=Ro(e,this.size,2);i.uniform2fv(this.addr,t)}function qy(i,e){let t=Ro(e,this.size,3);i.uniform3fv(this.addr,t)}function Xy(i,e){let t=Ro(e,this.size,4);i.uniform4fv(this.addr,t)}function Zy(i,e){let t=Ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yy(i,e){let t=Ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ky(i,e){let t=Ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $y(i,e){i.uniform1iv(this.addr,e)}function Jy(i,e){i.uniform2iv(this.addr,e)}function Qy(i,e){i.uniform3iv(this.addr,e)}function jy(i,e){i.uniform4iv(this.addr,e)}function eM(i,e){i.uniform1uiv(this.addr,e)}function tM(i,e){i.uniform2uiv(this.addr,e)}function nM(i,e){i.uniform3uiv(this.addr,e)}function iM(i,e){i.uniform4uiv(this.addr,e)}function sM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||pg,r[a])}function rM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gg,r[a])}function aM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||vg,r[a])}function oM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mg,r[a])}function lM(i){switch(i){case 5126:return Gy;case 35664:return Wy;case 35665:return qy;case 35666:return Xy;case 35674:return Zy;case 35675:return Yy;case 35676:return Ky;case 5124:case 35670:return $y;case 35667:case 35671:return Jy;case 35668:case 35672:return Qy;case 35669:case 35673:return jy;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return oM}}var ip=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vy(t.type)}},sp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lM(t.type)}},rp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},np=/(\w+)(\])?(\[|\.)?/g;function ng(i,e){i.seq.push(e),i.map[e.id]=e}function cM(i,e,t){let n=i.name,s=n.length;for(np.lastIndex=0;;){let r=np.exec(n),a=np.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){ng(t,u===void 0?new ip(o,i,e):new sp(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new rp(o),ng(t,m)),t=m}}}var Ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);cM(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ig(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uM=37297,hM=0;function fM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var sg=new hn;function dM(i){En._getMatrix(sg,En.workingColorSpace,i);let e=`mat3( ${sg.elements.map(t=>t.toFixed(4))} )`;switch(En.getTransfer(i)){case ml:return[e,"LinearTransferOETF"];case Fn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+fM(i.getShaderSource(e),a)}else return s}function pM(i,e){let t=dM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mM(i,e){let t;switch(e){case qu:t="Linear";break;case Xu:t="Reinhard";break;case Zu:t="Cineon";break;case Yu:t="ACESFilmic";break;case Ku:t="AgX";break;case bo:t="Neutral";break;case b0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uh=new X;function gM(){En.getLuminanceCoefficients(Uh);let i=Uh.x.toFixed(4),e=Uh.y.toFixed(4),t=Uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yl).join(`
`)}function xM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _M(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Yl(i){return i!==""}function ag(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function og(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ap(i){return i.replace(yM,bM)}var MM=new Map;function bM(i,e){let t=gn[e];if(t===void 0){let n=MM.get(e);if(n!==void 0)t=gn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ap(t)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lg(i){return i.replace(SM,wM)}function wM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function EM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===i0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zs&&(e="SHADOWMAP_TYPE_VSM"),e}function TM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sa:case wa:e="ENVMAP_TYPE_CUBE";break;case Hl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function AM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wa&&(e="ENVMAP_MODE_REFRACTION"),e}function RM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Id:e="ENVMAP_BLENDING_MULTIPLY";break;case y0:e="ENVMAP_BLENDING_MIX";break;case M0:e="ENVMAP_BLENDING_ADD";break}return e}function CM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function PM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=EM(t),u=TM(t),h=AM(t),m=RM(t),p=CM(t),f=vM(t),y=xM(r),S=s.createProgram(),x,g,B=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Yl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Yl).join(`
`),g.length>0&&(g+=`
`)):(x=[cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yl).join(`
`),g=[cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mr?"#define TONE_MAPPING":"",t.toneMapping!==mr?gn.tonemapping_pars_fragment:"",t.toneMapping!==mr?mM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gn.colorspace_pars_fragment,pM("linearToOutputTexel",t.outputColorSpace),gM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yl).join(`
`)),a=ap(a),a=ag(a,t),a=og(a,t),o=ap(o),o=ag(o,t),o=og(o,t),a=lg(a),o=lg(o),t.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let I=B+x+a,T=B+g+o,q=ig(s,s.VERTEX_SHADER,I),H=ig(s,s.FRAGMENT_SHADER,T);s.attachShader(S,q),s.attachShader(S,H),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function G(C){if(i.debug.checkShaderErrors){let ge=s.getProgramInfoLog(S).trim(),re=s.getShaderInfoLog(q).trim(),ce=s.getShaderInfoLog(H).trim(),ye=!0,K=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(ye=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,q,H);else{let Fe=rg(s,q,"vertex"),se=rg(s,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+ge+`
`+Fe+`
`+se)}else ge!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ge):(re===""||ce==="")&&(K=!1);K&&(C.diagnostics={runnable:ye,programLog:ge,vertexShader:{log:re,prefix:x},fragmentShader:{log:ce,prefix:g}})}s.deleteShader(q),s.deleteShader(H),J=new Ao(s,S),L=_M(s,S)}let J;this.getUniforms=function(){return J===void 0&&G(this),J};let L;this.getAttributes=function(){return L===void 0&&G(this),L};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,uM)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hM++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=q,this.fragmentShader=H,this}var IM=0,op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lp(e),t.set(e,n)),n}},lp=class{constructor(e){this.id=IM++,this.code=e,this.usedTimes=0}};function LM(i,e,t,n,s,r,a){let o=new mo,l=new op,u=new Set,h=[],m=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(L){return u.add(L),L===0?"uv":`uv${L}`}function x(L,w,C,ge,re){let ce=ge.fog,ye=re.geometry,K=L.isMeshStandardMaterial?ge.environment:null,Fe=(L.isMeshStandardMaterial?t:e).get(L.envMap||K),se=Fe&&Fe.mapping===Hl?Fe.image.height:null,qe=y[L.type];L.precision!==null&&(f=s.getMaxPrecision(L.precision),f!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",f,"instead."));let Xe=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,gt=Xe!==void 0?Xe.length:0,jt=0;ye.morphAttributes.position!==void 0&&(jt=1),ye.morphAttributes.normal!==void 0&&(jt=2),ye.morphAttributes.color!==void 0&&(jt=3);let Rn,ve,He,St;if(qe){let Cn=Ks[qe];Rn=Cn.vertexShader,ve=Cn.fragmentShader}else Rn=L.vertexShader,ve=L.fragmentShader,l.update(L),He=l.getVertexShaderID(L),St=l.getFragmentShaderID(L);let Ie=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),wt=re.isInstancedMesh===!0,zt=re.isBatchedMesh===!0,Wt=!!L.map,be=!!L.matcap,Le=!!Fe,D=!!L.aoMap,Et=!!L.lightMap,Ce=!!L.bumpMap,Ye=!!L.normalMap,ke=!!L.displacementMap,kt=!!L.emissiveMap,st=!!L.metalnessMap,R=!!L.roughnessMap,M=L.anisotropy>0,Q=L.clearcoat>0,pe=L.dispersion>0,Ee=L.iridescence>0,me=L.sheen>0,Mt=L.transmission>0,Ve=M&&!!L.anisotropyMap,pt=Q&&!!L.clearcoatMap,pn=Q&&!!L.clearcoatNormalMap,Te=Q&&!!L.clearcoatRoughnessMap,Je=Ee&&!!L.iridescenceMap,Ke=Ee&&!!L.iridescenceThicknessMap,Ft=me&&!!L.sheenColorMap,ct=me&&!!L.sheenRoughnessMap,yn=!!L.specularMap,rn=!!L.specularColorMap,On=!!L.specularIntensityMap,V=Mt&&!!L.transmissionMap,Qe=Mt&&!!L.thicknessMap,he=!!L.gradientMap,_e=!!L.alphaMap,je=L.alphaTest>0,et=!!L.alphaHash,$t=!!L.extensions,Gn=mr;L.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Gn=i.toneMapping);let mi={shaderID:qe,shaderType:L.type,shaderName:L.name,vertexShader:Rn,fragmentShader:ve,defines:L.defines,customVertexShaderID:He,customFragmentShaderID:St,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:f,batching:zt,batchingColor:zt&&re._colorsTexture!==null,instancing:wt,instancingColor:wt&&re.instanceColor!==null,instancingMorph:wt&&re.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:va,alphaToCoverage:!!L.alphaToCoverage,map:Wt,matcap:be,envMap:Le,envMapMode:Le&&Fe.mapping,envMapCubeUVHeight:se,aoMap:D,lightMap:Et,bumpMap:Ce,normalMap:Ye,displacementMap:p&&ke,emissiveMap:kt,normalMapObjectSpace:Ye&&L.normalMapType===A0,normalMapTangentSpace:Ye&&L.normalMapType===T0,metalnessMap:st,roughnessMap:R,anisotropy:M,anisotropyMap:Ve,clearcoat:Q,clearcoatMap:pt,clearcoatNormalMap:pn,clearcoatRoughnessMap:Te,dispersion:pe,iridescence:Ee,iridescenceMap:Je,iridescenceThicknessMap:Ke,sheen:me,sheenColorMap:Ft,sheenRoughnessMap:ct,specularMap:yn,specularColorMap:rn,specularIntensityMap:On,transmission:Mt,transmissionMap:V,thicknessMap:Qe,gradientMap:he,opaque:L.transparent===!1&&L.blending===pa&&L.alphaToCoverage===!1,alphaMap:_e,alphaTest:je,alphaHash:et,combine:L.combine,mapUv:Wt&&S(L.map.channel),aoMapUv:D&&S(L.aoMap.channel),lightMapUv:Et&&S(L.lightMap.channel),bumpMapUv:Ce&&S(L.bumpMap.channel),normalMapUv:Ye&&S(L.normalMap.channel),displacementMapUv:ke&&S(L.displacementMap.channel),emissiveMapUv:kt&&S(L.emissiveMap.channel),metalnessMapUv:st&&S(L.metalnessMap.channel),roughnessMapUv:R&&S(L.roughnessMap.channel),anisotropyMapUv:Ve&&S(L.anisotropyMap.channel),clearcoatMapUv:pt&&S(L.clearcoatMap.channel),clearcoatNormalMapUv:pn&&S(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&S(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&S(L.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&S(L.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&S(L.sheenColorMap.channel),sheenRoughnessMapUv:ct&&S(L.sheenRoughnessMap.channel),specularMapUv:yn&&S(L.specularMap.channel),specularColorMapUv:rn&&S(L.specularColorMap.channel),specularIntensityMapUv:On&&S(L.specularIntensityMap.channel),transmissionMapUv:V&&S(L.transmissionMap.channel),thicknessMapUv:Qe&&S(L.thicknessMap.channel),alphaMapUv:_e&&S(L.alphaMap.channel),vertexTangents:!!ye.attributes.tangent&&(Ye||M),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!ye.attributes.uv&&(Wt||_e),fog:!!ce,useFog:L.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:mt,skinning:re.isSkinnedMesh===!0,morphTargets:ye.morphAttributes.position!==void 0,morphNormals:ye.morphAttributes.normal!==void 0,morphColors:ye.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:jt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:L.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gn,decodeVideoTexture:Wt&&L.map.isVideoTexture===!0&&En.getTransfer(L.map.colorSpace)===Fn,decodeVideoTextureEmissive:kt&&L.emissiveMap.isVideoTexture===!0&&En.getTransfer(L.emissiveMap.colorSpace)===Fn,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===Ti,flipSided:L.side===Bi,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:$t&&L.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&L.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return mi.vertexUv1s=u.has(1),mi.vertexUv2s=u.has(2),mi.vertexUv3s=u.has(3),u.clear(),mi}function g(L){let w=[];if(L.shaderID?w.push(L.shaderID):(w.push(L.customVertexShaderID),w.push(L.customFragmentShaderID)),L.defines!==void 0)for(let C in L.defines)w.push(C),w.push(L.defines[C]);return L.isRawShaderMaterial===!1&&(B(w,L),I(w,L),w.push(i.outputColorSpace)),w.push(L.customProgramCacheKey),w.join()}function B(L,w){L.push(w.precision),L.push(w.outputColorSpace),L.push(w.envMapMode),L.push(w.envMapCubeUVHeight),L.push(w.mapUv),L.push(w.alphaMapUv),L.push(w.lightMapUv),L.push(w.aoMapUv),L.push(w.bumpMapUv),L.push(w.normalMapUv),L.push(w.displacementMapUv),L.push(w.emissiveMapUv),L.push(w.metalnessMapUv),L.push(w.roughnessMapUv),L.push(w.anisotropyMapUv),L.push(w.clearcoatMapUv),L.push(w.clearcoatNormalMapUv),L.push(w.clearcoatRoughnessMapUv),L.push(w.iridescenceMapUv),L.push(w.iridescenceThicknessMapUv),L.push(w.sheenColorMapUv),L.push(w.sheenRoughnessMapUv),L.push(w.specularMapUv),L.push(w.specularColorMapUv),L.push(w.specularIntensityMapUv),L.push(w.transmissionMapUv),L.push(w.thicknessMapUv),L.push(w.combine),L.push(w.fogExp2),L.push(w.sizeAttenuation),L.push(w.morphTargetsCount),L.push(w.morphAttributeCount),L.push(w.numDirLights),L.push(w.numPointLights),L.push(w.numSpotLights),L.push(w.numSpotLightMaps),L.push(w.numHemiLights),L.push(w.numRectAreaLights),L.push(w.numDirLightShadows),L.push(w.numPointLightShadows),L.push(w.numSpotLightShadows),L.push(w.numSpotLightShadowsWithMaps),L.push(w.numLightProbes),L.push(w.shadowMapType),L.push(w.toneMapping),L.push(w.numClippingPlanes),L.push(w.numClipIntersection),L.push(w.depthPacking)}function I(L,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),L.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),L.push(o.mask)}function T(L){let w=y[L.type],C;if(w){let ge=Ks[w];C=vr.clone(ge.uniforms)}else C=L.uniforms;return C}function q(L,w){let C;for(let ge=0,re=h.length;ge<re;ge++){let ce=h[ge];if(ce.cacheKey===w){C=ce,++C.usedTimes;break}}return C===void 0&&(C=new PM(i,w,L,r),h.push(C)),C}function H(L){if(--L.usedTimes===0){let w=h.indexOf(L);h[w]=h[h.length-1],h.pop(),L.destroy()}}function G(L){l.remove(L)}function J(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:T,acquireProgram:q,releaseProgram:H,releaseShaderCache:G,programs:h,dispose:J}}function DM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function UM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,p,f,y,S,x){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:p,material:f,groupOrder:y,renderOrder:m.renderOrder,z:S,group:x},i[e]=g):(g.id=m.id,g.object=m,g.geometry=p,g.material=f,g.groupOrder=y,g.renderOrder=m.renderOrder,g.z=S,g.group=x),e++,g}function o(m,p,f,y,S,x){let g=a(m,p,f,y,S,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(m,p,f,y,S,x){let g=a(m,p,f,y,S,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(m,p){t.length>1&&t.sort(m||UM),n.length>1&&n.sort(p||ug),s.length>1&&s.sort(p||ug)}function h(){for(let m=e,p=i.length;m<p;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function FM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hg,i.set(n,[a])):s>=r.length?(a=new hg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function NM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new tn};break;case"SpotLight":t={position:new X,direction:new X,color:new tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new tn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new tn,groundColor:new tn};break;case"RectAreaLight":t={color:new tn,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function BM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var OM=0;function zM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kM(i){let e=new NM,t=BM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new X);let s=new X,r=new ai,a=new ai;function o(u){let h=0,m=0,p=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,y=0,S=0,x=0,g=0,B=0,I=0,T=0,q=0,H=0,G=0;u.sort(zM);for(let L=0,w=u.length;L<w;L++){let C=u[L],ge=C.color,re=C.intensity,ce=C.distance,ye=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=ge.r*re,m+=ge.g*re,p+=ge.b*re;else if(C.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(C.sh.coefficients[K],re);G++}else if(C.isDirectionalLight){let K=e.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Fe=C.shadow,se=t.get(C);se.shadowIntensity=Fe.intensity,se.shadowBias=Fe.bias,se.shadowNormalBias=Fe.normalBias,se.shadowRadius=Fe.radius,se.shadowMapSize=Fe.mapSize,n.directionalShadow[f]=se,n.directionalShadowMap[f]=ye,n.directionalShadowMatrix[f]=C.shadow.matrix,B++}n.directional[f]=K,f++}else if(C.isSpotLight){let K=e.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(ge).multiplyScalar(re),K.distance=ce,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,n.spot[S]=K;let Fe=C.shadow;if(C.map&&(n.spotLightMap[q]=C.map,q++,Fe.updateMatrices(C),C.castShadow&&H++),n.spotLightMatrix[S]=Fe.matrix,C.castShadow){let se=t.get(C);se.shadowIntensity=Fe.intensity,se.shadowBias=Fe.bias,se.shadowNormalBias=Fe.normalBias,se.shadowRadius=Fe.radius,se.shadowMapSize=Fe.mapSize,n.spotShadow[S]=se,n.spotShadowMap[S]=ye,T++}S++}else if(C.isRectAreaLight){let K=e.get(C);K.color.copy(ge).multiplyScalar(re),K.halfWidth.set(C.width*.5,0,0),K.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=K,x++}else if(C.isPointLight){let K=e.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),K.distance=C.distance,K.decay=C.decay,C.castShadow){let Fe=C.shadow,se=t.get(C);se.shadowIntensity=Fe.intensity,se.shadowBias=Fe.bias,se.shadowNormalBias=Fe.normalBias,se.shadowRadius=Fe.radius,se.shadowMapSize=Fe.mapSize,se.shadowCameraNear=Fe.camera.near,se.shadowCameraFar=Fe.camera.far,n.pointShadow[y]=se,n.pointShadowMap[y]=ye,n.pointShadowMatrix[y]=C.shadow.matrix,I++}n.point[y]=K,y++}else if(C.isHemisphereLight){let K=e.get(C);K.skyColor.copy(C.color).multiplyScalar(re),K.groundColor.copy(C.groundColor).multiplyScalar(re),n.hemi[g]=K,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=p;let J=n.hash;(J.directionalLength!==f||J.pointLength!==y||J.spotLength!==S||J.rectAreaLength!==x||J.hemiLength!==g||J.numDirectionalShadows!==B||J.numPointShadows!==I||J.numSpotShadows!==T||J.numSpotMaps!==q||J.numLightProbes!==G)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=x,n.point.length=y,n.hemi.length=g,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=B,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=T+q-H,n.spotLightMap.length=q,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=G,J.directionalLength=f,J.pointLength=y,J.spotLength=S,J.rectAreaLength=x,J.hemiLength=g,J.numDirectionalShadows=B,J.numPointShadows=I,J.numSpotShadows=T,J.numSpotMaps=q,J.numLightProbes=G,n.version=OM++)}function l(u,h){let m=0,p=0,f=0,y=0,S=0,x=h.matrixWorldInverse;for(let g=0,B=u.length;g<B;g++){let I=u[g];if(I.isDirectionalLight){let T=n.directional[m];T.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(I.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(I.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),f++}else if(I.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(I.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(I.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(I.width*.5,0,0),T.halfHeight.set(0,I.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(I.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(I.matrixWorld),T.position.applyMatrix4(x),p++}else if(I.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(I.matrixWorld),T.direction.transformDirection(x),S++}}}return{setup:o,setupView:l,state:n}}function fg(i){let e=new kM(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function HM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new fg(i),e.set(s,[o])):r>=a.length?(o=new fg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var VM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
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
}`;function WM(i,e,t){let n=new wl,s=new ze,r=new ze,a=new Bn,o=new wu({depthPacking:E0}),l=new Eu,u={},h=t.maxTextureSize,m={[Ls]:Bi,[Bi]:Ls,[Ti]:Ti},p=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:VM,fragmentShader:GM}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let y=new qn;y.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Dn(y,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rd;let g=this.type;this.render=function(H,G,J){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||H.length===0)return;let L=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),ge=i.state;ge.setBlending(Ds),ge.buffers.color.setClear(1,1,1,1),ge.buffers.depth.setTest(!0),ge.setScissorTest(!1);let re=g!==Zs&&this.type===Zs,ce=g===Zs&&this.type!==Zs;for(let ye=0,K=H.length;ye<K;ye++){let Fe=H[ye],se=Fe.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",Fe,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);let qe=se.getFrameExtents();if(s.multiply(qe),r.copy(se.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/qe.x),s.x=r.x*qe.x,se.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/qe.y),s.y=r.y*qe.y,se.mapSize.y=r.y)),se.map===null||re===!0||ce===!0){let gt=this.type!==Zs?{minFilter:Xi,magFilter:Xi}:{};se.map!==null&&se.map.dispose(),se.map=new xi(s.x,s.y,gt),se.map.texture.name=Fe.name+".shadowMap",se.camera.updateProjectionMatrix()}i.setRenderTarget(se.map),i.clear();let Xe=se.getViewportCount();for(let gt=0;gt<Xe;gt++){let jt=se.getViewport(gt);a.set(r.x*jt.x,r.y*jt.y,r.x*jt.z,r.y*jt.w),ge.viewport(a),se.updateMatrices(Fe,gt),n=se.getFrustum(),T(G,J,se.camera,Fe,this.type)}se.isPointLightShadow!==!0&&this.type===Zs&&B(se,J),se.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(L,w,C)};function B(H,G){let J=e.update(S);p.defines.VSM_SAMPLES!==H.blurSamples&&(p.defines.VSM_SAMPLES=H.blurSamples,f.defines.VSM_SAMPLES=H.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new xi(s.x,s.y)),p.uniforms.shadow_pass.value=H.map.texture,p.uniforms.resolution.value=H.mapSize,p.uniforms.radius.value=H.radius,i.setRenderTarget(H.mapPass),i.clear(),i.renderBufferDirect(G,null,J,p,S,null),f.uniforms.shadow_pass.value=H.mapPass.texture,f.uniforms.resolution.value=H.mapSize,f.uniforms.radius.value=H.radius,i.setRenderTarget(H.map),i.clear(),i.renderBufferDirect(G,null,J,f,S,null)}function I(H,G,J,L){let w=null,C=J.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(C!==void 0)w=C;else if(w=J.isPointLight===!0?l:o,i.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0){let ge=w.uuid,re=G.uuid,ce=u[ge];ce===void 0&&(ce={},u[ge]=ce);let ye=ce[re];ye===void 0&&(ye=w.clone(),ce[re]=ye,G.addEventListener("dispose",q)),w=ye}if(w.visible=G.visible,w.wireframe=G.wireframe,L===Zs?w.side=G.shadowSide!==null?G.shadowSide:G.side:w.side=G.shadowSide!==null?G.shadowSide:m[G.side],w.alphaMap=G.alphaMap,w.alphaTest=G.alphaTest,w.map=G.map,w.clipShadows=G.clipShadows,w.clippingPlanes=G.clippingPlanes,w.clipIntersection=G.clipIntersection,w.displacementMap=G.displacementMap,w.displacementScale=G.displacementScale,w.displacementBias=G.displacementBias,w.wireframeLinewidth=G.wireframeLinewidth,w.linewidth=G.linewidth,J.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let ge=i.properties.get(w);ge.light=J}return w}function T(H,G,J,L,w){if(H.visible===!1)return;if(H.layers.test(G.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&w===Zs)&&(!H.frustumCulled||n.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,H.matrixWorld);let re=e.update(H),ce=H.material;if(Array.isArray(ce)){let ye=re.groups;for(let K=0,Fe=ye.length;K<Fe;K++){let se=ye[K],qe=ce[se.materialIndex];if(qe&&qe.visible){let Xe=I(H,qe,L,w);H.onBeforeShadow(i,H,G,J,re,Xe,se),i.renderBufferDirect(J,null,re,Xe,H,se),H.onAfterShadow(i,H,G,J,re,Xe,se)}}}else if(ce.visible){let ye=I(H,ce,L,w);H.onBeforeShadow(i,H,G,J,re,ye,null),i.renderBufferDirect(J,null,re,ye,H,null),H.onAfterShadow(i,H,G,J,re,ye,null)}}let ge=H.children;for(let re=0,ce=ge.length;re<ce;re++)T(ge[re],G,J,L,w)}function q(H){H.target.removeEventListener("dispose",q);for(let J in u){let L=u[J],w=H.target.uuid;w in L&&(L[w].dispose(),delete L[w])}}}var qM={[Ou]:zu,[ku]:Gu,[Hu]:Wu,[ma]:Vu,[zu]:Ou,[Gu]:ku,[Wu]:Hu,[Vu]:ma};function XM(i,e){function t(){let V=!1,Qe=new Bn,he=null,_e=new Bn(0,0,0,0);return{setMask:function(je){he!==je&&!V&&(i.colorMask(je,je,je,je),he=je)},setLocked:function(je){V=je},setClear:function(je,et,$t,Gn,mi){mi===!0&&(je*=Gn,et*=Gn,$t*=Gn),Qe.set(je,et,$t,Gn),_e.equals(Qe)===!1&&(i.clearColor(je,et,$t,Gn),_e.copy(Qe))},reset:function(){V=!1,he=null,_e.set(-1,0,0,0)}}}function n(){let V=!1,Qe=!1,he=null,_e=null,je=null;return{setReversed:function(et){if(Qe!==et){let $t=e.get("EXT_clip_control");Qe?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Gn=je;je=null,this.setClear(Gn)}Qe=et},getReversed:function(){return Qe},setTest:function(et){et?Ie(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(et){he!==et&&!V&&(i.depthMask(et),he=et)},setFunc:function(et){if(Qe&&(et=qM[et]),_e!==et){switch(et){case Ou:i.depthFunc(i.NEVER);break;case zu:i.depthFunc(i.ALWAYS);break;case ku:i.depthFunc(i.LESS);break;case ma:i.depthFunc(i.LEQUAL);break;case Hu:i.depthFunc(i.EQUAL);break;case Vu:i.depthFunc(i.GEQUAL);break;case Gu:i.depthFunc(i.GREATER);break;case Wu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=et}},setLocked:function(et){V=et},setClear:function(et){je!==et&&(Qe&&(et=1-et),i.clearDepth(et),je=et)},reset:function(){V=!1,he=null,_e=null,je=null,Qe=!1}}}function s(){let V=!1,Qe=null,he=null,_e=null,je=null,et=null,$t=null,Gn=null,mi=null;return{setTest:function(Cn){V||(Cn?Ie(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Cn){Qe!==Cn&&!V&&(i.stencilMask(Cn),Qe=Cn)},setFunc:function(Cn,Ki,rs){(he!==Cn||_e!==Ki||je!==rs)&&(i.stencilFunc(Cn,Ki,rs),he=Cn,_e=Ki,je=rs)},setOp:function(Cn,Ki,rs){(et!==Cn||$t!==Ki||Gn!==rs)&&(i.stencilOp(Cn,Ki,rs),et=Cn,$t=Ki,Gn=rs)},setLocked:function(Cn){V=Cn},setClear:function(Cn){mi!==Cn&&(i.clearStencil(Cn),mi=Cn)},reset:function(){V=!1,Qe=null,he=null,_e=null,je=null,et=null,$t=null,Gn=null,mi=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},m={},p=new WeakMap,f=[],y=null,S=!1,x=null,g=null,B=null,I=null,T=null,q=null,H=null,G=new tn(0,0,0),J=0,L=!1,w=null,C=null,ge=null,re=null,ce=null,ye=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Fe=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(Fe=parseFloat(/^WebGL (\d)/.exec(se)[1]),K=Fe>=1):se.indexOf("OpenGL ES")!==-1&&(Fe=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),K=Fe>=2);let qe=null,Xe={},gt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),Rn=new Bn().fromArray(gt),ve=new Bn().fromArray(jt);function He(V,Qe,he,_e){let je=new Uint8Array(4),et=i.createTexture();i.bindTexture(V,et),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<he;$t++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Qe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,je):i.texImage2D(Qe+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,je);return et}let St={};St[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ie(i.DEPTH_TEST),a.setFunc(ma),Ce(!1),Ye(Ad),Ie(i.CULL_FACE),D(Ds);function Ie(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function mt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function wt(V,Qe){return m[V]!==Qe?(i.bindFramebuffer(V,Qe),m[V]=Qe,V===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Qe),V===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Qe),!0):!1}function zt(V,Qe){let he=f,_e=!1;if(V){he=p.get(Qe),he===void 0&&(he=[],p.set(Qe,he));let je=V.textures;if(he.length!==je.length||he[0]!==i.COLOR_ATTACHMENT0){for(let et=0,$t=je.length;et<$t;et++)he[et]=i.COLOR_ATTACHMENT0+et;he.length=je.length,_e=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,_e=!0);_e&&i.drawBuffers(he)}function Wt(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let be={[kr]:i.FUNC_ADD,[s0]:i.FUNC_SUBTRACT,[r0]:i.FUNC_REVERSE_SUBTRACT};be[a0]=i.MIN,be[o0]=i.MAX;let Le={[l0]:i.ZERO,[Bu]:i.ONE,[c0]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[m0]:i.SRC_ALPHA_SATURATE,[d0]:i.DST_COLOR,[h0]:i.DST_ALPHA,[u0]:i.ONE_MINUS_SRC_COLOR,[fo]:i.ONE_MINUS_SRC_ALPHA,[p0]:i.ONE_MINUS_DST_COLOR,[f0]:i.ONE_MINUS_DST_ALPHA,[g0]:i.CONSTANT_COLOR,[v0]:i.ONE_MINUS_CONSTANT_COLOR,[x0]:i.CONSTANT_ALPHA,[_0]:i.ONE_MINUS_CONSTANT_ALPHA};function D(V,Qe,he,_e,je,et,$t,Gn,mi,Cn){if(V===Ds){S===!0&&(mt(i.BLEND),S=!1);return}if(S===!1&&(Ie(i.BLEND),S=!0),V!==Nu){if(V!==x||Cn!==L){if((g!==kr||T!==kr)&&(i.blendEquation(i.FUNC_ADD),g=kr,T=kr),Cn)switch(V){case pa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFunc(i.ONE,i.ONE);break;case Cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}B=null,I=null,q=null,H=null,G.set(0,0,0),J=0,x=V,L=Cn}return}je=je||Qe,et=et||he,$t=$t||_e,(Qe!==g||je!==T)&&(i.blendEquationSeparate(be[Qe],be[je]),g=Qe,T=je),(he!==B||_e!==I||et!==q||$t!==H)&&(i.blendFuncSeparate(Le[he],Le[_e],Le[et],Le[$t]),B=he,I=_e,q=et,H=$t),(Gn.equals(G)===!1||mi!==J)&&(i.blendColor(Gn.r,Gn.g,Gn.b,mi),G.copy(Gn),J=mi),x=V,L=!1}function Et(V,Qe){V.side===Ti?mt(i.CULL_FACE):Ie(i.CULL_FACE);let he=V.side===Bi;Qe&&(he=!he),Ce(he),V.blending===pa&&V.transparent===!1?D(Ds):D(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let _e=V.stencilWrite;o.setTest(_e),_e&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),kt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function Ye(V){V!==t0?(Ie(i.CULL_FACE),V!==C&&(V===Ad?i.cullFace(i.BACK):V===n0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),C=V}function ke(V){V!==ge&&(K&&i.lineWidth(V),ge=V)}function kt(V,Qe,he){V?(Ie(i.POLYGON_OFFSET_FILL),(re!==Qe||ce!==he)&&(i.polygonOffset(Qe,he),re=Qe,ce=he)):mt(i.POLYGON_OFFSET_FILL)}function st(V){V?Ie(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function R(V){V===void 0&&(V=i.TEXTURE0+ye-1),qe!==V&&(i.activeTexture(V),qe=V)}function M(V,Qe,he){he===void 0&&(qe===null?he=i.TEXTURE0+ye-1:he=qe);let _e=Xe[he];_e===void 0&&(_e={type:void 0,texture:void 0},Xe[he]=_e),(_e.type!==V||_e.texture!==Qe)&&(qe!==he&&(i.activeTexture(he),qe=he),i.bindTexture(V,Qe||St[V]),_e.type=V,_e.texture=Qe)}function Q(){let V=Xe[qe];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function pe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pn(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Te(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Je(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ke(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(V){Rn.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Rn.copy(V))}function ct(V){ve.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ve.copy(V))}function yn(V,Qe){let he=u.get(Qe);he===void 0&&(he=new WeakMap,u.set(Qe,he));let _e=he.get(V);_e===void 0&&(_e=i.getUniformBlockIndex(Qe,V.name),he.set(V,_e))}function rn(V,Qe){let _e=u.get(Qe).get(V);l.get(Qe)!==_e&&(i.uniformBlockBinding(Qe,_e,V.__bindingPointIndex),l.set(Qe,_e))}function On(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},qe=null,Xe={},m={},p=new WeakMap,f=[],y=null,S=!1,x=null,g=null,B=null,I=null,T=null,q=null,H=null,G=new tn(0,0,0),J=0,L=!1,w=null,C=null,ge=null,re=null,ce=null,Rn.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ie,disable:mt,bindFramebuffer:wt,drawBuffers:zt,useProgram:Wt,setBlending:D,setMaterial:Et,setFlipSided:Ce,setCullFace:Ye,setLineWidth:ke,setPolygonOffset:kt,setScissorTest:st,activeTexture:R,bindTexture:M,unbindTexture:Q,compressedTexImage2D:pe,compressedTexImage3D:Ee,texImage2D:Je,texImage3D:Ke,updateUBOMapping:yn,uniformBlockBinding:rn,texStorage2D:pn,texStorage3D:Te,texSubImage2D:me,texSubImage3D:Mt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:pt,scissor:Ft,viewport:ct,reset:On}}function ZM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ze,h=new WeakMap,m,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(R,M){return f?new OffscreenCanvas(R,M):po("canvas")}function S(R,M,Q){let pe=1,Ee=st(R);if((Ee.width>Q||Ee.height>Q)&&(pe=Q/Math.max(Ee.width,Ee.height)),pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(pe*Ee.width),Mt=Math.floor(pe*Ee.height);m===void 0&&(m=y(me,Mt));let Ve=M?y(me,Mt):m;return Ve.width=me,Ve.height=Mt,Ve.getContext("2d").drawImage(R,0,0,me,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+me+"x"+Mt+")."),Ve}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),R;return R}function x(R){return R.generateMipmaps}function g(R){i.generateMipmap(R)}function B(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(R,M,Q,pe,Ee=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me=M;if(M===i.RED&&(Q===i.FLOAT&&(me=i.R32F),Q===i.HALF_FLOAT&&(me=i.R16F),Q===i.UNSIGNED_BYTE&&(me=i.R8)),M===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(me=i.R8UI),Q===i.UNSIGNED_SHORT&&(me=i.R16UI),Q===i.UNSIGNED_INT&&(me=i.R32UI),Q===i.BYTE&&(me=i.R8I),Q===i.SHORT&&(me=i.R16I),Q===i.INT&&(me=i.R32I)),M===i.RG&&(Q===i.FLOAT&&(me=i.RG32F),Q===i.HALF_FLOAT&&(me=i.RG16F),Q===i.UNSIGNED_BYTE&&(me=i.RG8)),M===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(me=i.RG8UI),Q===i.UNSIGNED_SHORT&&(me=i.RG16UI),Q===i.UNSIGNED_INT&&(me=i.RG32UI),Q===i.BYTE&&(me=i.RG8I),Q===i.SHORT&&(me=i.RG16I),Q===i.INT&&(me=i.RG32I)),M===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(me=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(me=i.RGB16UI),Q===i.UNSIGNED_INT&&(me=i.RGB32UI),Q===i.BYTE&&(me=i.RGB8I),Q===i.SHORT&&(me=i.RGB16I),Q===i.INT&&(me=i.RGB32I)),M===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),Q===i.UNSIGNED_INT&&(me=i.RGBA32UI),Q===i.BYTE&&(me=i.RGBA8I),Q===i.SHORT&&(me=i.RGBA16I),Q===i.INT&&(me=i.RGBA32I)),M===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),M===i.RGBA){let Mt=Ee?ml:En.getTransfer(pe);Q===i.FLOAT&&(me=i.RGBA32F),Q===i.HALF_FLOAT&&(me=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(me=Mt===Fn?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function T(R,M){let Q;return R?M===null||M===Yr||M===Ea?Q=i.DEPTH24_STENCIL8:M===Ms?Q=i.DEPTH32F_STENCIL8:M===So&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yr||M===Ea?Q=i.DEPTH_COMPONENT24:M===Ms?Q=i.DEPTH_COMPONENT32F:M===So&&(Q=i.DEPTH_COMPONENT16),Q}function q(R,M){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xi&&R.minFilter!==fs?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function H(R){let M=R.target;M.removeEventListener("dispose",H),J(M),M.isVideoTexture&&h.delete(M)}function G(R){let M=R.target;M.removeEventListener("dispose",G),w(M)}function J(R){let M=n.get(R);if(M.__webglInit===void 0)return;let Q=R.source,pe=p.get(Q);if(pe){let Ee=pe[M.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&L(R),Object.keys(pe).length===0&&p.delete(Q)}n.remove(R)}function L(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let Q=R.source,pe=p.get(Q);delete pe[M.__cacheKey],a.memory.textures--}function w(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(M.__webglFramebuffer[pe]))for(let Ee=0;Ee<M.__webglFramebuffer[pe].length;Ee++)i.deleteFramebuffer(M.__webglFramebuffer[pe][Ee]);else i.deleteFramebuffer(M.__webglFramebuffer[pe]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[pe])}else{if(Array.isArray(M.__webglFramebuffer))for(let pe=0;pe<M.__webglFramebuffer.length;pe++)i.deleteFramebuffer(M.__webglFramebuffer[pe]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let pe=0;pe<M.__webglColorRenderbuffer.length;pe++)M.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[pe]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Q=R.textures;for(let pe=0,Ee=Q.length;pe<Ee;pe++){let me=n.get(Q[pe]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(Q[pe])}n.remove(R)}let C=0;function ge(){C=0}function re(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function ce(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function ye(R,M){let Q=n.get(R);if(R.isVideoTexture&&ke(R),R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){let pe=R.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Q,R,M);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+M)}function K(R,M){let Q=n.get(R);if(R.version>0&&Q.__version!==R.version){ve(Q,R,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+M)}function Fe(R,M){let Q=n.get(R);if(R.version>0&&Q.__version!==R.version){ve(Q,R,M);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+M)}function se(R,M){let Q=n.get(R);if(R.version>0&&Q.__version!==R.version){He(Q,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+M)}let qe={[su]:i.REPEAT,[zr]:i.CLAMP_TO_EDGE,[ru]:i.MIRRORED_REPEAT},Xe={[Xi]:i.NEAREST,[S0]:i.NEAREST_MIPMAP_NEAREST,[Vl]:i.NEAREST_MIPMAP_LINEAR,[fs]:i.LINEAR,[Qu]:i.LINEAR_MIPMAP_NEAREST,[Zr]:i.LINEAR_MIPMAP_LINEAR},gt={[R0]:i.NEVER,[U0]:i.ALWAYS,[C0]:i.LESS,[Gd]:i.LEQUAL,[P0]:i.EQUAL,[D0]:i.GEQUAL,[I0]:i.GREATER,[L0]:i.NOTEQUAL};function jt(R,M){if(M.type===Ms&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===fs||M.magFilter===Qu||M.magFilter===Vl||M.magFilter===Zr||M.minFilter===fs||M.minFilter===Qu||M.minFilter===Vl||M.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,qe[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qe[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qe[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Xe[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Xe[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,gt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xi||M.minFilter!==Vl&&M.minFilter!==Zr||M.type===Ms&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Rn(R,M){let Q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",H));let pe=M.source,Ee=p.get(pe);Ee===void 0&&(Ee={},p.set(pe,Ee));let me=ce(M);if(me!==R.__cacheKey){Ee[me]===void 0&&(Ee[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),Ee[me].usedTimes++;let Mt=Ee[R.__cacheKey];Mt!==void 0&&(Ee[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&L(M)),R.__cacheKey=me,R.__webglTexture=Ee[me].texture}return Q}function ve(R,M,Q){let pe=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(pe=i.TEXTURE_3D);let Ee=Rn(R,M),me=M.source;t.bindTexture(pe,R.__webglTexture,i.TEXTURE0+Q);let Mt=n.get(me);if(me.version!==Mt.__version||Ee===!0){t.activeTexture(i.TEXTURE0+Q);let Ve=En.getPrimaries(En.workingColorSpace),pt=M.colorSpace===gr?null:En.getPrimaries(M.colorSpace),pn=M.colorSpace===gr||Ve===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pn);let Te=S(M.image,!1,s.maxTextureSize);Te=kt(M,Te);let Je=r.convert(M.format,M.colorSpace),Ke=r.convert(M.type),Ft=I(M.internalFormat,Je,Ke,M.colorSpace,M.isVideoTexture);jt(pe,M);let ct,yn=M.mipmaps,rn=M.isVideoTexture!==!0,On=Mt.__version===void 0||Ee===!0,V=me.dataReady,Qe=q(M,Te);if(M.isDepthTexture)Ft=T(M.format===ga,M.type),On&&(rn?t.texStorage2D(i.TEXTURE_2D,1,Ft,Te.width,Te.height):t.texImage2D(i.TEXTURE_2D,0,Ft,Te.width,Te.height,0,Je,Ke,null));else if(M.isDataTexture)if(yn.length>0){rn&&On&&t.texStorage2D(i.TEXTURE_2D,Qe,Ft,yn[0].width,yn[0].height);for(let he=0,_e=yn.length;he<_e;he++)ct=yn[he],rn?V&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ct.width,ct.height,Je,Ke,ct.data):t.texImage2D(i.TEXTURE_2D,he,Ft,ct.width,ct.height,0,Je,Ke,ct.data);M.generateMipmaps=!1}else rn?(On&&t.texStorage2D(i.TEXTURE_2D,Qe,Ft,Te.width,Te.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te.width,Te.height,Je,Ke,Te.data)):t.texImage2D(i.TEXTURE_2D,0,Ft,Te.width,Te.height,0,Je,Ke,Te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rn&&On&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,Ft,yn[0].width,yn[0].height,Te.depth);for(let he=0,_e=yn.length;he<_e;he++)if(ct=yn[he],M.format!==ss)if(Je!==null)if(rn){if(V)if(M.layerUpdates.size>0){let je=$d(ct.width,ct.height,M.format,M.type);for(let et of M.layerUpdates){let $t=ct.data.subarray(et*je/ct.data.BYTES_PER_ELEMENT,(et+1)*je/ct.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,et,ct.width,ct.height,1,Je,$t)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ct.width,ct.height,Te.depth,Je,ct.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Ft,ct.width,ct.height,Te.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rn?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ct.width,ct.height,Te.depth,Je,Ke,ct.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Ft,ct.width,ct.height,Te.depth,0,Je,Ke,ct.data)}else{rn&&On&&t.texStorage2D(i.TEXTURE_2D,Qe,Ft,yn[0].width,yn[0].height);for(let he=0,_e=yn.length;he<_e;he++)ct=yn[he],M.format!==ss?Je!==null?rn?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,ct.width,ct.height,Je,ct.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Ft,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rn?V&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ct.width,ct.height,Je,Ke,ct.data):t.texImage2D(i.TEXTURE_2D,he,Ft,ct.width,ct.height,0,Je,Ke,ct.data)}else if(M.isDataArrayTexture)if(rn){if(On&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,Ft,Te.width,Te.height,Te.depth),V)if(M.layerUpdates.size>0){let he=$d(Te.width,Te.height,M.format,M.type);for(let _e of M.layerUpdates){let je=Te.data.subarray(_e*he/Te.data.BYTES_PER_ELEMENT,(_e+1)*he/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,Te.width,Te.height,1,Je,Ke,je)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Je,Ke,Te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,Te.width,Te.height,Te.depth,0,Je,Ke,Te.data);else if(M.isData3DTexture)rn?(On&&t.texStorage3D(i.TEXTURE_3D,Qe,Ft,Te.width,Te.height,Te.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Je,Ke,Te.data)):t.texImage3D(i.TEXTURE_3D,0,Ft,Te.width,Te.height,Te.depth,0,Je,Ke,Te.data);else if(M.isFramebufferTexture){if(On)if(rn)t.texStorage2D(i.TEXTURE_2D,Qe,Ft,Te.width,Te.height);else{let he=Te.width,_e=Te.height;for(let je=0;je<Qe;je++)t.texImage2D(i.TEXTURE_2D,je,Ft,he,_e,0,Je,Ke,null),he>>=1,_e>>=1}}else if(yn.length>0){if(rn&&On){let he=st(yn[0]);t.texStorage2D(i.TEXTURE_2D,Qe,Ft,he.width,he.height)}for(let he=0,_e=yn.length;he<_e;he++)ct=yn[he],rn?V&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Je,Ke,ct):t.texImage2D(i.TEXTURE_2D,he,Ft,Je,Ke,ct);M.generateMipmaps=!1}else if(rn){if(On){let he=st(Te);t.texStorage2D(i.TEXTURE_2D,Qe,Ft,he.width,he.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Je,Ke,Te)}else t.texImage2D(i.TEXTURE_2D,0,Ft,Je,Ke,Te);x(M)&&g(pe),Mt.__version=me.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function He(R,M,Q){if(M.image.length!==6)return;let pe=Rn(R,M),Ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Q);let me=n.get(Ee);if(Ee.version!==me.__version||pe===!0){t.activeTexture(i.TEXTURE0+Q);let Mt=En.getPrimaries(En.workingColorSpace),Ve=M.colorSpace===gr?null:En.getPrimaries(M.colorSpace),pt=M.colorSpace===gr||Mt===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let pn=M.isCompressedTexture||M.image[0].isCompressedTexture,Te=M.image[0]&&M.image[0].isDataTexture,Je=[];for(let _e=0;_e<6;_e++)!pn&&!Te?Je[_e]=S(M.image[_e],!0,s.maxCubemapSize):Je[_e]=Te?M.image[_e].image:M.image[_e],Je[_e]=kt(M,Je[_e]);let Ke=Je[0],Ft=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),yn=I(M.internalFormat,Ft,ct,M.colorSpace),rn=M.isVideoTexture!==!0,On=me.__version===void 0||pe===!0,V=Ee.dataReady,Qe=q(M,Ke);jt(i.TEXTURE_CUBE_MAP,M);let he;if(pn){rn&&On&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,yn,Ke.width,Ke.height);for(let _e=0;_e<6;_e++){he=Je[_e].mipmaps;for(let je=0;je<he.length;je++){let et=he[je];M.format!==ss?Ft!==null?rn?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,et.width,et.height,Ft,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,yn,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,et.width,et.height,Ft,ct,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,yn,et.width,et.height,0,Ft,ct,et.data)}}}else{if(he=M.mipmaps,rn&&On){he.length>0&&Qe++;let _e=st(Je[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,yn,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Te){rn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Je[_e].width,Je[_e].height,Ft,ct,Je[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,yn,Je[_e].width,Je[_e].height,0,Ft,ct,Je[_e].data);for(let je=0;je<he.length;je++){let $t=he[je].image[_e].image;rn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,$t.width,$t.height,Ft,ct,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,yn,$t.width,$t.height,0,Ft,ct,$t.data)}}else{rn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ft,ct,Je[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,yn,Ft,ct,Je[_e]);for(let je=0;je<he.length;je++){let et=he[je];rn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,Ft,ct,et.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,yn,Ft,ct,et.image[_e])}}}x(M)&&g(i.TEXTURE_CUBE_MAP),me.__version=Ee.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function St(R,M,Q,pe,Ee,me){let Mt=r.convert(Q.format,Q.colorSpace),Ve=r.convert(Q.type),pt=I(Q.internalFormat,Mt,Ve,Q.colorSpace),pn=n.get(M),Te=n.get(Q);if(Te.__renderTarget=M,!pn.__hasExternalTextures){let Je=Math.max(1,M.width>>me),Ke=Math.max(1,M.height>>me);Ee===i.TEXTURE_3D||Ee===i.TEXTURE_2D_ARRAY?t.texImage3D(Ee,me,pt,Je,Ke,M.depth,0,Mt,Ve,null):t.texImage2D(Ee,me,pt,Je,Ke,0,Mt,Ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Ee,Te.__webglTexture,0,Ce(M)):(Ee===i.TEXTURE_2D||Ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,Ee,Te.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(R,M,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let pe=M.depthTexture,Ee=pe&&pe.isDepthTexture?pe.type:null,me=T(M.stencilBuffer,Ee),Mt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=Ce(M);Ye(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,me,M.width,M.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,me,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,me,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{let pe=M.textures;for(let Ee=0;Ee<pe.length;Ee++){let me=pe[Ee],Mt=r.convert(me.format,me.colorSpace),Ve=r.convert(me.type),pt=I(me.internalFormat,Mt,Ve,me.colorSpace),pn=Ce(M);Q&&Ye(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pn,pt,M.width,M.height):Ye(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pn,pt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,pt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=n.get(M.depthTexture);pe.__renderTarget=M,(!pe.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ye(M.depthTexture,0);let Ee=pe.__webglTexture,me=Ce(M);if(M.depthTexture.format===da)Ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0);else if(M.depthTexture.format===ga)Ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function wt(R){let M=n.get(R),Q=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let pe=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),pe){let Ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,pe.removeEventListener("dispose",Ee)};pe.addEventListener("dispose",Ee),M.__depthDisposeCallback=Ee}M.__boundDepthTexture=pe}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");mt(M.__webglFramebuffer,R)}else if(Q){M.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[pe]),M.__webglDepthbuffer[pe]===void 0)M.__webglDepthbuffer[pe]=i.createRenderbuffer(),Ie(M.__webglDepthbuffer[pe],R,!1);else{let Ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,me)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ie(M.__webglDepthbuffer,R,!1);else{let pe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(R,M,Q){let pe=n.get(R);M!==void 0&&St(pe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&wt(R)}function Wt(R){let M=R.texture,Q=n.get(R),pe=n.get(M);R.addEventListener("dispose",G);let Ee=R.textures,me=R.isWebGLCubeRenderTarget===!0,Mt=Ee.length>1;if(Mt||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=M.version,a.memory.textures++),me){Q.__webglFramebuffer=[];for(let Ve=0;Ve<6;Ve++)if(M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer[Ve]=[];for(let pt=0;pt<M.mipmaps.length;pt++)Q.__webglFramebuffer[Ve][pt]=i.createFramebuffer()}else Q.__webglFramebuffer[Ve]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ve=0;Ve<M.mipmaps.length;Ve++)Q.__webglFramebuffer[Ve]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let Ve=0,pt=Ee.length;Ve<pt;Ve++){let pn=n.get(Ee[Ve]);pn.__webglTexture===void 0&&(pn.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ye(R)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ve=0;Ve<Ee.length;Ve++){let pt=Ee[Ve];Q.__webglColorRenderbuffer[Ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Ve]);let pn=r.convert(pt.format,pt.colorSpace),Te=r.convert(pt.type),Je=I(pt.internalFormat,pn,Te,pt.colorSpace,R.isXRRenderTarget===!0),Ke=Ce(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Je,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(Q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),jt(i.TEXTURE_CUBE_MAP,M);for(let Ve=0;Ve<6;Ve++)if(M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)St(Q.__webglFramebuffer[Ve][pt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,pt);else St(Q.__webglFramebuffer[Ve],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0);x(M)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Mt){for(let Ve=0,pt=Ee.length;Ve<pt;Ve++){let pn=Ee[Ve],Te=n.get(pn);t.bindTexture(i.TEXTURE_2D,Te.__webglTexture),jt(i.TEXTURE_2D,pn),St(Q.__webglFramebuffer,R,pn,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,0),x(pn)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Ve=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ve=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ve,pe.__webglTexture),jt(Ve,M),M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)St(Q.__webglFramebuffer[pt],R,M,i.COLOR_ATTACHMENT0,Ve,pt);else St(Q.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,Ve,0);x(M)&&g(Ve),t.unbindTexture()}R.depthBuffer&&wt(R)}function be(R){let M=R.textures;for(let Q=0,pe=M.length;Q<pe;Q++){let Ee=M[Q];if(x(Ee)){let me=B(R),Mt=n.get(Ee).__webglTexture;t.bindTexture(me,Mt),g(me),t.unbindTexture()}}}let Le=[],D=[];function Et(R){if(R.samples>0){if(Ye(R)===!1){let M=R.textures,Q=R.width,pe=R.height,Ee=i.COLOR_BUFFER_BIT,me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),Ve=M.length>1;if(Ve)for(let pt=0;pt<M.length;pt++)t.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Ee|=i.STENCIL_BUFFER_BIT)),Ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let pn=n.get(M[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pn,0)}i.blitFramebuffer(0,0,Q,pe,0,0,Q,pe,Ee,i.NEAREST),l===!0&&(Le.length=0,D.length=0,Le.push(i.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Le.push(me),D.push(me),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ve)for(let pt=0;pt<M.length;pt++){t.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let pn=n.get(M[pt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,pn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ce(R){return Math.min(s.maxSamples,R.samples)}function Ye(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function kt(R,M){let Q=R.colorSpace,pe=R.format,Ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Q!==va&&Q!==gr&&(En.getTransfer(Q)===Fn?(pe!==ss||Ee!==Ys)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),M}function st(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ge,this.setTexture2D=ye,this.setTexture2DArray=K,this.setTexture3D=Fe,this.setTextureCube=se,this.rebindTextures=zt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ye}function YM(i,e){function t(n,s=gr){let r,a=En.getTransfer(s);if(n===Ys)return i.UNSIGNED_BYTE;if(n===eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dd)return i.BYTE;if(n===Ud)return i.SHORT;if(n===So)return i.UNSIGNED_SHORT;if(n===ju)return i.INT;if(n===Yr)return i.UNSIGNED_INT;if(n===Ms)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===Nd)return i.ALPHA;if(n===Bd)return i.RGB;if(n===ss)return i.RGBA;if(n===Od)return i.LUMINANCE;if(n===zd)return i.LUMINANCE_ALPHA;if(n===da)return i.DEPTH_COMPONENT;if(n===ga)return i.DEPTH_STENCIL;if(n===kd)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===Hd)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===sh)return i.RGBA_INTEGER;if(n===Gl||n===Wl||n===ql||n===Xl)if(a===Fn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rh||n===ah||n===oh||n===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===uh||n===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===uh)return a===Fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fh||n===dh||n===ph||n===mh||n===gh||n===vh||n===xh||n===_h||n===yh||n===Mh||n===bh||n===Sh||n===wh||n===Eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ph)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_h)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eh)return a===Fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Th||n===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return a===Fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vd||n===Rh||n===Ch||n===Ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ea?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var KM={type:"move"},Kl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let x=t.getJointPose(S,n),g=this._getHandJoint(u,S);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=h.position.distanceTo(m.position),f=.02,y=.005;u.inputState.pinching&&p>f+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=f-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(KM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JM=`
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

}`,cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ni,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:$M,fragmentShader:JM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dn(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},up=class extends fr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,m=null,p=null,f=null,y=null,S=new cp,x=t.getContextAttributes(),g=null,B=null,I=[],T=[],q=new ze,H=null,G=new qi;G.viewport=new Bn;let J=new qi;J.viewport=new Bn;let L=[G,J],w=new Fu,C=null,ge=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ve){let He=I[ve];return He===void 0&&(He=new Kl,I[ve]=He),He.getTargetRaySpace()},this.getControllerGrip=function(ve){let He=I[ve];return He===void 0&&(He=new Kl,I[ve]=He),He.getGripSpace()},this.getHand=function(ve){let He=I[ve];return He===void 0&&(He=new Kl,I[ve]=He),He.getHandSpace()};function re(ve){let He=T.indexOf(ve.inputSource);if(He===-1)return;let St=I[He];St!==void 0&&(St.update(ve.inputSource,ve.frame,u||a),St.dispatchEvent({type:ve.type,data:ve.inputSource}))}function ce(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",ce),s.removeEventListener("inputsourceschange",ye);for(let ve=0;ve<I.length;ve++){let He=T[ve];He!==null&&(T[ve]=null,I[ve].disconnect(He))}C=null,ge=null,S.reset(),e.setRenderTarget(g),f=null,p=null,m=null,s=null,B=null,Rn.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ve){r=ve,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ve){o=ve,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ve){u=ve},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ve){if(s=ve,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",ce),s.addEventListener("inputsourceschange",ye),x.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(q),s.renderState.layers===void 0){let He={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,He),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),B=new xi(f.framebufferWidth,f.framebufferHeight,{format:ss,type:Ys,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let He=null,St=null,Ie=null;x.depth&&(Ie=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=x.stencil?ga:da,St=x.stencil?Ea:Yr);let mt={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};m=new XRWebGLBinding(s,t),p=m.createProjectionLayer(mt),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),B=new xi(p.textureWidth,p.textureHeight,{format:ss,type:Ys,depthTexture:new Tl(p.textureWidth,p.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Rn.setContext(s),Rn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ye(ve){for(let He=0;He<ve.removed.length;He++){let St=ve.removed[He],Ie=T.indexOf(St);Ie>=0&&(T[Ie]=null,I[Ie].disconnect(St))}for(let He=0;He<ve.added.length;He++){let St=ve.added[He],Ie=T.indexOf(St);if(Ie===-1){for(let wt=0;wt<I.length;wt++)if(wt>=T.length){T.push(St),Ie=wt;break}else if(T[wt]===null){T[wt]=St,Ie=wt;break}if(Ie===-1)break}let mt=I[Ie];mt&&mt.connect(St)}}let K=new X,Fe=new X;function se(ve,He,St){K.setFromMatrixPosition(He.matrixWorld),Fe.setFromMatrixPosition(St.matrixWorld);let Ie=K.distanceTo(Fe),mt=He.projectionMatrix.elements,wt=St.projectionMatrix.elements,zt=mt[14]/(mt[10]-1),Wt=mt[14]/(mt[10]+1),be=(mt[9]+1)/mt[5],Le=(mt[9]-1)/mt[5],D=(mt[8]-1)/mt[0],Et=(wt[8]+1)/wt[0],Ce=zt*D,Ye=zt*Et,ke=Ie/(-D+Et),kt=ke*-D;if(He.matrixWorld.decompose(ve.position,ve.quaternion,ve.scale),ve.translateX(kt),ve.translateZ(ke),ve.matrixWorld.compose(ve.position,ve.quaternion,ve.scale),ve.matrixWorldInverse.copy(ve.matrixWorld).invert(),mt[10]===-1)ve.projectionMatrix.copy(He.projectionMatrix),ve.projectionMatrixInverse.copy(He.projectionMatrixInverse);else{let st=zt+ke,R=Wt+ke,M=Ce-kt,Q=Ye+(Ie-kt),pe=be*Wt/R*st,Ee=Le*Wt/R*st;ve.projectionMatrix.makePerspective(M,Q,pe,Ee,st,R),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert()}}function qe(ve,He){He===null?ve.matrixWorld.copy(ve.matrix):ve.matrixWorld.multiplyMatrices(He.matrixWorld,ve.matrix),ve.matrixWorldInverse.copy(ve.matrixWorld).invert()}this.updateCamera=function(ve){if(s===null)return;let He=ve.near,St=ve.far;S.texture!==null&&(S.depthNear>0&&(He=S.depthNear),S.depthFar>0&&(St=S.depthFar)),w.near=J.near=G.near=He,w.far=J.far=G.far=St,(C!==w.near||ge!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,ge=w.far),G.layers.mask=ve.layers.mask|2,J.layers.mask=ve.layers.mask|4,w.layers.mask=G.layers.mask|J.layers.mask;let Ie=ve.parent,mt=w.cameras;qe(w,Ie);for(let wt=0;wt<mt.length;wt++)qe(mt[wt],Ie);mt.length===2?se(w,G,J):w.projectionMatrix.copy(G.projectionMatrix),Xe(ve,w,Ie)};function Xe(ve,He,St){St===null?ve.matrix.copy(He.matrixWorld):(ve.matrix.copy(St.matrixWorld),ve.matrix.invert(),ve.matrix.multiply(He.matrixWorld)),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.updateMatrixWorld(!0),ve.projectionMatrix.copy(He.projectionMatrix),ve.projectionMatrixInverse.copy(He.projectionMatrixInverse),ve.isPerspectiveCamera&&(ve.fov=ou*2*Math.atan(1/ve.projectionMatrix.elements[5]),ve.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(ve){l=ve,p!==null&&(p.fixedFoveation=ve),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ve)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let gt=null;function jt(ve,He){if(h=He.getViewerPose(u||a),y=He,h!==null){let St=h.views;f!==null&&(e.setRenderTargetFramebuffer(B,f.framebuffer),e.setRenderTarget(B));let Ie=!1;St.length!==w.cameras.length&&(w.cameras.length=0,Ie=!0);for(let wt=0;wt<St.length;wt++){let zt=St[wt],Wt=null;if(f!==null)Wt=f.getViewport(zt);else{let Le=m.getViewSubImage(p,zt);Wt=Le.viewport,wt===0&&(e.setRenderTargetTextures(B,Le.colorTexture,p.ignoreDepthValues?void 0:Le.depthStencilTexture),e.setRenderTarget(B))}let be=L[wt];be===void 0&&(be=new qi,be.layers.enable(wt),be.viewport=new Bn,L[wt]=be),be.matrix.fromArray(zt.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(zt.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),wt===0&&(w.matrix.copy(be.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ie===!0&&w.cameras.push(be)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")){let wt=m.getDepthInformation(St[0]);wt&&wt.isValid&&wt.texture&&S.init(e,wt,s.renderState)}}for(let St=0;St<I.length;St++){let Ie=T[St],mt=I[St];Ie!==null&&mt!==void 0&&mt.update(Ie,He,u||a)}gt&&gt(ve,He),He.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:He}),y=null}let Rn=new dg;Rn.setAnimationLoop(jt),this.setAnimationLoop=function(ve){gt=ve},this.dispose=function(){}}},Ca=new _s,QM=new ai;function jM(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Xd(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,B,I,T){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),m(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&f(x,g,T)):g.isMeshMatcapMaterial?(r(x,g),y(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),S(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,B,I):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Bi&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Bi&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let B=e.get(g),I=B.envMap,T=B.envMapRotation;I&&(x.envMap.value=I,Ca.copy(T),Ca.x*=-1,Ca.y*=-1,Ca.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ca.y*=-1,Ca.z*=-1),x.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(Ca)),x.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,B,I){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*B,x.scale.value=I*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function m(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,B){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bi&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=B.texture,x.transmissionSamplerSize.value.set(B.width,B.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,g){g.matcap&&(x.matcap.value=g.matcap)}function S(x,g){let B=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(B.matrixWorld),x.nearDistance.value=B.shadow.camera.near,x.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(B,I){let T=I.program;n.uniformBlockBinding(B,T)}function u(B,I){let T=s[B.id];T===void 0&&(y(B),T=h(B),s[B.id]=T,B.addEventListener("dispose",x));let q=I.program;n.updateUBOMapping(B,q);let H=e.render.frame;r[B.id]!==H&&(p(B),r[B.id]=H)}function h(B){let I=m();B.__bindingPointIndex=I;let T=i.createBuffer(),q=B.__size,H=B.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,q,H),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,T),T}function m(){for(let B=0;B<o;B++)if(a.indexOf(B)===-1)return a.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(B){let I=s[B.id],T=B.uniforms,q=B.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let H=0,G=T.length;H<G;H++){let J=Array.isArray(T[H])?T[H]:[T[H]];for(let L=0,w=J.length;L<w;L++){let C=J[L];if(f(C,H,L,q)===!0){let ge=C.__offset,re=Array.isArray(C.value)?C.value:[C.value],ce=0;for(let ye=0;ye<re.length;ye++){let K=re[ye],Fe=S(K);typeof K=="number"||typeof K=="boolean"?(C.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,ge+ce,C.__data)):K.isMatrix3?(C.__data[0]=K.elements[0],C.__data[1]=K.elements[1],C.__data[2]=K.elements[2],C.__data[3]=0,C.__data[4]=K.elements[3],C.__data[5]=K.elements[4],C.__data[6]=K.elements[5],C.__data[7]=0,C.__data[8]=K.elements[6],C.__data[9]=K.elements[7],C.__data[10]=K.elements[8],C.__data[11]=0):(K.toArray(C.__data,ce),ce+=Fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ge,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(B,I,T,q){let H=B.value,G=I+"_"+T;if(q[G]===void 0)return typeof H=="number"||typeof H=="boolean"?q[G]=H:q[G]=H.clone(),!0;{let J=q[G];if(typeof H=="number"||typeof H=="boolean"){if(J!==H)return q[G]=H,!0}else if(J.equals(H)===!1)return J.copy(H),!0}return!1}function y(B){let I=B.uniforms,T=0,q=16;for(let G=0,J=I.length;G<J;G++){let L=Array.isArray(I[G])?I[G]:[I[G]];for(let w=0,C=L.length;w<C;w++){let ge=L[w],re=Array.isArray(ge.value)?ge.value:[ge.value];for(let ce=0,ye=re.length;ce<ye;ce++){let K=re[ce],Fe=S(K),se=T%q,qe=se%Fe.boundary,Xe=se+qe;T+=qe,Xe!==0&&q-Xe<Fe.storage&&(T+=q-Xe),ge.__data=new Float32Array(Fe.storage/Float32Array.BYTES_PER_ELEMENT),ge.__offset=T,T+=Fe.storage}}}let H=T%q;return H>0&&(T+=q-H),B.__size=T,B.__cache={},this}function S(B){let I={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(I.boundary=4,I.storage=4):B.isVector2?(I.boundary=8,I.storage=8):B.isVector3||B.isColor?(I.boundary=16,I.storage=12):B.isVector4?(I.boundary=16,I.storage=16):B.isMatrix3?(I.boundary=48,I.storage=48):B.isMatrix4?(I.boundary=64,I.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),I}function x(B){let I=B.target;I.removeEventListener("dispose",x);let T=a.indexOf(I.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function g(){for(let B in s)i.deleteBuffer(s[B]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var Nh=class{constructor(e={}){let{canvas:t=F0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let y=new Uint32Array(4),S=new Int32Array(4),x=null,g=null,B=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fi,this.toneMapping=mr,this.toneMappingExposure=1;let T=this,q=!1,H=0,G=0,J=null,L=-1,w=null,C=new Bn,ge=new Bn,re=null,ce=new tn(0),ye=0,K=t.width,Fe=t.height,se=1,qe=null,Xe=null,gt=new Bn(0,0,K,Fe),jt=new Bn(0,0,K,Fe),Rn=!1,ve=new wl,He=!1,St=!1,Ie=new ai,mt=new ai,wt=new X,zt=new Bn,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Le(){return J===null?se:1}let D=n;function Et(b,Z){return t.getContext(b,Z)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",et,!1),D===null){let Z="webgl2";if(D=Et(Z,b),D===null)throw Et(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ce,Ye,ke,kt,st,R,M,Q,pe,Ee,me,Mt,Ve,pt,pn,Te,Je,Ke,Ft,ct,yn,rn,On,V;function Qe(){Ce=new vy(D),Ce.init(),rn=new YM(D,Ce),Ye=new hy(D,Ce,e,rn),ke=new XM(D,Ce),Ye.reverseDepthBuffer&&p&&ke.buffers.depth.setReversed(!0),kt=new yy(D),st=new DM,R=new ZM(D,Ce,ke,st,Ye,rn,kt),M=new dy(T),Q=new gy(T),pe=new Ax(D),On=new cy(D,pe),Ee=new xy(D,pe,kt,On),me=new by(D,Ee,pe,kt),Ft=new My(D,Ye,R),Te=new fy(st),Mt=new LM(T,M,Q,Ce,Ye,On,Te),Ve=new jM(T,st),pt=new FM,pn=new HM(Ce),Ke=new ly(T,M,Q,ke,me,f,l),Je=new WM(T,me,Ye),V=new eb(D,kt,Ye,ke),ct=new uy(D,Ce,kt),yn=new _y(D,Ce,kt),kt.programs=Mt.programs,T.capabilities=Ye,T.extensions=Ce,T.properties=st,T.renderLists=pt,T.shadowMap=Je,T.state=ke,T.info=kt}Qe();let he=new up(T,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Ce.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ce.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(b){b!==void 0&&(se=b,this.setSize(K,Fe,!1))},this.getSize=function(b){return b.set(K,Fe)},this.setSize=function(b,Z,ie=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,Fe=Z,t.width=Math.floor(b*se),t.height=Math.floor(Z*se),ie===!0&&(t.style.width=b+"px",t.style.height=Z+"px"),this.setViewport(0,0,b,Z)},this.getDrawingBufferSize=function(b){return b.set(K*se,Fe*se).floor()},this.setDrawingBufferSize=function(b,Z,ie){K=b,Fe=Z,se=ie,t.width=Math.floor(b*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,b,Z)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(gt)},this.setViewport=function(b,Z,ie,te){b.isVector4?gt.set(b.x,b.y,b.z,b.w):gt.set(b,Z,ie,te),ke.viewport(C.copy(gt).multiplyScalar(se).round())},this.getScissor=function(b){return b.copy(jt)},this.setScissor=function(b,Z,ie,te){b.isVector4?jt.set(b.x,b.y,b.z,b.w):jt.set(b,Z,ie,te),ke.scissor(ge.copy(jt).multiplyScalar(se).round())},this.getScissorTest=function(){return Rn},this.setScissorTest=function(b){ke.setScissorTest(Rn=b)},this.setOpaqueSort=function(b){qe=b},this.setTransparentSort=function(b){Xe=b},this.getClearColor=function(b){return b.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(b=!0,Z=!0,ie=!0){let te=0;if(b){let Y=!1;if(J!==null){let Be=J.texture.format;Y=Be===sh||Be===ih||Be===nh}if(Y){let Be=J.texture.type,it=Be===Ys||Be===Yr||Be===So||Be===Ea||Be===eh||Be===th,rt=Ke.getClearColor(),vt=Ke.getClearAlpha(),At=rt.r,Dt=rt.g,bt=rt.b;it?(y[0]=At,y[1]=Dt,y[2]=bt,y[3]=vt,D.clearBufferuiv(D.COLOR,0,y)):(S[0]=At,S[1]=Dt,S[2]=bt,S[3]=vt,D.clearBufferiv(D.COLOR,0,S))}else te|=D.COLOR_BUFFER_BIT}Z&&(te|=D.DEPTH_BUFFER_BIT),ie&&(te|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",et,!1),Ke.dispose(),pt.dispose(),pn.dispose(),st.dispose(),M.dispose(),Q.dispose(),me.dispose(),On.dispose(),V.dispose(),Mt.dispose(),he.dispose(),he.removeEventListener("sessionstart",Io),he.removeEventListener("sessionend",Jl),Qn.stop()};function _e(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;let b=kt.autoReset,Z=Je.enabled,ie=Je.autoUpdate,te=Je.needsUpdate,Y=Je.type;Qe(),kt.autoReset=b,Je.enabled=Z,Je.autoUpdate=ie,Je.needsUpdate=te,Je.type=Y}function et(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $t(b){let Z=b.target;Z.removeEventListener("dispose",$t),Gn(Z)}function Gn(b){mi(b),st.remove(b)}function mi(b){let Z=st.get(b).programs;Z!==void 0&&(Z.forEach(function(ie){Mt.releaseProgram(ie)}),b.isShaderMaterial&&Mt.releaseShaderCache(b))}this.renderBufferDirect=function(b,Z,ie,te,Y,Be){Z===null&&(Z=Wt);let it=Y.isMesh&&Y.matrixWorld.determinant()<0,rt=Ss(b,Z,ie,te,Y);ke.setMaterial(te,it);let vt=ie.index,At=1;if(te.wireframe===!0){if(vt=Ee.getWireframeAttribute(ie),vt===void 0)return;At=2}let Dt=ie.drawRange,bt=ie.attributes.position,fn=Dt.start*At,Pn=(Dt.start+Dt.count)*At;Be!==null&&(fn=Math.max(fn,Be.start*At),Pn=Math.min(Pn,(Be.start+Be.count)*At)),vt!==null?(fn=Math.max(fn,0),Pn=Math.min(Pn,vt.count)):bt!=null&&(fn=Math.max(fn,0),Pn=Math.min(Pn,bt.count));let hi=Pn-fn;if(hi<0||hi===1/0)return;On.setup(Y,te,rt,ie,vt);let jn,xn=ct;if(vt!==null&&(jn=pe.get(vt),xn=yn,xn.setIndex(jn)),Y.isMesh)te.wireframe===!0?(ke.setLineWidth(te.wireframeLinewidth*Le()),xn.setMode(D.LINES)):xn.setMode(D.TRIANGLES);else if(Y.isLine){let Ct=te.linewidth;Ct===void 0&&(Ct=1),ke.setLineWidth(Ct*Le()),Y.isLineSegments?xn.setMode(D.LINES):Y.isLineLoop?xn.setMode(D.LINE_LOOP):xn.setMode(D.LINE_STRIP)}else Y.isPoints?xn.setMode(D.POINTS):Y.isSprite&&xn.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)xn.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))xn.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ct=Y._multiDrawStarts,Nn=Y._multiDrawCounts,_n=Y._multiDrawCount,os=vt?pe.get(vt).bytesPerElement:1,Js=st.get(te).currentProgram.getUniforms();for(let Ci=0;Ci<_n;Ci++)Js.setValue(D,"_gl_DrawID",Ci),xn.render(Ct[Ci]/os,Nn[Ci])}else if(Y.isInstancedMesh)xn.renderInstances(fn,hi,Y.count);else if(ie.isInstancedBufferGeometry){let Ct=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Nn=Math.min(ie.instanceCount,Ct);xn.renderInstances(fn,hi,Nn)}else xn.render(fn,hi)};function Cn(b,Z,ie){b.transparent===!0&&b.side===Ti&&b.forceSinglePass===!1?(b.side=Bi,b.needsUpdate=!0,zn(b,Z,ie),b.side=Ls,b.needsUpdate=!0,zn(b,Z,ie),b.side=Ti):zn(b,Z,ie)}this.compile=function(b,Z,ie=null){ie===null&&(ie=b),g=pn.get(ie),g.init(Z),I.push(g),ie.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),b!==ie&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights();let te=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Be=Y.material;if(Be)if(Array.isArray(Be))for(let it=0;it<Be.length;it++){let rt=Be[it];Cn(rt,ie,Y),te.add(rt)}else Cn(Be,ie,Y),te.add(Be)}),I.pop(),g=null,te},this.compileAsync=function(b,Z,ie=null){let te=this.compile(b,Z,ie);return new Promise(Y=>{function Be(){if(te.forEach(function(it){st.get(it).currentProgram.isReady()&&te.delete(it)}),te.size===0){Y(b);return}setTimeout(Be,10)}Ce.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Ki=null;function rs(b){Ki&&Ki(b)}function Io(){Qn.stop()}function Jl(){Qn.start()}let Qn=new dg;Qn.setAnimationLoop(rs),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(b){Ki=b,he.setAnimationLoop(b),b===null?Qn.stop():Qn.start()},he.addEventListener("sessionstart",Io),he.addEventListener("sessionend",Jl),this.render=function(b,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(Z),Z=he.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,Z,J),g=pn.get(b,I.length),g.init(Z),I.push(g),mt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ve.setFromProjectionMatrix(mt),St=this.localClippingEnabled,He=Te.init(this.clippingPlanes,St),x=pt.get(b,B.length),x.init(),B.push(x),he.enabled===!0&&he.isPresenting===!0){let Be=T.xr.getDepthSensingMesh();Be!==null&&La(Be,Z,-1/0,T.sortObjects)}La(b,Z,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(qe,Xe),be=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,be&&Ke.addToRenderList(x,b),this.info.render.frame++,He===!0&&Te.beginShadows();let ie=g.state.shadowsArray;Je.render(ie,b,Z),He===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=x.opaque,Y=x.transmissive;if(g.setupLights(),Z.isArrayCamera){let Be=Z.cameras;if(Y.length>0)for(let it=0,rt=Be.length;it<rt;it++){let vt=Be[it];jl(te,Y,b,vt)}be&&Ke.render(b);for(let it=0,rt=Be.length;it<rt;it++){let vt=Be[it];Ql(x,b,vt,vt.viewport)}}else Y.length>0&&jl(te,Y,b,Z),be&&Ke.render(b),Ql(x,b,Z);J!==null&&(R.updateMultisampleRenderTarget(J),R.updateRenderTargetMipmap(J)),b.isScene===!0&&b.onAfterRender(T,b,Z),On.resetDefaultState(),L=-1,w=null,I.pop(),I.length>0?(g=I[I.length-1],He===!0&&Te.setGlobalState(T.clippingPlanes,g.state.camera)):g=null,B.pop(),B.length>0?x=B[B.length-1]:x=null};function La(b,Z,ie,te){if(b.visible===!1)return;if(b.layers.test(Z.layers)){if(b.isGroup)ie=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Z);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ve.intersectsSprite(b)){te&&zt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(mt);let it=me.update(b),rt=b.material;rt.visible&&x.push(b,it,rt,ie,zt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ve.intersectsObject(b))){let it=me.update(b),rt=b.material;if(te&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),zt.copy(b.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),zt.copy(it.boundingSphere.center)),zt.applyMatrix4(b.matrixWorld).applyMatrix4(mt)),Array.isArray(rt)){let vt=it.groups;for(let At=0,Dt=vt.length;At<Dt;At++){let bt=vt[At],fn=rt[bt.materialIndex];fn&&fn.visible&&x.push(b,it,fn,ie,zt.z,bt)}}else rt.visible&&x.push(b,it,rt,ie,zt.z,null)}}let Be=b.children;for(let it=0,rt=Be.length;it<rt;it++)La(Be[it],Z,ie,te)}function Ql(b,Z,ie,te){let Y=b.opaque,Be=b.transmissive,it=b.transparent;g.setupLightsView(ie),He===!0&&Te.setGlobalState(T.clippingPlanes,ie),te&&ke.viewport(C.copy(te)),Y.length>0&&as(Y,Z,ie),Be.length>0&&as(Be,Z,ie),it.length>0&&as(it,Z,ie),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function jl(b,Z,ie,te){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[te.id]===void 0&&(g.state.transmissionRenderTarget[te.id]=new xi(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?Zi:Ys,minFilter:Zr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:En.workingColorSpace}));let Be=g.state.transmissionRenderTarget[te.id],it=te.viewport||C;Be.setSize(it.z,it.w);let rt=T.getRenderTarget();T.setRenderTarget(Be),T.getClearColor(ce),ye=T.getClearAlpha(),ye<1&&T.setClearColor(16777215,.5),T.clear(),be&&Ke.render(ie);let vt=T.toneMapping;T.toneMapping=mr;let At=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),g.setupLightsView(te),He===!0&&Te.setGlobalState(T.clippingPlanes,te),as(b,ie,te),R.updateMultisampleRenderTarget(Be),R.updateRenderTargetMipmap(Be),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let bt=0,fn=Z.length;bt<fn;bt++){let Pn=Z[bt],hi=Pn.object,jn=Pn.geometry,xn=Pn.material,Ct=Pn.group;if(xn.side===Ti&&hi.layers.test(te.layers)){let Nn=xn.side;xn.side=Bi,xn.needsUpdate=!0,$s(hi,ie,te,jn,xn,Ct),xn.side=Nn,xn.needsUpdate=!0,Dt=!0}}Dt===!0&&(R.updateMultisampleRenderTarget(Be),R.updateRenderTargetMipmap(Be))}T.setRenderTarget(rt),T.setClearColor(ce,ye),At!==void 0&&(te.viewport=At),T.toneMapping=vt}function as(b,Z,ie){let te=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,Be=b.length;Y<Be;Y++){let it=b[Y],rt=it.object,vt=it.geometry,At=te===null?it.material:te,Dt=it.group;rt.layers.test(ie.layers)&&$s(rt,Z,ie,vt,At,Dt)}}function $s(b,Z,ie,te,Y,Be){b.onBeforeRender(T,Z,ie,te,Y,Be),b.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(T,Z,ie,te,b,Be),Y.transparent===!0&&Y.side===Ti&&Y.forceSinglePass===!1?(Y.side=Bi,Y.needsUpdate=!0,T.renderBufferDirect(ie,Z,te,Y,b,Be),Y.side=Ls,Y.needsUpdate=!0,T.renderBufferDirect(ie,Z,te,Y,b,Be),Y.side=Ti):T.renderBufferDirect(ie,Z,te,Y,b,Be),b.onAfterRender(T,Z,ie,te,Y,Be)}function zn(b,Z,ie){Z.isScene!==!0&&(Z=Wt);let te=st.get(b),Y=g.state.lights,Be=g.state.shadowsArray,it=Y.state.version,rt=Mt.getParameters(b,Y.state,Be,Z,ie),vt=Mt.getProgramCacheKey(rt),At=te.programs;te.environment=b.isMeshStandardMaterial?Z.environment:null,te.fog=Z.fog,te.envMap=(b.isMeshStandardMaterial?Q:M).get(b.envMap||te.environment),te.envMapRotation=te.environment!==null&&b.envMap===null?Z.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",$t),At=new Map,te.programs=At);let Dt=At.get(vt);if(Dt!==void 0){if(te.currentProgram===Dt&&te.lightsStateVersion===it)return ut(b,rt),Dt}else rt.uniforms=Mt.getUniforms(b),b.onBeforeCompile(rt,T),Dt=Mt.acquireProgram(rt,vt),At.set(vt,Dt),te.uniforms=rt.uniforms;let bt=te.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=Te.uniform),ut(b,rt),te.needsLights=Oi(b),te.lightsStateVersion=it,te.needsLights&&(bt.ambientLightColor.value=Y.state.ambient,bt.lightProbe.value=Y.state.probe,bt.directionalLights.value=Y.state.directional,bt.directionalLightShadows.value=Y.state.directionalShadow,bt.spotLights.value=Y.state.spot,bt.spotLightShadows.value=Y.state.spotShadow,bt.rectAreaLights.value=Y.state.rectArea,bt.ltc_1.value=Y.state.rectAreaLTC1,bt.ltc_2.value=Y.state.rectAreaLTC2,bt.pointLights.value=Y.state.point,bt.pointLightShadows.value=Y.state.pointShadow,bt.hemisphereLights.value=Y.state.hemi,bt.directionalShadowMap.value=Y.state.directionalShadowMap,bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,bt.spotShadowMap.value=Y.state.spotShadowMap,bt.spotLightMatrix.value=Y.state.spotLightMatrix,bt.spotLightMap.value=Y.state.spotLightMap,bt.pointShadowMap.value=Y.state.pointShadowMap,bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=Dt,te.uniformsList=null,Dt}function Ht(b){if(b.uniformsList===null){let Z=b.currentProgram.getUniforms();b.uniformsList=Ao.seqWithValue(Z.seq,b.uniforms)}return b.uniformsList}function ut(b,Z){let ie=st.get(b);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function Ss(b,Z,ie,te,Y){Z.isScene!==!0&&(Z=Wt),R.resetTextureUnits();let Be=Z.fog,it=te.isMeshStandardMaterial?Z.environment:null,rt=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:va,vt=(te.isMeshStandardMaterial?Q:M).get(te.envMap||it),At=te.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Dt=!!ie.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),bt=!!ie.morphAttributes.position,fn=!!ie.morphAttributes.normal,Pn=!!ie.morphAttributes.color,hi=mr;te.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(hi=T.toneMapping);let jn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,xn=jn!==void 0?jn.length:0,Ct=st.get(te),Nn=g.state.lights;if(He===!0&&(St===!0||b!==w)){let yi=b===w&&te.id===L;Te.setState(te,b,yi)}let _n=!1;te.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Nn.state.version||Ct.outputColorSpace!==rt||Y.isBatchedMesh&&Ct.batching===!1||!Y.isBatchedMesh&&Ct.batching===!0||Y.isBatchedMesh&&Ct.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ct.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ct.instancing===!1||!Y.isInstancedMesh&&Ct.instancing===!0||Y.isSkinnedMesh&&Ct.skinning===!1||!Y.isSkinnedMesh&&Ct.skinning===!0||Y.isInstancedMesh&&Ct.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ct.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ct.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ct.instancingMorph===!1&&Y.morphTexture!==null||Ct.envMap!==vt||te.fog===!0&&Ct.fog!==Be||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Te.numPlanes||Ct.numIntersection!==Te.numIntersection)||Ct.vertexAlphas!==At||Ct.vertexTangents!==Dt||Ct.morphTargets!==bt||Ct.morphNormals!==fn||Ct.morphColors!==Pn||Ct.toneMapping!==hi||Ct.morphTargetsCount!==xn)&&(_n=!0):(_n=!0,Ct.__version=te.version);let os=Ct.currentProgram;_n===!0&&(os=zn(te,Z,Y));let Js=!1,Ci=!1,ei=!1,De=os.getUniforms(),Zn=Ct.uniforms;if(ke.useProgram(os.program)&&(Js=!0,Ci=!0,ei=!0),te.id!==L&&(L=te.id,Ci=!0),Js||w!==b){ke.buffers.depth.getReversed()?(Ie.copy(b.projectionMatrix),B0(Ie),O0(Ie),De.setValue(D,"projectionMatrix",Ie)):De.setValue(D,"projectionMatrix",b.projectionMatrix),De.setValue(D,"viewMatrix",b.matrixWorldInverse);let Mi=De.map.cameraPosition;Mi!==void 0&&Mi.setValue(D,wt.setFromMatrixPosition(b.matrixWorld)),Ye.logarithmicDepthBuffer&&De.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&De.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,Ci=!0,ei=!0)}if(Y.isSkinnedMesh){De.setOptional(D,Y,"bindMatrix"),De.setOptional(D,Y,"bindMatrixInverse");let yi=Y.skeleton;yi&&(yi.boneTexture===null&&yi.computeBoneTexture(),De.setValue(D,"boneTexture",yi.boneTexture,R))}Y.isBatchedMesh&&(De.setOptional(D,Y,"batchingTexture"),De.setValue(D,"batchingTexture",Y._matricesTexture,R),De.setOptional(D,Y,"batchingIdTexture"),De.setValue(D,"batchingIdTexture",Y._indirectTexture,R),De.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&De.setValue(D,"batchingColorTexture",Y._colorsTexture,R));let $i=ie.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&Ft.update(Y,ie,os),(Ci||Ct.receiveShadow!==Y.receiveShadow)&&(Ct.receiveShadow=Y.receiveShadow,De.setValue(D,"receiveShadow",Y.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Zn.envMap.value=vt,Zn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Z.environment!==null&&(Zn.envMapIntensity.value=Z.environmentIntensity),Ci&&(De.setValue(D,"toneMappingExposure",T.toneMappingExposure),Ct.needsLights&&ui(Zn,ei),Be&&te.fog===!0&&Ve.refreshFogUniforms(Zn,Be),Ve.refreshMaterialUniforms(Zn,te,se,Fe,g.state.transmissionRenderTarget[b.id]),Ao.upload(D,Ht(Ct),Zn,R)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ao.upload(D,Ht(Ct),Zn,R),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&De.setValue(D,"center",Y.center),De.setValue(D,"modelViewMatrix",Y.modelViewMatrix),De.setValue(D,"normalMatrix",Y.normalMatrix),De.setValue(D,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let yi=te.uniformsGroups;for(let Mi=0,Ua=yi.length;Mi<Ua;Mi++){let ws=yi[Mi];V.update(ws,os),V.bind(ws,os)}}return os}function ui(b,Z){b.ambientLightColor.needsUpdate=Z,b.lightProbe.needsUpdate=Z,b.directionalLights.needsUpdate=Z,b.directionalLightShadows.needsUpdate=Z,b.pointLights.needsUpdate=Z,b.pointLightShadows.needsUpdate=Z,b.spotLights.needsUpdate=Z,b.spotLightShadows.needsUpdate=Z,b.rectAreaLights.needsUpdate=Z,b.hemisphereLights.needsUpdate=Z}function Oi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(b,Z,ie){st.get(b.texture).__webglTexture=Z,st.get(b.depthTexture).__webglTexture=ie;let te=st.get(b);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ie===void 0,te.__autoAllocateDepthBuffer||Ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,Z){let ie=st.get(b);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(b,Z=0,ie=0){J=b,H=Z,G=ie;let te=!0,Y=null,Be=!1,it=!1;if(b){let vt=st.get(b);if(vt.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(D.FRAMEBUFFER,null),te=!1;else if(vt.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(vt.__hasExternalTextures)R.rebindTextures(b,st.get(b.texture).__webglTexture,st.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let bt=b.depthTexture;if(vt.__boundDepthTexture!==bt){if(bt!==null&&st.has(bt)&&(b.width!==bt.image.width||b.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}let At=b.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(it=!0);let Dt=st.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Dt[Z])?Y=Dt[Z][ie]:Y=Dt[Z],Be=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?Y=st.get(b).__webglMultisampledFramebuffer:Array.isArray(Dt)?Y=Dt[ie]:Y=Dt,C.copy(b.viewport),ge.copy(b.scissor),re=b.scissorTest}else C.copy(gt).multiplyScalar(se).floor(),ge.copy(jt).multiplyScalar(se).floor(),re=Rn;if(ke.bindFramebuffer(D.FRAMEBUFFER,Y)&&te&&ke.drawBuffers(b,Y),ke.viewport(C),ke.scissor(ge),ke.setScissorTest(re),Be){let vt=st.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt.__webglTexture,ie)}else if(it){let vt=st.get(b.texture),At=Z||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,ie||0,At)}L=-1},this.readRenderTargetPixels=function(b,Z,ie,te,Y,Be,it){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=st.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&it!==void 0&&(rt=rt[it]),rt){ke.bindFramebuffer(D.FRAMEBUFFER,rt);try{let vt=b.texture,At=vt.format,Dt=vt.type;if(!Ye.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=b.width-te&&ie>=0&&ie<=b.height-Y&&D.readPixels(Z,ie,te,Y,rn.convert(At),rn.convert(Dt),Be)}finally{let vt=J!==null?st.get(J).__webglFramebuffer:null;ke.bindFramebuffer(D.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(b,Z,ie,te,Y,Be,it){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=st.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&it!==void 0&&(rt=rt[it]),rt){let vt=b.texture,At=vt.format,Dt=vt.type;if(!Ye.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=b.width-te&&ie>=0&&ie<=b.height-Y){ke.bindFramebuffer(D.FRAMEBUFFER,rt);let bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.bufferData(D.PIXEL_PACK_BUFFER,Be.byteLength,D.STREAM_READ),D.readPixels(Z,ie,te,Y,rn.convert(At),rn.convert(Dt),0);let fn=J!==null?st.get(J).__webglFramebuffer:null;ke.bindFramebuffer(D.FRAMEBUFFER,fn);let Pn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await N0(D,Pn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Be),D.deleteBuffer(bt),D.deleteSync(Pn),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,Z=null,ie=0){b.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1]);let te=Math.pow(2,-ie),Y=Math.floor(b.image.width*te),Be=Math.floor(b.image.height*te),it=Z!==null?Z.x:0,rt=Z!==null?Z.y:0;R.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,ie,0,0,it,rt,Y,Be),ke.unbindTexture()};let $r=D.createFramebuffer(),Da=D.createFramebuffer();this.copyTextureToTexture=function(b,Z,ie=null,te=null,Y=0,Be=null){b.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,b=arguments[1],Z=arguments[2],Be=arguments[3]||0,ie=null),Be===null&&(Y!==0?(Ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=Y,Y=0):Be=0);let it,rt,vt,At,Dt,bt,fn,Pn,hi,jn=b.isCompressedTexture?b.mipmaps[Be]:b.image;if(ie!==null)it=ie.max.x-ie.min.x,rt=ie.max.y-ie.min.y,vt=ie.isBox3?ie.max.z-ie.min.z:1,At=ie.min.x,Dt=ie.min.y,bt=ie.isBox3?ie.min.z:0;else{let $i=Math.pow(2,-Y);it=Math.floor(jn.width*$i),rt=Math.floor(jn.height*$i),b.isDataArrayTexture?vt=jn.depth:b.isData3DTexture?vt=Math.floor(jn.depth*$i):vt=1,At=0,Dt=0,bt=0}te!==null?(fn=te.x,Pn=te.y,hi=te.z):(fn=0,Pn=0,hi=0);let xn=rn.convert(Z.format),Ct=rn.convert(Z.type),Nn;Z.isData3DTexture?(R.setTexture3D(Z,0),Nn=D.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(R.setTexture2DArray(Z,0),Nn=D.TEXTURE_2D_ARRAY):(R.setTexture2D(Z,0),Nn=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment);let _n=D.getParameter(D.UNPACK_ROW_LENGTH),os=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Js=D.getParameter(D.UNPACK_SKIP_PIXELS),Ci=D.getParameter(D.UNPACK_SKIP_ROWS),ei=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,jn.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,jn.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,At),D.pixelStorei(D.UNPACK_SKIP_ROWS,Dt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,bt);let De=b.isDataArrayTexture||b.isData3DTexture,Zn=Z.isDataArrayTexture||Z.isData3DTexture;if(b.isDepthTexture){let $i=st.get(b),yi=st.get(Z),Mi=st.get($i.__renderTarget),Ua=st.get(yi.__renderTarget);ke.bindFramebuffer(D.READ_FRAMEBUFFER,Mi.__webglFramebuffer),ke.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ua.__webglFramebuffer);for(let ws=0;ws<vt;ws++)De&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(b).__webglTexture,Y,bt+ws),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(Z).__webglTexture,Be,hi+ws)),D.blitFramebuffer(At,Dt,it,rt,fn,Pn,it,rt,D.DEPTH_BUFFER_BIT,D.NEAREST);ke.bindFramebuffer(D.READ_FRAMEBUFFER,null),ke.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||st.has(b)){let $i=st.get(b),yi=st.get(Z);ke.bindFramebuffer(D.READ_FRAMEBUFFER,$r),ke.bindFramebuffer(D.DRAW_FRAMEBUFFER,Da);for(let Mi=0;Mi<vt;Mi++)De?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$i.__webglTexture,Y,bt+Mi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$i.__webglTexture,Y),Zn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yi.__webglTexture,Be,hi+Mi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yi.__webglTexture,Be),Y!==0?D.blitFramebuffer(At,Dt,it,rt,fn,Pn,it,rt,D.COLOR_BUFFER_BIT,D.NEAREST):Zn?D.copyTexSubImage3D(Nn,Be,fn,Pn,hi+Mi,At,Dt,it,rt):D.copyTexSubImage2D(Nn,Be,fn,Pn,At,Dt,it,rt);ke.bindFramebuffer(D.READ_FRAMEBUFFER,null),ke.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Zn?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Nn,Be,fn,Pn,hi,it,rt,vt,xn,Ct,jn.data):Z.isCompressedArrayTexture?D.compressedTexSubImage3D(Nn,Be,fn,Pn,hi,it,rt,vt,xn,jn.data):D.texSubImage3D(Nn,Be,fn,Pn,hi,it,rt,vt,xn,Ct,jn):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Be,fn,Pn,it,rt,xn,Ct,jn.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Be,fn,Pn,jn.width,jn.height,xn,jn.data):D.texSubImage2D(D.TEXTURE_2D,Be,fn,Pn,it,rt,xn,Ct,jn);D.pixelStorei(D.UNPACK_ROW_LENGTH,_n),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,os),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Js),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ci),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ei),Be===0&&Z.generateMipmaps&&D.generateMipmap(Nn),ke.unbindTexture()},this.copyTextureToTexture3D=function(b,Z,ie=null,te=null,Y=0){return b.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,te=arguments[1]||null,b=arguments[2],Z=arguments[3],Y=arguments[4]||0),Ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,Z,ie,te,Y)},this.initRenderTarget=function(b){st.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),ke.unbindTexture()},this.resetState=function(){H=0,G=0,J=null,ke.reset(),On.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}};var Oh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ps=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},nb=new Mo(-1,1,1,-1,0,1),fp=class extends qn{constructor(){super(),this.setAttribute("position",new Jn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jn([0,2,0,0,2,0],2))}},ib=new fp,Kr=class{constructor(e){this._mesh=new Dn(ib,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Co=class extends ps{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vr.clone(e.uniforms),this.material=new ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Kr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var $l=class extends ps{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zh=class extends ps{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var kh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ze);this._width=n.width,this._height=n.height,t=new xi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Co(Oh),this.copyPass.material.blending=Ds,this.clock=new ba}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}$l!==void 0&&(a instanceof $l?n=!0:a instanceof zh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hh=class extends ps{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new tn}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var xg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Po=class i extends ps{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new tn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xi(r,a,{type:Zi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let p=new xi(r,a,{type:Zi});p.texture.name="UnrealBloomPass.h"+m,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new xi(r,a,{type:Zi});f.texture.name="UnrealBloomPass.v"+m,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=xg;this.highPassUniforms=vr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ln({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new ze(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Oh;this.copyUniforms=vr.clone(h.uniforms),this.blendMaterial=new ln({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Xr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new tn,this.oldClearAlpha=1,this.basic=new _a,this.fsQuad=new Kr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ln({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Po.BlurDirectionX=new ze(1,0);Po.BlurDirectionY=new ze(0,1);var _g={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Vh=class extends ps{constructor(){super();let e=_g;this.uniforms=vr.clone(e.uniforms),this.material=new Bl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Kr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},En.getTransfer(this._outputColorSpace)===Fn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ku?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=X,h=(c,d,v)=>new u(c,d,v),m=Math.PI*2,p=(c,d,v)=>Math.min(v,Math.max(d,c)),f=(c,d,v)=>{let _=p((v-c)/(d-c),0,1);return _*_*(3-2*_)},y=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),S=()=>{let c=0;for(let d=0;d<4;d++)c+=y();return(c-2)*.87},x=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new tn().setRGB(c[0],c[1],c[2],Fi));function g(c,d){c=p(c,0,1)*6;let v=Math.min(5,Math.floor(c));return(d||new tn).copy(x[v]).lerp(x[v+1],c-v)}let B=new tn(1,.97,.92),I=c=>1.47+.15*c,T=1.05,q={x:0,z:.34};function H(c){let d=[];for(let v=0;v<3;v++){let _=c+v*m/3;d.push([q.x+T*Math.cos(_),q.z+T*Math.sin(_)])}return d}function G(c,d,v,_,A,k){let W=-(c*v+d*_),O=A/k,j=1-O*O*(1-W*W);if(j<0)return null;let ee=O*W-Math.sqrt(j);return[O*c+ee*v,O*d+ee*_]}function J(c,d){let v=H(c),_=-50,A=0,k=1,W=0,O=!1,j=[];for(let ee=0;ee<6;ee++){let ne=null;for(let de=0;de<3;de++){let fe=v[de],Me=v[(de+1)%3],Ne=Me[0]-fe[0],at=Me[1]-fe[1],Tt=k*at-W*Ne;if(Math.abs(Tt)<1e-9)continue;let ot=((fe[0]-_)*at-(fe[1]-A)*Ne)/Tt,qt=((fe[0]-_)*W-(fe[1]-A)*k)/Tt;if(ot>1e-6&&qt>=0&&qt<=1&&(!ne||ot<ne.t)){let ht=at,Pt=-Ne,It=Math.hypot(ht,Pt);ht/=It,Pt/=It;let Sn=(fe[0]+Me[0])/2-q.x,In=(fe[1]+Me[1])/2-q.z;ht*Sn+Pt*In<0&&(ht=-ht,Pt=-Pt),ne={t:ot,nx:ht,nz:Pt,s:qt,k:de}}}if(!ne)return null;if(_+=k*ne.t,A+=W*ne.t,j.push([_,A,ne.s,ne.k]),O){let de=G(k,W,-ne.nx,-ne.nz,d,1);if(de)return{ein:j[0],aus:[_,A],d:de};let fe=k*ne.nx+W*ne.nz;k-=2*fe*ne.nx,W-=2*fe*ne.nz}else{let de=G(k,W,ne.nx,ne.nz,1,d);if(!de)return null;k=de[0],W=de[1],O=!0}}return null}let L=0,w=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let d=J(c,I(.5));if(!d)continue;let v=Math.atan2(d.d[1],d.d[0]);v>.2&&v<w&&d.ein[2]>.3&&d.ein[2]<.7&&(w=v,L=c)}let C={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ge=c=>p((c-C.geburt[0])/(C.geburt[1]-C.geburt[0]),0,1),re=C.bruch,ce=C.ideen[1]+8e-4,ye={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},K=7,Fe=l?.4:.25,se=-22,qe=[28,45],Xe=60,gt=-18.5,jt=-4.6,Rn=-8.6,ve=3.6,He=1.1,St=c=>ve*(1-.93*f(Rn,jt,c)),Ie=se+.8,mt=gt-.75,wt=mt+.3,zt=2.6,Wt=8,be=1.26,Le=l?1.4:1.9,D=.55,Et=wt+zt+2.45,Ce=c=>Et+c*be,Ye=8.6,ke=1,kt=.35,st=1.5,R=9.4,M=1,Q=R+(K-1)*M,pe=c=>Ye+(c-3)*ke,Ee=c=>st*(c-3)*(c-3)/9,me=c=>2*st*(c-3)/(9*ke),Mt=c=>R+c*M,Ve=Math.ceil(Xe/Fe)+1,pt=Math.ceil((Q+2)/Fe)+1,pn=c=>c/(K-1),Te=[];for(let c=0;c<K;c++)Te.push(J(L,I(pn(c))));let Je=Te[0].ein[0],Ke=[{s:qe[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:qe[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ke.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let Ft=new Float32Array(K),ct=l?Q+1.05:Q+.15;function yn(c,d,v){let _=Ke[c];return d!==_.leit?0:c===Ke.length-1?1-f(_.unten_s+.6,_.unten_s+3,v):1}let rn=h(),On=h(),V=[0,0,0,0];function Qe(c,d,v){let _=d.d[1]/d.d[0],A=d.aus[1],k=d.aus[0],W=pe(c),O=Mt(c),j=2*(k+(W-A)/_)-O,ee=Math.max(O-j,.5),ne=p((v-j)/ee,0,1);return v<=j?(V[0]=A+_*(v-k),V[1]=_):v>=O?(V[0]=W,V[1]=0):(V[0]=A+_*(j-k)+_*(v-j-ee*ne*ne*ne*(1-.5*ne)),V[1]=_*(1-ne*ne*(3-2*ne))),V[2]=ne,V[3]=Ee(c)*f(j,O+1.5,v),V}function he(c,d,v,_,A){let k=v[c],W=f(1.5,6,d),O=(k.aus[0]+k.d[0]*d)*(1-W)+d*W,j=Qe(c,k,O),ee=j[0],ne=j[1],de=j[2],fe=j[3],Me=c===3?0:fe/Ee(c);_.set(ee,-O,fe),A.set(1,ne,me(c)*Me+.42*Math.sin(Math.PI*de)).normalize();let Ne=c<K-1?c+1:c-1;j=Qe(Ne,v[Ne],O);let at=Math.max(.012,Math.hypot(j[0]-ee,j[3]-fe)/Math.sqrt(1+ne*ne)*.52),Tt=Math.min(at,kt)*(1+(c===Ke[0].leit?.78:.55)*Ft[c]*f(R-1.2,R-.2,d)),ot=1-f(.8,1.15,at/kt);for(let Pt=0;Pt<Ke.length;Pt++){let It=Ke[Pt],Sn=Pt===Ke.length-1;if(d<It.oben_s-7||!Sn&&d>It.unten_s+6.4)continue;let In=f(It.oben_s-7,It.oben_s-.8,d)*(Sn?1:1-f(It.unten_s+.8,It.unten_s+6.4,d)),$e=0,Jt=0;for(let Ae=0;Ae<K;Ae++){let Vt=1+1.4*yn(Pt,Ae,d);$e+=Vt,Ae<c&&(Jt+=Vt)}let cn=1+1.4*yn(Pt,c,d);rn.set(Ye+((Jt+cn/2)/$e-.5)*It.b,-d,-.06),_.lerp(rn,In),On.set(1,0,0),A.lerp(On,In).normalize(),Tt+=(cn/$e*It.b/2*1.02-Tt)*In,ot=Math.max(ot,In)}let qt=Ke[1].unten_s+.8,ht=p((d-qt)/(Xe-.15-qt),0,1);return ht>0&&(_.x+=(Ye-_.x)*ht,_.z*=1-ht,Tt=Math.max(.012,Tt*(1-ht)*(1+1.8*ht))),[Tt,ot]}let _e=new Float32Array(Ve*K*4),je=new Float32Array(Ve*K*4),et=h(),$t=h(),Gn=Te;function mi(c,d){Gn=c;for(let v=0;v<K;v++)for(let _=0;_<d;_++){let A=he(v,_*Fe,c,et,$t),k=(v*Ve+_)*4;_e[k]=et.x,_e[k+1]=et.y,_e[k+2]=et.z,_e[k+3]=A[0],je[k]=$t.x,je[k+1]=$t.y,je[k+2]=$t.z,je[k+3]=A[1]}}mi(Te,Ve);function Cn(c){let d=new vo(c,Ve,K,ss,Ms);return d.minFilter=d.magFilter=Xi,d.needsUpdate=!0,d}let Ki=Cn(_e),rs=Cn(je),Io=!1;function Jl(c,d){let[v,_]=Ke,A=1-Math.exp(-d*7),k=[f(ct,ct+.6,c)*(1-f(v.unten_s+2,v.unten_s+4,c)),f(v.unten_s+5.15,v.unten_s+5.75,c)*(1-f(_.unten_s+2,_.unten_s+4,c))],W=!1;[v.leit,_.leit].forEach((O,j)=>{let ee=Ft[O]+(k[j]-Ft[O])*A;Math.abs(k[j]-ee)<.002&&(ee=k[j]),ee!==Ft[O]&&(Ft[O]=ee,W=!0)}),ut.uLeitA.value=Ft[v.leit],ut.uLeitB.value=Ft[_.leit],(W||!Io)&&(Io=!0,mi(Gn,Ve),Ki.needsUpdate=!0,rs.needsUpdate=!0)}let Qn=new Nh({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),La=window.devicePixelRatio||1,Ql=Math.min(La,l?1.5:2),jl=Math.min(La,l?1:1.25),as=(function(){let c=[Ql];[1.5,1.25,1].forEach(_=>{_<c[c.length-1]-.01&&_>=jl-.01&&c.push(_)});let d=c.map(_=>({pr:_,schein:1,menge:1})),v=c[c.length-1];return d.push({pr:v,schein:.62,menge:1},{pr:v,schein:.62,menge:.55}),d})(),$s=1;Qn.setPixelRatio(as[0].pr),Qn.setClearColor(0,1);let zn=new Sl,Ht=new qi(45,1,.05,300),ut={uFront:{value:se},uZeit:{value:0},uMaus:{value:new ze(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:x},tC:{value:Ki},tB:{value:rs},uWelle0:{value:new Bn(0,0,0,-99)},uWelle1:{value:new Bn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Bn(0,22,0,0)},uStrahlL:{value:new Bn(0,0,0,0)},uRingL:{value:new Bn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Ss=(c,d)=>{let v={};return c.forEach(_=>{v[_]=ut[_]}),Object.assign(v,d||{})},ui={blending:Xr,depthWrite:!1,depthTest:!1,transparent:!0},Oi=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,$r=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Da=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,b=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Z=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${Ve}.0; const float NB = ${K}.0; const float DS = ${Fe.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ke[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ke[1].leit}.0))) * uLeitB) * smoothstep(${(R-1.2).toFixed(2)}, ${(R-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(R-1.2).toFixed(2)}, ${(R-.2).toFixed(2)}, s); }`;(function(){let c=K*Ve*2,d=new Float32Array(c),v=new Float32Array(c),_=new Float32Array(c),A=[];for(let ht=0,Pt=0;ht<K;ht++)for(let It=0;It<Ve;It++)for(let Sn=0;Sn<2;Sn++,Pt++)d[Pt]=It*Fe,v[Pt]=Sn?1:-1,_[Pt]=ht;for(let ht=0;ht<K;ht++)for(let Pt=0;Pt<Ve-1;Pt++){let It=(ht*Ve+Pt)*2;A.push(It,It+1,It+2,It+1,It+3,It+2)}let k=new qn;k.setAttribute("position",new Ot(new Float32Array(c*3),3)),k.setAttribute("aS",new Ot(d,1)),k.setAttribute("aU",new Ot(v,1)),k.setAttribute("aI",new Ot(_,1)),k.setIndex(A);let W=new Dn(k,new ln(Object.assign({side:Ti,uniforms:Ss(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Oi+$r+Z+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Oi+`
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
          gl_FragColor = vec4(c, 1.0); }`},ui)));W.frustumCulled=!1,W.renderOrder=3,zn.add(W),ut.bandHell=W.material.uniforms.uHell;let O=l?900:2600,j=O*2,ee=new Float32Array(j),ne=new Float32Array(j),de=new Float32Array(j),fe=new Float32Array(j),Me=new Float32Array(j),Ne=new Float32Array(j);for(let ht=0;ht<O;ht++){let Pt=Math.floor(y()*K),It=y()*Xe,Sn=(y()*2-1)*.95,In=1.6+y()*3.4,$e=y()*100;for(let Jt=0;Jt<2;Jt++){let cn=ht*2+Jt;ee[cn]=Pt,ne[cn]=It,de[cn]=Sn,fe[cn]=In,Me[cn]=$e,Ne[cn]=Jt}}let at=new qn;at.setAttribute("position",new Ot(new Float32Array(j*3),3)),[["aI",ee],["aS0",ne],["aU",de],["aV",fe],["aK",Me],["aEnde",Ne]].forEach(ht=>at.setAttribute(ht[0],new Ot(ht[1],1)));let Tt=ht=>new ln(Object.assign({uniforms:Ss(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Oi+$r+Z+Da+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Xe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${ht?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:ht?b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},ui)),ot=new pr(at,Tt(!1)),qt=new Gr(at,Tt(!0));ot.frustumCulled=qt.frustumCulled=!1,ot.renderOrder=qt.renderOrder=4,zn.add(ot,qt),ut.flussGroesse=qt.material.uniforms.uGroesse})();let ie=(function(){let c=l?240:420,d=c*2,v=new Float32Array(d),_=new Float32Array(d),A=[],k=wt-.3,W=Je+.02;for(let ne=0;ne<c;ne++)for(let de=0;de<2;de++)v[ne*2+de]=k+(W-k)*ne/(c-1),_[ne*2+de]=de?1:-1;for(let ne=0;ne<c-1;ne++){let de=ne*2;A.push(de,de+1,de+2,de+1,de+3,de+2)}let O=new qn;O.setAttribute("position",new Ot(new Float32Array(d*3),3)),O.setAttribute("aS",new Ot(v,1)),O.setAttribute("aSeite",new Ot(_,1)),O.setIndex(A);let j=[];for(let ne=0;ne<Wt;ne++)j.push(new Bn(99,0,99,0));let ee=new Dn(O,new ln(Object.assign({side:Ti,uniforms:Ss(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:j}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Oi+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Wt}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Wt}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(wt-.06).toFixed(3)}, ${(wt+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},ui)));return ee.frustumCulled=!1,ee.renderOrder=6,ee.visible=!1,zn.add(ee),ee})(),te=.46,Y=h(1,0,0),Be=h(0,Math.sin(te),-Math.cos(te)),it=h(0,Math.cos(te),Math.sin(te)),rt=l?.7:1.02,vt=.085,At=new Dn(new is(2*rt+1.8,2*rt+1.8),new ln(Object.assign({side:Ti,uniforms:{uZeit:ut.uZeit,uR:{value:rt},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:rt+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Oi+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},ui)));At.rotation.x=-Math.PI/2+te,At.renderOrder=5,At.frustumCulled=!1,At.visible=!1,zn.add(At);let Dt=new Dn(new is(1,1),new ln(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ui)));Dt.renderOrder=11,Dt.frustumCulled=!1,Dt.visible=!1,zn.add(Dt);let bt=new Dn(new is(16,16),new ln(Object.assign({side:Ti,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},ui)));bt.rotation.x=-Math.PI/2+te,bt.renderOrder=8,bt.frustumCulled=!1,bt.visible=!1,zn.add(bt);let fn=ye.linie.map((c,d)=>({text:c,j:d,seite:d%2?-1:1,p:[h(),h(),h(),h()],z:new Bn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Pn=(function(){let c=l?56:90,d=Wt*c*2,v=new Float32Array(d),_=new Float32Array(d),A=new Float32Array(d),k=[];for(let ee=0,ne=0;ee<Wt;ee++)for(let de=0;de<c;de++)for(let fe=0;fe<2;fe++,ne++)v[ne]=ee,_[ne]=de/(c-1),A[ne]=fe?1:-1;for(let ee=0;ee<Wt;ee++)for(let ne=0;ne<c-1;ne++){let de=(ee*c+ne)*2;k.push(de,de+1,de+2,de+1,de+3,de+2)}let W=new qn;W.setAttribute("position",new Ot(new Float32Array(d*3),3)),W.setAttribute("aJ",new Ot(v,1)),W.setAttribute("aT",new Ot(_,1)),W.setAttribute("aSeite",new Ot(A,1)),W.setIndex(k);let O=ee=>fn.map(ne=>ne.p[ee]),j=new Dn(W,new ln(Object.assign({side:Ti,uniforms:Ss(["uFront","uZeit"],{uP0:{value:O(0)},uP1:{value:O(1)},uP2:{value:O(2)},uP3:{value:O(3)},uZ:{value:fn.map(ee=>ee.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${Wt}]; uniform vec3 uP1[${Wt}]; uniform vec3 uP2[${Wt}]; uniform vec3 uP3[${Wt}]; uniform vec4 uZ[${Wt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Oi+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},ui)));return j.frustumCulled=!1,j.renderOrder=6,j.visible=!1,zn.add(j),j})();function hi(c,d,v){let _=1-d,[A,k,W,O]=c.p;return v.set(_*_*_*A.x+3*_*_*d*k.x+3*_*d*d*W.x+d*d*d*O.x,_*_*_*A.y+3*_*_*d*k.y+3*_*d*d*W.y+d*d*d*O.y,_*_*_*A.z+3*_*_*d*k.z+3*_*d*d*W.z+d*d*d*O.z)}function jn(c){fn.forEach(function(d,v){let _=Ce(v),A=(c?.98:1.5)+(c?.1:.2)*(v*7%3)/2,k=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][v]*(c?.45:1),W=(c?1.75:2.05)+.14*(v*5%3),[O,j,ee,ne]=d.p;ne.set(0,-(_-D),0),O.set(d.seite*A,ne.y+W,k),j.set(O.x*.42,O.y-.22,O.z*.42),ee.copy(ne),ee.y+=.95})}let xn=Wh();xn.visible=!1;let Ct=l?8:16,Nn=14,_n=(function(){let c=Ct*(Nn+1)*2,d=new Float32Array(c*3),v=new Float32Array(c*3),_=new Float32Array(c),A=new Float32Array(c),k=new Float32Array(c),W=new Float32Array(c),O=[];for(let de=0;de<Ct;de++)for(let fe=0;fe<=Nn;fe++)for(let Me=0;Me<2;Me++){let Ne=(de*(Nn+1)+fe)*2+Me;_[Ne]=Me?1:-1,A[Ne]=fe/Nn}for(let de=0;de<Ct;de++)for(let fe=0;fe<Nn;fe++){let Me=(de*(Nn+1)+fe)*2;O.push(Me,Me+1,Me+2,Me+1,Me+3,Me+2)}let j=new qn;j.setAttribute("position",new Ot(d,3).setUsage(bs)),j.setAttribute("aTan",new Ot(v,3).setUsage(bs)),j.setAttribute("aSeite",new Ot(_,1)),j.setAttribute("aK",new Ot(A,1)),j.setAttribute("aA",new Ot(k,1).setUsage(bs)),j.setAttribute("aB",new Ot(W,1).setUsage(bs)),j.setIndex(O);let ee=new Dn(j,new ln(Object.assign({side:Ti,uniforms:Ss(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},ui)));ee.frustumCulled=!1,ee.renderOrder=7,ee.visible=!1,zn.add(ee);let ne=[];for(let de=Ct-1;de>=0;de--)ne.push(de);return{m:ee,g:j,pos:d,tan:v,aa:k,bb:W,frei:ne}})();function os(){return _n.frei.length?_n.frei.pop():-1}function Js(c){c.schweif>=0&&(_n.frei.push(c.schweif),c.schweif=-1)}let Ci=[-1,-.9,1.5,1.6],ei=l?88:156,De=[],Zn=new qn,$i=new Float32Array(ei*6),yi=new Float32Array(ei*2),Mi=new Float32Array(ei*2),Ua=new Float32Array(ei*2),ws=new Float32Array(ei*2);(function(){let c=ye.ideen,d=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],v=[.24,.36,.48,.9],_=0,A=0;for(let W=0;W<ei;W++){let O=(W+y()*.8)/ei,j=!1,ee=O<.55?.26+.58*O/.55:.84+.145*(O-.55)/.45,ne,de,fe;if(j)ne=d[W][0],de=d[W][1],fe=d[W][2];else{let Jt=y()*m,cn=(.55+.45*y())*(.85+.75*ee);ne=Math.cos(Jt)*cn*(l?1:1.3),de=Math.sin(Jt)*cn*(l?1.5:1),de<.12&&(de=.12+(.12-de)*.7),fe=S()*1}let Me=ee-.25*y()*y(),Ne=y()*m,at=Math.acos(y()*2-1),Tt=(l?1.3:1.75)+Math.pow(y(),.8)*(l?1.25:2.15),ot=h(Math.sin(at)*Math.cos(Ne)*Tt*(l?.85:1.25),Math.cos(at)*Tt,Math.sin(at)*Math.sin(Ne)*Tt);ot.y<0?ot.y*=.4:l&&(ot.y*=1.4);let qt="",ht=ee>.84?.1+.04*y():.14+.04*y(),Pt=y()*100,It=y(),Sn=Math.pow(y(),2.6),In=.62+.45*It+1*Sn,$e=.42+1.9*Sn;De.push({g:ee,auf:Math.max(0,ee-Me),reise:ht,ab:h(ne,de,fe),heim:h(),weit:ot,k:Pt,gr:In,hell:$e,text:qt,versteckt:!j,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Ua[W*2+1]=1}De.forEach(function(W){let O=W.k*.6180339%1;W.geb=p(Math.min(.74*O,.06+1.5*(W.g-W.reise)-.1),0,.74)}),Zn.setAttribute("position",new Ot($i,3).setUsage(bs)),Zn.setAttribute("aA",new Ot(yi,1).setUsage(bs)),Zn.setAttribute("aG",new Ot(Mi,1)),Zn.setAttribute("aEnde",new Ot(Ua,1)),Zn.setAttribute("aS",new Ot(ws,1).setUsage(bs));for(let W=0;W<ei;W++)Mi[W*2]=Mi[W*2+1]=De[W].gr;let k=new Float32Array(ei*2);for(let W=0;W<ei;W++)k[W*2]=k[W*2+1]=De[W].k;Zn.setAttribute("aK",new Ot(k,1))})();let Gh=(function(){let c=_=>new ln(Object.assign({uniforms:Ss(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Oi+$r+Da+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${_?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${_?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:_?b+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},ui)),d=new Gr(Zn,c(!0)),v=new pr(Zn,c(!1));return d.frustumCulled=v.frustumCulled=!1,d.renderOrder=v.renderOrder=7,zn.add(d,v),ut.ideenGroesse=d.material.uniforms.uGroesse,{punkte:d,striche:v}})(),Fa=(function(){let c=l?3200:8200,d=new Float32Array(c*3),v=new Float32Array(c),_=new Float32Array(c),A=new Float32Array(c);for(let ne=0;ne<c;ne++){let de=se-12+y()*(Xe-se+26),fe=de<3,Me=(fe?5.2:5)+Math.pow(y(),.65)*17,Ne=y()*m;fe&&Math.sin(Ne)*Me>1.2&&(Ne=-Ne),d.set([Math.cos(Ne)*Me+Ye*f(1,9,de),-de,Math.sin(Ne)*Me],ne*3),v[ne]=y()*100,_[ne]=(.2+y()*.42)*(1+1.6*f(0,Xe,de)),A[ne]=de<0?0:f(0,20,de)*(y()<.55?1:0)}let k=new qn;k.setAttribute("position",new Ot(d,3)),k.setAttribute("aK",new Ot(v,1)),k.setAttribute("aH",new Ot(_,1)),k.setAttribute("aF",new Ot(A,1));let W={value:1},O=()=>{let ne=new Gr(k,new ln(Object.assign({uniforms:Ss(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:W,uDa:{value:1}}),vertexShader:Oi+$r+Da+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ui)));return ne.frustumCulled=!1,ne.renderOrder=1,zn.add(ne),ne},j=O(),ee=O();return ee.visible=!1,ut.leereGroesse=W,{a:j,b:ee}})(),Lo=(function(){let c=l?1300:3400,d=l?8:20,v=l?260:620,_=c+d+v,A=new Float32Array(_*3),k=new Float32Array(_),W=new Float32Array(_),O=new Float32Array(_);for(let Me=0;Me<c;Me++){let Ne=y()<.2,at=Ne?se-5+y()*(wt+5-se+5):se-3+y()*(Je+.5-se+3),Tt=Ne?3.8+y()*5.4:.3+3.3*y(),ot=y()*m,qt=Math.cos(ot)*Tt,ht=Math.sin(ot)*Tt;ht>.8&&Math.abs(qt)<2.4&&(ht=-ht),A.set([qt,-at,ht],Me*3),k[Me]=y()*100,W[Me]=.35+.9*Math.pow(y(),2.2)}{let Me=(at,Tt)=>{let ot=Math.sin(at*12.9898+Tt*78.233)*43758.5453;return ot-Math.floor(ot)},Ne=(Ie+mt)/2;for(let at=0;at<d;at++){let Tt=c+at,ot=Me(at,1)*2-1,qt=Me(at,2)*m,ht=Math.sqrt(1-ot*ot),Pt=4.3+1.2*Me(at,3),It=ht*Math.cos(qt),Sn=ht*Math.sin(qt)*.8,In=ot;In>.55&&(In=-In),A.set([It*Pt,-Ne+Sn*Pt,In*Pt],Tt*3),k[Tt]=Me(at,4)*100,W[Tt]=4+3*Me(at,5)}for(let at=0;at<v;at++){let Tt=c+d+at,ot=Me(at,6)*m,qt=(Me(at,7)<.7?.17:.5)*Math.sqrt(Me(at,8)),ht=wt+.2+Me(at,9)*(Je+.1-wt-.2);A.set([Math.cos(ot)*qt,-ht,Math.sin(ot)*qt],Tt*3),k[Tt]=Me(at,10)*100,W[Tt]=1,O[Tt]=1}}let j=new qn;j.setAttribute("position",new Ot(A,3)),j.setAttribute("aK",new Ot(k,1)),j.setAttribute("aH",new Ot(W,1)),j.setAttribute("aT",new Ot(O,1));let ee={value:1},ne=()=>{let Me=new Gr(j,new ln(Object.assign({uniforms:Ss(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ee,uHell:{value:1}}),vertexShader:Oi+$r+Da+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(te).toFixed(4)}, ${Math.sin(te).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ui)));return Me.frustumCulled=!1,Me.renderOrder=2,zn.add(Me),Me},de=ne(),fe=ne();return fe.visible=!1,ut.staubGroesse=ee,{a:de,b:fe}})(),Na=new Dn(new Nl(150,40,20),new ln({side:Bi,depthWrite:!1,depthTest:!1,blending:Xr,transparent:!0,uniforms:Ss(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Oi+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));Na.renderOrder=0,Na.frustumCulled=!1,zn.add(Na);function Wh(){let c=new Dn(new is(1,1),new ln(Object.assign({uniforms:{uZeit:ut.uZeit,uSp:ut.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new ze(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Oi+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ui)));return c.frustumCulled=!1,c.renderOrder=9,zn.add(c),c}function qh(c,d,v,_,A){let k=c.material.uniforms,W=2*(_*3.2+36);k.uKern.value=v,k.uHof.value=_,k.uPx.value=W,c.position.copy(d),c.scale.setScalar(W*A)}let Ba=Wh(),ec=Wh(),dp=h(Ye,-Xe,0),xr=1,Oa=new Xs;Oa.position.set(q.z,-q.x,0);let za=H(L).map(c=>new ze(c[1]-q.z,-(c[0]-q.x))),pp=(function(){let c=new _o(za),d=new Fl(c,{depth:2*xr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return d.translate(0,0,-xr+.07),d.computeVertexNormals(),d})(),mp=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Xh=new xi(4,4,{type:Zi,depthBuffer:!1}),Jr=new ln({transparent:!0,depthWrite:!1,depthTest:!1,side:Ls,uniforms:{tHinter:{value:Xh.texture},uAufl:{value:new ze(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new X},uZeit:ut.uZeit,uSp:ut.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Oi+mp+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),gp=new ln(Object.assign({side:Bi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:mp+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},ui)),Do=new Dn(pp,Jr),Zh=new Dn(pp,gp);Do.renderOrder=12,Zh.renderOrder=8;let Uo=(function(){let c=[],d=[],v=[];for(let O=0;O<3;O++){let j=za[O],ee=za[(O+1)%3];v.push([j.x,j.y,xr,ee.x,ee.y,xr])}for(let O=0;O<3;O++){let j=za[O];v.push([j.x,j.y,xr,j.x,j.y,-xr])}for(let O=0;O<3;O++){let j=za[O],ee=za[(O+1)%3];v.push([j.x,j.y,-xr,ee.x,ee.y,-xr])}let _=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],A=[.18,.36,.54,.7,.7,.7,.82,.91,1];v.forEach((O,j)=>{let ee=j<3?_[j]:j<6?.54:[.7,.8,.9][j-6],ne=j<3?A[j]:j<6?.7:[.8,.9,1][j-6];c.push(...O),d.push(ee,ne)});let k=new qn;k.setAttribute("position",new Jn(c,3)),k.setAttribute("aL",new Jn(d,1));let W=new pr(k,new ln(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},ui)));return W.renderOrder=13,W})();Oa.add(Zh,Do,Uo),zn.add(Oa);let ka=new qn,Yh=new Float32Array((K+1)*2*3),Kh=new Float32Array((K+1)*2*3),$h=new Float32Array((K+1)*2),tc=new tn;{let c=[];for(let d=0;d<K;d++){let v=d*2;c.push(v,v+1,v+2,v+1,v+3,v+2)}ka.setIndex(c);for(let d=0;d<=K;d++)g((d-.5)/(K-1),tc).lerp(B,.35),Kh.set([1,.97,.92],d*6),Kh.set([tc.r,tc.g,tc.b],d*6+3),$h[d*2]=0,$h[d*2+1]=1}ka.setAttribute("position",new Ot(Yh,3).setUsage(bs)),ka.setAttribute("color",new Ot(Kh,3)),ka.setAttribute("aD",new Ot($h,1));let Fo=new Dn(ka,new ln(Object.assign({side:Ti,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:ut.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},ui)));Fo.frustumCulled=!1,Fo.renderOrder=10,zn.add(Fo);function vp(c){for(let v=0;v<=K;v++){let _=c[Math.min(v,K-1)],A=c[Math.max(v-1,0)],k=(v/K-.5)*2*.07;Yh.set([_.ein[1]+k,-_.ein[0],0],v*6);let W=(_.aus[1]+A.aus[1])/2,O=-(_.aus[0]+A.aus[0])/2,j=v===0?_.aus[1]-(c[1].aus[1]-_.aus[1])*.5:v===K?A.aus[1]+(A.aus[1]-c[K-2].aus[1])*.5:W,ee=v===0?-_.aus[0]+(c[1].aus[0]-_.aus[0])*.5:v===K?-A.aus[0]-(A.aus[0]-c[K-2].aus[0])*.5:O;Yh.set([j,ee,0],v*6+3)}ka.attributes.position.needsUpdate=!0}vp(Te),Jr.uniforms.uEin.value.set(Te[0].ein[1],-Te[0].ein[0],0);let _r=h((Te[0].aus[1]+Te[K-1].aus[1])/2,-(Te[0].aus[0]+Te[K-1].aus[0])/2,0),Qs=new Dn(new is(15,15),new ln(Object.assign({uniforms:{uZeit:ut.uZeit,uSp:ut.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Oi+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},ui)));Qs.position.copy(_r),Qs.frustumCulled=!1,Qs.renderOrder=14,zn.add(Qs);let Us=new Dn(new is(56,56),new ln(Object.assign({side:Ti,uniforms:{uSp:ut.uSp,uZeit:ut.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Oi+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},ui)));Us.position.copy(_r),Us.frustumCulled=!1,Us.renderOrder=14,zn.add(Us);let xp=[Do,Qs,Us];function yg(c){let d=[];for(let v=0;v<K;v++)d.push(J(c,I(pn(v)))||Te[v]);mi(d,pt),Ki.needsUpdate=!0,rs.needsUpdate=!0,vp(d)}let Mg=new zl,nc=null;function bg(){return nc||(nc=new Promise(function(c){try{let d=navigator.userAgent,v=/^((?!chrome|android).)*safari/i.test(d),_=v?+(d.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||v&&_<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(A){let k=document.createElement("canvas");k.width=1,k.height=2;let W=k.getContext("2d");W.drawImage(A,0,0);let O=W.getImageData(0,0,1,1).data;c(O[2]>200&&O[0]<50)},function(){c(!1)})}catch{c(!1)}}),nc)}function ic(c,d){let v=new Ni;v.colorSpace=Fi,v.anisotropy=4;let _=function(){let W=function(){try{Qn.initTexture(v)}catch{}};window.requestIdleCallback?requestIdleCallback(W,{timeout:1500}):setTimeout(W,60)},A=function(){Mg.load(c,function(W){v.image=W.image,v.flipY=!0,v.needsUpdate=!0,_()})},k=function(){bg().then(function(W){if(!W){A();return}fetch(c).then(function(O){if(!O.ok)throw new Error(O.status);return O.blob()}).then(function(O){return createImageBitmap(O,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(O){v.image=O,v.flipY=!1,v.needsUpdate=!0,_()}).catch(A)})};return d>0?setTimeout(k,d):k(),v}let sc=new vo(new Uint8Array([6,7,10,255]),1,1);sc.needsUpdate=!0,Ke.forEach(function(c){let d=new Xs;d.position.set(Ye,-c.s,0),zn.add(d);let v=new Dn(new is(c.b,c.h),new ln({transparent:!0,depthWrite:!1,depthTest:!1,blending:Nu,blendSrc:Bu,blendDst:fo,uniforms:{uBild:{value:sc},uBild2:{value:sc},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:ut.uZeit,uSp:ut.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Oi+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));v.renderOrder=15,v.frustumCulled=!1;let _=new Dn(new is(c.b+5,c.h+5),new ln(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new ze(c.b/(c.b+5),c.h/(c.h+5))},uZeit:ut.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},ui)));_.position.z=-.08,_.renderOrder=2,_.frustumCulled=!1,d.add(_,v);let A=new Dn(Us.geometry,Us.material.clone());A.position.z=-.12,A.renderOrder=14,A.frustumCulled=!1,A.visible=!1,d.add(A),c.ring=A,c.moment=-99,c.gruppe=d,c.flaeche=v.material.uniforms,c.schein=_.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Jh=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),yr=[],rc=0,ac=0,Sg=ic(Jh[0]);Ke[0].flaeche.uBild.value=Sg;let wg=ic("/assets/img/ref-golf-film.webp");Ke[1].flaeche.uBild.value=wg;let Ji=null,No=null;function Eg(){Ji||(Ji=document.createElement("video"),Ji.muted=!0,Ji.loop=!0,Ji.playsInline=!0,Ji.setAttribute("playsinline",""),Ji.preload="auto",Ji.src="/assets/img/ref-golf-film.mp4",Ji.addEventListener("playing",function(){No||(No=new El(Ji),No.colorSpace=Fi,Ke[1].flaeche.uBild2.value=No)}))}let Tg=new xi(4,4,{type:Zi,samples:l?0:4}),Qr=new kh(Qn,Tg);Qr.addPass(new Hh(zn,Ht));let ls=new Po(new ze(256,256),.5,.6,.78);Qr.addPass(ls),(function(){let c=[1.36,2.45,3.53,4.6,5.7];ls.separableBlurMaterials.forEach(d=>d.dispose()),ls.separableBlurMaterials=c.map(function(d){let v=Math.ceil(d*3)+1,_=ls.getSeperableBlurMaterial(v),A=[];for(let k=0;k<v;k++)A.push(Math.exp(-.5*k*k/(d*d)));return _.uniforms.gaussianCoefficients.value=A,_}),ls.threshold=.6,ls.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=ls.compositeMaterial;ls.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new ze(1,1))};let d=(A,k)=>`bik(blurTexture${A}, vUv, uTexel[${k}])`,v=A=>`texture2D(blurTexture${A}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${v(1)} + bloomFactors[1] * ${l?v(2):d(2,1)} + bloomFactors[2] * ${d(3,2)}
        + bloomFactors[3] * ${d(4,3)} + bloomFactors[4] * ${d(5,4)}); }`,c.needsUpdate=!0;let _=ls.setSize.bind(ls);ls.setSize=function(A,k){_(Math.max(8,Math.round(A*$s)),Math.max(8,Math.round(k*$s))),ls.renderTargetsVertical.forEach((W,O)=>{c.uniforms.uTexel.value[O].set(1/W.width,1/W.height)})}})(),Qn.toneMapping=bo,Qn.toneMappingExposure=1,Qr.addPass(new Vh);let Qh=new Co({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Qr.addPass(Qh);function Ag(c){let d=c==="p",v=d?4:8,_=null,A,k,W,O,j,ee,ne,de,fe,Me,Ne,at=[],Tt=!1,ot=!1,qt=!1,ht=0,Pt=0;try{Tt=sessionStorage.getItem("lw-ton")==="aus"}catch{}let It=d?.8:.5,Sn=()=>Tt||qt?0:It*(1-.8*ht)*(1-.85*Pt),In=Ue=>440*Math.pow(2,(Ue-69)/12),$e=0,Jt=0,cn=0,Ae=0,Vt=0,Kt=0,dn=0,kn=0,nn=0;function un(Ue,Re){let Se=Math.floor(_.sampleRate*Ue),tt=_.createBuffer(2,Se,_.sampleRate);for(let Rt=0;Rt<2;Rt++){let _t=tt.getChannelData(Rt);for(let wn=0;wn<Se;wn++)_t[wn]=(Math.random()*2-1)*(Re?Math.pow(1-wn/Se,Re):1)}return tt}let gi={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},fi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Li=["F","C","Dm","Bb"],gs={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},ti=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],sa=60/76/4,Xt=0,Vs=0,Xn="Dm",ki=!0,Yn=0,As=0,rr=0,Ge=[],yt=[38,45,50,52,57,62,64,69],lt=[38,45,50,54,57,62,64,69],vn=[38,45,50,54,57,62,66,69],sn=[33,45,52,57,61,64,69,73],Vn=[vn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],sn],Nt=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],le=0,Bt=0,ni=0,bn=2.5,ii=-1,si=0,ri=0,Di=0,Ln=0,Ei=0,di=0,mn=d?gi.Dm.pad:yt;function Qt(){let Ue=window.AudioContext||window.webkitAudioContext;if(!Ue)return!1;_=(function(){try{return new Ue(l?{latencyHint:"playback"}:{})}catch{return new Ue}})(),A=_.createGain(),A.gain.value=0;let Re=_.createDynamicsCompressor();Re.threshold.value=-16,Re.ratio.value=4,Re.attack.value=.01,Re.release.value=.3,W=_.createAnalyser(),W.fftSize=1024,A.connect(Re),Re.connect(W),W.connect(_.destination),k=_.createConvolver(),k.buffer=un(4.2,2.4);let Se=_.createGain();Se.gain.value=.55,k.connect(Se),Se.connect(A),j=_.createBiquadFilter(),j.type="lowpass",j.frequency.value=220,j.Q.value=.4,j.connect(A),j.connect(k),O=_.createGain(),O.gain.value=1,O.connect(j),ee=_.createOscillator(),ee.frequency.value=5,ne=_.createGain(),ne.gain.value=0,ee.connect(ne),ne.connect(O.gain),ee.start();for(let _t=0;_t<v;_t++){let wn=_.createGain();wn.gain.value=0,wn.connect(O);let we=[-6,7].map(function(pi){let Un=_.createOscillator();return Un.type="sawtooth",Un.frequency.value=In(mn[_t]),Un.detune.value=pi+(_t-v/2)*1.3,Un.connect(wn),Un.start(),Un}),Zt=_.createOscillator(),Tn=_.createGain();Zt.frequency.value=.05+_t*.021,Tn.gain.value=.008,Zt.connect(Tn),Tn.connect(wn.gain),Zt.start(),at.push({g:wn,os:we})}Ne=un(2,0);let tt=_.createBufferSource();tt.buffer=Ne,tt.loop=!0,fe=_.createBiquadFilter(),fe.type="bandpass",fe.frequency.value=500,fe.Q.value=.7,de=_.createGain(),de.gain.value=0,tt.connect(fe),fe.connect(de),de.connect(A),de.connect(k);let Rt=_.createBiquadFilter();return Rt.type="highpass",Rt.frequency.value=4200,Me=_.createGain(),Me.gain.value=0,tt.connect(Rt),Rt.connect(Me),Me.connect(A),Me.connect(k),tt.start(),!0}function Ze(Ue,Re,Se){mn=Ue,at.forEach((tt,Rt)=>tt.os.forEach(_t=>_t.frequency.setTargetAtTime(In(Ue[Rt]),Se,Re)))}function $(Ue,Re,Se){at.forEach((tt,Rt)=>tt.g.gain.setTargetAtTime(Ue[Rt]||0,Se,Re))}function oe(Ue,Re,Se,tt,Rt,_t,wn){if(!ot||Tt||!(Re>0))return;let we=Math.max(_.currentTime,Se||0),Zt=In(Ue),Tn=tt||1.6,pi=Rt||.006,Un=_.createGain();Un.gain.setValueAtTime(1e-4,we),Un.gain.exponentialRampToValueAtTime(Re,we+pi),Un.gain.exponentialRampToValueAtTime(1e-4,we+pi+Tn);let Ir=_.createBiquadFilter();Ir.type="lowpass",Ir.frequency.value=Math.min(9e3,Zt*(_t||4)),Ir.Q.value=.3,Ir.connect(Un);let ra=_.createOscillator();ra.type=wn||"triangle",ra.frequency.value=Zt,ra.connect(Ir);let aa=_.createOscillator(),oa=_.createGain();aa.type="sine",aa.frequency.value=Zt*2,oa.gain.value=.16,aa.connect(oa),oa.connect(Ir);let el=Un;if(_.createStereoPanner){let nl=_.createStereoPanner();nl.pan.value=Math.random()-.5,Un.connect(nl),el=nl}let tl=_.createGain();tl.gain.value=.55,el.connect(tl),tl.connect(A),el.connect(k),ra.start(we),aa.start(we),ra.stop(we+pi+Tn+.1),aa.stop(we+pi+Tn+.1)}function Oe(Ue,Re,Se,tt){if(!ot||Tt||!(Re>0))return;let Rt=Math.max(_.currentTime,Se||0),_t=_.createOscillator(),wn=_.createGain();_t.type="sine",_t.frequency.value=In(Ue),wn.gain.setValueAtTime(1e-4,Rt),wn.gain.exponentialRampToValueAtTime(Re,Rt+.012),wn.gain.exponentialRampToValueAtTime(1e-4,Rt+tt),_t.connect(wn),wn.connect(A),_t.start(Rt),_t.stop(Rt+tt+.1)}function Gt(Ue,Re,Se,tt,Rt,_t,wn){if(!ot||Tt||!(Ue>0))return;let we=Math.max(_.currentTime,Re||0),Zt=wn||.01,Tn=_.createBufferSource(),pi=_.createBiquadFilter(),Un=_.createGain();Tn.buffer=Ne,Tn.loop=!0,pi.type=tt,pi.frequency.value=Rt,pi.Q.value=_t||.7,Un.gain.setValueAtTime(1e-4,we),Un.gain.exponentialRampToValueAtTime(Ue,we+Zt),Un.gain.exponentialRampToValueAtTime(1e-4,we+Zt+Se),Tn.connect(pi),pi.connect(Un),Un.connect(A),Un.connect(k),Tn.start(we),Tn.stop(we+Zt+Se+.1)}function en(){if(Tt||!_&&!Qt())return!1;if(_.state==="suspended"&&_.resume(),!ot){ot=!0,A.gain.setTargetAtTime(Sn(),_.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Kn(){return $e<=1?"Dm":$e===2?"As":$e===3?fi[cn]:$e===4?"Cs":Li[Math.floor(Math.max(0,rr-1)/2)%4]}function Hn(Ue){let Re=Vs%16;Re===0&&$e===5&&rr++;let Se=Kn();(Se!==Xn||ki)&&(Xn=Se,ki=!1,Ze(gi[Xn].pad,.012,Ue));let tt=gi[Xn],Rt=1-Kt;if(Ge.length){let _t=Ge.shift();oe(_t[0],_t[1],Ue,_t[2]),_t[3]&&oe(_t[3],_t[1]*.5,Ue+sa,_t[2])}else if(Yn>0&&$e<=2){Yn--;let _t=p(Math.floor(Jt*ti.length)+[0,1,0,2][As++%4]-1,0,ti.length-1);oe(ti[_t],.05+.04*Jt,Ue,1.1)}if($e===0)Re%8===0&&Math.random()<.5&&oe(tt.toene[Math.floor(Math.random()*4)],.04,Ue,2.6);else if($e===1)Re%8===0&&!Yn&&Math.random()<.5&&oe(tt.toene[Math.floor(Math.random()*3)]-12,.04,Ue,2.4);else if($e===2)Re%4===0&&oe(Re%8?69:57,.03+.05*Vt,Ue,.9),Re%8===0&&Oe(33,.08+.1*Vt,Ue,.8);else if($e===3||$e===4){(Re===0||Re===8)&&Oe(tt.pad[0]<34?tt.pad[0]+12:tt.pad[0],.12+.012*cn,Ue,1.4);let _t=$e===4&&Ae>.5&&dn>.2;if(dn>.06?_t||Re%2===0:Re%4===0&&Math.random()<.6){let wn=As++;oe(tt.toene[[0,1,2,3,2,1][wn%6]]+($e===4&&wn%12>5?12:0),(.028+.03*dn)*(1+.5*Ae),Ue,1)}$e===4&&Re%4===0&&Oe(36,.05+.12*Ae,Ue,.5)}else{(Re===0||Re===8||Re===14)&&Oe(tt.pad[0]+12,(Re===14?.1:.16)*(.4+.6*Rt),Ue,1.3),(Re===0||Re===8)&&dn>.05&&Oe(31,.16*Math.min(1,dn*2)*Rt,Ue,.22);let _t=As++;if((dn>.06?Re%2===0:Re%4===0)&&oe(tt.toene[[0,2,1,3,2,1,3,2][_t%8]]+(_t%16>7?12:0),(.022+.03*dn)*(.3+.7*Rt),Ue,1.1),Re===0||Re===8){let wn=gs[Xn];wn&&oe(wn[Math.max(0,rr-1)%2*2+(Re?1:0)],.05*(.5+.5*Rt),Ue,2.6,.03,3)}}Vs++}function ft(Ue,Re){if(kn+=Ue,kn>.15){kn=0;let Se=$e===0?240:$e===1?240+420*Jt:$e===2?700+500*Vt:$e===3?900+150*cn:$e===4?2100+1500*Ae:500+2900*(1-.75*Kt),tt=$e<=1?.6+.3*Jt:$e===2?.95:$e===3?.8+.04*cn:$e===4?1.1+.2*Ae:1.15-.45*Kt;j.frequency.setTargetAtTime(Se+2400*nn,Re,.4),$([.1,.085,.075,.065].map(Rt=>Rt*tt),.6,Re)}for(Xt<Re-.5&&(Xt=Re+.02);Xt<Re+.14;)Hn(Xt),Xt+=sa}function Hi(Ue,Re){let Se=$e===4?f(.93,1,Ae):0;if(di-=Ue,$e===5){if(Di+=ri,Di>1e3&&di<=0){Di=0,le=(le+1)%Vn.length;let Rt=1-.7*Kt;Oe(Vn[le][0]+12,.12*Rt,Re,1.8),oe(Vn[le][7]+12,.04*Rt,Re,3,.08,3),nn=Math.max(nn,.25*Rt)}}else Di=0;$e===5||$e===3?(Ln+=ri,Ln>130&&(Ln=0,oe(mn[2+[0,2,1,3,2,4,3,5][Ei++%8]]+12,(.018+.03*dn)*(1-.6*Kt)*($e===3?.7:1),Re,1.8,.02,3))):Ln=0;let tt=$e<=2?yt:$e===3?cn>=5?vn:cn>=2?lt:yt:$e===4?sn:Vn[le];if(tt!==mn&&Ze(tt,.015,Re),kn+=Ue,kn>.12){kn=0;let Rt=$e===2||$e===4?1:.72+.6*dn,_t=[.085,.075,.07,.06,.055,.05,.045,.04],wn=_t.map(function(Zt,Tn){let pi=$e===0?Tn<2?.5:0:$e===1?Tn<2?.5+.3*Jt:p(Jt*7-(Tn-2),0,1)*.9:$e===2?1+.15*Vt:$e===3?1+.05*cn:$e===4?(1.25+.35*Ae)*(1-.75*Se):(1.2-.6*Kt)*(Tn>5?.8:1);return Zt*pi*Rt});$(wn,$e===4?.25:.4,Re);let we=$e===0?200:$e===1?200+700*Jt:$e===2?950+400*Vt:$e===3?1100+170*cn:$e===4?(2400+2200*Ae)*(1-.6*Se):600+2200*(1-.7*Kt);j.frequency.setTargetAtTime(we*.6*(.8+.55*dn)+1300*nn,Re,$e===4?.2:.35),ne.gain.setTargetAtTime($e===4?.3*Ae*(1-Se):0,Re,.2),ee.frequency.setTargetAtTime(5+5*Ae,Re,.3),Me.gain.setTargetAtTime($e===4?.02*Ae*(1-Se):$e===5?.005*(1-Kt):0,Re,.3)}$e===4&&(ni-=Ue,ni<=0&&(ni=.62-.36*Ae,Oe(33,(.06+.16*Ae)*(1-Se),Re,.28))),bn-=Ue,bn<=0&&$e!==4&&$e!==2&&(bn=$e===5?2+Math.random()*3:3.5+Math.random()*4,oe(mn[3+Math.floor(Math.random()*5)]+12,($e===5?.028:.018)*(1-.5*Kt),Re,3.2,.12,3))}return{start:en,laeuft:()=>ot&&!Tt,aus:()=>Tt,schalte(){Tt=!Tt;try{sessionStorage.setItem("lw-ton",Tt?"aus":"an")}catch{}return Tt?(_&&A.gain.setTargetAtTime(0,_.currentTime,.15),ot=!1):en(),!Tt},takt(Ue,Re,Se,tt,Rt){if(!ot||Tt)return;let _t=_.currentTime;Math.abs((Rt||0)-ht)>.02&&(ht=Rt||0,qt||A.gain.setTargetAtTime(Sn(),_t,2.2)),$e=tt?5:Re<C.ideen[0]?0:Re<C.ring[0]?1:Re<C.zuend?2:Re<C.linie?3:4,Re<C.loesungen-.02?cn=0:Re>=C.linie&&(cn=8),Re<C.ideen[0]?Jt=0:Re>=C.ring[0]&&(Jt=1),Ae=f(C.linie,re,Re),Vt=f(C.ring[0],C.zuend,Re),Kt=f(.84,.97,Re);let wn=Math.min(1,Math.abs(Se)*9);if(dn+=(wn-dn)*(1-Math.exp(-Ue*4)),nn*=Math.exp(-Ue*.55),de.gain.setTargetAtTime(wn*(d?.06:.1),_t,.12),fe.frequency.setTargetAtTime(350+wn*1500,_t,.2),!si){let we=document.querySelector(".lw-weg");si=Math.max(4e3,(we?we.offsetHeight:0)-innerHeight)}ri=ii<0?0:Math.abs(Re-ii)*si,ii=Re,d?ft(Ue,_t):Hi(Ue,_t)},ereignis(Ue,Re){if(!ot||Tt)return;let Se=_.currentTime;if(d)if(Ue==="idee")Jt=p(Re,0,1);else if(Ue==="wunsch"){let tt=p(Math.floor(Jt*ti.length),0,ti.length-1);Gt(.05,Se,.035,"bandpass",2600,1,.003),oe(ti[tt],.095,Se,2.2,.004),oe(ti[tt]+7,.045,Se+.09,2.2)}else if(Ue==="ring")ki=!0,oe(69,.07,Se,3,.05),oe(76,.04,Se+.1,2.8,.05);else if(Ue==="enger")Gt(.035,Se,1,"bandpass",1400,.8,2.2);else if(Ue==="zuenden2")$e=3,cn=0,Vs=0,Xt=Se+.03,ki=!0,Oe(34,.42,Se,2.4),Oe(46,.2,Se,2),Gt(.1,Se,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((tt,Rt)=>oe(tt,.07,Se+.035*Rt,3.4)),nn=.4;else if(Ue==="muendung"){cn=Math.max(cn,Math.min(8,Re+1)),ki=!0;let tt=gi[fi[cn]];oe(tt.toene[3]+12,.055,Se,2.6,.02),Oe(tt.pad[0]<34?tt.pad[0]+12:tt.pad[0],.14,Se,1.6)}else if(Ue==="bruch")$e=5,rr=0,Vs=0,Xt=Se+.03,ki=!0,As=0,Oe(29,.5,Se,3.2),Oe(41,.3,Se,2.8),Gt(.12,Se,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((tt,Rt)=>oe(tt,.075,Se+.03*Rt,4.2)),nn=1;else if(Ue==="bahn")Ge.length<4&&Ge.push([[65,67,69,72,74,77,81][Re%7],.06,2.2]);else if(Ue==="werk"){let tt=gi[Xn];Oe(tt.pad[0]+12,.25,Se,2.2),Gt(.05,Se,2,"highpass",2500,.5,.25),tt.toene.concat([tt.toene[0]+12,tt.toene[2]+12]).forEach((Rt,_t)=>oe(Rt+12,.055,Se+.04*_t,3.6)),nn=.5}else Ue==="welle"?Ge.length<3&&Ge.push([gi[Xn].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ue==="zuenden"?(oe(74,.09,Se,2.6),oe(81,.05,Se+.12,2.4)):Ue==="funke"?(oe(62,.08,Se,2.6),oe(69,.06,Se+.14,2.6),oe(74,.05,Se+.28,2.8)):Ue==="feld"?(oe(77,.04,Se,2.4),oe(81,.03,Se+.12,2.4)):Ue==="tipp"&&oe([72,74,77,79,81,84][Re%6],.018,Se,.7);else if(Ue==="idee")Jt=p(Re,0,1);else if(Ue==="wunsch"){let tt=Nt[p(Math.floor(Jt*Nt.length),0,Nt.length-1)];Gt(.05,Se,.035,"bandpass",2600,1,.003),oe(tt,.09,Se,2.6,.006,3),oe(tt+7,.04,Se+.08,2.4,.01,3),O.gain.setTargetAtTime(1.18,Se,.03),O.gain.setTargetAtTime(1,Se+.09,.22)}else Ue==="ring"?(oe(69,.05,Se,3.6,.45,2.5),oe(76,.03,Se+.1,3.4,.5,2.5)):Ue==="enger"?Gt(.05,Se,1,"bandpass",1400,.8,2.2):Ue==="zuenden2"?(Oe(26,.5,Se,2.6),Oe(38,.3,Se,2.2),Gt(.14,Se,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((tt,Rt)=>oe(tt,.05,Se+.02*Rt,4,.15,2.5)),nn=.5):Ue==="muendung"?(cn=Math.max(cn,Math.min(8,Re+1)),oe([62,64,66,69,71,74,76,78][Re%8],.055,Se,3.2,.18,2.5),Oe(38,.1,Se,1.6)):Ue==="bruch"?($e=5,le=0,Bt=0,Oe(26,.6,Se,3.6),Oe(38,.35,Se,3.2),Gt(.07,Se,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((tt,Rt)=>oe(tt,.05,Se+.015*Rt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(tt=>oe(tt[0],.075,Se+tt[1],tt[2],.07,3.5)),nn=1):Ue==="bahn"?(le=[0,2,1,3,0,2,3][Re%7],di=2.5,Di=0,Oe(Vn[le][0]+12,.16,Se,2),Gt(.03,Se,1.2,"highpass",2200,.5,.15),oe([62,66,69,74,78,81,86][Re%7],.06,Se,2.8,.05,3),oe(Vn[le][5]+12,.035,Se+.12,2.6,.05,3),nn=Math.max(nn,.4)):Ue==="werk"?(le=0,di=4,Di=0,Oe(26,.42,Se,3),Oe(38,.3,Se,2.6),Gt(.05,Se,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((tt,Rt)=>oe(tt,.045,Se+.015*Rt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(tt=>oe(tt[0],.06,Se+tt[1],tt[2],.07,3.5)),nn=.8):Ue==="welle"?oe(mn[4+Math.floor(Math.random()*4)]+12,.035,Se,2.6,.06,2.5):Ue==="zuenden"?(oe(74,.06,Se,2.8,.02,3),oe(81,.03,Se+.1,2.6,.02,3)):Ue==="funke"?(oe(62,.05,Se,3,.05,3),oe(69,.04,Se+.15,3,.05,3),oe(74,.035,Se+.3,3,.05,3)):Ue==="feld"?(oe(74,.03,Se,2.4,.03,3),oe(81,.02,Se+.12,2.4,.03,3)):Ue==="tipp"&&oe([74,76,78,81,83,86][Re%6],.014,Se,.7,.02,2.5)},ducke(Ue){qt=Ue,_&&ot&&A.gain.setTargetAtTime(Sn(),_.currentTime,Ue?.25:.8)},pegel(){if(!W)return 0;let Ue=new Float32Array(W.fftSize);W.getFloatTimeDomainData(Ue);let Re=0;for(let Se=0;Se<Ue.length;Se++)Re+=Ue[Se]*Ue[Se];return Math.sqrt(Re/Ue.length)},zustand(){return _?_.state:"keiner"},leiser(){return ht},stille(Ue){Math.abs(Ue-Pt)<.01||(Pt=Ue,_&&ot&&!qt&&A.gain.setTargetAtTime(Sn(),_.currentTime,.6))},stilleWert(){return Pt}}}let an=r==="p"||r==="q"?Ag(r):(function(c){let d=null,v,_,A,k,W=[],O,j,ee=!1,ne=!1,de=!1,fe=0,Me=0,Ne=0,at=0,Tt=1.5;try{ee=sessionStorage.getItem("lw-ton")==="aus"}catch{}let ot=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],qt=c==="v"||c==="w",ht=c==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:c==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:c==="t"?[ot[2],ot[3],ot[0],ot[1]]:c==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:ot,Pt=c==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:c==="u"||c==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],It=c==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:c==="u"||c==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Sn=c==="t"?41:c==="w"?40:38,In=c==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:c==="u"||c==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],$e=1,Jt=0,cn=null,Ae=-1,Vt=null,Kt=null,dn=0,kn=c==="s"||c==="t"||c==="u"||qt,nn=c==="r"||kn,un=1,gi=.55,fi=0,Li=()=>ee||de?0:gi*(1-.8*fe)*(1-.85*fi)*(1-.75*dn),gs={};function ti(E,U){let P=E+"/"+(U||0);if(gs[P])return gs[P];let F=Math.floor(d.sampleRate*E),N=gs[P]=d.createBuffer(2,F,d.sampleRate);for(let z=0;z<2;z++){let ae=N.getChannelData(z);for(let ue=0;ue<F;ue++)ae[ue]=(Math.random()*2-1)*(U?Math.pow(1-ue/F,U):1)}return N}function sa(){let E=window.AudioContext||window.webkitAudioContext;if(!E)return!1;d=(function(){try{return new E(l?{latencyHint:"playback"}:{})}catch{return new E}})(),v=d.createGain(),v.gain.value=0;let U=d.createDynamicsCompressor();U.threshold.value=-16,U.ratio.value=4,U.attack.value=.01,U.release.value=.3,k=d.createAnalyser(),k.fftSize=1024,v.connect(U),U.connect(k),k.connect(d.destination),A=d.createConvolver(),A.buffer=ti(l?2.4:3.8,2.6);let P=d.createGain();P.gain.value=.6,A.connect(P),P.connect(v),_=d.createBiquadFilter(),_.type="lowpass",_.frequency.value=230,_.Q.value=.5,_.connect(v),_.connect(A),ht[0].forEach(function(N,z){let ae=d.createGain();ae.gain.value=0,ae.connect(_);let ue=[-7,6].map(function(dt){let Lt=d.createOscillator();return Lt.type="sawtooth",Lt.frequency.value=N,Lt.detune.value=dt+(z-2)*1.5,Lt.connect(ae),Lt.start(),Lt}),xe=d.createOscillator(),Pe=d.createGain();xe.frequency.value=.05+z*.023,Pe.gain.value=.012,xe.connect(Pe),Pe.connect(ae.gain),xe.start(),W.push({g:ae,os:ue})});let F=d.createBufferSource();return F.buffer=ti(2,0),F.loop=!0,j=d.createBiquadFilter(),j.type="bandpass",j.frequency.value=500,j.Q.value=.7,O=d.createGain(),O.gain.value=0,F.connect(j),j.connect(O),O.connect(v),O.connect(A),F.start(),cn=ti(.05,1.5),nn&&(Vt=ti(.3,2),Kt=ti(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(N=>ti(N[0],N[1])),!0}function Xt(E,U,P,F,N){if(!ne||ee)return;let z=d.currentTime+(P||0),ae=F||2.4;E*=un;let ue=d.createGain();ue.gain.setValueAtTime(0,z),ue.gain.linearRampToValueAtTime(U,z+.008),ue.gain.exponentialRampToValueAtTime(1e-4,z+ae);let xe=d.createOscillator();xe.type="sine",xe.frequency.value=E,xe.connect(ue);let Pe=d.createOscillator(),dt=d.createGain();Pe.type="sine",Pe.frequency.value=E*2.76,dt.gain.value=.22,Pe.connect(dt),dt.connect(ue);let Lt=ue;N&&(Lt=d.createGain(),ue.connect(Lt),N.push({g:Lt,von:z,bis:z+ae}));let We=Lt;if(d.createStereoPanner){let An=d.createStereoPanner();An.pan.value=Math.random()*1.4-.7,Lt.connect(An),We=An}let on=d.createGain();on.gain.value=.45,We.connect(on),on.connect(v),We.connect(A),xe.start(z),Pe.start(z),xe.stop(z+ae+.1),Pe.stop(z+ae+.1)}function Vs(E,U){if(!ne||ee)return;let P=d.currentTime;Xt(E,U,0,1.1),E<900&&Xt(E*2,U*.5,0,.8);let F=d.createBufferSource(),N=d.createBiquadFilter(),z=d.createGain();F.buffer=cn,N.type="bandpass",N.frequency.value=2600,N.Q.value=1,z.gain.setValueAtTime(U*1.1,P),z.gain.exponentialRampToValueAtTime(1e-4,P+.04),F.connect(N),N.connect(z),z.connect(v),F.start(P)}let Xn=E=>440*Math.pow(2,(E-69)/12)*un,ki=E=>Math.max(d.currentTime,E||0),Yn=c==="v"?[43,40,36,38]:c==="w"?[45,49,50,52]:c==="t"?[41,36,38,34]:c==="u"?[38,36,43,45]:[38,34,41,36],As=[38,41,43,45],rr=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],Ge=60/(c==="u"?104:c==="w"?80:92)/2,yt=0,lt=0,vn=0,sn=0,Vn=0,Nt=0,le=0,Bt=-1,ni=0,bn=0,ii=0,si=0,ri=0,Di=-1,Ln=-1,Ei=0,di=0,mn=0,Qt=0,Ze=0,$=0,oe=0,Oe=0,Gt=0,en=[],Kn=!1;function Hn(E,U){Ne=E;let P=ki(U);W.forEach((F,N)=>F.os.forEach(function(z){z.frequency.cancelScheduledValues(P),z.frequency.setTargetAtTime(ht[E][N]*un,P,.04)}))}function ft(E,U,P,F,N,z){if(en.length>40){let An=d?d.currentTime:0;en=en.filter(Vi=>Vi.bis>An)}if(!ne||ee||!(U>0))return;U*=2.8;let ae=ki(P),ue=Xn(E),xe=N||.07,Pe=Math.max(.2,F||1.2),dt=d.createGain();dt.gain.setValueAtTime(1e-4,ae),dt.gain.linearRampToValueAtTime(U,ae+xe),dt.gain.setTargetAtTime(U*.7,ae+xe,.35),dt.gain.setTargetAtTime(1e-4,ae+Pe,.18);let Lt=d.createBiquadFilter();Lt.type="lowpass",Lt.Q.value=.4,Lt.frequency.value=Math.min(z?3200:2400,ue*(z||3.2)),Lt.connect(dt),[[ue,"sawtooth",.5],[ue,"triangle",.6],[ue/2,"triangle",.45]].forEach(function(An){let Vi=d.createOscillator(),Ws=d.createGain();Vi.type=An[1],Vi.frequency.value=An[0],Ws.gain.value=An[2],Vi.connect(Ws),Ws.connect(Lt),Vi.start(ae),Vi.stop(ae+Pe+1.3)});let We=d.createGain();dt.connect(We),en.push({g:We,von:ae,bis:ae+Pe+1.4});let on=d.createGain();on.gain.value=.5,We.connect(on),on.connect(v),We.connect(A)}function Hi(E){en.forEach(U=>{U.bis>E&&U.g.gain.setTargetAtTime(0,E,.045)}),en=[]}let Ue=l?.45:.25,Re=[],Se=0,tt=-9;function Rt(E,U,P){if(!(U<d.currentTime+.03)&&(Re.push({g:E,von:U,bis:P}),Re.length>120)){let F=d.currentTime;Re=Re.filter(N=>N.von>F)}}function _t(E){Re.forEach(function(U){U.von>E+.012&&(U.g.gain.cancelScheduledValues(E),U.g.gain.setValueAtTime(0,E))}),Re=[],en=en.filter(function(U){return U.von>E+.012?(U.g.gain.cancelScheduledValues(E),U.g.gain.setValueAtTime(0,E),!1):!0})}function wn(E){for(Qt<E-.5&&(Qt=E+.02);Qt<E-.06;)Ze%8===0&&(Ze>>3)%4===0&&$++,Ze++,Qt+=Ge;for(;Qt<E+Ue;)(qt?Mv:c==="t"?dv:c==="u"?mv:aa)(Qt),Qt+=Ge}function we(E,U,P){if(!ne||ee||!(U>0))return;U*=1.3;let F=ki(P),N=Xn(E),z=d.createOscillator(),ae=d.createOscillator(),ue=d.createGain(),xe=d.createGain();z.type="sine",z.frequency.value=N,ae.type="sine",ae.frequency.value=N*2,ue.gain.value=.5,ae.connect(ue),ue.connect(xe),z.connect(xe),xe.gain.setValueAtTime(1e-4,F),xe.gain.exponentialRampToValueAtTime(U,F+.005),xe.gain.exponentialRampToValueAtTime(1e-4,F+1.1);let Pe=d.createGain();Pe.gain.value=.4,xe.connect(v),xe.connect(Pe),Pe.connect(A),z.start(F),ae.start(F),z.stop(F+1.2),ae.stop(F+1.2);let dt=d.createBufferSource(),Lt=d.createBiquadFilter(),We=d.createGain();dt.buffer=Vt,Lt.type="lowpass",Lt.frequency.value=260,Lt.Q.value=.7,We.gain.setValueAtTime(U*1.2,F),We.gain.exponentialRampToValueAtTime(1e-4,F+.22),dt.connect(Lt),Lt.connect(We),We.connect(v),dt.start(F),Rt(xe,F,F+1.2),Rt(We,F,F+.3)}function Zt(E,U,P){if(!ne||ee||!(U>0))return;U*=2.6;let F=ki(P),N=Xn(E),z=d.createGain(),ae=d.createBiquadFilter();z.gain.setValueAtTime(1e-4,F),z.gain.exponentialRampToValueAtTime(U,F+.01),z.gain.exponentialRampToValueAtTime(1e-4,F+.24),ae.type="lowpass",ae.frequency.value=1e3,ae.Q.value=.5,ae.connect(z),[[N,.6],[N*2,.3]].forEach(function(xe){let Pe=d.createOscillator(),dt=d.createGain();Pe.type="sawtooth",Pe.frequency.value=xe[0],dt.gain.value=xe[1],Pe.connect(dt),dt.connect(ae),Pe.start(F),Pe.stop(F+.3)});let ue=d.createGain();ue.gain.value=.6,z.connect(ue),ue.connect(v),z.connect(A),Rt(z,F,F+.3)}function Tn(E,U){if(!ne||ee||!(E>0))return;let P=ki(U),F=d.createBufferSource(),N=d.createBiquadFilter(),z=d.createGain();F.buffer=cn,N.type="bandpass",N.frequency.value=1500,N.Q.value=.6,z.gain.setValueAtTime(E,P),z.gain.exponentialRampToValueAtTime(1e-4,P+.045),F.connect(N),N.connect(z),z.connect(v),z.connect(A),F.start(P),Rt(z,P,P+.1)}function pi(E,U,P){if(!ne||ee)return;let F=ki(U),N=d.createBufferSource(),z=d.createBiquadFilter(),ae=d.createGain();N.buffer=Kt,N.loop=!0,z.type="bandpass",z.frequency.value=2600,z.Q.value=.4,ae.gain.setValueAtTime(1e-4,F),ae.gain.exponentialRampToValueAtTime(E,F+P),ae.gain.exponentialRampToValueAtTime(1e-4,F+P+.08),N.connect(z),z.connect(ae),ae.connect(v),ae.connect(A),N.start(F),N.stop(F+P+.2)}function Un(E,U,P,F,N,z,ae){(ae||rr)[E].forEach(function(ue){ft(ue[0],F,U+ue[1]*P,ue[2]*P*.95),z&&ft(ue[0]-12,F*.55,U+ue[1]*P,ue[2]*P*.95,.06,4.2),N&&Xt(Xn(ue[0]+12)/un,F*.5,Math.max(0,U+ue[1]*P-d.currentTime),2.2,en)})}function Ir(E,U,P,F,N,z){if(!ni){let Lt=document.querySelector(".lw-weg");ni=Math.max(4e3,(Lt?Lt.offsetHeight:0)-innerHeight)}let ae=Bt<0?0:U-Bt,ue=Math.abs(ae)*ni,xe=ae>0;Bt=U,le=U,yt=F?5:U<C.ideen[0]?0:U<C.ring[0]?1:U<C.zuend?2:U<C.linie?3:4,U<C.loesungen-.02?lt=0:U>=C.linie&&(lt=8),U<C.ideen[0]?Jt=0:U>=C.ring[0]&&(Jt=1),vn=yt===4?p((U-C.linie)/(re-C.linie),0,1):0,sn=f(.84,.97,U),Vn+=(z-Vn)*(1-Math.exp(-E*4));let Pe=Math.min(1,Vn*1.6);Nt+=(Pe-Nt)*(1-Math.exp(-E*(Pe>Nt?5:.7))),kn&&N<oe&&(Nt=Math.max(Nt,.7));let dt=yt===4&&!kn?f(.93,.985,vn):0;(Math.abs(dt-dn)>.03||dt===0!=(dn===0))&&(dn=dt,de||v.gain.setTargetAtTime(Li(),N,.08)),c==="r"?ra(ue,xe,N):wn(N)}function ra(E,U,P){if(yt===0||yt===2)Ne!==0&&P>di&&Hn(0),Ei=0;else if(yt===1){let N=Math.min(3,Math.floor(Jt*4));N!==Ei&&(Ei=N,Hn(N),U&&(ft(Yn[N]+12,.05,0,2.8,.25),we(Yn[N],.12)))}let F=-1;if(yt===4&&vn<.93&&(F=Math.min(31,Math.floor(vn/.93*32))),F!==Di){if(F>=0&&U&&P-ri>.05){ri=P;let N=F>>3;N!==Ln&&(Ln=N,Hn([0,2,1,0][N]),ft([69,72,74,76][N],.06+.012*N,0,2.4,.12),we(As[N],.22+.06*N)),Zt(As[N]+(F%2?12:0),(.05+.05*vn)*(F%4===0?1.3:1)),F%4===2&&we(As[N],.08+.12*vn),F===26&&pi(.05,0,1.2)}Di=F}if(yt!==4&&(Ln=-1),(yt===3||yt===5)&&P>di){bn+=E;let N=yt===3?115:95*(1+1.5*sn);if(bn>=N&&(bn=0,P-ri>.07)){ri=P;let z=ii%16,ae=1-.65*sn;yt===5&&z===0&&ii>0&&(si=(si+1)%4,Hn(si),we(Yn[si],.2*ae),sn<.3&&P-mn>1.7&&(mn=P,Un(si,P+.02,.36,.06,!1))),Zt(Yn[Ne]+[0,12,7,12][z%4],yt===3?.03+.03*Vn:(.035+.045*Vn)*ae),ii++}}else bn=0}function aa(E){let U=Ze%8,P=(Ze>>3)%4;U===0&&P===0&&$++;let F=yt===0||yt===2||yt===4&&vn>.55,N=F?0:P,z=Yn[N],ae=Nt,ue=1-.7*sn;if(U===0&&N!==Ne&&Hn(N,E),yt===0)U===0&&we(38,.04,E);else if(yt===1)U===0&&(we(z,.07+.1*ae,E),ft(z+12,.023+.016*Jt,E,Ge*7,.3)),ae>.12&&Zt(z+(U%2?12:0),.02+.035*ae,E);else if(yt===2){let xe=f(C.ring[0],C.zuend,le);U%2===0&&we(U%4?45:38,.06+.2*xe,E),Zt(38+(U%2?12:0),.03+.05*xe,E),U===0&&ft(57,.04+.03*xe,E,Ge*7,.2)}else if(yt===3)U===0?we(z,.16+.1*ae,E):U===4&&we(z,.07+.06*ae,E),Zt(z+(U%2?12:0),.03+.04*ae,E),U===0&&lt>=[1,3,5,7][P]&&Un(P,E,Ge*2,.05+.03*ae+.004*lt,lt>=7);else if(yt===4){let xe=vn;if(dn<.5){U===0||U===4||xe>.5&&(U===3||U===6)?we(z,(U===0?.2:.12)+.14*xe,E):xe>.72&&we(38,.05+.5*(xe-.72),E),xe>.84&&we(38,.04+.45*(xe-.72),E+Ge/2),Zt(z+(U%2?12:0),.045+.05*xe,E),xe>.3&&(Tn(.012+.035*xe,E),Tn(.008+.025*xe,E+Ge/2));let Pe=Math.min(3,Math.floor(xe*4));if(Pe!==Ln||U===0&&E-Gt>Ge*3.5){let dt=Pe!==Ln;Ln=Pe,Gt=E,ft([69,72,74,76][Pe],.06+.04*xe,E,Ge*(dt&&U?5:7.5),.1),Pe===3&&(ft(64,.05,E,Ge*7.5,.12),ft(57,.05,E,Ge*7.5,.12))}}}else{let xe=(.25+.75*ae)*ue,Pe=[.4,0,0,.16,.28,0,.2,0][U],dt=$===1&&Kn,Lt=Math.abs(E-tt)>.05;Pe&&Lt&&(sn<.6||U===0)&&we(z,Pe*xe,E),dt&&U===0&&we(z-12,.19*xe,E),sn<.6&&Lt&&Zt(z+(U%2?12:0),(.03+.05*ae)*ue,E),U===0&&($%2===1&&sn<.5?Un(P,E,Ge*2,(.05+.05*ae)*ue,!0,dt):ft(z+24,(.035+.02*ae)*ue,E,Ge*7.5,.25)),$%2===0&&(U===2||U===5)&&sn<.6&&Xt(Pt[4+Ze*3%6],.03*xe,Math.max(0,E-d.currentTime),2)}yt!==4&&(Ln=-1),Ze++}let oa=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],el=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],tl=[69,67,74,76],nl=[[66,67,71,74],[69,72,74,76]],Mm=[0,7,12,0,7,12,0,7],bm=[1.4,.8,.85,1.25,.8,.85,1.25,.8],Cc=0;function il(E,U,P,F,N){Zt(E+12+Mm[F],U*bm[F],P),N&&Zt(E+24+Mm[F],U*bm[F]*.45,P)}function Vf(E){let U=Math.max(E,Qt);for(;U-Ge>E+.01;)U-=Ge;if(U-Oe>Ge*.9){Oe=U;let P=Yn[Ne]||Yn[0];we(P>46?P-12:P,.14,U),Zt(P+12,.07,U)}}function Pc(E,U){let P=d.createBufferSource(),F=d.createBiquadFilter(),N=d.createGain();P.buffer=ti(1.3,1.8),F.type="highpass",F.frequency.value=3200,F.Q.value=.5,N.gain.setValueAtTime(1e-4,E),N.gain.exponentialRampToValueAtTime(U,E+.03),N.gain.exponentialRampToValueAtTime(1e-4,E+1.25),P.connect(F),F.connect(N),N.connect(v),N.connect(A),P.start(E)}function dv(E){let U=Ze%8,P=(Ze>>3)%4;U===0&&P===0&&$++,un!==1&&yt!==5&&U===0&&(un=1,Ne=-1);let F=yt===0||yt===2?0:yt===4&&vn>.55?1:P,N=Yn[F],z=Nt,ae=1-.7*sn;if(U===0&&F!==Ne&&Hn(F,E),yt===0)U===0&&we(41,.04,E);else if(yt===1)U===0&&(we(N,.07+.1*z,E),ft(N+12,.023+.016*Jt,E,Ge*7,.3),ft(N+19,.011+.01*Jt,E,Ge*7,.4)),z>.12&&Zt(N+(U%2?12:0),.02+.035*z,E);else if(yt===2){let ue=f(C.ring[0],C.zuend,le);U%2===0&&we(U%4?36:41,.06+.2*ue,E),Zt(41+(U%2?12:0),.03+.05*ue,E),U===0&&ft(60,.04+.03*ue,E,Ge*7,.2)}else if(yt===3)U===0?we(N,.16+.1*z,E):U===4&&we(N,.07+.06*z,E),Zt(N+[0,12,7,12][U%4],.03+.04*z,E),U===0&&lt>=[1,3,5,7][P]&&Un(P,E,Ge*2,.05+.03*z+.004*lt,lt>=7,!1,oa);else if(yt===4){let ue=vn;U===0||U===4||ue>.5&&(U===3||U===6)?we(N,(U===0?.2:.12)+.14*ue,E):ue>.72&&we(36,.05+.5*(ue-.72),E),ue>.84&&we(36,.04+.45*(ue-.72),E+Ge/2),Zt(N+(U%2?12:0),.045+.05*ue,E),ue>.3&&(Tn(.012+.035*ue,E),Tn(.008+.025*ue,E+Ge/2));let xe=Math.min(3,Math.floor(ue*4));if(xe!==Ln||U===0&&E-Gt>Ge*3.5){let Pe=xe!==Ln;Ln=xe,Gt=E,ft([67,72,74,76][xe],.06+.04*ue,E,Ge*(Pe&&U?5:7.5),.1),xe===3&&(ft(72,.042,E,Ge*7.5,.12),ft(67,.042,E,Ge*7.5,.12),ft(60,.036,E,Ge*7.5,.12))}}else{let ue=(.25+.75*z)*ae,xe=[.42,0,0,.14,.28,0,.2,.1][U],Pe=$===1&&Kn,dt=$%2===1;xe&&(sn<.6||U===0)&&we(N,xe*ue,E),Pe&&U===0&&we(N-12,.19*ue,E),sn<.6&&Zt(N+[0,12,7,12][U%4],(.03+.05*z)*ae,E),U===0&&(sn<.5?(ft(N+12,(.026+.02*z)*ae,E,Ge*7.5,.2,4.5),Un(P,E,Ge*2,(.05+.05*z)*ae,dt||Pe,!dt||Pe,dt?oa:el)):ft(N+24,(.035+.02*z)*ae,E,Ge*7.5,.25))}yt!==4&&(Ln=-1),Ze++}function pv(E,U,P){let F=Ge*2;if(E==="ring")ft(48,.05,0,3.2,.3),ft(55,.04,0,3.2,.3),we(48,.22);else if(E==="muendung")lt=Math.max(lt,Math.min(8,U+1)),Vf(P);else if(E==="zuenden2")un=1,_t(P),lt=0,yt=3,Ze=0,Qt=P+.03,we(29,.28),Un(0,P+.04,F,.08,!0,!1,oa);else if(E==="bruch"){let N=P+2*F;un=1,_t(P),Hi(P),yt=5,Ze=0,$=0,Kn=!0,Qt=N,Nt=Math.max(Nt,.8),oe=N+8*F,Ln=-1,dn=0,de||v.gain.setTargetAtTime(Li(),P,.015),Hn(0,P),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(z=>ft(z[0],z[1],P+.015,F*2.3,.045,z[2])),we(41,.3,P+.015),we(41,.15,P+F),Zt(41,.07,P+F),we(48,.2,P+1.5*F),Zt(48,.08,P+1.5*F),we(48,.25,P+1.75*F),Zt(53,.09,P+1.75*F),pi(.035,P+.9*F,1.05*F)}else if(E==="werk"){let N=P+2*F;_t(P),Hi(P),un=U?Math.pow(2,2/12):1,Ze=0,$=0,Kn=!0,Qt=N,Nt=Math.max(Nt,.7),oe=N+8*F,Hn(0,P),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(z=>ft(z[0],z[1],P+.012,F*2.2,.04,z[2])),we(41,.4,P+.012),we(29,.2,P+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(z=>Xt(Xn(z[0])/un,z[1],.015,4.5)),Pc(P,.06),we(36,.14,P+F),we(36,.19,P+1.5*F),Zt(48,.07,P+1.5*F),we(36,.25,P+1.75*F),Zt(48,.09,P+1.75*F),pi(.03,P+.9*F,1.05*F)}}function mv(E){let U=Ze%8,P=(Ze>>3)%4;U===0&&P===0&&$++;let F=yt===0||yt===2||yt===4&&vn>.55,N=F?0:P,z=Yn[N],ae=Nt,ue=1-.7*sn,xe=U===0||U===3||U===6;if(U===0&&N!==Ne&&Hn(N,E),yt===0)U===0&&we(38,.04,E);else if(yt===1)U===0&&(we(z,.07+.1*ae,E),ft(z+12,.022+.015*Jt,E,Ge*7,.3),ft(z+19,.013+.012*Jt,E,Ge*7,.4)),ae>.12&&il(z,.018+.03*ae,E,U);else if(yt===2){let Pe=f(C.ring[0],C.zuend,le);xe&&we(38,.06+.2*Pe,E),il(38,.03+.045*Pe,E,U),U===0&&(ft(57,.04+.03*Pe,E,Ge*7,.2),ft(50,.03+.02*Pe,E,Ge*7,.2))}else if(yt===3){if(U===0?we(z,.16+.1*ae,E):xe&&we(z,.06+.06*ae,E),il(z,.028+.038*ae,E,U,lt>=5),U===0&&lt>=[1,3,5,7][P]){let Pe=tl[P];ft(Pe,.045+.03*ae+.004*lt,E,Ge*7.5,.2,4),ft(Pe-12,.03+.015*ae,E,Ge*7.5,.25,4),lt>=7&&Xt(Xn(Pe+12)/un,.03,Math.max(0,E-d.currentTime),2.6,en)}}else if(yt===4){let Pe=vn;xe?we(z,(U===0?.2:.11)+.14*Pe,E):Pe>.72&&we(38,.05+.5*(Pe-.72),E),Pe>.84&&we(38,.04+.45*(Pe-.72),E+Ge/2),il(z,.04+.045*Pe,E,U,Pe>.4),Pe>.3&&(Tn(.012+.035*Pe,E),Tn(.008+.025*Pe,E+Ge/2));let dt=Math.min(3,Math.floor(Pe*4));if(dt!==Ln||U===0&&E-Gt>Ge*3.5){let Lt=dt!==Ln;Ln=dt,Gt=E,ft([69,71,74,76][dt],.06+.04*Pe,E,Ge*(Lt&&U?5:7.5),.1),dt===3&&(ft(69,.05,E,Ge*7.5,.12),ft(62,.05,E,Ge*7.5,.12))}}else{let Pe=(.25+.75*ae)*ue,dt=[.44,0,0,.24,0,0,.3,0][U],Lt=$===1&&Kn,We=Lt||Cc>0;if(dt&&(sn<.6||U===0)&&we(z,dt*Pe,E),U===0&&(Lt||ae>.5)&&we(z-12,.17*Pe,E),sn<.6&&(il(z,(.03+.045*ae)*ue,E,U,We||ae>.35),ae>.3&&U%2&&Tn(.008+.02*ae,E)),U===0){let on=nl[($+1)%2][P],An=(.05+.045*ae)*ue;sn<.5?(ft(on,An,E,Ge*7.6,.16,4),ft(on-12,An*.6,E,Ge*7.6,.2,4.2),ft(z+12,An*.5,E,Ge*7.6,.25,4.5),(We||$%2===0)&&Xt(Xn(on+12)/un,An*.5,Math.max(0,E-d.currentTime),3,en)):ft(z+24,(.035+.02*ae)*ue,E,Ge*7.5,.25)}}yt!==4&&(Ln=-1),Ze++}function gv(E,U,P){let F=Ge*2;if(E==="ring")ft(45,.05,0,3.2,.3),ft(52,.04,0,3.2,.3),we(45,.22);else if(E==="muendung")lt=Math.max(lt,Math.min(8,U+1)),Vf(P);else if(E==="zuenden2")_t(P),lt=0,yt=3,Ze=0,Qt=P+.03,Cc=0,we(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(N=>ft(N[0],N[1],P+.04,F*3.4,.08,4));else if(E==="bruch"){let N=P+2*F;_t(P),Hi(P),yt=5,Ze=0,$=0,Kn=!0,Cc=0,Qt=N,Nt=Math.max(Nt,.8),oe=N+8*F,Ln=-1,dn=0,de||v.gain.setTargetAtTime(Li(),P,.015),Hn(0,P),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(z=>ft(z[0],z[1],P+.015,F*2.3,.045,z[2])),we(38,.3,P+.015),Zt(50,.06,P+F),Zt(57,.075,P+1.5*F),Zt(62,.09,P+1.75*F),Tn(.03,P+1.5*F),Tn(.04,P+1.75*F),pi(.035,P+.9*F,1.05*F)}else if(E==="werk"){let N=P+2*F;_t(P),Hi(P),Ze=0,$=0,Kn=!0,Cc=U?1:0,Qt=N,Nt=Math.max(Nt,.7),oe=N+8*F,Hn(0,P),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(z=>ft(z[0],z[1],P+.012,F*2.6,.03,z[2])),we(38,.42,P+.012),we(26,.24,P+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(z=>Xt(Xn(z[0])/un,z[1],.015,5)),Pc(P,.055),Tn(.025,P+1.5*F),Tn(.035,P+1.75*F),pi(.03,P+.8*F,1.15*F)}}let Wn=qt?c==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Wn&&!Wn.episch&&(Wn.episch=Wn.sanft);let vv=C.werk1[0]+.68*(C.werk1[1]-C.werk1[0]),xv=C.werk2[0]+.68*(C.werk2[1]-C.werk2[0]),Rs=0,Sm=E=>E>46?E-12:E,_v=E=>E.map(U=>[U[0]-12,U[1],U[2]]);function yv(){let E=le;if(E<C.werk1[0]-.01?Rs=0:E>C.werk2[1]+.012?Rs=2:E>C.werk1[1]+.012?Rs=E<C.werk2[0]-.01?1:Math.max(1,Rs):Rs=Math.min(1,Rs),yt<2)return{m:yt,e:0};if(yt<4)return{m:2,e:0};if(yt===4)return{m:3,e:vn,halt:vn>.86};if(Rs===0){let U=p((E-re)/(vv-re),0,1);return{m:4,e:.4+.6*U,halt:U>.9}}if(Rs===1){let U=p((E-C.werk1[2])/(xv-C.werk1[2]),0,1);return U>.08?{m:4,e:.4+.56*U,halt:U>.82}:{m:5,e:0}}return{m:5,e:0}}function sl(E,U,P,F){if(en.length>60){let Lt=d?d.currentTime:0;en=en.filter(We=>We.bis>Lt)}if(!ne||ee||!(U>0))return;U*=2.2;let N=ki(P),z=Xn(E),ae=Math.max(.3,F||1.2),ue=d.createGain(),xe=d.createBiquadFilter();ue.gain.setValueAtTime(1e-4,N),ue.gain.linearRampToValueAtTime(U,N+.014),ue.gain.setTargetAtTime(U*.28,N+.014,.32),ue.gain.setTargetAtTime(1e-4,N+ae,.22),xe.type="lowpass",xe.Q.value=.3,xe.frequency.value=Math.min(1900,z*3.6),xe.connect(ue),[[z,"triangle",.75],[z,"sine",.4],[z*2,"sine",.16]].forEach(function(Lt){let We=d.createOscillator(),on=d.createGain();We.type=Lt[1],We.frequency.value=Lt[0],on.gain.value=Lt[2],We.connect(on),on.connect(xe),We.start(N),We.stop(N+ae+1.4)});let Pe=d.createGain();ue.connect(Pe),en.push({g:Pe,von:N,bis:N+ae+1.4});let dt=d.createGain();dt.gain.value=.55,Pe.connect(dt),dt.connect(v),Pe.connect(A)}function Gs(E,U,P,F,N,z,ae){let ue=Ge*2;E.forEach(function(xe){let Pe=U+xe[1]*ue,dt=xe[2]*ue*.95;F===1?sl(xe[0],P,Pe,dt+.4):ft(xe[0],P,Pe,dt,.07,ae),N&&ft(xe[0]-12,P*N,Pe,dt,.06,4.2),z&&Xt(Xn(xe[0]+12)/un,P*z,Math.max(0,Pe-d.currentTime),2.2,en)})}function Mv(E){let U=Ze%8,P=(Ze>>3)%8,F=P%4;U===0&&P===0&&$++;let N=yv(),z=Nt,ae=1-.7*sn,ue=c==="v",xe=yt===5?Wn.hub:1;un!==xe&&U===0&&(un=xe,Ne=-1);let Pe=N.m<2?0:N.halt?Wn.dom:(N.m===4||N.m===3&&N.e>.6?Wn.epischF:Wn.sanftF)[F],dt=Yn[Pe],Lt=Sm(dt);if(U===0&&Pe!==Ne&&Hn(Pe,E),U===0){let We=N.m<2?1:N.m===2?.85:N.m===3?.9+.25*N.e:N.m===4?.6+.55*N.e:.42;Math.abs(We-$e)>.04&&($e=We,rl(N.m===5?.5:1.1))}if(N.m===0)U===0&&we(Lt,.04,E);else if(N.m===1)U===0&&(we(Lt,.06+.08*z,E),ft(dt+12,.02+.014*Jt,E,Ge*7,.3),ft(dt+19,.01+.01*Jt,E,Ge*7,.4));else if(N.m===2||N.m===5){let We=N.m===2&&yt===3,on=N.m===5?.5*ae:yt===2?1.1:.74+.035*lt,An=(.5+.5*z)*on;U===0&&(ft(dt+12,.022*An,E,Ge*7.6,.3,3.6),We&&we(Lt,(.05+.07*z)*on,E),ue?Gs(Wn.sanft[P],E,(.044+.03*z)*on,0,0,We&&lt>=4?.4:0,3.2):Gs(Wn.sanft[P],E,(.052+.03*z)*on,1,0,0)),ue?(z>.1||We)&&Zt(dt+[0,7,12,7,12,7,12,7][U],(.012+.028*z)*on,E):(U%2===0&&Wn.tasten[Pe].forEach(Vi=>sl(Vi,(.014+.012*z)*on*(U===0?1.2:.85),E,Ge*1.8)),We&&lt>=4&&z>.1&&Zt(dt+(U%2?12:0),(.008+.02*z)*on,E))}else if(N.m===3){let We=N.e,on=(.5+.5*z)*(1.15+.5*We),An=1-f(.15,.55,We);U===0||U===4||We>.6&&(U===3||U===6)?we(Lt,((U===0?.1:.06)+.16*We)*on,E):N.halt&&we(Lt,(.05+.5*(We-.72))*on,E),We>.93&&we(Lt,(.04+.45*(We-.72))*on,E+Ge/2),Zt(dt+(U%2?12:0),(.028+.06*We)*on,E),We>.5&&(Tn((.008+.03*We)*on,E),We>.8&&Tn((.006+.02*We)*on,E+Ge/2)),!ue&&U%2===0&&!N.halt&&Wn.tasten[Pe].forEach(Vi=>sl(Vi,.02*on*(U===0?1.2:.85),E,Ge*1.8)),U===0&&(ft(dt+12,(.03+.03*We)*on,E,Ge*7.6,.25,4),N.halt?Wn.halt.forEach((Vi,Ws)=>ft(Vi,(.045+.04*We)*on*(Ws===2?1:.8),E,Ge*7.6,.1)):ue?(An>.05&&Gs(Wn.sanft[P],E,(.04+.025*z)*An,0,0,0,3.2),We>.6?Gs(Wn.episch[F],E,(.03+.05*We)*on,0,.5,0):We>.3?Gs(_v(Wn.episch[F%2]),E,(.036+.04*We)*on,0,0,0,4):F%2===0&&Gs([[50,0,1],[55,1,3]],E,(.034+.03*We)*on,0,0,0,4)):(Gs(Wn.sanft[P],E,.056*on,1,0,0),We>.45?Gs(Wn.sanft[P],E,(.02+.05*We)*on,0,We>.7?.5:0,0):We>.12&&Gs([[Wn.sanft[P][0][0]-12,0,2]],E,(.03+.03*We)*on,0,0,0,4)))}else{let We=N.e,on=$===1&&Kn,An=(.3+.7*z)*(.6+We),Vi=[1,0,0,We>.45?.45:0,.6,0,We>.45?.5:0,We>.7?.3:0][U];N.halt?(we(Lt,(U===0?.2:.06+.3*(We-.5))*An,E),We>.93&&we(Lt,(.05+.3*(We-.5))*An,E+Ge/2)):Vi&&we(Lt,.34*Vi*An,E),U===0&&(on||We>.7)&&Lt-12>=28&&we(Lt-12,.16*An,E),Zt(dt+(U%2?12:0),(.03+.05*We)*An,E),We>.55&&Zt(dt+12+[0,7,12,7][U%4],(.018+.03*We)*An,E),We>.8&&Zt(dt+(U%2?0:12),(.02+.03*We)*An,E+Ge/2),We>.6&&(U%2&&Tn((.01+.03*We)*An,E),We>.85&&Tn((.008+.02*We)*An,E+Ge/2)),!ue&&U%2===0&&Wn.tasten[Pe].forEach(Ws=>sl(Ws,.02*An,E,Ge*1.8)),U===0&&(ft(dt+12,(.026+.02*We)*An,E,Ge*7.6,.2,4.5),N.halt?Wn.halt.forEach((Ws,wv)=>{ft(Ws,(.045+.035*We)*An,E,Ge*7.6,.1),wv===2&&ft(Ws+12,(.03+.03*We)*An,E,Ge*7.6,.1)}):Gs(Wn.episch[P],E,(.05+.05*We)*An,0,on||We>.5?.55:0,on||We>.66?.5:0))}Ze++}function bv(E,U,P){let F=Ge*2,N=Wn.klang,z=Sm(Yn[0]);E==="ring"?(_t(P),Hi(P),Ze=0,$=0,Qt=P+.03,Hn(0,P),Wn.tasten&&N.slice(0,6).forEach((ae,ue)=>sl(ae,.034,P+.03+ue*.09,3)),N.slice(0,6).forEach((ae,ue)=>ft(ae,(.06-.004*ue)*(Wn.tasten?.6:1),P+.02+ue*.06,F*4.5,.35,3.8)),we(z,.28,P+.02)):E==="muendung"?(lt=Math.max(lt,Math.min(8,U+1)),Vf(P)):E==="zuenden2"?(un=1,_t(P),Hi(P),lt=0,yt=3,Ze=0,$=0,Qt=P+.03,Hn(0,P),we(z,.24,P+.02),ft(N[0],.042,P+.02,F*4,.12,4),ft(N[1],.03,P+.02,F*4,.12,4)):E==="bruch"?(_t(P),Hi(P),un=Wn.hub,yt=5,Rs=0,Ze=0,$=0,Kn=!0,Qt=P+.02,Nt=Math.max(Nt,.8),oe=P+8*F,Ln=-1,dn=0,de||v.gain.setTargetAtTime(Li(),P,.015),Hn(0,P),[[N[0],.034,5.5],[N[1],.024,5],[N[2],.032,5],[N[3],.026,4.5],[N[4],.024,4]].forEach(ae=>ft(ae[0],ae[1],P+.015,F*3.2,.045,ae[2])),z-12>=28&&we(z-12,.2,P+.015),Pc(P,.04)):E==="werk"&&(_t(P),Hi(P),Rs=U+1,Ze=0,$=0,Kn=!1,Qt=P+4*F,oe=0,$e=.42,rl(.45),Hn(0,P),N.forEach((ae,ue)=>ft(ae,[.042,.03,.042,.034,.034,.04,.034,.03,.034][ue],P+.012,F*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][ue])),we(z,.46,P+.012),z-12>=28&&we(z-12,.26,P+.012),Wn.glocken.forEach((ae,ue)=>Xt(Xn(ae)/un,[.09,.075,.065,.05][ue],.015,5)),Pc(P,.065))}function Sv(E,U,P){if(qt){bv(E,U,P);return}if(c==="t"){pv(E,U,P);return}if(c==="u"){gv(E,U,P);return}if(E==="ring"?(ft(45,.05,0,3.2,.3),ft(52,.04,0,3.2,.3),we(45,.22)):E==="muendung"&&(lt=Math.max(lt,Math.min(8,U+1))),E==="werk"&&c==="r"&&(we(38,.45),we(26,.25),U===0?(Hn(3),[48,55,64].forEach(F=>ft(F,.06,0,3,.1))):(Hn(0),[50,57,62].forEach(F=>ft(F,.06,0,3,.1))),si=Ne,ii=1,mn=P),c==="r"){if(E==="zuenden2")lt=0,Hn(0),we(38,.45),we(26,.28),Un(0,P+.06,.3,.085,!0),mn=P;else if(E==="muendung"){let F=U%4;Hn(F),we(Yn[F],U>=4?.3:.16),Un(F,P+.03,.27,U>=4?.08:.06,U>=4),mn=P,ii=0}else if(E==="bruch"){yt=5,ii=0,si=0,bn=0;let F=.7,N=4*F,z=P+.3;di=z+4*N+2.5;for(let ue=0;ue<4;ue++){let xe=z+ue*N;Hn(ue,xe),Un(ue,xe,F,.1,!0),we(Yn[ue],.42,xe),we(Yn[ue],.2,xe+2*F),we(Yn[ue],.14,xe+3.5*F);for(let Pe=0;Pe<8;Pe++)Zt(Yn[ue]+(Pe%2?12:0),.05,xe+Pe*F/2)}let ae=z+4*N;Hn(0,ae),ft(74,.11,ae,3.2),ft(62,.08,ae,3.2),we(38,.5,ae),we(26,.3,ae),Xt(Xn(86),.06,ae-d.currentTime,4)}}else if(E==="zuenden2")_t(P),lt=0,yt=3,Ze=0,Qt=P+.03,we(26,.28),Un(0,P+.04,Ge*2,.08,!0);else if(E==="muendung"){let F=Math.max(P,Qt);for(;F-Ge>P+.01;)F-=Ge;F-Oe>Ge*.9&&(Oe=F,we(Yn[Ne],.14,F),Zt(Yn[Ne]+12,.07,F))}else if(E==="bruch"){let F=Ge*2,N=P+2*F;_t(P),yt=5,Ze=0,$=0,Kn=!0,Qt=N,Nt=Math.max(Nt,.8),oe=N+8*F,Ln=-1,Hi(P),dn=0,de||v.gain.setTargetAtTime(Li(),P,.015),Hn(0,P),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(z=>ft(z[0],z[1],P+.015,F*2.3,.045,z[2])),we(38,.3,P+.015),we(38,.15,P+F),Zt(38,.07,P+F),we(45,.2,P+1.5*F),Zt(45,.08,P+1.5*F),we(45,.25,P+1.75*F),Zt(50,.09,P+1.75*F),pi(.035,P+.9*F,1.05*F)}else if(E==="werk"){let F=Ge*2,N=Yn[Ne]||38,z=0;for(let ae=Qt-Ge;ae>P+.012;ae-=Ge)z++;_t(P),Hi(P);for(let ae=1;ae<=z;ae++)(Ze-ae)%32===0&&$--;Ze=Math.max(0,Ze-z),Qt=P+.012,tt=Qt,Kn=!1,Nt=Math.max(Nt,.6),oe=P+4*F,[[N,.05,5.5],[N+12,.06,5],[N+19,.05,5],[N+24,.06,4],[N+31,.045,3.4],[N+36,.05,3.2]].forEach(ae=>ft(ae[0],ae[1],P+.012,F*2.1,.04,ae[2])),we(N,.4,P+.012),we(N-12,.2,P+.012),[[N+36,.085],[N+43,.07],[N+48,.055]].forEach((ae,ue)=>Xt(Xn(ae[0]),ae[1],.015+ue*.012,4.2));{let ae=d.createBufferSource(),ue=d.createBiquadFilter(),xe=d.createGain();ae.buffer=ti(1.3,1.8),ue.type="highpass",ue.frequency.value=2600,ue.Q.value=.5,xe.gain.setValueAtTime(1e-4,P),xe.gain.exponentialRampToValueAtTime(.055,P+.03),xe.gain.exponentialRampToValueAtTime(1e-4,P+1.2),ae.connect(ue),ue.connect(xe),xe.connect(v),xe.connect(A),ae.start(P)}}}function rl(E){if(!d)return;let U=d.currentTime,P=[.17,.13,.1*Me,.085*Me,.07*Me];W.forEach((F,N)=>{F.g.gain.setTargetAtTime(P[N]*$e,U,E||1.4)}),_.frequency.setTargetAtTime(230+2500*Math.pow(Me,1.4),U,1)}function wm(){if(ee||!d&&!sa())return!1;if(d.state==="suspended"&&d.resume(),!ne){ne=!0,v.gain.setTargetAtTime(Li(),d.currentTime,.9),rl();try{sessionStorage.setItem("lw-ton","an")}catch{}}return kn&&!Se&&(Se=setInterval(function(){ne&&!ee&&!de&&!document.hidden&&d.state==="running"&&Bt>=0&&wn(d.currentTime)},90)),!0}return{start:wm,laeuft:()=>ne&&!ee,aus:()=>ee,voraus:()=>d&&kn?+(Qt-d.currentTime).toFixed(3):null,schalte(){ee=!ee;try{sessionStorage.setItem("lw-ton",ee?"aus":"an")}catch{}return ee?(d&&v.gain.setTargetAtTime(0,d.currentTime,.15),ne=!1):wm(),!ee},takt(E,U,P,F,N){if(!ne||ee)return;let z=d.currentTime;Math.abs((N||0)-fe)>.02&&(fe=N||0,de||v.gain.setTargetAtTime(Li(),z,2.2));let ae=F?(.35+.65*f(re+.005,.62,U))*(1-.72*f(.84,.97,U))*(qt&&Rs?.5:1):qt&&U>=C.ring[0]?.2+.12*f(C.linie,re,U):0;Math.abs(ae-Me)>.02&&(Me=ae,rl());let ue=Math.min(1,Math.abs(P)*9);O.gain.setTargetAtTime(ue*.16,z,.12),j.frequency.setTargetAtTime(350+ue*1500,z,.2),nn&&Ir(E,U,P,F,z,ue);{let xe=U>=C.eng[0]&&U<C.zuend?Math.floor((U-C.eng[0])/(C.zuend-C.eng[0])*6):-1;xe>Ae&&xe>=0&&P>0&&(Xt(It[xe],.03+.006*xe,0,1.3),nn&&we(xe%2?Sn+7:Sn,.1+.035*xe)),Ae=xe}if(at+=E,!nn&&at>13&&(at=0,Ne=(Ne+1)%ht.length,W.forEach((xe,Pe)=>xe.os.forEach(dt=>dt.frequency.setTargetAtTime(ht[Ne][Pe],z,1.3)))),Tt-=E*(1+ue*2),Tt<=0){Tt=((F?.7:1.8)+Math.random()*(F?1.9:3.2))*(1+2.5*fe);let xe=F?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);qt&&U>=C.ring[0]||Xt(Pt[xe]*(Ne===1&&!nn?.943874:1),(F?.05:.035)*(1-.5*fe),0,3)}},ereignis(E,U){if(!ne||ee)return;let P=d.currentTime;if(nn&&Sv(E,U,P),E==="bruch"){let F=d.createOscillator(),N=d.createGain();F.type="sine",F.frequency.setValueAtTime(96,P),F.frequency.exponentialRampToValueAtTime(30,P+1.5);let z=qt?.36:kn?.6:1;N.gain.setValueAtTime(.9*z,P),N.gain.exponentialRampToValueAtTime(1e-4,P+2),F.connect(N),N.connect(v),F.start(P),F.stop(P+2.1);let ae=d.createBufferSource(),ue=d.createBiquadFilter(),xe=d.createGain();ae.buffer=ti(1.6,1.5),ue.type="lowpass",ue.frequency.setValueAtTime(8e3,P),ue.frequency.exponentialRampToValueAtTime(160,P+1.4),xe.gain.value=.4*z,ae.connect(ue),ue.connect(xe),xe.connect(v),xe.connect(A),ae.start(P),(c==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:c==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:c==="u"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((Pe,dt)=>Xt(Pe,(qt?.07:.11)*(z<1?.7:1),.03+dt*.07,4.5)),Me=.5,rl()}else if(E==="werk"&&!kn){let F=d.createOscillator(),N=d.createGain();F.type="sine",F.frequency.setValueAtTime(110,P),F.frequency.exponentialRampToValueAtTime(41,P+1.2),N.gain.setValueAtTime(.55,P),N.gain.exponentialRampToValueAtTime(1e-4,P+1.6),F.connect(N),N.connect(v),F.start(P),F.stop(P+1.7);let z=d.createBufferSource(),ae=d.createBiquadFilter(),ue=d.createGain();z.buffer=ti(1.3,1.8),ae.type="lowpass",ae.frequency.setValueAtTime(400,P),ae.frequency.exponentialRampToValueAtTime(5200,P+.5),ue.gain.value=.16,z.connect(ae),ae.connect(ue),ue.connect(v),ue.connect(A),z.start(P),(c==="s"?U?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:U?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((xe,Pe)=>Xt(xe,.1-Pe*.012,.04+Pe*.09,4.2))}else if(E==="ring"){c==="w"?(Xt(1318.51,.075,0,3.6),Xt(2637.02,.03,.02,3),Xt(1760,.035,.09,3.2)):(Xt(1174.66,.075,0,3.6),Xt(2349.32,.04,.02,3),Xt(1760,.035,.09,3.2));let F=d.createBufferSource(),N=d.createBiquadFilter(),z=d.createGain();F.buffer=ti(1.1,1.6),N.type="bandpass",N.Q.value=1.1,N.frequency.value=1500,z.gain.setValueAtTime(1e-4,P),z.gain.exponentialRampToValueAtTime(.04,P+.12),z.gain.exponentialRampToValueAtTime(1e-4,P+1),F.connect(N),N.connect(z),z.connect(v),z.connect(A),F.start(P)}else if(E==="enger")Xt(c==="w"?659.25:587.33,.03,.1,2);else if(E==="zuenden2"){let F=d.createOscillator(),N=d.createOscillator(),z=d.createGain();F.type="sine",N.type="sine",F.frequency.value=c==="v"?98:c==="w"?110:65.41,N.frequency.value=F.frequency.value*2;let ae=d.createGain();ae.gain.value=.3,N.connect(ae),ae.connect(z),z.gain.setValueAtTime(1e-4,P),z.gain.exponentialRampToValueAtTime(.4,P+.02),z.gain.exponentialRampToValueAtTime(1e-4,P+1.4),F.connect(z),z.connect(v),z.connect(A),F.start(P),N.start(P),F.stop(P+1.5),N.stop(P+1.5);let ue=d.createBufferSource(),xe=d.createBiquadFilter(),Pe=d.createGain();ue.buffer=ti(.7,3),xe.type="lowpass",xe.frequency.value=1500,xe.Q.value=.5,Pe.gain.value=.13,ue.connect(xe),xe.connect(Pe),Pe.connect(v),Pe.connect(A),ue.start(P),(c==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((dt,Lt)=>Xt(dt[0],dt[1],.02+Lt*.045,4.2))}else if(E==="muendung"){let F=Pt[2+U%8];Xt(F,.05,0,3.4),Xt(F*1.5,.018,.06,2.6);let N=d.createOscillator(),z=d.createGain();N.type="sine",N.frequency.value=F/4,z.gain.setValueAtTime(1e-4,P),z.gain.exponentialRampToValueAtTime(.07,P+.12),z.gain.exponentialRampToValueAtTime(1e-4,P+1.6),N.connect(z),z.connect(v),N.start(P),N.stop(P+1.7)}else if(E==="zuenden")Xt(1174.66,.11,0,3.6),Xt(2349.32,.035,.015,2.2),Xt(1760,.045,.11,3.2);else if(E==="welle")Xt(Pt[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(E==="tipp")Xt(Pt[4+U%9],.016,0,.8);else if(E==="funke")Xt(1174.66,.09,0,3),Xt(1760,.06,.12,3.4);else if(E==="feld")Xt(1174.66,.045,0,2.6),Xt(1760,.03,.12,2.8);else if(E==="bahn")Xt(Pt[2+U%7],.04,0,2.2);else if(E==="idee")Jt=p(U,0,1);else if(E==="wunsch"){let F=In[Math.min(In.length-1,Math.floor(Jt*In.length))];Vs(F,.13),Xt(F*1.5,.04,.07,2.2)}},ducke(E){de=E,d&&ne&&v.gain.setTargetAtTime(Li(),d.currentTime,E?kn?.7:.25:.8)},pegel(){if(!k)return 0;let E=new Float32Array(k.fftSize);k.getFloatTimeDomainData(E);let U=0;for(let P=0;P<E.length;P++)U+=E[P]*E[P];return Math.sqrt(U/E.length)},zustand(){return d?d.state:"keiner"},messer(){return k},leiser(){return fe},stille(E){Math.abs(E-fi)<.01||(fi=E,d&&ne&&!de&&v.gain.setTargetAtTime(Li(),d.currentTime,.6))},stilleWert(){return fi}}})(r);function js(c){let d=c.length,v=[];for(let _=0;_<d;_++){let A=c[Math.max(0,_-1)],k=c[Math.min(d-1,_+1)],W=(k[1]-A[1])/(k[0]-A[0]);if(_>0&&_<d-1){let O=(c[_][1]-A[1])/(c[_][0]-A[0]),j=(k[1]-c[_][1])/(k[0]-c[_][0]);W=O*j<=0?0:Math.sign(O)*Math.min(Math.abs(W),3*Math.abs(O),3*Math.abs(j))}v.push(W)}return function(_){let A=0;for(;A<d-2&&_>c[A+1][0];)A++;let k=c[A],W=c[A+1],O=W[0]-k[0],j=p((_-k[0])/O,0,1),ee=j*j,ne=ee*j;return(2*ne-3*ee+1)*k[1]+(ne-2*ee+j)*O*v[A]+(-2*ne+3*ee)*W[1]+(ne-ee)*O*v[A+1]}}let Rg=1.35,_p=.25,jh=[5,5],ef=null,Bo=null,yp=null,Mp=null,bp=null,Sp=null,wp=null,Ep=null,Tp=null,Ha=45,Cg=112;function Pg(){let c=Ht.aspect,d=Math.tan(Ha*Math.PI/360),v=c<.8;jh=Ke.map(Ne=>Math.max(Ne.b/((v?.94:.7)*2*d*c),Ne.h/(.62*2*d)));let[_,A]=Ke,k=jh,W=Xe,O=C,j=v?1.25:1;Bo=js([[0,se],[O.auftakt,se+.1],[O.ideen[0],Ie],[.106,Ie+(mt-Ie)*.205],[.13,Ie+(mt-Ie)*.494],[.152,Ie+(mt-Ie)*.759],[O.ideen[1],mt],[O.zuend,wt],[O.schuss,wt+zt],[O.loesungen,wt+zt+.55],[O.linie,Ce(Wt-1)+.35],[.32,-2.3],[.347,-1.15],[O.eintritt,Je-.05],[O.bruch,0],[.378,3.4],[.392,5.2],[O.faecher,7.6],[O.lenken[0],R],[O.lenken[1],Q],[O.bahnen,Q+2.2],[.62,_.oben_s-2.8],[O.werk1[0],_.oben_s],[O.werk1[1],_.unten_s+.4],[O.werk1[2],_.unten_s+1.3],[O.andere,_.unten_s+4.8],[.762,A.oben_s-3.85],[O.werk2[0],A.oben_s],[O.werk2[1],A.unten_s+.4],[O.werk2[2],A.unten_s+1.3],[.875,A.unten_s+5],[.915,W-2.5],[O.schluss,W],[.945,W+1.5],[1,W+3]]);let ee=v?.74:1,ne=[[0,.05,4.4],[O.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[O.ideen[1],.03,6.4],[.1815,-.02,5.95],[O.zuend,-.06,5],[O.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Ne=>[Ne[0],Bo(Ne[0])-Ne[1]*2*Ne[2]*ee*d,Ne[2]*ee]),de=Ne=>[Ne,Bo(Ne)-Rg];ef=js(ne.map(Ne=>[Ne[0],Ne[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],de(.408),de(O.faecher),de(O.lenken[0]),de(O.lenken[1]),de(O.bahnen),de(.62),[.638,_.s-2.9],[O.werk1[1],_.s-.12],[O.werk1[2],_.s+.45],de(O.andere),de(.762),[.779,A.s-3],[O.werk2[1],A.s-.12],[O.werk2[2],A.s+.45],de(.875),[.915,W-3.2],[.935,W-.1],[1,W]]));let fe=v?(6*ke+1.6)/(2*d*c):Math.max(p(innerHeight/(224*d)*.93,6.4,9.2),4.9/(d*c)),Me=6.2;Cg=v?0:112,yp=js(ne.map(Ne=>[Ne[1],Ne[2]]).concat([[-3.3,6.3*ee],[-1.6,(v?5.3:6)*j],[-.4,(v?5.35:5.45)*j],[1.5,5.6*j],[4.2,fe*.94],[6.5,fe],[_.s-6.2,fe],[_.s-1.6,k[0]],[_.s+.8,k[0]],[_.s+5.5,fe],[A.s-6.5,fe],[A.s-1.6,k[1]],[A.s+.8,k[1]],[W-2,Me],[W,Me]])),Mp=js([[se-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[W,0]]),bp=js([[se-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[_.s-5.5,.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,.5],[A.s-5.5,.5],[A.s-1.2,0],[A.s+.8,0],[A.s+4.5,.5],[W-6,.5],[W-1,0],[W,0]]),Sp=js([[se-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[_.s-5.5,1.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,1.5],[A.s-5.5,1.5],[A.s-1.2,0],[A.s+.8,0],[A.s+4.5,1.5],[W-6,1.5],[W-1,0],[W,0]]),wc=_m(),wp=js([[se-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Ye],[W,Ye]]),Ep=js([[se-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Ye],[W,Ye]]),Tp=js([[se-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[_.s-4,.42],[_.s-1.2,.24],[_.s+.8,.24],[_.s+5,.42],[A.s-4,.42],[A.s-1.2,.24],[A.s+.8,.24],[A.s+5,.42],[W-3,.4],[W-.5,.17],[W,.17]]),_p=.04*2*4.5*ee*d*c,ut.uRadK.value=v?.85:1,jn(v),Wg()}let zi=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let d=c.getAttribute("data-lw-st").split(",");return{el:c,von:+d[0],bis:+d[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(v=>({el:v,ab:+v.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),Ap=zi.find(c=>c.ort==="anfrage"),oc=Ap?Ap.von:.935;function Rp(c){let d=zi.length?zi[0].ort:"";return zi.forEach(v=>{v.ort&&c>=v.von-.004&&(d=v.ort)}),d}l&&zi.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let Cp=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),lc=e.querySelector(".lw-weg"),Va=0;function Pp(){return Va||(Va=Math.max(1,(lc?lc.offsetHeight:i.scrollHeight)-innerHeight)),Va}window.addEventListener("resize",function(){Va=0}),window.addEventListener("load",function(){Va=0});let Oo=1,Ig=0;function Lg(){if(Oo>zi.length||Ig++%3)return;let c=Oo>1?zi[Oo-1]:null,d=zi[Oo]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),d&&!(d.sicht>0)&&(d.el.style.visibility="visible",d.el.style.opacity=".012"),Oo++}let Ip=-9,Lp=-9,Dp=0;function Dg(c,d){let v=innerHeight;Math.abs(c-Ip)<1e-6&&Math.abs(d-Lp)<.004&&v===Dp||(Ip=c,Lp=d,Dp=v,zi.forEach((_,A)=>{let k=_.dv||(_.dv=1/uf(_.von)),W=_.db||(_.db=1/uf(_.bis)),O=_.von<=0?1:f(_.von-.004*k,_.von+.012*k,c),j=_.bis>=1?1:1-f(_.bis-.012*W,_.bis+.004*W,c),ee=Math.min(O,j);if(ee<=0&&_.sicht===0&&!(_.bleibt&&c>_.bis&&c<_.bis+.06))return;let ne=ee;if(_.bleibt){let fe=1-f(_.bis+.03*W,_.bis+.044*W,c),Me=Math.min(O,fe);ne=Math.max(ee,Me);let Ne=ne>.001?ee/ne:0;_.el.style.setProperty("--lw-rest",Ne.toFixed(3)),_.el.style.setProperty("--lw-glanz",p((Me-ee)*1.4,0,1).toFixed(3))}if(_.sicht=ne,_.el.style.opacity=ne.toFixed(3),l){let fe=ne>.001;fe!==_.daV&&(_.daV=fe,_.el.style.visibility=fe?"":"hidden")}let de=A===0?-f(0,C.auftakt*1.12,c)*.12*v:(j-O)*.07*v+((_.von+_.bis)/2-c)*60;_.el.style.transform="translate3d("+(_.ort==="anfrage"?0:-d*9).toFixed(1)+"px,"+de.toFixed(1)+"px,0)",_.el.classList.toggle("lw-da",ee>.6),_.spaet.forEach(fe=>{fe.el.style.opacity=(f(fe.ab,fe.ab+.014/uf(fe.ab),c)*(_.bleibt&&ne>.001?ee/ne:1)).toFixed(3)})}),Cp.forEach(_=>{let A=+_.getAttribute("data-lw-sprung");_.setAttribute("aria-current",Math.abs(c-A)<.06?"true":"false")}))}function cc(c,d){window.scrollTo({top:hf(c)*Pp(),behavior:d?"auto":"smooth"})}zi.forEach((c,d)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||cc(d===0?0:(c.von+c.bis)/2,!0)})}),Cp.forEach(c=>{c.addEventListener("click",function(){cc(+c.getAttribute("data-lw-sprung"))})});let Up=document.querySelector("#menue [data-kontakt]");Up&&Up.addEventListener("click",function(c){c.preventDefault(),cc(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let d=Rp(Math.max(0,Yt));d==="loesungen"&&!/\/lichtwerk\/([o-w]\/)?$/.test(c.getAttribute("href").split("#")[0])&&(d="linie"),c.href=c.getAttribute("href").split("#")[0]+(d&&d!=="anfang"?"#zu="+d:"")})});let zo=e.querySelector(".lw-weiter"),tf=zo?zo.querySelector("span"):null,Fp=performance.now(),nf=!1,sf=0,sb=e.querySelector(".lw-start"),Fs=null;function Mr(){let c=an.laeuft();i.classList.toggle("lw-ton-an",c),Fs&&(Fs.setAttribute("aria-pressed",c?"true":"false"),Fs.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),Fs.title=c?"Musik aus":"Musik an")}function rf(){i.classList.add("lw-gewaehlt"),sf=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(Fs=document.createElement("button"),Fs.type="button",Fs.className="rund lw-ton",Fs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(Fs,c.firstChild),Fs.addEventListener("click",function(){an.laeuft()||an.aus()?an.schalte():an.start(),Mr(),rf()}));let d=e.querySelector("[data-lw-los]"),v=e.querySelector("[data-lw-leise]");d&&d.addEventListener("click",function(){an.aus()?an.schalte():an.start(),Mr(),rf(),an.ereignis("funke"),ut.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),v&&v.addEventListener("click",function(){an.aus()||an.schalte(),Mr(),rf()});let _="";try{_=sessionStorage.getItem("lw-ton")||""}catch{}if(_&&i.classList.add("lw-gewaehlt"),_==="an"){an.start();let A=function(){an.start(),Mr(),window.removeEventListener("pointerdown",A,!0),window.removeEventListener("keydown",A,!0)};window.addEventListener("pointerdown",A,!0),window.addEventListener("keydown",A,!0)}Mr()})();let af=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),bi=e.querySelector(".lw-live"),of=bi?bi.querySelector("iframe"):null,Ug=bi?bi.querySelector("[data-lw-live-name]"):null,Fg=bi?bi.querySelector("[data-lw-live-neu]"):null,ms=!1;function Np(c){let d=Ke[c],v=af[c];if(!bi||ms)return;let _=v.getBoundingClientRect();bi.style.setProperty("--x",_.left+"px"),bi.style.setProperty("--y",_.top+"px"),bi.style.setProperty("--w",_.width+"px"),bi.style.setProperty("--h",_.height+"px"),Ug.textContent=d.name,Fg.href=d.url.split("?")[0],of.title="Website "+d.name,of.src=d.url,bi.hidden=!1,bi.offsetWidth,bi.classList.add("lw-auf"),i.classList.add("lw-fest"),ms=!0,an.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+d.name);let A=bi.querySelector("[data-lw-live-zu]");A&&A.focus()}function uc(c){if(ms){if(ms=!1,bi.classList.remove("lw-auf"),i.classList.remove("lw-fest"),an.ducke(!1),setTimeout(function(){ms||(bi.hidden=!0,of.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Lf.getDelta(),sf=performance.now()+7e3}}if(af.forEach((c,d)=>{c.addEventListener("click",function(){an.start(),Mr(),Np(d)})}),bi){let c=bi.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){uc(!1)})}window.addEventListener("popstate",function(){uc(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&ms&&uc(!1)});let br=e.querySelector("form"),Ga=0,Ng=0;function Bg(){if(!br)return;let c=v=>{let _=br.querySelector('[name="'+v+'"]');return _&&_.value.trim()?1:0},d=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");d>Ga&&an.ereignis("feld"),Ga=d,br.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}br&&(br.addEventListener("input",function(){ut.uPuls.value=Math.min(1,ut.uPuls.value+.5),an.ereignis("tipp",Ng++),Bg()}),br.addEventListener("focusin",function(){ut.uPuls.value=Math.max(ut.uPuls.value,.6),an.start(),Mr()}));let lf=!1,Sr=0,Yt=-1,ko=0,Si=0,wr=0,Er=0,er=0,Tr=0,Ar=!1,Ns=null,Bp=0,jr=0,Rr=0,Ho=0;window.addEventListener("wheel",function(c){!ms&&c.deltaX&&(Rr=p(Rr+c.deltaX*.0018,-1,1)),!ms&&Yt>.985&&c.deltaY&&(Bs=p(Bs+c.deltaY*.0011,0,1))},{passive:!0});let Bs=0,hc=null;window.addEventListener("touchstart",function(c){hc=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(hc===null||!c.touches[0]||Yt<.985)return;let d=c.touches[0].clientY;Bs=p(Bs+(hc-d)*.0025,0,1),hc=d},{passive:!0}),document.addEventListener("keydown",function(c){Yt<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Bs=p(Bs+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Bs=p(Bs-.15,0,1)))}),document.addEventListener("keydown",function(c){ms||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?Rr=p(Rr-.55,-1,1):c.key==="ArrowRight"&&(Rr=p(Rr+.55,-1,1)))});let Op=1960,zp=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Og=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],kp=c=>d=>{let v=0;for(;v<c.length-2&&d>c[v+1][0];)v++;let _=c[v],A=c[v+1];return _[1]+(A[1]-_[1])*f(_[0],A[0],d)},cf=kp(l?Og:zp),Os={r:Op/1400},tr=4e3,zs=new Float64Array(tr+1);{let c=1/tr,d=A=>{let k=0,W=A(0);for(let O=1;O<=tr;O++){let j=A(O*c);k+=(W+j)*c/2,W=j}return k};Os.f=1+(Os.r-1)/d(kp(zp));let v=0,_=cf(0);for(let A=1;A<=tr;A++){let k=cf(A*c);v+=(_+k)*c/2,_=k,zs[A]=v}if(l){Os.r=1+(Os.f-1)*v;let A=Os.r*1400-Op;if(lc&&A>.5){let k=document.createElement("div");k.style.height=A.toFixed(1)+"vh",lc.appendChild(k),Va=0}}for(let A=0;A<=tr;A++)zs[A]=A*c+(Os.f-1)*zs[A]}function uf(c){return 1+(Os.f-1)*cf(c)}function hf(c){let d=p(c,0,1)*tr,v=Math.min(tr-1,Math.floor(d));return p((zs[v]+(zs[v+1]-zs[v])*(d-v))/Os.r,0,1)}function zg(c){let d=p(c,0,1)*Os.r,v=0,_=tr;for(;_-v>1;){let A=v+_>>1;zs[A]<=d?v=A:_=A}return p((v+(d-zs[v])/Math.max(1e-12,zs[_]-zs[v]))/tr,0,1)}function fc(){Sr=Ns!==null?Ns:zg(p((window.scrollY||i.scrollTop)/Pp(),0,1))}window.addEventListener("scroll",function(){fc(),Fp=performance.now(),(window.scrollY||0)>30&&(nf=!0,Sr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let nr=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let d=c.clientX/innerWidth*2-1,v=c.clientY/innerHeight*2-1;if(Bp+=Math.hypot(d-wr,v-Er),wr=d,Er=v,Ar=!0,lf=c.pointerType==="mouse",nr&&c.pointerType==="mouse"){nr.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",nr.classList.add("lw-an");let _=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;nr.classList.toggle("lw-tauchen",!!(_&&_.hasAttribute("data-lw-tauch"))),nr.classList.toggle("lw-klick",!!(_&&!_.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Ar=!1,nr&&nr.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Ar=!1)});let dc=new kl,rb=h(),Es=h(),Hp=new xs,Wa=h();function kg(c,d,v){return dc.setFromCamera({x:c,y:-d},Ht),Ht.getWorldDirection(Es),Hp.setFromNormalAndCoplanarPoint(Es,Wa),dc.ray.intersectPlane(Hp,v)}window.addEventListener("pointerdown",function(c){if(ms)return;let d=c.target;if(d&&d.closest&&d.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let v=kg(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());v&&(ut.uWelle1.value.set(v.x,v.y,v.z,ut.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!an.aus()&&(an.start(),Mr()),an.ereignis("welle"))});let Vp=e.querySelector(".lw-buehne"),ji={w:0,h:0,pr:0,sch:0};function ff(){let c=Vp.clientWidth||innerWidth,d=Vp.clientHeight||innerHeight,v=c/d,_=Qn.getPixelRatio(),A=d;l&&ji.w===c&&ji.pr===_&&ji.sch===$s&&Math.abs(d-ji.h)<ji.h*.22&&(A=ji.h),(ji.w!==c||ji.h!==A||ji.pr!==_||ji.sch!==$s)&&(ji.w=c,ji.h=A,ji.pr=_,ji.sch=$s,Qn.setSize(c,A,!1),Qr.setPixelRatio(_),Qr.setSize(c,A),Xh.setSize(Math.max(2,Math.round(c*_*(l?.5:.75))),Math.max(2,Math.round(A*_*(l?.5:.75))))),Jr.uniforms.uAufl.value.set(c*_,A*_),Ht.aspect=v,Ha=v>=1.25?45:p(2*Math.atan(Math.tan(27*Math.PI/180)/v)*180/Math.PI,45,92),Ht.fov=Ha,Ht.updateProjectionMatrix();let k=A*_;ut.uSeit.value=v,ut.uTanH.value=Math.tan(Ha*Math.PI/360),ut.uBildPx.value=k,ut.leereGroesse.value=k*.012,ut.staubGroesse.value=k*.014,ut.ideenGroesse.value=k*.028,ut.flussGroesse.value=k*.01,Pg(),Yt=-1,qa.forEach(W=>{W.breit=0})}let Gp=e.querySelector(".lw-schilder"),qa=[],Vo=h();function pc(c,d){let v=document.createElement("span");v.className="lw-schild"+(d?" "+d:""),v.innerHTML=c,Gp&&Gp.appendChild(v);let _={el:v,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(A,k,W){let O=p(A||0,0,1),j=1;if(_.k=1,O>.004){Vo.copy(_.ort).applyMatrix4(Ht.matrixWorldInverse);let ee=-Vo.z;if(ee<.3)O=0;else{O*=f(_.nah*.5,_.nah,ee)*(1-f(_.fern*.7,_.fern,ee)),j=_.fest?1:p(5.5/ee,_.kMin||.55,_.kMax||1.3),_.zug&&(j*=1-.3*_.zug),_.k=j,Vo.applyMatrix4(Ht.projectionMatrix),_.breit||(_.breit=Math.max(v.offsetWidth,_.platz?_.platz.offsetWidth:0)||1);let ne=_.breit*j/2;_.x=_.randX?_.randX>0?innerWidth-16-ne:16+ne:p((Vo.x*.5+.5)*innerWidth+(k||0)+_.seite*(ne+_.luft),ne+10,innerWidth-ne-10),_.y=(-Vo.y*.5+.5)*innerHeight+(W||0)+_.hoch,O*=f(l?112:64,l?150:104,_.y)}}if(O<=.004){_.da&&(_.da=!1,v.style.opacity="0",v.style.visibility="hidden");return}_.da||(_.da=!0,v.style.visibility="visible"),v.style.opacity=O.toFixed(3),v.style.transform="translate3d("+_.x.toFixed(1)+"px,"+_.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+j.toFixed(3)+")"}};return qa.push(_),_}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){qa.forEach(c=>{c.breit=0})});let mc=e.querySelector(".lw-satzpunkt"),Xa=zi.length?zi[0].el:null,li=h(),Go=h(),ab=h(),Pi=h(),ea=0,ob=0,lb=0,cb=0,Hg=-1,ta=0,ub=0,Wp=0,qp=0,Xp=0,Cr=h(),Zp=h(),hb=h(),es=h(),Yp=h(),Za=new _i,Kp=new _i;function fb(c,d){if(ea<.3)return-1;let v=-1,_=l?38:26;for(let A=0;A<ei;A++){let k=De[A];if(k.sx<-900)continue;let W=Math.hypot(k.sx-c,k.sy-d);W<_&&(_=W,v=A)}return v}let Vg=null,db=6,gc=-9,df=.5,pf=2.2,vc=-1,$p=0,mf=!1,Jp=0,Qp=0,pb=null,Ya=-9,gf=-99,vf=0,jp=.8,Gg=.02,em=.095,Ii=0,Ts=0,na=0,xc=rt,ia=null,ks=-99,xf=-99,_f=null,tm=new _i,nm=new _i,yf=h(),im=new _i,Wo=0,Ka=0,Mf=-9,sm=!1,qo=h(0,-wt,0),Xo=0,Zo=0;function rm(c,d){let v=f(se+.05,se+.7,c)*(1-f(Ie+.9,mt-.45,c));return d.set(Math.sin((c-se)*1.9)*_p*v,-c,0)}function mb(c,d,v){dc.setFromCamera({x:c/innerWidth*2-1,y:-(d/innerHeight*2-1)},Ht);let _=dc.ray;return Math.abs(_.direction.z)<1e-5?null:v.copy(_.direction).multiplyScalar(-_.origin.z/_.direction.z).add(_.origin)}function Wg(){De.forEach(function(c){rm(Ie+(mt-Ie)*c.g,c.heim).add(c.ab)})}let Yo=pc(ye.funke,l?"lw-marke lw-mittig":"lw-marke");l?Yo.hoch=30:(Yo.seite=1,Yo.luft=20),Yo.wo=function(){return Yo.ort.copy(li),f(C.funke[0]+.001,C.funke[0]+.012,Yt)*(1-f(C.funke[1]-.01,C.funke[1]+.001,Yt))};function _c(c,d){let v=pc(c,"lw-wunsch");return v.kMin=.98,l?(v.seite=d?1:-1,v.luft=-22,v.hoch=-19,v.kMax=1):(v.seite=d?1:-1,v.luft=13,v.el.classList.add(d?"lw-nach-rechts":"lw-nach-links")),v}let am=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',qg=ye.fest.slice(),yc=[];function Xg(){let c=qg.shift();if(!c){let d=ye.versteckt.filter(v=>yc.indexOf(v)<0);c=d[Math.floor(Math.random()*d.length)]||ye.versteckt[0]}return yc.push(c),yc.length>10&&yc.shift(),c}let Zg=[];for(let c=0;c<6;c++){let d=_c("",!0);d.el.classList.add("lw-versteckt"),d.pt=-1,d.a=0,d.ziel=0,d.rechts=null,d.wo=function(){if(d.pt<0||d.a<.004)return 0;let v=De[d.pt];d.ort.copy(v.ort);let _=v.sx>=innerWidth/2;return _!==d.rechts&&(d.rechts=_,d.seite=_?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",_),d.el.classList.toggle("lw-nach-links",!_))),d.a},Zg.push(d)}let wi=De.map((c,d)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,d)),bf=(function(){let c=ye.versteckt.slice();for(let d=c.length-1;d>0;d--){let v=Math.floor(y()*(d+1)),_=c[d];c[d]=c[v],c[v]=_}return ye.fest.concat(c).map(function(d){let v=_c(am(d),!0);v.el.classList.add("lw-versteckt"),v.text=d,v.id=null,v.hoch0=v.hoch;let _=null;return v.wo=function(){let A=v.id;return!A||A.lbl<.004?(_=null,v.zug=0,0):(v.ort.copy(A.ort),_===null&&(_=A.sx>=Qi||A.sx<-900,v.seite=l?0:_?1:-1,v.breit=0,l||(v.el.classList.toggle("lw-nach-rechts",_),v.el.classList.toggle("lw-nach-links",!_)),v.el.classList.remove("lw-plopp"),v.el.offsetWidth,v.el.classList.add("lw-plopp")),v.hoch=v.hoch0+(A.schieb||0),v.zug=A.zug||0,A.lbl*(A.dimm===void 0?1:A.dimm)*f(cs-8,cs-34,A.sy+v.hoch+12))},v})})(),Mc=()=>bf.find(c=>!c.id)||bf.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||bf.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,d)=>(c.id.seit||0)-(d.id.seit||0))[0];function Yg(c){if(c.schild)return!0;let d=Mc();return d?(d.id&&(d.id.schild=null,d.id.spruch=null),d.id=c,c.schild=d,c.spruch=d.text,!0):!1}De.forEach(function(c){if(!c.text)return;let d=_c(c.text,c.ab.x>0);if(!c.versteckt){d.wo=function(){return d.ort.copy(c.ort),c.sicht};return}d.el.classList.add("lw-versteckt");let v=null,_=!1;d.wo=function(){if(c.sicht<.004)return _=!1,0;_||(_=!0,d.el.innerHTML=am(Xg()),d.breit=0),d.ort.copy(c.ort);let A=c.sx>=innerWidth/2;return A!==v&&(v=A,d.seite=A?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",A),d.el.classList.toggle("lw-nach-links",!A))),c.sicht}});let Qi=0,ir=0,Sf=zi.find(c=>c.ort==="ideen")||null,om=Sf?Sf.el.querySelector("h2"):null,cs=600,Kg=["funke","linie","loesungen"].map(c=>zi.find(d=>d.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function $g(){let c=om?om.getBoundingClientRect().top-(Sf.sicht<.5?innerHeight*.075:0):innerHeight*.74;Kg.forEach(d=>{d.s.sicht>.03&&(c=Math.min(c,d.h2.getBoundingClientRect().top))}),cs=c}function wf(c,d){let v=innerWidth,_=innerHeight;if(c.sx<-900)return!1;let A=c.schild||Mc(),k=(A&&(A.breit||A.el.offsetWidth)||230)*p(5.5/Math.max(.5,ut.uFokus.value-c.nah),.98,1.3);if(l)return(d?c.vz<.3||c.nah<.35||c.sy<172||c.sy>cs-60:c.vz<.1||c.sy<120||c.sy>cs-26)?!1:!(Math.abs(c.sy-19-ir)<32&&Math.abs(p(c.sx,k/2+10,v-k/2-10)-Qi)<k/2+22);if(d){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(_*.69,cs-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>cs-30||c.sx<8||c.sx>v-8)return!1;let W=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Qi;if((W?v-c.sx:c.sx)<13+k+(d?18:0))return!1;let O=W?c.sx:c.sx-13-k,j=W?c.sx+13+k:c.sx;return!(Math.abs(c.sy-ir)<34&&Qi>O-26&&Qi<j+26)}function Jg(c){let d=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=cs-26&&c.sx>20&&c.sx<d-20;if(c.sy<80||c.sy>cs-30||c.sx<8||c.sx>d-8)return!1;let v=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?d-c.sx:c.sx)>=13+v*.9}let lm=new _i,Ef=h(),cm=h(),Ko=h();function Qg(c){let d=ta;if(d<.05)return 1.5;cm.set(es.x/d,es.y/d,0),Ef.copy(c.weit).applyQuaternion(Za);let v=innerHeight/(2*Math.tan(Ht.fov*Math.PI/360)),_=ut.uFokus.value,A=Math.max(.01,Ef.length()),k=0;for(let W=1;W<=6;W++){let O=W*.25;lm.setFromAxisAngle(cm,d*O),Ko.copy(Ef).applyQuaternion(lm);let j=v/Math.max(1,_-Ko.z),ee=Qi+Ko.x*j,ne=ir-Ko.y*j;if(Ko.z/A<.06||ne<96||ne>cs-36||ee<40||ee>innerWidth-40)break;k=O}return k}function jg(c){let d=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>cs-56)return!1;if(l)return!0;let v=c.schild||Mc(),_=(v&&(v.breit||v.el.offsetWidth)||230)*1.06,A=c.sx>=Qi;if((A?d-c.sx:c.sx)<13+_+10)return!1;let k=A?c.sx:c.sx-13-_,W=A?c.sx+13+_:c.sx;return!(Math.abs(c.sy-ir)<34&&Qi>k-26&&Qi<W+26)}function ev(c){let d=c.schild||Mc(),v=(d&&d.breit||230)*1.1,_=c.sx>=Qi,A=l?p(c.sx,v/2+10,innerWidth-v/2-10)-v/2:_?c.sx:c.sx-15-v,k=A+v+(l?0:15),W=c.sy+(l?-19:0);for(let O=0;O<wi.length;O++){let j=De[wi[O]];if(j===c||!(j.zeigen&&j.t===0||j.lbl>.02)||j.sx<-900)continue;if(Math.abs(j.sy-c.sy)<26&&Math.abs(j.sx-c.sx)<70)return!1;let ee=j.schild;if(!ee)continue;let ne=(ee.breit||230)*(ee.k||1)/2,de=ee.da?ee.x:j.sx+(ee.seite||0)*(ne+13),fe=ee.da?ee.y:j.sy;if(Math.abs(fe-W)<42&&A<de+ne+16&&k>de-ne-16)return!1}return!0}function um(c){let d=c.schild;if(!d||c.sx<-900)return 0;let v=(d.breit||230)*(d.k||1)/2,_=(d.seite||0)*(v+(d.luft||13));for(let A=0;A<wi.length;A++){let k=De[wi[A]];if(k===c||!(k.lbl>.03)||!k.schild||!k.schild.da)continue;let W=k.schild,O=W.breit*(W.k||1)/2;for(let j=1;j<=5;j++){let ee=j/6,ne=c.sx+(Qi-c.sx)*ee+_,de=c.sy+(ir-c.sy)*ee+(d.hoch||0);if(Math.abs(ne-W.x)<v+O+10&&Math.abs(de-W.y)<30)return 0}}return 1}fn.forEach(function(c,d){let v=_c(c.text,c.seite>0),_=Ce(d),A=d===0,k=d===Wt-1;v.el.classList.add("lw-antwort","lw-zufluss"),c.schild=v,l?(v.randX=c.seite,v.hoch=-34,v.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(v.luft=6,v.hoch=2),v.wo=function(){let W=ut.uFront.value,O=W-_;return!(Yt>C.zuend)||O<-Le-be||O>1.6?0:(v.ort.copy(c.p[0]),l?(A?f(-Le+.05,-Le+.3,O):f(-be-.02,-be+.08,O))*(1-(k?f(.25,.5,O):f(-.08,.02,O))):f(-Le,-Le+.28,O)*(1-f(.9,1.3,O)))}});let tv=1.9,hm=.14,nv=.96,iv=2.2,fm=.995,Tf=c=>fm-em-c*Gg,dm=-9,pm=0;function sv(c,d,v){let _=Math.tan(Ht.fov*Math.PI/360),A=p(v,se,Je);rm(A,Go),Ht.getWorldDirection(Es);let k=2*Math.max(.5,Pi.copy(Go).sub(Ht.position).dot(Es))*_/innerHeight,W=1-f(Ie+.9,mt-.45,A);Go.x+=er*20*k*W*jr,Go.y-=Tr*12*k*W*jr,li.copy(Go),ci.copy(li).project(Ht),Qi=(ci.x*.5+.5)*innerWidth,ir=(-ci.y*.5+.5)*innerHeight;let O=Ba.material.uniforms,j=1,ee=0,ne=2.4,de=d*.045/C.auftakt,fe=Math.exp(-Math.pow((de-.036)/.0055,2));Qp<.034&&de>=.034&&de<.05&&Si>0&&(an.ereignis("zuenden"),gc=xt,df=xt*7.31%1),Qp=de,de<.05?(j=f(.031,.037,de),ee=0,ne=2.4,mc&&(mc.style.opacity=(1-f(.016,.025,de)).toFixed(3)),Xa&&(Xa.style.setProperty("--lw-weg",f(.004,.026,de).toFixed(3)),Xa.style.setProperty("--lw-fort",f(.002,.012,de).toFixed(3))),mf=!1):mf||(mf=!0,mc&&(mc.style.opacity="0"),Xa&&(Xa.style.setProperty("--lw-weg","1"),Xa.style.setProperty("--lw-fort","1")));let Me=(v-Ie)/(mt-Ie),Ne=ge(d),at=Ne>0&&d<ce;vf=Me;let Tt=!at&&d>=ce?ei:0,ot=0,qt=0,ht=0,Pt=!1;{let lt=p((d-C.ring[0])/(C.ring[1]-C.ring[0]),0,1);na=1-(1-lt)*(1-lt)*(1-lt)}{let lt=p((d-C.eng[0])/(C.zuend-C.eng[0]),0,1);Ii=lt*lt*(.55+.45*lt)}if(Ts=f(C.zuend-.003,C.zuend+.0015,d),xc=(vt+(rt-vt)*Math.pow(1-Ii,1.25))*(.1+.9*na),at){let lt=ut.uZug.value*.18/(mt-Ie),vn=f(.03,.4,Math.abs(ut.uZug.value)),sn=f(.3,1,Ne)*(1-f(ce-.0035,ce-4e-4,d));ea=f(Ci[0],Ci[1],Me)*(1-f(Ci[2],Ci[3],Me));{let Nt=Ar?wr-Wp:0,le=Ar?Er-qp:0;Wp=wr,qp=Er;let Bt=Math.abs(Nt)<.4&&Math.abs(le)<.4?1:0,ni=1-Math.exp(-c*5),bn=Math.max(c,.008),ii=1-Math.exp(-c*9);Xo+=(wr-Xo)*ii,Zo+=(Er-Zo)*ii;let si=Math.max(Math.abs(Xo),Math.abs(Zo)),ri=Math.hypot(Xo,Zo)||1,Di=tv*Math.pow(p((si-hm)/(nv-hm),0,1),iv)*jr*(lf?1:0),Ln=(-(Nt/bn)*1.35*Bt-Xo/ri*Di-Ho*1+(l?.3:.03))*sn,Ei=(-(le/bn)*1.35*Bt-Zo/ri*Di-p(Si*22,-.5,.5)*sn*(1-f(.45,.62,Me)))*sn;es.x+=(Ei-es.x)*ni,es.y+=(Ln-es.y)*ni;{let mn=Math.hypot(es.x,es.y);mn>3.4&&es.multiplyScalar(3.4/mn)}let di=Math.hypot(es.x,es.y);di>1e-5&&(Yp.set(es.x/di,es.y/di,0),Kp.setFromAxisAngle(Yp,di*c),Za.premultiply(Kp).normalize(),Xp+=di*c),ta=di}Ht.getWorldDirection(Es),Zp.copy(Ht.position).sub(li).normalize(),yf.set(0,-v,0),tm.copy(im).invert().premultiply(Pr),im.copy(Pr);let Vn=_n;for(let Nt=0;Nt<ei;Nt++){let le=De[Nt],Bt=p((Me-(le.g-le.reise))/le.reise,0,1);Bt>0&&!le.los&&(le.flugMit=!!(le.zeigen&&le.schild));let ni=Bt>0&&le.flugMit,bn=ni?Bt*(.55+.45*Bt):Bt*Bt*(.3+.7*Bt);if(le.eFlug=bn,Bt>0&&Bt<1){(le.eAlt===null||le.eAlt===void 0)&&(le.eAlt=bn,le.ev=0,le.bew=0);let mn=(bn-le.eAlt)/Math.max(c,.001),Qt=Math.sign(le.ev)*f(.05,.25,Math.abs(le.ev));le.eAlt=bn,le.ev+=(mn-le.ev)*(1-Math.exp(-c*6)),le.bew+=(Qt-le.bew)*(1-Math.exp(-c*(Qt*le.bew>=0&&Math.abs(Qt)>Math.abs(le.bew)?7:4.5)))}else le.eAlt=null,le.ev=0,le.bew=0;let ii=f(le.geb,le.geb+.26,Ne);le.eb=ii;let si=.8+.2*Math.sin(xt*(.45+le.k%.9)+le.k)+.55*Math.pow(Math.max(0,Math.sin(xt*(.11+le.k*7.7%.09)+le.k*3.1)),60),ri=ii*(1-f(.88,1,Bt)),Di=.024*(1-bn);if(Cr.copy(le.heim),!le.text||le.versteckt){ci.copy(li).addScaledVector(le.weit,1+.6*(1-ii)*(1-ii)),Cr.lerp(ci,ea);let mn=le.weit.dot(Zp),Qt=mn/Math.max(.01,le.weit.length());le.dvz=(le.dvz||0)+((Qt-(le.vz||0))/Math.max(c,.001)-(le.dvz||0))*(1-Math.exp(-c*4)),le.vz=Qt,le.nah=mn}if(Bt>0){if(le.los||(le.los=h().copy(Cr),le.tVor=Bt,le.tBew=xt,Bt<.7&&(le.flugMit||le.hell>1.2)&&(le.schweif=os())),Bt>le.tVor+1e-6&&(le.tBew=xt),ni){let mn=f(0,.4,Bt)*p((Bt-le.tVor)/Math.max(c,.001)/.25,0,1);mn>.001&&(nm.identity().slerp(tm,mn),le.los.sub(yf).applyQuaternion(nm).add(yf))}le.tVor=Bt,Cr.copy(le.los)}else le.los=null,le.flugMit=!1;if((Bt<=0||Bt>=1)&&le.schweif>=0){let mn=le.schweif*(Nn+1)*2;for(let Qt=0;Qt<(Nn+1)*2;Qt++)Vn.aa[mn+Qt]=0;Js(le)}le.t=Bt;let Ln=Math.exp(-Math.max(0,xt-le.klick)*1.6),Ei=p(Bt-lt/le.reise,0,1);le.ort.set(Cr.x+Math.sin(xt*.33+le.k)*Di,Cr.y+Math.sin(xt*.29+le.k*1.7)*Di,Cr.z).lerp(li,bn);{let mn=ni?Ei*(.55+.45*Ei):Ei*Ei*(.3+.7*Ei);Pi.copy(Cr).lerp(li,mn)}if(le.schweif>=0&&le.los){let mn=Math.abs(le.bew||0),Qt=(le.bew||0)<0,Ze=(ni?.24:.17)*f(0,.7,mn),$=ri*f(0,.09,Bt)*(1-f(.8,.97,Bt))*(ni?.62:.2*Math.min(1.5,le.hell))*f(0,.45,mn),oe=(ni?7.5:4.2)*(l?.8:1);sr.copy(li).sub(le.los).normalize();for(let Oe=0;Oe<=Nn;Oe++){let Gt=(le.schweif*(Nn+1)+Oe)*2,en=Oe*Ze/Nn,Kn=Qt?Math.min(1,bn+en):Math.max(0,bn-en);ci.copy(le.los).lerp(li,Kn),Vn.pos.set([ci.x,ci.y,ci.z,ci.x,ci.y,ci.z],Gt*3),Vn.tan.set([sr.x,sr.y,sr.z,sr.x,sr.y,sr.z],Gt*3),Vn.aa[Gt]=Vn.aa[Gt+1]=(Qt?bn+en<1:bn>en)?$:0,Vn.bb[Gt]=Vn.bb[Gt+1]=oe*(1-.82*Oe/Nn)}Pt=!0}ri>.05?(ci.copy(le.ort).project(Ht),le.sx=(ci.x*.5+.5)*innerWidth,le.sy=(-ci.y*.5+.5)*innerHeight):le.sx=-999,le.hov=le.lbl,$i.set([le.ort.x,le.ort.y,le.ort.z,Pi.x,Pi.y,Pi.z],Nt*6);let di=le.schweif>=0&&Bt>0?f(0,.12,Bt)*f(0,.5,Math.abs(le.bew||0)):0;yi[Nt*2]=ri*le.hell*(si+1.3*bn)*(1+1.4*le.hov+2.2*Ln+(ni?.9:.5)*di),yi[Nt*2+1]=ri*le.hell*(Bt>0&&Bt<1?1:0)*vn*(le.schweif>=0?.35:1),Mi[Nt*2]=le.gr*(1+.6*le.hov+.9*Ln+(ni?.35:.15)*di),ws[Nt*2]=ws[Nt*2+1]=Math.min(1,le.hov*1.6+(ni?1:0)),le.sicht=le.versteckt?le.hov*ri:f(le.auf,le.auf+.07,Me)*(1-f(.55,.92,Bt)),Tt+=f(0,.028,Me-le.g);{let mn=(Me-le.g)/.06;mn>0&&mn<1&&(ot+=Math.sin(mn*Math.PI)*(1-mn))}Me>=le.g&&qt++,Bt>=.94&&ht++}ot=Math.min(ot,1.1),Ka+=(ot-Ka)*(1-Math.exp(-c*5)),ot=Ka;{let Nt=l?2:6,le=1-Math.exp(-c*7),Bt=Me>jp,ni=innerWidth,bn=ta<.5,ii=bn?1.5:.7;$g(),Me<jp-.02&&De.forEach(Ze=>{Ze.fin=!1}),wi.forEach(Ze=>{let $=De[Ze];$.t>=.985?$.zeigen&&($.zeigen=!1,$.sperre=xt+2):$.t>0&&$.t<.9&&Si<0&&$.flugMit&&!$.zeigen&&$.schild&&$.schild.id===$?($.zeigen=!0,$.seit=xt,$.dimm=1):$.zeigen&&$.t===0&&!(Bt&&$.fin?$.sx>0&&$.sx<ni&&$.sy>60&&$.sy<cs-24&&$.vz>-.3:xt-$.seit<ii?Jg($):wf($,!1))&&($.zeigen=!1,$.fin=!1,$.sperre=xt+1.2)}),Me<Ya-.02&&(Ya=-9);let si=-1,ri=9;for(let Ze=0;Ze<ei;Ze++){let $=De[Ze],oe=$.g-$.reise;$.t===0&&oe>Me&&oe<ri&&(ri=oe,si=Ze)}let Di=(Ze,$)=>um(De[$])-um(De[Ze])||De[Ze].seit-De[$].seit,Ln=Ze=>!wi.some($=>De[$].fin&&De[$].finPlatz===Ze&&(De[$].zeigen||De[$].t>0&&De[$].t<1));if(Bt){let Ze=wi.filter($=>{let oe=De[$];return oe.zeigen&&oe.t===0&&!oe.fin}).sort(Di);for(let $=Ze.length-1;$>=0;$--){let oe=De[Ze[$]],Oe=0;for(;Oe<Nt&&!(Ln(Oe)&&Tf(Oe)>=Me+.003);)Oe++;let Gt=Oe<Nt?Tf(Oe):Me+.003,en=Math.min(em,fm-Gt);if(en<.03){oe.zeigen=!1;continue}oe.g=Gt+en,oe.reise=en,oe.fin=!0,oe.finPlatz=Oe<Nt?Oe:-1}}else if(si>=0&&!De[si].zeigen&&ri-Me<.03&&Si>0&&ri-Ya>.055){let Ze=wi.filter(oe=>De[oe].t>0&&De[oe].t<.985&&De[oe].flugMit&&De[oe].schild).map(oe=>De[oe].schild.seite),$=wi.filter(oe=>{let Oe=De[oe];return Oe.zeigen&&Oe.t===0&&Oe.lbl>.5&&xt-Oe.seit>.9&&(l?!Ze.length:Ze.indexOf(Oe.schild.seite)<0)}).sort(Di)[0];if($!==void 0){let oe=De[si],Oe=De[$];[oe.g,Oe.g]=[Oe.g,oe.g],[oe.reise,Oe.reise]=[Oe.reise,oe.reise],Oe.reise=.17,Oe.g=ri+.17,Ya=ri}}let Ei=wi.filter(Ze=>{let $=De[Ze];return $.zeigen&&$.t===0||$.lbl>.02&&(!l||$.t===0)}).length,di=bn?Ne<.95?.4:.22:.14,mn=!Bt;if(Bt)for(let Ze=0;Ze<Nt;Ze++)Ln(Ze)&&Tf(Ze)>=Me+.03&&(mn=!0);let Qt=Bt&&!mn&&Ei<2;if(Qt&&(mn=!0),Ei<Nt&&mn&&Ne>.2&&xt-Mf>di){let Ze=wi.filter($=>{let oe=De[$];return!oe.zeigen&&oe.t===0&&oe.eb>.55&&!(oe.sperre>xt)&&(Bt&&!Qt||oe.g-oe.reise-Me>(Qt?.015:.035))&&(bn?wf(oe,!0):jg(oe)&&(oe.dauer=Qg(oe))>=(Ei<2?.5:.75))}).sort(($,oe)=>bn?De[oe].nah-De[$].nah:De[oe].dauer-De[$].dauer||De[oe].nah-De[$].nah);for(let $=0;$<Ze.length&&Ei<Nt&&xt-Mf>di;$++){let oe=De[Ze[$]];if(ev(oe)&&Yg(oe)&&(oe.zeigen=!0,oe.seit=xt,oe.schieb=0,oe.dimm=1,oe.fin=Qt,oe.finPlatz=-1,oe.vzMin=bn?.1:-.02,Ei++,Mf=xt,ta>.2&&xt-dm>.28&&(dm=xt,an.ereignis("tipp",Ze[$])),!Bt)){let Oe=null;for(let Gt=0;Gt<ei;Gt++){let en=De[Gt];!en.zeigen&&en.t===0&&(!Oe||en.g-en.reise>Oe.g-Oe.reise)&&(Oe=en)}Oe&&Oe.g-Oe.reise>oe.g-oe.reise&&([oe.g,Oe.g]=[Oe.g,oe.g],[oe.reise,Oe.reise]=[Oe.reise,oe.reise])}}}De.forEach(Ze=>{Ze.vorn=0}),wi.forEach(Ze=>{let $=De[Ze];$.dimmZ=1,$.schiebZ=0});{let Ze=wi.filter($=>De[$].lbl>.03&&De[$].schild&&De[$].schild.da);Ze.forEach($=>{let oe=De[$],Oe=oe.schild,Gt=Oe.breit*(Oe.k||1)/2+14,en=11*(Oe.k||1)+14;Math.abs(Qi-Oe.x)<Gt&&Math.abs(ir-Oe.y)<en&&(oe.dimmZ=0,oe.t>0&&(oe.wegF=!0))});for(let $=0;$<Ze.length;$++)for(let oe=$+1;oe<Ze.length;oe++){let Oe=De[Ze[$]],Gt=De[Ze[oe]],en=Oe.schild,Kn=Gt.schild,Hn=en.y-(Oe.schieb||0),ft=Kn.y-(Gt.schieb||0),Hi=Oe.t>0&&xt-(Oe.tBew||-9)<.4,Ue=Gt.t>0&&xt-(Gt.tBew||-9)<.4,Re=Hi||Ue;if(Math.abs(en.x-Kn.x)>(en.breit*(en.k||1)+Kn.breit*(Kn.k||1))/2+(Re?34:12)||Math.abs(Hn-ft)>=(Re?62:44))continue;if(Re){(Hi&&Ue?Oe.t>Gt.t?Oe:Gt:Hi?Gt:Oe).dimmZ=0;continue}let Se=(44-Math.abs(Hn-ft))/2,tt=Hn<=ft?Oe:Gt,Rt=tt===Oe?Gt:Oe;if(tt.schiebZ-=Se,Rt.schiebZ+=Se,Math.abs(en.y-Kn.y)<(bn?21:34)&&Math.abs(en.x-Kn.x)<(en.breit*(en.k||1)+Kn.breit*(Kn.k||1))/2+(bn?-4:10)){let _t=Oe.seit>Gt.seit?Oe:Gt;_t.dimmZ=0,bn||(_t.dimm=Math.min(_t.dimm===void 0?1:_t.dimm,.5))}}wi.forEach($=>{let oe=De[$];oe.t>0&&oe.wegF?oe.dimmZ=0:oe.t===0&&(oe.wegF=!1)})}Wo=0,wi.forEach(Ze=>{let $=De[Ze];$.dimm=($.dimm===void 0?1:$.dimm)+($.dimmZ-($.dimm===void 0?1:$.dimm))*(1-Math.exp(-c*($.dimmZ<$.dimm?15:9))),$.schieb=($.schieb||0)+($.schiebZ-($.schieb||0))*(1-Math.exp(-c*5));let oe=$.zeigen?($.t>0?1:$.fin?f(-.35,-.05,$.vz):f($.vzMin===void 0?.1:$.vzMin,($.vzMin===void 0?.1:$.vzMin)+.2,$.vz))*f(.3,.7,ea):0;if($.lbl+=(oe-$.lbl)*le,$.t>0){let Oe=$.sx>-900?Math.hypot($.sx-Qi,$.sy-ir):0;($.d0===null||$.d0===void 0)&&($.d0=Math.max(Oe,40));let Gt=Math.min(f(.08,.26,Oe/$.d0),f(22,58,Oe))*(1-f(.9,.975,$.t));Gt*=1-f(.15,.5,Pi.copy($.ort).distanceTo(Ht.position)-li.distanceTo(Ht.position)),$.lbl=Math.min($.lbl,Gt),$.zug=1-Gt}else $.d0=null,$.zug=0;$.vorn=$.lbl,$.zeigen&&$.t>0&&($.mit=!0),$.mit&&$.t<.985&&(Wo=Math.max(Wo,f(.8,.985,$.t))),$.mit&&$.t>=.95?($.mit=!1,Si>0&&!$.wTon&&($.wTon=!0,gf=xt,an.ereignis("wunsch",Ze))):$.t===0&&($.mit=!1,$.wTon=!1)})}Zn.attributes.position.needsUpdate=!0,Zn.attributes.aA.needsUpdate=!0,Zn.attributes.aG.needsUpdate=!0,Zn.attributes.aS.needsUpdate=!0,Gh.striche.material.uniforms.uStrich.value=vn,(Pt||Vn.m.visible)&&["position","aTan","aA","aB"].forEach(Nt=>{Vn.g.attributes[Nt].needsUpdate=!0}),Vn.m.visible=Pt,ht>vc&&vc>=0&&Si>0&&xt-$p>.075&&($p=xt,an.ereignis("idee",ht/ei)),vc=ht}else vc=Me<=-.02?0:ei,ea=0,Hg=-1,Ya=-9,Wo=0,ta=0,es.set(0,0,0),Ka*=Math.exp(-c*1.6),d<ce&&(Ka=0),ot=Ka,_n.m.visible&&(_n.m.visible=!1,_n.aa.fill(0),De.forEach(Js)),wi.forEach(lt=>{let vn=De[lt];vn.zeigen=!1,vn.lbl=0,vn.mit=!1,vn.zug=0});Gh.punkte.visible=Gh.striche.visible=at;{let lt=at&&ea>.5&&!l;lt!==sm&&(sm=lt,i.classList.toggle("lw-o-wolke",lt))}ia!==null&&ia<C.ring[0]&&d>=C.ring[0]&&d<C.eng[0]&&Si>0&&(xf=xt,an.ereignis("ring")),ia!==null&&ia<C.eng[0]+.003&&d>=C.eng[0]+.003&&Si>0&&an.ereignis("enger"),ia!==null&&ia<C.zuend&&d>=C.zuend&&Si>0&&(ks=xt,ut.uWelle0.value.set(qo.x,qo.y,qo.z,xt),an.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),ia=d;let It=xt-ks,Sn=ks>0&&It>=0&&It<4,In=Sn?(1-Math.exp(-It*30))*Math.exp(-It*3):0,$e=xt-xf,Jt=xf>0&&$e>=0&&$e<3&&d<C.zuend?(1-Math.exp(-$e*20))*Math.exp(-$e*2.4):0,cn=At.material.uniforms;At.visible=na>.002&&Ts<1&&d<C.zuend+.004,At.visible&&(At.position.copy(li),cn.uR.value=xc,cn.uB.value=(l?.019:.0165)*(1-.4*Ii)+.005,cn.uA.value=f(0,.22,na)*(.8+2*Ii*Ii+.55*Jt)*(1-Ts),cn.uEng.value=Ii,cn.uInnen.value=.1*na+1.25*Math.pow(Ii,1.5));let Ae=Dt.material.uniforms;if(Dt.visible=Sn||Ii>.02&&Ts<1,Dt.visible){let lt=Sn?qo:li,vn=2*Math.max(.5,Pi.copy(lt).sub(Ht.position).dot(Es))*_/innerHeight;Dt.position.copy(lt),Ae.uPx.value=l?620:900,Dt.scale.setScalar(Ae.uPx.value*vn),Ae.uA.value=Sn?It:-1,Ae.uEng.value=Ii*Ii*(1-Ts)}if(bt.visible=Sn&&It<1,bt.visible){let lt=bt.material.uniforms;bt.position.copy(qo),lt.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-It*4.5)),lt.uB.value=.012+.03*It,lt.uA.value=Math.exp(-It*5.5)*.55*(1-Math.exp(-It*40))}let Vt=ie.material.uniforms,Kt=d>C.zuend,dn=0,kn=-1,nn=0,un=0;if(fn.forEach(function(lt,vn){let sn=Ce(vn),Vn=Kt?p((v-(sn-Le))/Le,0,1):0;lt.z.set(Vn*Vn*(3-2*Vn)*.55+Vn*.45,f(sn+.05,sn+1.05,v),f(sn-Le+.3,sn-.2,v)*(1-f(sn+.9,sn+2.7,v)),Kt?f(sn-Le,sn-Le+.32,v):0);let Nt=Kt?f(sn,sn+.32,v):0;dn+=Nt,_f!==null&&_f<sn&&v>=sn&&Si>0&&Kt?(lt.blitzZeit=xt,lt.tAn=-99,an.ereignis("muendung",vn)):v<sn-.05&&(lt.blitzZeit=-99,lt.tAn=-99);let le=xt-lt.blitzZeit,Bt=lt.blitzZeit>0&&le>=0&&le<4,ni=Bt?Math.exp(-le*2.1)*(1-Math.exp(-le*16)):0,bn=sn-D,ii=Bt?bn+le*2.6:99;if(lt.blitz=Kt?.45*Math.exp(-Math.pow((v-sn)/.38,2))+.9*ni:0,Bt&&ii>=v-.05&&lt.tAn<0&&(lt.tAn=xt),Vt.uKom.value[vn].set(bn,Nt,ii,Bt?Math.exp(-le*.9)*(1-Math.exp(-le*25))*(1-f(v-.1,v+.3,ii))*1.1:0),lt.tAn>0){let si=xt-lt.tAn;si<2.5&&(un=Math.max(un,(1-Math.exp(-si*14))*Math.exp(-si*2.4)))}lt.blitz>nn&&(nn=lt.blitz,kn=vn)}),_f=v,Pn.visible=Kt&&v>Ce(0)-Le-.05&&v<Ce(Wt-1)+2.8,xn.visible=nn>.01,xn.visible){let lt=fn[kn],vn=xn.material.uniforms,sn=2*Math.max(.5,Pi.copy(lt.p[3]).sub(Ht.position).dot(Es))*_/innerHeight;vn.uStark.value=Math.min(.9,.75*nn),vn.uUnruhe.value=.15,vn.uGlimm.value=0,vn.uSplit.value.set(9,0),vn.uBunt.value=0,vn.uWeich.value=1,qh(xn,lt.p[3],1.4+1.4*nn,(15+26*nn)*(l?.7:1),sn)}let gi=2*Math.max(.5,Math.hypot(Ht.position.x,Ht.position.z))*_/innerHeight;ie.visible=d>=C.zuend-.001&&v>wt+.005&&v<30,ie.visible&&(Vt.uKern.value=(l?1.3:1.55)*gi,Vt.uEnde.value=v,Vt.uAn.value=1,Vt.uZuend.value=Sn?Math.exp(-It*5)*.6:0,Vt.uBreit.value=Math.min(1.8,((Vt.uKern.value*(1+Wt*Vt.uSchritt.value)*2.7+2*gi)*2+4*gi)*2.8*3.4));let fi=Tt/ei,Li=f(wt,jt,v),gs=1-f(.5,.9,fi),ti=Math.abs(Si);pf-=c,(pf<=0||ti>.02&&Jp<=.02&&xt-gc>.7)&&gs>0&&j>.9&&(gc=xt,df=xt*7.31%1,pf=3+xt*3.7%1*1.4),Jp=ti;let sa=xt-gc;O.uSplit.value.set(gs>0?sa:9,df);let Xt=xt-gf,Vs=Math.max(Wo,Xt>=0&&Xt<3.5?Math.exp(-Xt*2.3):0)*1.45;O.uGlimm.value=(Math.exp(-sa*5)*.55+Math.min(.6,ti*7))*(.35+.65*gs)+ot*.7+ut.uPuls.value*.5+fe*1.4+Vs*1.05+Jt*.9+Ii*Ii*(1-Ts)*.8+In*1.2+un*.9,O.uGlimm.value+=.7*f(.92,1,fi)*(1-Ts),O.uUnruhe.value=(1-.62*fi)*(1-.5*Li)+Ii*(1-Ts)*.5,O.uFlach.value=ee,O.uStark.value=j*(1-f(-.2,4,v)*.85);let Xn=f(C.zuend-.0015,C.zuend+.0025,d),ki=1-.5*Math.pow(Ii,1.4),Yn=f(.92,1,fi)*(1-Xn),As=(de<.05?ne:2.4+4.6*fi+.6*Li+ot*.9)*(1+.9*fe+.36*Vs+.3*Jt+.25*un),rr=(13+37*fi+14*Li)*(1+ot*.12+1.5*fe+.42*Vs+.3*Jt+.18*un)*(l?.65:1)*ki*(1+.3*Yn),Ge=(2.2+.22*dn)*(1+.35*un)*(l?.85:1),yt=(13+1.6*dn)*(1+.45*un+.35*In)*(l?.75:1);qh(Ba,li,As+(Ge-As)*Xn,rr+(yt-rr)*Xn,k),Ba.visible=O.uStark.value>.002,O.uWarm.value=f(0,.3,fi)*(1-Xn)*(1-.6*Ii),ut.uFunkeL.value.set(li.x,li.y,li.z,O.uStark.value*(.6+.9*fi+.5*Jt+.5*Ii*(1-Ts)+1.6*In+.6*un)),ut.uRingL.value.set(li.x,li.y,li.z,xc),ut.uRingHell.value=At.visible?f(0,.5,na)*(.35+2*Ii)*(1-Ts):0,ut.uStrahlL.value.set(wt,v,ie.visible?(.42+.085*dn)*(1+1.5*In):0,Vt.uKern.value*(1+Vt.uSchritt.value*dn)*2.7+2*gi),pm=dn}Ke.forEach(function(c){let d=c.b/2+.04,v=c.h/2+.04,_=[],A=[];[[0,v,d,v,0,.25],[d,v,d,-v,.25,.7],[d,-v,0,-v,.7,1]].forEach(O=>{[1,-1].forEach(j=>{_.push(O[0]*j,O[1],0,O[2]*j,O[3],0),A.push(O[4],O[5])})});let k=new qn;k.setAttribute("position",new Jn(_,3)),k.setAttribute("aL",new Jn(A,1));let W=new pr(k,Uo.material.clone());W.renderOrder=16,W.frustumCulled=!1,c.gruppe.add(W),c.rahmen=W.material.uniforms});let mm=ye.farben.map(function(c,d){let v=pc("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");v.fest=!0,v.platz=v.el.querySelector("i"),v.platzA=-1,v.sicht=0;let _={};return g(pn(d)).getRGB(_,Fi),v.el.style.setProperty("--lw-f","rgb("+[_.r,_.g,_.b].map(A=>Math.round((A*.42+.58)*255)).join(",")+")"),v.wo=function(){return v.sicht},v}),$a=[],Af=[],gm=new Float32Array(K),Rf=new Float32Array(K),Cf=h(),bc=h(),ci=h(),sr=h();for(let c=0;c<K;c++)$a.push(h()),Af.push({x:0,y:0,w:0});let $o=new qn,vm=new Float32Array(K*6),Pf=new Float32Array(K*2);$o.setAttribute("position",new Ot(vm,3).setUsage(bs)),$o.setAttribute("aA",new Ot(Pf,1).setUsage(bs));let Sc=new pr($o,new ln(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},ui)));Sc.frustumCulled=!1,Sc.renderOrder=5,zn.add(Sc);let If=-1,xm=0,wc=1.4,Ec=null;function _m(){let c=Math.tan(Ha*Math.PI/360),d=Ht.aspect<.8;!Ec&&br&&(Ec=br.closest(".lw-text"));let v=Ec?Ec.offsetTop:0;return(v>20?1-2*Math.max(d?120:96,v-(d?26:58))/innerHeight:d?.7:.53)*6.2*c}function rv(c,d){let v=Math.tan(Ht.fov*Math.PI/360),[_,A]=Ke;if(d>4.7&&d<A.oben_s-3){Ht.getWorldDirection(Es),Cf.setFromMatrixColumn(Ht.matrixWorld,0),bc.setFromMatrixColumn(Ht.matrixWorld,1);let ee=0;for(let fe=0;fe<K;fe++){let Me=Af[fe];he(fe,d,Gn,$a[fe],sr),Me.w=2*Math.max(.5,Pi.copy($a[fe]).sub(Ht.position).dot(Es))*v/innerHeight,Pi.copy($a[fe]).project(Ht),Me.x=(Pi.x*.5+.5)*innerWidth,Me.y=(-Pi.y*.5+.5)*innerHeight,ee=Math.max(ee,Me.y),he(fe,d+.85,Gn,ci,sr),ci.project(Ht),gm[fe]=(ci.x*.5+.5)*innerWidth}let ne=ee+(l?46:70);for(let fe=0;fe<K;fe++)Rf[fe]=p(gm[fe],70,innerWidth-70);let de=1-f(Q+2.6,Q+4.2,d);for(let fe=0;fe<K;fe++){let Me=mm[fe],Ne=Af[fe],at=Mt(fe),Tt=l?4.9+.5*fe:5+.29*fe,ot,qt;if(l)ot=f(at-.83,at-.63,d)*(fe<K-1?1-f(at-.05,at+.13,d):1-f(at+.35,at+.7,d)),qt=f(at-.83,at-.63,d);else{ot=f(at-.95,at-.45,d)*de,qt=f(at-.4,at-.15,d)*(fe<K-1?1-f(at+M-.65,at+M-.42,d):1)*(1-f(Q+1.6,Q+2.6,d));let It=p(Math.round((d-R)/M),0,K-1),Sn=f(R-1.2,R-.7,d)*(1-f(Q+.4,Q+1.2,d));fe!==It&&(ot*=1-.55*Sn)}let ht=fe===_.leit?f(ct+.05,ct+1.05,d)*(1-f(_.oben_s-3.9,_.oben_s-2.7,d)):fe===A.leit?f(_.unten_s+5.2,_.unten_s+6.2,d)*(1-f(A.oben_s-3.9,A.oben_s-2.7,d)):0;ot=Math.max(ot,ht),qt=Math.max(qt,f(.5,1,ht));{let It=ht>.02?fe===_.leit?_.leitText:A.leitText:ye.farben[fe][1];Me.platz.textContent!==It&&(Me.el.classList.toggle("lw-leit",ht>.02),Me.platz.textContent=It,Me.breit=Math.max(Me.el.offsetWidth,Me.platz.offsetWidth)+8||0)}Me.sicht=ot,Me.ort.copy($a[fe]).addScaledVector(Cf,(Rf[fe]-Ne.x)*Ne.w).addScaledVector(bc,(Ne.y-ne)*Ne.w),Math.abs(qt-Me.platzA)>.004&&(Me.platzA=qt,Me.platz.style.opacity=qt.toFixed(3));let Pt=(ne-15-Ne.y-10)/Math.max(1,ne-Ne.y);Pi.copy($a[fe]).addScaledVector(bc,-10*Ne.w),ci.copy(Pi).addScaledVector(Cf,(Rf[fe]-Ne.x)*Ne.w*Pt).addScaledVector(bc,-(ne-15-Ne.y-10)*Ne.w),vm.set([Pi.x,Pi.y,Pi.z,ci.x,ci.y,ci.z],fe*6),Pf[fe*2]=ot*.22,Pf[fe*2+1]=ot*.8}$o.attributes.position.needsUpdate=!0,$o.attributes.aA.needsUpdate=!0}else for(let ee=0;ee<K;ee++)mm[ee].sicht=0;Sc.visible=!1;let W=p(Math.floor((d-R)/M)+1,0,K);W>If&&If>=0&&Si>0&&xt-xm>.09&&(xm=xt,an.ereignis("bahn",W-1)),If=W;let O=f(Xe-1.5,Xe+1.2,d),j=ec.material.uniforms;if(ec.visible=O>.001,ec.visible){Ht.getWorldDirection(Es);let ee=2*Math.max(.5,Pi.copy(dp).sub(Ht.position).dot(Es))*v/innerHeight;wc+=(_m()-wc)*(1-Math.exp(-c*5)),j.uStark.value=O,j.uGlimm.value=ut.uPuls.value*.7,j.uUnruhe.value=.8-.1*Ga,j.uBunt.value=.6+.1*Ga,qh(ec,dp,3.2+Ga*1.5+ut.uPuls.value*1.2,(24+Ga*13)*(l?.7:1),ee)}}window.addEventListener("resize",ff),ff(),fc();let Lf=new ba,Jo=L,Df=!0,Uf=!document.hidden,xt=0,Qo=null,Tc=-99,Ff=null,Ac=0,ym=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Uf=!document.hidden,Uf&&(Lf.getDelta(),Rc(1500),Ut.letzt=0,requestAnimationFrame(zf))}),window.addEventListener("resize",function(){Rc(1500)});let Nf=h(),Hs=h(),jo=h(),Bf=h(),Pr=new _i,av=new _i,ov=new _i,lv=new _s,Of=h(),cv=new _i;function uv(c,d){let v=1-f(-1.5,1.5,c),_=d&&Yt<C.zuend?1-f(ce+.0015,C.zuend-.005,Yt):0,A=d?1-_:1;Fa.a.material.uniforms.uDa.value=A,Fa.b.visible=_>.002,Fa.b.material.uniforms.uDa.value=_,Lo.a.visible=v*A>.001,Lo.a.material.uniforms.uHell.value=v*A,Lo.b.visible=v*_>.002,Lo.b.material.uniforms.uHell.value=v*_,_>.002&&(Of.set(0,-c,0),[Fa.b,Lo.b].forEach(function(k){k.quaternion.copy(Za),k.position.copy(Of).applyQuaternion(Za).negate().add(Of)})),Na.quaternion.copy(d?Za:cv)}function zf(){if(!Uf)return;requestAnimationFrame(zf);let c=Math.min(Lf.getDelta(),.05);if(ms)return;xt+=c,Yt<0?(Yt=Sr,ko=Yt):Yt+=(Sr-Yt)*(1-Math.exp(-c*6.5)),Math.abs(Sr-Yt)<2e-5&&(Yt=Sr),Si+=((Yt-ko)/Math.max(c,.001)-Si)*(1-Math.exp(-c*8)),ko=Yt;let d=ef(Yt),v=Bo(Yt);Jl(v,Df?9:c),Ac+=((v-(Ff===null?v:Ff))/Math.max(c,.001)-Ac)*(1-Math.exp(-c*10)),Ff=v,ut.uZug.value=p(Ac*.11,-1.3,1.3),ut.uFront.value=v,ut.uZeit.value=xt,Qh.uniforms.uZeit.value=xt%10,ut.uPuls.value*=Math.exp(-c*2.2),ut.uFluss.value+=c*(.85+1.25*Math.max(0,Ac)),ut.uNebel.value=1-f(-3,2,v),Na.visible=ut.uNebel.value>.001,er+=(wr-er)*(1-Math.exp(-c*3.5)),Tr+=(Er-Tr)*(1-Math.exp(-c*3.5)),jr+=((Ar?1:0)-jr)*(1-Math.exp(-c*5)),ut.uMausAn.value=jr,Ar&&ut.uMaus.value.set(wr,-Er),Rr*=Math.exp(-c*1.4),Ho+=(Rr-Ho)*(1-Math.exp(-c*5));let _=p(er+Ho,-1.4,1.4);Dg(Yt,_),Lg(),Qo===null?v>=0&&i.classList.add("lw-gebrochen"):Qo<0&&v>=0?(Tc=xt,i.classList.add("lw-gebrochen"),ut.uWelle0.value.set(_r.x,_r.y,_r.z,xt),an.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):v<-.3&&Qo>=-.3&&i.classList.remove("lw-gebrochen"),Qo=v,ym!==null&&(Tc=xt-ym,ut.uWelle0.value.set(_r.x,_r.y,_r.z,Tc));let A=xt-Tc,k=A<6?Math.exp(-A*1.7):0,W=A<2?Math.exp(-A*11):0,O=A<3?Math.exp(-A*2.4)*(1-Math.exp(-A*22)):0,j=f(-2,-1.3,v),ee=f(-1.5,-1,v)*(1-f(14,22,v)),ne=.44*(1-f(-1.6,-.9,v)),de=Math.exp(-Math.pow((v+.86)/.1,2));Uo.material.uniforms.uZeichne.value=j,Uo.material.uniforms.uAn.value=1-f(12,20,v)*.9+de*1.5,Uo.visible=j>0&&v<24,Jr.uniforms.uLicht.value=ee,gp.uniforms.uLicht.value=ee,Jr.uniforms.uBruch.value=k,Jr.uniforms.uGlut.value=f(Je-2.5,Je+.1,v)*(1-f(10,20,v)*.7)+k*1.2,Jr.uniforms.uFarbig.value=f(-.1,.3,v),Do.visible=Zh.visible=ee>.002,Fo.material.uniforms.uInnen.value=p((v-Je)/-Je,0,1)*1.15,Fo.visible=v>Je&&v<26;let fe=f(-2,-1.3,v)*(1-f(.6,3.5,v)),Me=L+(Math.sin(xt*.5)*.012+er*.13)*fe;Math.abs(Me-Jo)>1e-5&&(Jo+=(Me-Jo)*(1-Math.exp(-c*7)),yg(Jo)),Oa.rotation.z=Jo-L+ne,Oa.rotation.x=Tr*.1*fe,Oa.rotation.y=Math.sin(xt*.3)*.03+er*.06*fe,Qs.material.uniforms.uBruch.value=k,Qs.material.uniforms.uGrell.value=W,Qs.material.uniforms.uRest.value=f(-.05,.4,v)*(1-f(3,7,v)),Qs.visible=v>-.1&&v<8,Us.material.uniforms.uR.value=A*.16,Us.material.uniforms.uA.value=A<5?Math.exp(-A*1.1)*1.4:0,Us.visible=A<5,ut.bandHell.value=1+k*.9;let Ne=-1,at=-1,Tt=0,ot=0;if(Ke.forEach((Ae,Vt)=>{let Kt=p((v-Ae.oben_s)/(Ae.unten_s+.4-Ae.oben_s),0,1),dn=f(Ae.s+1,Ae.s+2.6,d),kn=f(Ae.oben_s-2.2,Ae.oben_s-.3,v);Ae.auf=Kt,Ae.fern=dn,Ae.flaeche.uAuf.value=Kt,Ae.schein.uAn.value=f(.1,1,Kt),Ae.rahmen.uZeichne.value=kn,Ae.rahmen.uAn.value=1-.8*f(.05,.9,Kt),Ae.gruppe.visible=kn>0&&d<Ae.s+9,Kt>.985&&dn<.03&&(Ne=Vt),Kt>.3&&dn<.6&&(at=Vt),Kt>.805&&!Ae.fertig?(Ae.fertig=!0,Qo!==null&&Si>1e-5&&(Ae.moment=xt,ut.uWelle0.value.set(Ye,-Ae.s,0,xt),ut.uWelle1.value.set(Ye,-Ae.s,0,xt),an.ereignis("werk",Vt))):Kt<.5&&(Ae.fertig=!1);let nn=xt-Ae.moment,un=nn<3?Math.exp(-nn*3.2)*(1-Math.exp(-nn*30)):0;Ae.flaeche.uBlitz.value=un,Ae.schein.uAn.value*=1+2.6*un,Ae.ring.visible=nn<4.5,Ae.ring.visible&&(Ae.ring.material.uniforms.uR.value=nn*.2+.12,Ae.ring.material.uniforms.uA.value=Math.exp(-nn*1.2)*1.1),Tt=Math.max(Tt,un),ot=Math.max(ot,nn<3?Math.exp(-nn*2.6)*(1-Math.exp(-nn*22)):0);let gi=Ne===Vt?1:0;Ae.gruppe.rotation.y+=(er*.09*gi-Ae.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ae.gruppe.rotation.x+=(Tr*.06*gi-Ae.gruppe.rotation.x)*(1-Math.exp(-c*4))}),v>qe[0]-9&&!yr.length&&(yr=Jh.map(Ae=>ic(Ae,0))),Ne===0&&yr.length){ac+=c;let Ae=Ke[0].flaeche;ac>4.2?(Ae.uBild.value=yr[rc],rc=(rc+1)%yr.length,Ae.uBild2.value=yr[rc],Ae.uMisch.value=0,ac=0):Ae.uBild2.value!==sc&&(Ae.uMisch.value=f(3,4.2,ac))}if(v>qe[1]-12&&Eg(),Ji){let Ae=Ke[1].auf>.5&&Ke[1].fern<.6;if(Ae&&Ji.paused){let Kt=Ji.play();Kt&&Kt.catch&&Kt.catch(function(){})}else!Ae&&!Ji.paused&&Ji.pause();let Vt=Ke[1].flaeche;Vt.uMisch.value+=((No&&Ae?1:0)-Vt.uMisch.value)*(1-Math.exp(-c*3))}let qt=ks>0&&xt-ks>=0&&xt-ks<2?Math.exp(-(xt-ks)*9)*.6:0;ls.strength=.5+.22*f(.3,1,Yt)+W*.9+k*.2+Tt*.45+qt*.5,Qh.uniforms.uSaum.value=7e-4*f(-.5,.5,v)+k*.012+Math.min(.004,Math.abs(Si)*.02)*f(-.6,.4,v);let ht=Tp(d),Pt=xt-ks,It=ks>0&&Pt>=0&&Pt<3?Math.exp(-Pt*2.6)*(1-Math.exp(-Pt*22)):0,Sn=yp(d)+O*1.3+ot*.55+It*.45,In=Mp(d)+_*.3*ht+Math.sin(xt*.17)*.015*ht,$e=bp(d)-Tr*.5*ht+Math.sin(xt*.23)*.03*ht;if(Hs.set(Ep(d)+Math.sin(In)*Sn,-d+$e,Math.cos(In)*Sn),Wa.set(wp(d)+_*.42*ht,-d-Sp(d)-f(Xe-6,Xe-1,d)*wc-Tr*.2*ht,0),O>.001&&(Hs.x+=Math.sin(A*41)*.05*O,Hs.y+=Math.cos(A*53)*.05*O),It>.001&&(Hs.x+=Math.sin(Pt*37)*.025*It,Hs.y+=Math.cos(Pt*47)*.03*It),l){let Ae=Ke[0],Vt=f(ct-.2,ct+1.3,v)*(1-f(Ae.oben_s-7,Ae.oben_s-3.2,v))*1.05;Hs.x-=Vt,Wa.x-=Vt}{let Ae=f(.15,.85,ge(Yt)),Vt=Yt>=ce,Kt=Ae*jr*(1-f(C.eng[0],C.zuend-.002,Yt));Pr.identity(),Bf.set(0,1,0),Ae>.001&&Yt<C.zuend&&(jo.set(0,-v,0),Vt||Pr.slerp(av.copy(Za).invert(),Ae),Pr.multiply(ov.setFromEuler(lv.set(Tr*.05*Kt,er*.07*Kt,0))),Hs.sub(jo).applyQuaternion(Pr).add(jo),Wa.sub(jo).applyQuaternion(Pr).add(jo),Bf.applyQuaternion(Pr)),uv(v,Vt)}Ht.position.copy(Hs),Ht.up.copy(Bf),Ht.lookAt(Wa),Na.position.copy(Hs),ut.uFokus.value=Hs.distanceTo(Wa);let Jt=f(C.zuend-.004,C.zuend+.004,Yt)*(1-f(re-.01,re+.02,Yt));Ht.rotateZ(p(Si*1.4,-.07,.07)*(1-.7*f(1,6,d))*(1-Jt)-_*.055*ht*(1-.6*Jt));let cn=Ha+p(Math.abs(Si)*70,0,7)+O*6+ot*3.5+It*2.5;Math.abs(Ht.fov-cn)>.01&&(Ht.fov+=(cn-Ht.fov)*(1-Math.exp(-c*6)),Ht.updateProjectionMatrix()),Ht.updateMatrixWorld(),sv(c,Yt,v),rv(c,v);for(let Ae=0;Ae<qa.length;Ae++){let Vt=qa[Ae];Vt.wo&&Vt.zeige(Vt.wo())}if(af.forEach((Ae,Vt)=>{let Kt=Ke[Vt],dn=at===Vt;if(dn){Kt.gruppe.updateMatrixWorld();let kn=1e9,nn=1e9,un=-1e9,gi=-1e9;for(let fi=0;fi<4;fi++){Nf.set((fi%2?.5:-.5)*Kt.b,(fi<2?.5:-.5)*Kt.h,0).applyMatrix4(Kt.gruppe.matrixWorld).project(Ht);let Li=(Nf.x*.5+.5)*innerWidth,gs=(-Nf.y*.5+.5)*innerHeight;kn=Math.min(kn,Li),nn=Math.min(nn,gs),un=Math.max(un,Li),gi=Math.max(gi,gs)}Ae.style.left=kn+"px",Ae.style.top=nn+"px",Ae.style.width=un-kn+"px",Ae.style.height=gi-nn+"px"}Ae.hidden===dn&&(Ae.hidden=!dn,!dn&&nr&&nr.classList.remove("lw-tauchen"))}),zo){let Ae=performance.now(),Vt=Ae-Fp,Kt=!nf&&Yt<.02,dn=Ae<sf&&Vt>250,kn=ea>.5&&Yt<ce,nn=(Kt||dn||Vt>(kn?900:1800)&&Yt<oc-.04)&&!ms&&Yt<oc-.005;if(zo.classList.toggle("lw-an",nn),zo.classList.toggle("lw-gross",Kt||dn||kn&&Vt>2600),tf){let un=Kt?"Nach unten scrollen":at>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";tf.textContent!==un&&(tf.textContent=un)}}Yt<oc-.01&&(Bs*=Math.exp(-c*.8)),an.stille(Bs),an.takt(c,Yt,Si,v>=0,f(.86,oc+.02,Yt)),Do.visible&&(xp.forEach(Ae=>{Ae.userData.s=Ae.visible,Ae.visible=!1}),Qn.setRenderTarget(Xh),Qn.clear(),Qn.render(zn,Ht),Qn.setRenderTarget(null),xp.forEach(Ae=>{Ae.visible=Ae.userData.s})),Qr.render(c),Df&&(Df=!1,i.classList.add("lw-bereit"),Rc(l?5e3:3500),setTimeout(function(){yr.length||(yr=Jh.map((Vt,Kt)=>ic(Vt,Kt*450)))},3200)),hv()}let Ut={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function Rc(c){Ut.ruhBis=Math.max(Ut.ruhBis,performance.now()+c),Ut.t=0,Ut.n=0}function kf(c){let d=Ut.stufe,v=as[d],_=as[c],A=performance.now();if(c>d&&A-Ut.hochZeit<2e4&&(Ut.gesperrt[d]=!0),c<d&&(Ut.hochZeit=A),Ut.stufe=c,Ut.gut=0,Ut.schlecht=0,Ut.wechsel++,i.setAttribute("data-lw-stufe",c),ut.uMenge.value=_.menge,_.pr!==v.pr||_.schein!==v.schein){$s=_.schein,Qn.setPixelRatio(_.pr);let k=Yt;ff(),Yt=k,ko=k}Rc(1500)}function hv(){let c=performance.now(),d=Ut.letzt?(c-Ut.letzt)/1e3:0;if(Ut.letzt=c,!d||c<Ut.ruhBis){Ut.t=0,Ut.n=0;return}if(d>.2){Ut.t=0,Ut.n=0;return}if(Ut.t+=d,Ut.n++,Ut.t<2)return;let v=Ut.n/Ut.t;Ut.bps=v,Ut.t=0,Ut.n=0,Ut.pruef&&(v<Ut.pruef*1.1&&(Ut.fest=!0),Ut.pruef=0),v<(l?42:30)?(Ut.gut=0,++Ut.schlecht>=(l?2:3)&&Ut.stufe<as.length-1&&!Ut.fest&&(kf(Ut.stufe+1),Ut.pruef=v)):v>50?(Ut.schlecht=0,++Ut.gut>=(l?8:5)&&Ut.stufe>0&&!Ut.gesperrt[Ut.stufe-1]&&(Ut.fest=!1,kf(Ut.stufe-1))):(Ut.schlecht=0,Ut.gut=0)}n.has("p")&&(Ns=p(parseFloat(n.get("p"))||0,0,1),Sr=Ns);let Hf=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),fv={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Hf&&Ns===null){let c=zi.find(d=>d.ort===Hf[1])||zi.find(d=>d.ort===fv[Hf[1]]);c&&c.von>0&&(cc((c.von+c.bis)/2,!0),fc(),nf=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Yt,ort:Rp(Math.max(0,Yt)),tau:ef(Math.max(0,Yt)),front:ut.uFront.value,leicht:l,abstand:jh,ton:an.zustand(),pegel:an.pegel(),voraus:an.voraus?an.voraus():null,tonAn:an.laeuft(),leiser:an.leiser(),neigung:er+Ho,sEin:Je,funke:[li.x,li.y,li.z],punktOk:Vg}},wolke:function(){return De.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return wi.map(c=>[+De[c].vz.toFixed(2),+(De[c].g-De[c].reise).toFixed(3),+De[c].t.toFixed(2),Math.round(De[c].sx),Math.round(De[c].sy),De[c].zeigen?1:0,+De[c].lbl.toFixed(2),+(De[c].nah||0).toFixed(2),(De[c].spruch||"").replace(/<[^>]+>/g,""),+(De[c].bew||0).toFixed(2),De[c].schweif])},wolkeStand:function(){return{g:(Bo(Math.max(0,Yt))-Ie)/(mt-Ie),geburt:ge(Math.max(0,Yt)),wunschLetzt:Ya,wunschAb:gf,zeit:xt,roh:hf(Math.max(0,Yt)),dehnF:Os.f}},roh:function(c){return hf(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+ta.toFixed(2)};return wi.forEach(d=>{let v=De[d];if(v.zeigen){c.zeigen++;return}if(v.t>0){c.fliegt++;return}if(v.sperre>xt){c.sperre++;return}if(!(v.g-v.reise-vf>.035)){c.baldLos++;return}if(!wf(v,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return wi.forEach(d=>{let v=De[d],_=v.schild;if(!_||!_.da)return;let A=+_.el.style.opacity;if(!(A>.05))return;let k=_.el.getBoundingClientRect();c.push({text:(v.spruch||"").replace(/<[^>]+>/g,""),a:+A.toFixed(2),x0:Math.round(k.left),y0:Math.round(k.top),x1:Math.round(k.right),y1:Math.round(k.bottom),t:+v.t.toFixed(2),vz:+v.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(cs),funke:[Math.round(Qi),Math.round(ir)],tempo:+ta.toFixed(3),g:+vf.toFixed(3),winkel:+Xp.toFixed(3),punkte:De.filter(d=>d.sx>-900).length}},zuendung:function(){return{ringDa:+na.toFixed(3),kEng:+Ii.toFixed(3),koll:+Ts.toFixed(3),rRing:+xc.toFixed(3),ring:At.visible,front:+ut.uFront.value.toFixed(3),sZuend:wt,zuendZeit:ks,strahl:ie.visible,eingemuendet:+pm.toFixed(2),funke:[Ba.visible,+Ba.material.uniforms.uStark.value.toFixed(3),+Ba.scale.x.toFixed(4)],zufluesse:fn.map(c=>[+Ce(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:ie.material.uniforms.uKom.value.map(c=>c.toArray().map(d=>+d.toFixed(2))),hand:Yt>=ce,umweltGedreht:Fa.b.visible?+Fa.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=as[Ut.stufe];return{stufe:Ut.stufe,von:as.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Ut.bps),wechsel:Ut.wechsel,gesperrt:Object.keys(Ut.gesperrt).join(",")}},stufe:function(c){return kf(p(c|0,0,as.length-1)),as[Ut.stufe]},szene:zn,oeffne:Np,zu:uc,klang:an,schild:pc,schilder:qa,kamera:Ht,zeiger:function(c,d){wr=c,Er=d,Ar=!0,lf=!0,Bp+=.05},setze:function(c,d){if(c===null){Ns=null,fc();return}Ns=p(+c||0,0,1),Sr=Ns,d&&(Yt=Ns,ko=Ns)}},(function(){let d=[],v=[],_=null;try{zn.traverse(function(A){A.visible||(d.push(A),A.visible=!0),A.frustumCulled&&(v.push(A),A.frustumCulled=!1)}),_=new xi(32,32,{type:Zi}),Qn.setRenderTarget(_),Qn.render(zn,Ht)}catch(A){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",A)}finally{try{Qn.setRenderTarget(null),_&&_.dispose()}catch{}d.forEach(function(A){A.visible=!1}),v.forEach(function(A){A.frustumCulled=!0})}})(),requestAnimationFrame(zf)})();
