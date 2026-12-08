/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-l.src.js */
var Lp=0,lf=1,Dp=2;var cf=1,Up=2,Qi=3,Di=0,Nn=1,Bn=2,Ui=0,xr=1,Qs=2,uf=3,hf=4,Tc=5,Zs=100,Fp=101,Np=102,Bp=103,Op=104,zp=200,Ac=201,kp=202,Hp=203,Yl=204,ha=205,Vp=206,Gp=207,Wp=208,Xp=209,qp=210,Zp=211,Yp=212,Kp=213,$p=214,Rc=0,Cc=1,Pc=2,_r=3,Ic=4,Lc=5,Dc=6,Uc=7,ff=0,Jp=1,Qp=2,ys=0,Fc=1,Nc=2,Bc=3,Oc=4,jp=5,zc=6,ya=7;var df=300,Rr=301,Cr=302,kc=303,Hc=304,Uo=306,fa=1e3,qs=1001,Kl=1002,Zn=1003,em=1004;var Fo=1005;var Qn=1006,Vc=1007;var js=1008;var ji=1009,pf=1010,mf=1011,Ma=1012,Gc=1013,er=1014,Si=1015,jn=1016,Wc=1017,Xc=1018,Pr=1020,gf=35902,vf=1021,xf=1022,ei=1023,_f=1024,yf=1025,vr=1026,yr=1027,Mf=1028,qc=1029,bf=1030,Zc=1031;var Yc=1033,No=33776,Bo=33777,Oo=33778,zo=33779,Kc=35840,$c=35841,Jc=35842,Qc=35843,jc=36196,eu=37492,tu=37496,nu=37808,iu=37809,su=37810,ru=37811,au=37812,ou=37813,lu=37814,cu=37815,uu=37816,hu=37817,fu=37818,du=37819,pu=37820,mu=37821,ko=36492,gu=36494,vu=36495,Sf=36283,xu=36284,_u=36285,yu=36286;var ao=2300,$l=2301,Zl=2302,Kh=2400,$h=2401,Jh=2402;var tm=3200,nm=3201;var im=0,sm=1,Ms="",Un="srgb",Mr="srgb-linear",oo="linear",Yt="srgb";var gr=7680;var Qh=519,rm=512,am=513,om=514,Ef=515,lm=516,cm=517,um=518,hm=519,jh=35044,Fi=35048;var wf="300 es",$i=2e3,lo=2001,gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sh=Math.PI/180,Jl=180/Math.PI;function ba(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function Fg(i,e){return(i%e+e)%e}function Eh(i,e,t){return(1-t)*i+t*e}function Qa(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],f=n[4],d=n[7],h=n[2],p=n[5],x=n[8],b=s[0],g=s[3],m=s[6],I=s[1],A=s[4],w=s[7],z=s[2],D=s[5],U=s[8];return r[0]=a*b+o*I+l*z,r[3]=a*g+o*A+l*D,r[6]=a*m+o*w+l*U,r[1]=u*b+f*I+d*z,r[4]=u*g+f*A+d*D,r[7]=u*m+f*w+d*U,r[2]=h*b+p*I+x*z,r[5]=h*g+p*A+x*D,r[8]=h*m+p*w+x*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return t*a*f-t*o*u-n*r*f+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],d=f*a-o*u,h=o*l-f*r,p=u*r-a*l,x=t*d+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=d*b,e[1]=(s*u-f*n)*b,e[2]=(o*n-s*a)*b,e[3]=h*b,e[4]=(f*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*l-u*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wh.makeScale(e,t)),this}rotate(e){return this.premultiply(wh.makeRotation(-e)),this}translate(e,t){return this.premultiply(wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wh=new At;function Tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fm(){let i=da("canvas");return i.style.display="block",i}var np={};function Ir(i){i in np||(np[i]=!0,console.warn(i))}function dm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function pm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ip=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ng(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?oo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:e,whitePoint:n,transfer:oo,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:n,transfer:Yt,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var Ht=Ng();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ca(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $r,Ql=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$r===void 0&&($r=da("canvas")),$r.width=e.width,$r.height=e.height;let n=$r.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bg=0,co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=ba(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Og=0,Yn=class i extends gs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qs,s=qs,r=Qn,a=js,o=ei,l=ji,u=i.DEFAULT_ANISOTROPY,f=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ba(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fa:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case Kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fa:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case Kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=df;Yn.DEFAULT_ANISOTROPY=1;var Jt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],f=l[4],d=l[8],h=l[1],p=l[5],x=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+b)<.1&&Math.abs(x+g)<.1&&Math.abs(u+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(u+1)/2,w=(p+1)/2,z=(m+1)/2,D=(f+h)/4,U=(d+b)/4,H=(x+g)/4;return A>w&&A>z?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=D/n,r=U/n):w>z?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=D/s,r=H/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=U/r,s=H/r),this.set(n,s,r,t),this}let I=Math.sqrt((g-x)*(g-x)+(d-b)*(d-b)+(h-f)*(h-f));return Math.abs(I)<.001&&(I=1),this.x=(g-x)/I,this.y=(d-b)/I,this.z=(h-f)/I,this.w=Math.acos((u+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jl=class extends gs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=x,e[t+3]=b;return}if(d!==b||l!==h||u!==p||f!==x){let g=1-o,m=l*h+u*p+f*x+d*b,I=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){let z=Math.sqrt(A),D=Math.atan2(z,m*I);g=Math.sin(g*D)/z,o=Math.sin(o*D)/z}let w=o*I;if(l=l*g+h*w,u=u*g+p*w,f=f*g+x*w,d=d*g+b*w,g===1-o){let z=1/Math.sqrt(l*l+u*u+f*f+d*d);l*=z,u*=z,f*=z,d*=z}}e[t]=l,e[t+1]=u,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],f=n[s+3],d=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+f*d+l*p-u*h,e[t+1]=l*x+f*h+u*d-o*p,e[t+2]=u*x+f*p+o*h-l*d,e[t+3]=f*x-o*d-l*h-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*f*d+u*p*x,this._y=u*p*d-h*f*x,this._z=u*f*x+h*p*d,this._w=u*f*d-h*p*x;break;case"YXZ":this._x=h*f*d+u*p*x,this._y=u*p*d-h*f*x,this._z=u*f*x-h*p*d,this._w=u*f*d+h*p*x;break;case"ZXY":this._x=h*f*d-u*p*x,this._y=u*p*d+h*f*x,this._z=u*f*x+h*p*d,this._w=u*f*d-h*p*x;break;case"ZYX":this._x=h*f*d-u*p*x,this._y=u*p*d+h*f*x,this._z=u*f*x-h*p*d,this._w=u*f*d+h*p*x;break;case"YZX":this._x=h*f*d+u*p*x,this._y=u*p*d+h*f*x,this._z=u*f*x-h*p*d,this._w=u*f*d-h*p*x;break;case"XZY":this._x=h*f*d-u*p*x,this._y=u*p*d-h*f*x,this._z=u*f*x+h*p*d,this._w=u*f*d+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],f=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-u)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+u)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-u)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+u)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,f=t._w;return this._x=n*f+a*o+s*u-r*l,this._y=s*f+a*l+r*o-n*u,this._z=r*f+a*u+n*l-s*o,this._w=a*f-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),f=Math.atan2(u,o),d=Math.sin((1-t)*f)/u,h=Math.sin(t*f)/u;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),f=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*u+a*d-o*f,this.y=n+l*f+o*u-r*d,this.z=s+l*d+r*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new O,rp=new Fn,Ys=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bl.copy(n.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),Sl.subVectors(this.max,ja),Jr.subVectors(e.a,ja),Qr.subVectors(e.b,ja),jr.subVectors(e.c,ja),zs.subVectors(Qr,Jr),ks.subVectors(jr,Qr),fr.subVectors(Jr,jr);let t=[0,-zs.z,zs.y,0,-ks.z,ks.y,0,-fr.z,fr.y,zs.z,0,-zs.x,ks.z,0,-ks.x,fr.z,0,-fr.x,-zs.y,zs.x,0,-ks.y,ks.x,0,-fr.y,fr.x,0];return!Rh(t,Jr,Qr,jr,Sl)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,Jr,Qr,jr,Sl))?!1:(El.crossVectors(zs,ks),t=[El.x,El.y,El.z],Rh(t,Jr,Qr,jr,Sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},us=[new O,new O,new O,new O,new O,new O,new O,new O],Pi=new O,bl=new Ys,Jr=new O,Qr=new O,jr=new O,zs=new O,ks=new O,fr=new O,ja=new O,Sl=new O,El=new O,dr=new O;function Rh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){dr.fromArray(i,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),u=t.dot(dr),f=n.dot(dr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var zg=new Ys,eo=new O,Ch=new O,Ks=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(Ch)),this.expandByPoint(eo.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hs=new O,Ph=new O,wl=new O,Hs=new O,Ih=new O,Tl=new O,Lh=new O,br=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ph.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),Hs.copy(this.origin).sub(Ph);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wl),o=Hs.dot(this.direction),l=-Hs.dot(wl),u=Hs.lengthSq(),f=Math.abs(1-a*a),d,h,p,x;if(f>0)if(d=a*l-o,h=a*o-l,x=r*f,d>=0)if(h>=-x)if(h<=x){let b=1/f;d*=b,h*=b,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+u}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+u;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+u;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+u):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+u):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+u);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ph).addScaledVector(wl,h),p}intersectSphere(e,t){hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(n=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(n=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,s,r){Ih.subVectors(t,e),Tl.subVectors(n,e),Lh.crossVectors(Ih,Tl);let a=this.direction.dot(Lh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hs.subVectors(this.origin,e);let l=o*this.direction.dot(Tl.crossVectors(Hs,Tl));if(l<0)return null;let u=o*this.direction.dot(Ih.cross(Hs));if(u<0||l+u>a)return null;let f=-o*Hs.dot(Lh);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class i{constructor(e,t,n,s,r,a,o,l,u,f,d,h,p,x,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,f,d,h,p,x,b,g)}set(e,t,n,s,r,a,o,l,u,f,d,h,p,x,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=u,m[6]=f,m[10]=d,m[14]=h,m[3]=p,m[7]=x,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ea.setFromMatrixColumn(e,0).length(),r=1/ea.setFromMatrixColumn(e,1).length(),a=1/ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*f,p=a*d,x=o*f,b=o*d;t[0]=l*f,t[4]=-l*d,t[8]=u,t[1]=p+x*u,t[5]=h-b*u,t[9]=-o*l,t[2]=b-h*u,t[6]=x+p*u,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,p=l*d,x=u*f,b=u*d;t[0]=h+b*o,t[4]=x*o-p,t[8]=a*u,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-x,t[6]=b+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,p=l*d,x=u*f,b=u*d;t[0]=h-b*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*f,t[9]=b-h*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,p=a*d,x=o*f,b=o*d;t[0]=l*f,t[4]=x*u-p,t[8]=h*u+b,t[1]=l*d,t[5]=b*u+h,t[9]=p*u-x,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*u,x=o*l,b=o*u;t[0]=l*f,t[4]=b-h*d,t[8]=x*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-u*f,t[6]=p*d+x,t[10]=h-b*d}else if(e.order==="XZY"){let h=a*l,p=a*u,x=o*l,b=o*u;t[0]=l*f,t[4]=-d,t[8]=u*f,t[1]=h*d+b,t[5]=a*f,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*f,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kg,e,Hg)}lookAt(e,t,n){let s=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Vs.crossVectors(n,ui),Vs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Vs.crossVectors(n,ui)),Vs.normalize(),Al.crossVectors(ui,Vs),s[0]=Vs.x,s[4]=Al.x,s[8]=ui.x,s[1]=Vs.y,s[5]=Al.y,s[9]=ui.y,s[2]=Vs.z,s[6]=Al.z,s[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],f=n[1],d=n[5],h=n[9],p=n[13],x=n[2],b=n[6],g=n[10],m=n[14],I=n[3],A=n[7],w=n[11],z=n[15],D=s[0],U=s[4],H=s[8],R=s[12],M=s[1],L=s[5],re=s[9],Y=s[13],W=s[2],ce=s[6],K=s[10],ye=s[14],J=s[3],Re=s[7],ke=s[11],Qe=s[15];return r[0]=a*D+o*M+l*W+u*J,r[4]=a*U+o*L+l*ce+u*Re,r[8]=a*H+o*re+l*K+u*ke,r[12]=a*R+o*Y+l*ye+u*Qe,r[1]=f*D+d*M+h*W+p*J,r[5]=f*U+d*L+h*ce+p*Re,r[9]=f*H+d*re+h*K+p*ke,r[13]=f*R+d*Y+h*ye+p*Qe,r[2]=x*D+b*M+g*W+m*J,r[6]=x*U+b*L+g*ce+m*Re,r[10]=x*H+b*re+g*K+m*ke,r[14]=x*R+b*Y+g*ye+m*Qe,r[3]=I*D+A*M+w*W+z*J,r[7]=I*U+A*L+w*ce+z*Re,r[11]=I*H+A*re+w*K+z*ke,r[15]=I*R+A*Y+w*ye+z*Qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],f=e[2],d=e[6],h=e[10],p=e[14],x=e[3],b=e[7],g=e[11],m=e[15];return x*(+r*l*d-s*u*d-r*o*h+n*u*h+s*o*p-n*l*p)+b*(+t*l*p-t*u*h+r*a*h-s*a*p+s*u*f-r*l*f)+g*(+t*u*d-t*o*p-r*a*d+n*a*p+r*o*f-n*u*f)+m*(-s*o*f-t*l*d+t*o*h+s*a*d-n*a*h+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],d=e[9],h=e[10],p=e[11],x=e[12],b=e[13],g=e[14],m=e[15],I=d*g*u-b*h*u+b*l*p-o*g*p-d*l*m+o*h*m,A=x*h*u-f*g*u-x*l*p+a*g*p+f*l*m-a*h*m,w=f*b*u-x*d*u+x*o*p-a*b*p-f*o*m+a*d*m,z=x*d*l-f*b*l-x*o*h+a*b*h+f*o*g-a*d*g,D=t*I+n*A+s*w+r*z;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return e[0]=I*U,e[1]=(b*h*r-d*g*r-b*s*p+n*g*p+d*s*m-n*h*m)*U,e[2]=(o*g*r-b*l*r+b*s*u-n*g*u-o*s*m+n*l*m)*U,e[3]=(d*l*r-o*h*r-d*s*u+n*h*u+o*s*p-n*l*p)*U,e[4]=A*U,e[5]=(f*g*r-x*h*r+x*s*p-t*g*p-f*s*m+t*h*m)*U,e[6]=(x*l*r-a*g*r-x*s*u+t*g*u+a*s*m-t*l*m)*U,e[7]=(a*h*r-f*l*r+f*s*u-t*h*u-a*s*p+t*l*p)*U,e[8]=w*U,e[9]=(x*d*r-f*b*r-x*n*p+t*b*p+f*n*m-t*d*m)*U,e[10]=(a*b*r-x*o*r+x*n*u-t*b*u-a*n*m+t*o*m)*U,e[11]=(f*o*r-a*d*r-f*n*u+t*d*u+a*n*p-t*o*p)*U,e[12]=z*U,e[13]=(f*b*s-x*d*s+x*n*h-t*b*h-f*n*g+t*d*g)*U,e[14]=(x*o*s-a*b*s-x*n*l+t*b*l+a*n*g-t*o*g)*U,e[15]=(a*d*s-f*o*s+f*n*l-t*d*l-a*n*h+t*o*h)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,f=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,f*o+n,f*l-s*a,0,u*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,f=a+a,d=o+o,h=r*u,p=r*f,x=r*d,b=a*f,g=a*d,m=o*d,I=l*u,A=l*f,w=l*d,z=n.x,D=n.y,U=n.z;return s[0]=(1-(b+m))*z,s[1]=(p+w)*z,s[2]=(x-A)*z,s[3]=0,s[4]=(p-w)*D,s[5]=(1-(h+m))*D,s[6]=(g+I)*D,s[7]=0,s[8]=(x+A)*U,s[9]=(g-I)*U,s[10]=(1-(h+b))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ea.set(s[0],s[1],s[2]).length(),a=ea.set(s[4],s[5],s[6]).length(),o=ea.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ii.copy(this);let u=1/r,f=1/a,d=1/o;return Ii.elements[0]*=u,Ii.elements[1]*=u,Ii.elements[2]*=u,Ii.elements[4]*=f,Ii.elements[5]*=f,Ii.elements[6]*=f,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,t.setFromRotationMatrix(Ii),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=$i){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),p,x;if(o===$i)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===lo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$i){let l=this.elements,u=1/(t-e),f=1/(n-s),d=1/(a-r),h=(t+e)*u,p=(n+s)*f,x,b;if(o===$i)x=(a+r)*d,b=-2*d;else if(o===lo)x=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=b,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ea=new O,Ii=new cn,kg=new O(0,0,0),Hg=new O(1,1,1),Vs=new O,Al=new O,ui=new O,ap=new cn,op=new Fn,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ap,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vg=0,lp=new O,ta=new Fn,fs=new cn,Rl=new O,to=new O,Gg=new O,Wg=new Fn,cp=new O(1,0,0),up=new O(0,1,0),hp=new O(0,0,1),fp={type:"added"},Xg={type:"removed"},na={type:"childadded",child:null},Dh={type:"childremoved",child:null},ai=class i extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Mi,n=new Fn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new cn},normalMatrix:{value:new At}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(cp,e)}rotateY(e){return this.rotateOnAxis(up,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return lp.copy(e).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cp,e)}translateY(e){return this.translateOnAxis(up,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rl.copy(e):Rl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(to,Rl,this.up):fs.lookAt(Rl,to,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),ta.setFromRotationMatrix(fs),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fp),na.child=e,this.dispatchEvent(na),na.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xg),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fp),na.child=e,this.dispatchEvent(na),na.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,Gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,Wg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let d=l[u];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ai.DEFAULT_UP=new O(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new O,ds=new O,Uh=new O,ps=new O,ia=new O,sa=new O,dp=new O,Fh=new O,Nh=new O,Bh=new O,Oh=new Jt,zh=new Jt,kh=new Jt,Xs=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Li.subVectors(e,t),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Li.subVectors(s,t),ds.subVectors(n,t),Uh.subVectors(e,t);let a=Li.dot(Li),o=Li.dot(ds),l=Li.dot(Uh),u=ds.dot(ds),f=ds.dot(Uh),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(u*l-o*f)*h,x=(a*f-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oh.setScalar(0),zh.setScalar(0),kh.setScalar(0),Oh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,n),kh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oh,r.x),a.addScaledVector(zh,r.y),a.addScaledVector(kh,r.z),a}static isFrontFacing(e,t,n,s){return Li.subVectors(n,t),ds.subVectors(e,t),Li.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Li.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ia.subVectors(s,n),sa.subVectors(r,n),Fh.subVectors(e,n);let l=ia.dot(Fh),u=sa.dot(Fh);if(l<=0&&u<=0)return t.copy(n);Nh.subVectors(e,s);let f=ia.dot(Nh),d=sa.dot(Nh);if(f>=0&&d<=f)return t.copy(s);let h=l*d-f*u;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(ia,a);Bh.subVectors(e,r);let p=ia.dot(Bh),x=sa.dot(Bh);if(x>=0&&p<=x)return t.copy(r);let b=p*u-l*x;if(b<=0&&u>=0&&x<=0)return o=u/(u-x),t.copy(n).addScaledVector(sa,o);let g=f*x-p*d;if(g<=0&&d-f>=0&&p-x>=0)return dp.subVectors(r,s),o=(d-f)/(d-f+(p-x)),t.copy(s).addScaledVector(dp,o);let m=1/(g+b+h);return a=b*m,o=h*m,t.copy(n).addScaledVector(ia,a).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function Hh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ht.workingColorSpace){if(e=Fg(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hh(a,r,e+1/3),this.g=Hh(a,r,e),this.b=Hh(a,r,e-1/3)}return Ht.toWorkingColorSpace(this,s),this}setStyle(e,t=Un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let n=gm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Ht.fromWorkingColorSpace(Xn.copy(this),e),Math.round(zt(Xn.r*255,0,255))*65536+Math.round(zt(Xn.g*255,0,255))*256+Math.round(zt(Xn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.fromWorkingColorSpace(Xn.copy(this),t);let n=Xn.r,s=Xn.g,r=Xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,f=(o+a)/2;if(o===a)l=0,u=0;else{let d=a-o;switch(u=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,t=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Un){Ht.fromWorkingColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,s=Xn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gs),this.setHSL(Gs.h+e,Gs.s+t,Gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gs),e.getHSL(Cl);let n=Eh(Gs.h,Cl.h,t),s=Eh(Gs.s,Cl.s,t),r=Eh(Gs.l,Cl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Et;Et.NAMES=gm;var qg=0,vs=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ba(),this.name="",this.type="Material",this.blending=xr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=ha,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==Zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Sr=class extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yn=new O,Pl=new Se,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pl.fromBufferAttribute(this,t),Pl.applyMatrix3(e),this.setXY(t,Pl.x,Pl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qa(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ri(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qa(t,this.array)),t}setX(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qa(t,this.array)),t}setY(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qa(t,this.array)),t}setW(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),n=ri(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),n=ri(n,this.array),s=ri(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),n=ri(n,this.array),s=ri(s,this.array),r=ri(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jh&&(e.usage=this.usage),e}};var ho=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fo=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ln=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zg=0,_i=new cn,Vh=new ai,ra=new O,hi=new Ys,no=new Ys,Dn=new O,en=class i extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=ba(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?fo:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new At().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ln(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];no.setFromBufferAttribute(o),this.morphTargetsRelative?(Dn.addVectors(hi.min,no.min),hi.expandByPoint(Dn),Dn.addVectors(hi.max,no.max),hi.expandByPoint(Dn)):(hi.expandByPoint(no.min),hi.expandByPoint(no.max))}hi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Dn.fromBufferAttribute(o,u),l&&(ra.fromBufferAttribute(e,u),Dn.add(ra)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<n.count;H++)o[H]=new O,l[H]=new O;let u=new O,f=new O,d=new O,h=new Se,p=new Se,x=new Se,b=new O,g=new O;function m(H,R,M){u.fromBufferAttribute(n,H),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,M),h.fromBufferAttribute(r,H),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,M),f.sub(u),d.sub(u),p.sub(h),x.sub(h);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(b.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(L),o[H].add(b),o[R].add(b),o[M].add(b),l[H].add(g),l[R].add(g),l[M].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let H=0,R=I.length;H<R;++H){let M=I[H],L=M.start,re=M.count;for(let Y=L,W=L+re;Y<W;Y+=3)m(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let A=new O,w=new O,z=new O,D=new O;function U(H){z.fromBufferAttribute(s,H),D.copy(z);let R=o[H];A.copy(R),A.sub(z.multiplyScalar(z.dot(R))).normalize(),w.crossVectors(D,R);let L=w.dot(l[H])<0?-1:1;a.setXYZW(H,A.x,A.y,A.z,L)}for(let H=0,R=I.length;H<R;++H){let M=I[H],L=M.start,re=M.count;for(let Y=L,W=L+re;Y<W;Y+=3)U(e.getX(Y+0)),U(e.getX(Y+1)),U(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,u=new O,f=new O,d=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,g),o.add(f),l.add(f),u.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,d=o.normalized,h=new u.constructor(l.length*f),p=0,x=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*f;for(let m=0;m<f;m++)h[x++]=u[p++]}return new bt(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let f=0,d=u.length;f<d;f++){let h=u[f],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let d=0,h=u.length;d<h;d++){let p=u[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(t))}let r=e.morphAttributes;for(let u in r){let f=[],d=r[u];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,f=a.length;u<f;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pp=new cn,pr=new br,Il=new Ks,mp=new O,Ll=new O,Dl=new O,Ul=new O,Gh=new O,Fl=new O,gp=new O,Nl=new O,Kt=class extends ai{constructor(e=new en,t=new Sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fl.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let f=o[l],d=r[l];f!==0&&(Gh.fromBufferAttribute(d,e),a?Fl.addScaledVector(Gh,f):Fl.addScaledVector(Gh.sub(t),f))}t.add(Fl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(Il.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Il,mp)===null||pr.origin.distanceToSquared(mp)>(e.far-e.near)**2))&&(pp.copy(r).invert(),pr.copy(e.ray).applyMatrix4(pp),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let g=h[x],m=a[g.materialIndex],I=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let w=I,z=A;w<z;w+=3){let D=o.getX(w),U=o.getX(w+1),H=o.getX(w+2);s=Bl(this,m,e,n,u,f,d,D,U,H),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let g=x,m=b;g<m;g+=3){let I=o.getX(g),A=o.getX(g+1),w=o.getX(g+2);s=Bl(this,a,e,n,u,f,d,I,A,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let g=h[x],m=a[g.materialIndex],I=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=I,z=A;w<z;w+=3){let D=w,U=w+1,H=w+2;s=Bl(this,m,e,n,u,f,d,D,U,H),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let g=x,m=b;g<m;g+=3){let I=g,A=g+1,w=g+2;s=Bl(this,a,e,n,u,f,d,I,A,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Yg(i,e,t,n,s,r,a,o){let l;if(e.side===Nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;Nl.copy(o),Nl.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Nl);return u<t.near||u>t.far?null:{distance:u,point:Nl.clone(),object:i}}function Bl(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,Ll),i.getVertexPosition(l,Dl),i.getVertexPosition(u,Ul);let f=Yg(i,e,t,n,Ll,Dl,Ul,gp);if(f){let d=new O;Xs.getBarycoord(gp,Ll,Dl,Ul,d),s&&(f.uv=Xs.getInterpolatedAttribute(s,o,l,u,d,new Se)),r&&(f.uv1=Xs.getInterpolatedAttribute(r,o,l,u,d,new Se)),a&&(f.normal=Xs.getInterpolatedAttribute(a,o,l,u,d,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new O,materialIndex:0};Xs.getNormal(Ll,Dl,Ul,h.normal),f.face=h,f.barycoord=d}return f}var ma=class i extends en{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],f=[],d=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ln(u,3)),this.setAttribute("normal",new ln(f,3)),this.setAttribute("uv",new ln(d,2));function x(b,g,m,I,A,w,z,D,U,H,R){let M=w/U,L=z/H,re=w/2,Y=z/2,W=D/2,ce=U+1,K=H+1,ye=0,J=0,Re=new O;for(let ke=0;ke<K;ke++){let Qe=ke*L-Y;for(let wt=0;wt<ce;wt++){let Zt=wt*M-re;Re[b]=Zt*I,Re[g]=Qe*A,Re[m]=W,u.push(Re.x,Re.y,Re.z),Re[b]=0,Re[g]=0,Re[m]=D>0?1:-1,f.push(Re.x,Re.y,Re.z),d.push(wt/U),d.push(1-ke/H),ye+=1}}for(let ke=0;ke<H;ke++)for(let Qe=0;Qe<U;Qe++){let wt=h+Qe+ce*ke,Zt=h+Qe+ce*(ke+1),ae=h+(Qe+1)+ce*(ke+1),fe=h+(Qe+1)+ce*ke;l.push(wt,Zt,fe),l.push(Zt,ae,fe),J+=6}o.addGroup(p,J,R),p+=J,h+=ye}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kn(i){let e={};for(let t=0;t<i.length;t++){let n=Lr(i[t]);for(let s in n)e[s]=n[s]}return e}function Kg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Af(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}var bs={clone:Lr,merge:Kn},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=Kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},po=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=$i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ws=new O,vp=new Se,xp=new Se,qn=class extends po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,vp,xp),t.subVectors(xp,vp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},aa=-90,oa=1,tc=class extends ai{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(aa,oa,e,t);s.layers=this.layers,this.add(s);let r=new qn(aa,oa,e,t);r.layers=this.layers,this.add(r);let a=new qn(aa,oa,e,t);a.layers=this.layers,this.add(a);let o=new qn(aa,oa,e,t);o.layers=this.layers,this.add(o);let l=new qn(aa,oa,e,t);l.layers=this.layers,this.add(l);let u=new qn(aa,oa,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===$i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(d,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},mo=class extends Yn{constructor(e,t,n,s,r,a,o,l,u,f){e=e!==void 0?e:[],t=t!==void 0?t:Rr,super(e,t,n,s,r,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nc=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ma(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Ui});r.uniforms.tEquirect.value=t;let a=new Kt(s,r),o=t.minFilter;return t.minFilter===js&&(t.minFilter=Qn),new tc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var go=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Er=class extends Yn{constructor(e=null,t=1,n=1,s,r,a,o,l,u=Zn,f=Zn,d,h){super(null,a,o,l,u,f,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wh=new O,Qg=new O,jg=new At,yi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wh.subVectors(n,t).cross(Qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jg.getNormalMatrix(e),s=this.coplanarPoint(Wh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new Ks,Ol=new O,vo=class{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$i){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],f=s[5],d=s[6],h=s[7],p=s[8],x=s[9],b=s[10],g=s[11],m=s[12],I=s[13],A=s[14],w=s[15];if(n[0].setComponents(l-r,h-u,g-p,w-m).normalize(),n[1].setComponents(l+r,h+u,g+p,w+m).normalize(),n[2].setComponents(l+a,h+f,g+x,w+I).normalize(),n[3].setComponents(l-a,h-f,g-x,w-I).normalize(),n[4].setComponents(l-o,h-d,g-b,w-A).normalize(),t===$i)n[5].setComponents(l+o,h+d,g+b,w+A).normalize();else if(t===lo)n[5].setComponents(o,d,b,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){return mr.center.set(0,0,0),mr.radius=.7071067811865476,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ol.x=s.normal.x>0?e.max.x:e.min.x,Ol.y=s.normal.y>0?e.max.y:e.min.y,Ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ic=class extends vs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sc=new O,rc=new O,_p=new cn,io=new br,zl=new Ks,Xh=new O,yp=new O,ac=class extends ai{constructor(e=new en,t=new ic){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)sc.fromBufferAttribute(t,s-1),rc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=sc.distanceTo(rc);e.setAttribute("lineDistance",new ln(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(s),zl.radius+=r,e.ray.intersectsSphere(zl)===!1)return;_p.copy(s).invert(),io.copy(e.ray).applyMatrix4(_p);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let b=p,g=x-1;b<g;b+=u){let m=f.getX(b),I=f.getX(b+1),A=kl(this,e,io,l,m,I);A&&t.push(A)}if(this.isLineLoop){let b=f.getX(x-1),g=f.getX(p),m=kl(this,e,io,l,b,g);m&&t.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let b=p,g=x-1;b<g;b+=u){let m=kl(this,e,io,l,b,b+1);m&&t.push(m)}if(this.isLineLoop){let b=kl(this,e,io,l,x-1,p);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kl(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(sc.fromBufferAttribute(a,s),rc.fromBufferAttribute(a,r),t.distanceSqToSegment(sc,rc,Xh,yp)>n)return;Xh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xh);if(!(l<e.near||l>e.far))return{distance:l,point:yp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Mp=new O,bp=new O,xs=class extends ac{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mp.fromBufferAttribute(t,s),bp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mp.distanceTo(bp);e.setAttribute("lineDistance",new ln(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oc=class extends vs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sp=new cn,ef=new br,Hl=new Ks,Vl=new O,_s=class extends ai{constructor(e=new en,t=new oc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(s),Hl.radius+=r,e.ray.intersectsSphere(Hl)===!1)return;Sp.copy(s).invert(),ef.copy(e.ray).applyMatrix4(Sp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=h,b=p;x<b;x++){let g=u.getX(x);Vl.fromBufferAttribute(d,g),Ep(Vl,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=h,b=p;x<b;x++)Vl.fromBufferAttribute(d,x),Ep(Vl,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ep(i,e,t,n,s,r,a){let o=ef.distanceSqToPoint(i);if(o<t){let l=new O;ef.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ji=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},xo=class extends Yn{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Qn,this.magFilter=r!==void 0?r:Qn,this.generateMipmaps=!1;let f=this;function d(){f.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var _o=class extends Yn{constructor(e,t,n,s,r,a,o,l,u,f=vr){if(f!==vr&&f!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===vr&&(n=er),n===void 0&&f===yr&&(n=Pr),super(null,s,r,a,o,l,f,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Zn,this.minFilter=l!==void 0?l:Zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,p=(a-f)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new O,s=[],r=[],a=[],o=new O,l=new cn;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new O)}r[0]=new O,a[0]=new O;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),h<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(zt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(zt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ga=class extends fi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=u-this.aY;l=h*f-p*d+this.aX,u=h*d+p*f+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lc=class extends ga{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,f,d){let h=(a-r)/u-(o-r)/(u+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+d)+(l-o)/d;h*=f,p*=f,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Gl=new O,qh=new Rf,Zh=new Rf,Yh=new Rf,cc=class extends fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,f;this.closed||o>0?u=s[(o-1)%r]:(Gl.subVectors(s[0],s[1]).add(s[0]),u=Gl);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Gl.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Gl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(u.distanceToSquared(d),p),b=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(f),p);b<1e-4&&(b=1),x<1e-4&&(x=b),g<1e-4&&(g=b),qh.initNonuniformCatmullRom(u.x,d.x,h.x,f.x,x,b,g),Zh.initNonuniformCatmullRom(u.y,d.y,h.y,f.y,x,b,g),Yh.initNonuniformCatmullRom(u.z,d.z,h.z,f.z,x,b,g)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(u.x,d.x,h.x,f.x,this.tension),Zh.initCatmullRom(u.y,d.y,h.y,f.y,this.tension),Yh.initCatmullRom(u.z,d.z,h.z,f.z,this.tension));return n.set(qh.calc(l),Zh.calc(l),Yh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function e0(i,e){let t=1-i;return t*t*e}function t0(i,e){return 2*(1-i)*i*e}function n0(i,e){return i*i*e}function so(i,e,t,n){return e0(i,e)+t0(i,t)+n0(i,n)}function i0(i,e){let t=1-i;return t*t*t*e}function s0(i,e){let t=1-i;return 3*t*t*i*e}function r0(i,e){return 3*(1-i)*i*i*e}function a0(i,e){return i*i*i*e}function ro(i,e,t,n,s){return i0(i,e)+s0(i,t)+r0(i,n)+a0(i,s)}var yo=class extends fi{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ro(e,s.x,r.x,a.x,o.x),ro(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uc=class extends fi{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ro(e,s.x,r.x,a.x,o.x),ro(e,s.y,r.y,a.y,o.y),ro(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends fi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends fi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends fi{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(so(e,s.x,r.x,a.x),so(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends fi{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(so(e,s.x,r.x,a.x),so(e,s.y,r.y,a.y),so(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(wp(o,l.x,u.x,f.x,d.x),wp(o,l.y,u.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},tf=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:cc,CubicBezierCurve:yo,CubicBezierCurve3:uc,EllipseCurve:ga,LineCurve:Mo,LineCurve3:hc,QuadraticBezierCurve:bo,QuadraticBezierCurve3:fc,SplineCurve:So}),dc=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let f=l[u];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new tf[s.type]().fromJSON(s))}return this}},Eo=class extends dc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mo(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new bo(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new yo(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new So(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new ga(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var va=class extends Eo{constructor(e){super(e),this.uuid=ba(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Eo().fromJSON(s))}return this}},o0={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=vm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,f,d,h,p;if(n&&(r=f0(i,e,r,t)),i.length>80*t){o=u=i[0],l=f=i[1];for(let x=t;x<s;x+=t)d=i[x],h=i[x+1],d<o&&(o=d),h<l&&(l=h),d>u&&(u=d),h>f&&(f=h);p=Math.max(u-o,f-l),p=p!==0?32767/p:0}return wo(r,a,t,o,l,p,0),a}};function vm(i,e,t,n,s){let r,a;if(s===S0(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Tp(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Tp(r,i[r],i[r+1],a);return a&&Mu(a,a.next)&&(Ao(a),a=a.next),a}function wr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mu(t,t.next)||fn(t.prev,t,t.next)===0)){if(Ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&v0(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?c0(i,n,s,r):l0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Ao(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=u0(wr(i),e,t),wo(i,e,t,n,s,r,2)):a===2&&h0(i,e,t,n,s,r):wo(wr(i),e,t,n,s,r,1);break}}}function l0(i){let e=i.prev,t=i,n=i.next;if(fn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,f=s<r?s<a?s:a:r<a?r:a,d=o<l?o<u?o:u:l<u?l:u,h=s>r?s>a?s:a:r>a?r:a,p=o>l?o>u?o:u:l>u?l:u,x=n.next;for(;x!==e;){if(x.x>=f&&x.x<=h&&x.y>=d&&x.y<=p&&la(s,o,r,l,a,u,x.x,x.y)&&fn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function c0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(fn(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,f=s.y,d=r.y,h=a.y,p=o<l?o<u?o:u:l<u?l:u,x=f<d?f<h?f:h:d<h?d:h,b=o>l?o>u?o:u:l>u?l:u,g=f>d?f>h?f:h:d>h?d:h,m=nf(p,x,e,t,n),I=nf(b,g,e,t,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=m&&w&&w.z<=I;){if(A.x>=p&&A.x<=b&&A.y>=x&&A.y<=g&&A!==s&&A!==a&&la(o,f,l,d,u,h,A.x,A.y)&&fn(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=p&&w.x<=b&&w.y>=x&&w.y<=g&&w!==s&&w!==a&&la(o,f,l,d,u,h,w.x,w.y)&&fn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=m;){if(A.x>=p&&A.x<=b&&A.y>=x&&A.y<=g&&A!==s&&A!==a&&la(o,f,l,d,u,h,A.x,A.y)&&fn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=I;){if(w.x>=p&&w.x<=b&&w.y>=x&&w.y<=g&&w!==s&&w!==a&&la(o,f,l,d,u,h,w.x,w.y)&&fn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function u0(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Mu(s,r)&&xm(s,n,n.next,r)&&To(s,r)&&To(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ao(n),Ao(n.next),n=i=r),n=n.next}while(n!==i);return wr(n)}function h0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y0(a,o)){let l=_m(a,o);a=wr(a,a.next),l=wr(l,l.next),wo(a,e,t,n,s,r,0),wo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function f0(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=vm(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(_0(u));for(s.sort(d0),r=0;r<s.length;r++)t=p0(s[r],t);return t}function d0(i,e){return i.x-e.x}function p0(i,e){let t=m0(i,e);if(!t)return e;let n=_m(t,i);return wr(n,n.next),wr(t,t.next)}function m0(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,f=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&la(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),To(t,i)&&(d<f||d===f&&(t.x>s.x||t.x===s.x&&g0(s,t)))&&(s=t,f=d)),t=t.next;while(t!==o);return s}function g0(i,e){return fn(i.prev,i,e.prev)<0&&fn(e.next,i,i.next)<0}function v0(i,e,t,n){let s=i;do s.z===0&&(s.z=nf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,x0(s)}function x0(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function nf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function la(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function y0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!M0(i,e)&&(To(i,e)&&To(e,i)&&b0(i,e)&&(fn(i.prev,i,e.prev)||fn(i,e.prev,e))||Mu(i,e)&&fn(i.prev,i,i.next)>0&&fn(e.prev,e,e.next)>0)}function fn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mu(i,e){return i.x===e.x&&i.y===e.y}function xm(i,e,t,n){let s=Xl(fn(i,e,t)),r=Xl(fn(i,e,n)),a=Xl(fn(t,n,i)),o=Xl(fn(t,n,e));return!!(s!==r&&a!==o||s===0&&Wl(i,t,e)||r===0&&Wl(i,n,e)||a===0&&Wl(t,i,n)||o===0&&Wl(t,e,n))}function Wl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xl(i){return i>0?1:i<0?-1:0}function M0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function To(i,e){return fn(i.prev,i,i.next)<0?fn(i,e,i.next)>=0&&fn(i,i.prev,e)>=0:fn(i,e,i.prev)<0||fn(i,i.next,e)<0}function b0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _m(i,e){let t=new sf(i.i,i.x,i.y),n=new sf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Tp(i,e,t,n){let s=new sf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function S0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ua=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ap(e),Rp(n,e);let a=e.length;t.forEach(Ap);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Rp(n,t[l]);let o=o0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ap(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ro=class i extends en{constructor(e=new va([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new ln(s,3)),this.setAttribute("uv",new ln(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,I=t.UVGenerator!==void 0?t.UVGenerator:E0,A,w=!1,z,D,U,H;m&&(A=m.getSpacedPoints(f),w=!0,h=!1,z=m.computeFrenetFrames(f,!1),D=new O,U=new O,H=new O),h||(g=0,p=0,x=0,b=0);let R=o.extractPoints(u),M=R.shape,L=R.holes;if(!ua.isClockWise(M)){M=M.reverse();for(let ne=0,be=L.length;ne<be;ne++){let C=L[ne];ua.isClockWise(C)&&(L[ne]=C.reverse())}}let Y=ua.triangulateShape(M,L),W=M;for(let ne=0,be=L.length;ne<be;ne++){let C=L[ne];M=M.concat(C)}function ce(ne,be,C){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(be,C)}let K=M.length,ye=Y.length;function J(ne,be,C){let Ve,_e,Xe,Ee=ne.x-be.x,et=ne.y-be.y,Le=C.x-ne.x,T=C.y-ne.y,y=Ee*Ee+et*et,q=Ee*T-et*Le;if(Math.abs(q)>Number.EPSILON){let ie=Math.sqrt(y),de=Math.sqrt(Le*Le+T*T),ee=be.x-et/ie,it=be.y+Ee/ie,Pe=C.x-T/de,Te=C.y+Le/de,pt=((Pe-ee)*T-(Te-it)*Le)/(Ee*T-et*Le);Ve=ee+Ee*pt-ne.x,_e=it+et*pt-ne.y;let se=Ve*Ve+_e*_e;if(se<=2)return new Se(Ve,_e);Xe=Math.sqrt(se/2)}else{let ie=!1;Ee>Number.EPSILON?Le>Number.EPSILON&&(ie=!0):Ee<-Number.EPSILON?Le<-Number.EPSILON&&(ie=!0):Math.sign(et)===Math.sign(T)&&(ie=!0),ie?(Ve=-et,_e=Ee,Xe=Math.sqrt(y)):(Ve=Ee,_e=et,Xe=Math.sqrt(y/2))}return new Se(Ve/Xe,_e/Xe)}let Re=[];for(let ne=0,be=W.length,C=be-1,Ve=ne+1;ne<be;ne++,C++,Ve++)C===be&&(C=0),Ve===be&&(Ve=0),Re[ne]=J(W[ne],W[C],W[Ve]);let ke=[],Qe,wt=Re.concat();for(let ne=0,be=L.length;ne<be;ne++){let C=L[ne];Qe=[];for(let Ve=0,_e=C.length,Xe=_e-1,Ee=Ve+1;Ve<_e;Ve++,Xe++,Ee++)Xe===_e&&(Xe=0),Ee===_e&&(Ee=0),Qe[Ve]=J(C[Ve],C[Xe],C[Ee]);ke.push(Qe),wt=wt.concat(Qe)}for(let ne=0;ne<g;ne++){let be=ne/g,C=p*Math.cos(be*Math.PI/2),Ve=x*Math.sin(be*Math.PI/2)+b;for(let _e=0,Xe=W.length;_e<Xe;_e++){let Ee=ce(W[_e],Re[_e],Ve);me(Ee.x,Ee.y,-C)}for(let _e=0,Xe=L.length;_e<Xe;_e++){let Ee=L[_e];Qe=ke[_e];for(let et=0,Le=Ee.length;et<Le;et++){let T=ce(Ee[et],Qe[et],Ve);me(T.x,T.y,-C)}}}let Zt=x+b;for(let ne=0;ne<K;ne++){let be=h?ce(M[ne],wt[ne],Zt):M[ne];w?(U.copy(z.normals[0]).multiplyScalar(be.x),D.copy(z.binormals[0]).multiplyScalar(be.y),H.copy(A[0]).add(U).add(D),me(H.x,H.y,H.z)):me(be.x,be.y,0)}for(let ne=1;ne<=f;ne++)for(let be=0;be<K;be++){let C=h?ce(M[be],wt[be],Zt):M[be];w?(U.copy(z.normals[ne]).multiplyScalar(C.x),D.copy(z.binormals[ne]).multiplyScalar(C.y),H.copy(A[ne]).add(U).add(D),me(H.x,H.y,H.z)):me(C.x,C.y,d/f*ne)}for(let ne=g-1;ne>=0;ne--){let be=ne/g,C=p*Math.cos(be*Math.PI/2),Ve=x*Math.sin(be*Math.PI/2)+b;for(let _e=0,Xe=W.length;_e<Xe;_e++){let Ee=ce(W[_e],Re[_e],Ve);me(Ee.x,Ee.y,d+C)}for(let _e=0,Xe=L.length;_e<Xe;_e++){let Ee=L[_e];Qe=ke[_e];for(let et=0,Le=Ee.length;et<Le;et++){let T=ce(Ee[et],Qe[et],Ve);w?me(T.x,T.y+A[f-1].y,A[f-1].x+C):me(T.x,T.y,d+C)}}}ae(),fe();function ae(){let ne=s.length/3;if(h){let be=0,C=K*be;for(let Ve=0;Ve<ye;Ve++){let _e=Y[Ve];qe(_e[2]+C,_e[1]+C,_e[0]+C)}be=f+g*2,C=K*be;for(let Ve=0;Ve<ye;Ve++){let _e=Y[Ve];qe(_e[0]+C,_e[1]+C,_e[2]+C)}}else{for(let be=0;be<ye;be++){let C=Y[be];qe(C[2],C[1],C[0])}for(let be=0;be<ye;be++){let C=Y[be];qe(C[0]+K*f,C[1]+K*f,C[2]+K*f)}}n.addGroup(ne,s.length/3-ne,0)}function fe(){let ne=s.length/3,be=0;Ne(W,be),be+=W.length;for(let C=0,Ve=L.length;C<Ve;C++){let _e=L[C];Ne(_e,be),be+=_e.length}n.addGroup(ne,s.length/3-ne,1)}function Ne(ne,be){let C=ne.length;for(;--C>=0;){let Ve=C,_e=C-1;_e<0&&(_e=ne.length-1);for(let Xe=0,Ee=f+g*2;Xe<Ee;Xe++){let et=K*Xe,Le=K*(Xe+1),T=be+Ve+et,y=be+_e+et,q=be+_e+Le,ie=be+Ve+Le;ut(T,y,q,ie)}}}function me(ne,be,C){l.push(ne),l.push(be),l.push(C)}function qe(ne,be,C){ht(ne),ht(be),ht(C);let Ve=s.length/3,_e=I.generateTopUV(n,s,Ve-3,Ve-2,Ve-1);Ut(_e[0]),Ut(_e[1]),Ut(_e[2])}function ut(ne,be,C,Ve){ht(ne),ht(be),ht(Ve),ht(be),ht(C),ht(Ve);let _e=s.length/3,Xe=I.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);Ut(Xe[0]),Ut(Xe[1]),Ut(Xe[3]),Ut(Xe[1]),Ut(Xe[2]),Ut(Xe[3])}function ht(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Ut(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return w0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new tf[s.type]().fromJSON(s)),new i(n,e.options)}},E0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],f=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(u,f)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],f=e[n*3+1],d=e[n*3+2],h=e[s*3],p=e[s*3+1],x=e[s*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-u)?[new Se(a,1-l),new Se(u,1-d),new Se(h,1-x),new Se(b,1-m)]:[new Se(o,1-l),new Se(f,1-d),new Se(p,1-x),new Se(g,1-m)]}};function w0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oi=class i extends en{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,f=l+1,d=e/o,h=t/l,p=[],x=[],b=[],g=[];for(let m=0;m<f;m++){let I=m*h-a;for(let A=0;A<u;A++){let w=A*d-r;x.push(w,-I,0),b.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let I=0;I<o;I++){let A=I+u*m,w=I+u*(m+1),z=I+1+u*(m+1),D=I+1+u*m;p.push(A,w,D),p.push(w,z,D)}this.setIndex(p),this.setAttribute("position",new ln(x,3)),this.setAttribute("normal",new ln(b,3)),this.setAttribute("uv",new ln(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Co=class i extends en{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,f=[],d=new O,h=new O,p=[],x=[],b=[],g=[];for(let m=0;m<=n;m++){let I=[],A=m/n,w=0;m===0&&a===0?w=.5/t:m===n&&l===Math.PI&&(w=-.5/t);for(let z=0;z<=t;z++){let D=z/t;d.x=-e*Math.cos(s+D*r)*Math.sin(a+A*o),d.y=e*Math.cos(a+A*o),d.z=e*Math.sin(s+D*r)*Math.sin(a+A*o),x.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),g.push(D+w,1-A),I.push(u++)}f.push(I)}for(let m=0;m<n;m++)for(let I=0;I<t;I++){let A=f[m][I+1],w=f[m][I],z=f[m+1][I],D=f[m+1][I+1];(m!==0||a>0)&&p.push(A,w,D),(m!==n-1||l<Math.PI)&&p.push(w,z,D)}this.setIndex(p),this.setAttribute("position",new ln(x,3)),this.setAttribute("normal",new ln(b,3)),this.setAttribute("uv",new ln(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Po=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pc=class extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ql(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function T0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Tr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends Tr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=e,o=2*t-n;break;case Jh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=e,l=2*n-t;break;case Jh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,f=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),b=x*x,g=b*x,m=-h*g+2*h*b-h*x,I=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*x+1,A=(-1-p)*g+(1.5+p)*b+.5*x,w=p*g-p*b;for(let z=0;z!==o;++z)r[z]=m*a[f+z]+I*a[u+z]+A*a[l+z]+w*a[d+z];return r}},vc=class extends Tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(n-t)/(s-t),d=1-f;for(let h=0;h!==o;++h)r[h]=a[u+h]*d+a[l+h]*f;return r}},xc=class extends Tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ql(t,this.TimeBufferType),this.values=ql(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ql(e.times,Array),values:ql(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ao:t=this.InterpolantFactoryMethodDiscrete;break;case $l:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&T0(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let x=0;x!==n;++x){let b=t[d+x];if(b!==t[h+x]||b!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=$l;var $s=class extends bi{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=ao;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends bi{};_c.prototype.ValueTypeName="color";var yc=class extends bi{};yc.prototype.ValueTypeName="number";var Mc=class extends Tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let f=u+o;u!==f;u+=4)Fn.slerpFlat(r,0,a,u-o,a,u,l);return r}},Io=class extends bi{InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends bi{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=ao;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends bi{};bc.prototype.ValueTypeName="vector";var rf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){let d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=u.length;d<h;d+=2){let p=u[d],x=u[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null}}},ym=new Sc,xa=class{constructor(e){this.manager=e!==void 0?e:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ec=class extends xa{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=rf.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=da("img");function l(){f(),rf.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(d){f(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Lo=class extends xa{constructor(e){super(e)}load(e,t,n,s){let r=new Yn,a=new Ec(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var _a=class extends po{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var wc=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ar=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Cp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Cp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Cp(){return performance.now()}var Cf="\\[\\]\\.:\\/",A0=new RegExp("["+Cf+"]","g"),Pf="[^"+Cf+"]",R0="[^"+Cf.replace("\\.","")+"]",C0=/((?:WC+[\/:])*)/.source.replace("WC",Pf),P0=/(WCOD+)?/.source.replace("WCOD",R0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),L0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),D0=new RegExp("^"+C0+P0+I0+L0+"$"),U0=["material","materials","bones","map"],af=class{constructor(e,t,n){let s=n||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},on=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(e){let t=D0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);U0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=af;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var Pp=new cn,Do=class{constructor(e,t,n=0,s=1/0){this.ray=new br(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pp),this}intersectObject(e,t=!0,n=[]){return of(e,this,n,t),n.sort(Ip),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)of(e[s],this,n,t);return n.sort(Ip),n}};function Ip(i,e){return i.distance-e.distance}function of(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)of(r[a],e,t,!0)}}function If(i,e,t,n){let s=F0(n);switch(t){case vf:return i*e;case _f:return i*e;case yf:return i*e*2;case Mf:return i*e/s.components*s.byteLength;case qc:return i*e/s.components*s.byteLength;case bf:return i*e*2/s.components*s.byteLength;case Zc:return i*e*2/s.components*s.byteLength;case xf:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case Yc:return i*e*4/s.components*s.byteLength;case No:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:case Qc:return Math.max(i,16)*Math.max(e,8)/4;case Kc:case Jc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ou:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ko:case gu:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sf:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _u:case yu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F0(i){switch(i){case ji:case pf:return{byteLength:1,components:1};case Ma:case mf:case jn:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case er:case Gc:case Si:return{byteLength:4,components:1};case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Wm(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function B0(i){let e=new WeakMap;function t(o,l){let u=o.array,f=o.usage,d=u.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,u){let f=l.array,d=l.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,f);else{d.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<d.length;p++){let x=d[h],b=d[p];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++h,d[h]=b)}d.length=h+1;for(let p=0,x=d.length;p<x;p++){let b=d[p];i.bufferSubData(u,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ov=`#define PI 3.141592653589793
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
} // validated`,lv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cv=`vec3 transformedNormal = objectNormal;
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
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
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
}`,Tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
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
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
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
#endif`,Nv=`struct PhysicalMaterial {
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
}`,Bv=`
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,zv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zv=`#if defined( USE_POINTS_UV )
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
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,u_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:O0,alphahash_pars_fragment:z0,alphamap_fragment:k0,alphamap_pars_fragment:H0,alphatest_fragment:V0,alphatest_pars_fragment:G0,aomap_fragment:W0,aomap_pars_fragment:X0,batching_pars_vertex:q0,batching_vertex:Z0,begin_vertex:Y0,beginnormal_vertex:K0,bsdfs:$0,iridescence_fragment:J0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:tv,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:av,common:ov,cube_uv_reflection_fragment:lv,defaultnormal_vertex:cv,displacementmap_pars_vertex:uv,displacementmap_vertex:hv,emissivemap_fragment:fv,emissivemap_pars_fragment:dv,colorspace_fragment:pv,colorspace_pars_fragment:mv,envmap_fragment:gv,envmap_common_pars_fragment:vv,envmap_pars_fragment:xv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Pv,envmap_vertex:yv,fog_vertex:Mv,fog_pars_vertex:bv,fog_fragment:Sv,fog_pars_fragment:Ev,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Tv,lights_lambert_fragment:Av,lights_lambert_pars_fragment:Rv,lights_pars_begin:Cv,lights_toon_fragment:Iv,lights_toon_pars_fragment:Lv,lights_phong_fragment:Dv,lights_phong_pars_fragment:Uv,lights_physical_fragment:Fv,lights_physical_pars_fragment:Nv,lights_fragment_begin:Bv,lights_fragment_maps:Ov,lights_fragment_end:zv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Gv,map_fragment:Wv,map_pars_fragment:Xv,map_particle_fragment:qv,map_particle_pars_fragment:Zv,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:$v,morphcolor_vertex:Jv,morphnormal_vertex:Qv,morphtarget_pars_vertex:jv,morphtarget_vertex:ex,normal_fragment_begin:tx,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:ux,opaque_fragment:hx,packing:fx,premultiplied_alpha_fragment:dx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:yx,shadowmap_vertex:Mx,shadowmask_pars_fragment:bx,skinbase_vertex:Sx,skinning_pars_vertex:Ex,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Rx,tonemapping_fragment:Cx,tonemapping_pars_fragment:Px,transmission_fragment:Ix,transmission_pars_fragment:Lx,uv_pars_fragment:Dx,uv_pars_vertex:Ux,uv_vertex:Fx,worldpos_vertex:Nx,background_vert:Bx,background_frag:Ox,backgroundCube_vert:zx,backgroundCube_frag:kx,cube_vert:Hx,cube_frag:Vx,depth_vert:Gx,depth_frag:Wx,distanceRGBA_vert:Xx,distanceRGBA_frag:qx,equirect_vert:Zx,equirect_frag:Yx,linedashed_vert:Kx,linedashed_frag:$x,meshbasic_vert:Jx,meshbasic_frag:Qx,meshlambert_vert:jx,meshlambert_frag:e_,meshmatcap_vert:t_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:a_,meshphysical_vert:o_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:u_,points_vert:h_,points_frag:f_,shadow_vert:d_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},Fe={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},es={basic:{uniforms:Kn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Kn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Et(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Kn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Kn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Kn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Et(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Kn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Kn([Fe.points,Fe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Kn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Kn([Fe.common,Fe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Kn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Kn([Fe.sprite,Fe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:Kn([Fe.common,Fe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:Kn([Fe.lights,Fe.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};es.physical={uniforms:Kn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var bu={r:0,b:0,g:0},Dr=new Mi,v_=new cn;function x_(i,e,t,n,s,r,a){let o=new Et(0),l=r===!0?0:1,u,f,d=null,h=0,p=null;function x(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?t:e).get(w)),w}function b(A){let w=!1,z=x(A);z===null?m(o,l):z&&z.isColor&&(m(z,1),w=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,w){let z=x(w);z&&(z.isCubeTexture||z.mapping===Uo)?(f===void 0&&(f=new Kt(new ma(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Lr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(D,U,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Dr.copy(w.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),f.material.uniforms.envMap.value=z,f.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(v_.makeRotationFromEuler(Dr)),f.material.toneMapped=Ht.getTransfer(z.colorSpace)!==Yt,(d!==z||h!==z.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,d=z,h=z.version,p=i.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):z&&z.isTexture&&(u===void 0&&(u=new Kt(new oi(2,2),new Tt({name:"BackgroundMaterial",uniforms:Lr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=z,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=Ht.getTransfer(z.colorSpace)!==Yt,z.matrixAutoUpdate===!0&&z.updateMatrix(),u.material.uniforms.uvTransform.value.copy(z.matrix),(d!==z||h!==z.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=z,h=z.version,p=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null))}function m(A,w){A.getRGB(bu,Af(i)),n.buffers.color.setClear(bu.r,bu.g,bu.b,w,a)}function I(){f!==void 0&&(f.geometry.dispose(),f.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),l=w,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(o,l)},render:b,addToRenderList:g,dispose:I}}function __(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(M,L,re,Y,W){let ce=!1,K=d(Y,re,L);r!==K&&(r=K,u(r.object)),ce=p(M,Y,re,W),ce&&x(M,Y,re,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(ce||a)&&(a=!1,w(M,L,re,Y),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function u(M){return i.bindVertexArray(M)}function f(M){return i.deleteVertexArray(M)}function d(M,L,re){let Y=re.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let ce=W[L.id];ce===void 0&&(ce={},W[L.id]=ce);let K=ce[Y];return K===void 0&&(K=h(l()),ce[Y]=K),K}function h(M){let L=[],re=[],Y=[];for(let W=0;W<t;W++)L[W]=0,re[W]=0,Y[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:re,attributeDivisors:Y,object:M,attributes:{},index:null}}function p(M,L,re,Y){let W=r.attributes,ce=L.attributes,K=0,ye=re.getAttributes();for(let J in ye)if(ye[J].location>=0){let ke=W[J],Qe=ce[J];if(Qe===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(Qe=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(Qe=M.instanceColor)),ke===void 0||ke.attribute!==Qe||Qe&&ke.data!==Qe.data)return!0;K++}return r.attributesNum!==K||r.index!==Y}function x(M,L,re,Y){let W={},ce=L.attributes,K=0,ye=re.getAttributes();for(let J in ye)if(ye[J].location>=0){let ke=ce[J];ke===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(ke=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(ke=M.instanceColor));let Qe={};Qe.attribute=ke,ke&&ke.data&&(Qe.data=ke.data),W[J]=Qe,K++}r.attributes=W,r.attributesNum=K,r.index=Y}function b(){let M=r.newAttributes;for(let L=0,re=M.length;L<re;L++)M[L]=0}function g(M){m(M,0)}function m(M,L){let re=r.newAttributes,Y=r.enabledAttributes,W=r.attributeDivisors;re[M]=1,Y[M]===0&&(i.enableVertexAttribArray(M),Y[M]=1),W[M]!==L&&(i.vertexAttribDivisor(M,L),W[M]=L)}function I(){let M=r.newAttributes,L=r.enabledAttributes;for(let re=0,Y=L.length;re<Y;re++)L[re]!==M[re]&&(i.disableVertexAttribArray(re),L[re]=0)}function A(M,L,re,Y,W,ce,K){K===!0?i.vertexAttribIPointer(M,L,re,W,ce):i.vertexAttribPointer(M,L,re,Y,W,ce)}function w(M,L,re,Y){b();let W=Y.attributes,ce=re.getAttributes(),K=L.defaultAttributeValues;for(let ye in ce){let J=ce[ye];if(J.location>=0){let Re=W[ye];if(Re===void 0&&(ye==="instanceMatrix"&&M.instanceMatrix&&(Re=M.instanceMatrix),ye==="instanceColor"&&M.instanceColor&&(Re=M.instanceColor)),Re!==void 0){let ke=Re.normalized,Qe=Re.itemSize,wt=e.get(Re);if(wt===void 0)continue;let Zt=wt.buffer,ae=wt.type,fe=wt.bytesPerElement,Ne=ae===i.INT||ae===i.UNSIGNED_INT||Re.gpuType===Gc;if(Re.isInterleavedBufferAttribute){let me=Re.data,qe=me.stride,ut=Re.offset;if(me.isInstancedInterleavedBuffer){for(let ht=0;ht<J.locationSize;ht++)m(J.location+ht,me.meshPerAttribute);M.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ht=0;ht<J.locationSize;ht++)g(J.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let ht=0;ht<J.locationSize;ht++)A(J.location+ht,Qe/J.locationSize,ae,ke,qe*fe,(ut+Qe/J.locationSize*ht)*fe,Ne)}else{if(Re.isInstancedBufferAttribute){for(let me=0;me<J.locationSize;me++)m(J.location+me,Re.meshPerAttribute);M.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let me=0;me<J.locationSize;me++)g(J.location+me);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let me=0;me<J.locationSize;me++)A(J.location+me,Qe/J.locationSize,ae,ke,Qe*fe,Qe/J.locationSize*me*fe,Ne)}}else if(K!==void 0){let ke=K[ye];if(ke!==void 0)switch(ke.length){case 2:i.vertexAttrib2fv(J.location,ke);break;case 3:i.vertexAttrib3fv(J.location,ke);break;case 4:i.vertexAttrib4fv(J.location,ke);break;default:i.vertexAttrib1fv(J.location,ke)}}}}I()}function z(){H();for(let M in n){let L=n[M];for(let re in L){let Y=L[re];for(let W in Y)f(Y[W].object),delete Y[W];delete L[re]}delete n[M]}}function D(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let re in L){let Y=L[re];for(let W in Y)f(Y[W].object),delete Y[W];delete L[re]}delete n[M.id]}function U(M){for(let L in n){let re=n[L];if(re[M.id]===void 0)continue;let Y=re[M.id];for(let W in Y)f(Y[W].object),delete Y[W];delete re[M.id]}}function H(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:R,dispose:z,releaseStatesOfGeometry:D,releaseStatesOfProgram:U,initAttributes:b,enableAttribute:g,disableUnusedAttributes:I}}function y_(i,e,t){let n;function s(u){n=u}function r(u,f){i.drawArrays(n,u,f),t.update(f,n,1)}function a(u,f,d){d!==0&&(i.drawArraysInstanced(n,u,f,d),t.update(f,n,d))}function o(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x];t.update(p,n,1)}function l(u,f,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<u.length;x++)a(u[x],f[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,f,0,h,0,d);let x=0;for(let b=0;b<d;b++)x+=f[b]*h[b];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function M_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==ei&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let H=U===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==ji&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Si&&!H)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",f=l(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=x>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:I,maxVaryings:A,maxFragmentUniforms:w,vertexTextures:z,maxSamples:D}}function b_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yi,o=new At,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,p){let x=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?f(null):u();else{let I=r?0:n,A=I*4,w=m.clippingState||null;l.value=w,w=f(x,h,A,p);for(let z=0;z!==A;++z)w[z]=t[z];m.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=I}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,h,p,x){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=l.value,x!==!0||g===null){let m=p+b*4,I=h.matrixWorldInverse;o.getNormalMatrix(I),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,w=p;A!==b;++A,w+=4)a.copy(d[A]).applyMatrix4(I,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function S_(i){let e=new WeakMap;function t(a,o){return o===kc?a.mapping=Rr:o===Hc&&(a.mapping=Cr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===kc||o===Hc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new nc(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ea=4,Mm=[.125,.215,.35,.446,.526,.582],Nr=20,Lf=new _a,bm=new Et,Df=null,Uf=0,Ff=0,Nf=!1,Fr=(1+Math.sqrt(5))/2,Sa=1/Fr,Sm=[new O(-Fr,Sa,0),new O(Fr,Sa,0),new O(-Sa,0,Fr),new O(Sa,0,Fr),new O(0,Fr,-Sa),new O(0,Fr,Sa),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],wu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Df=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Df,Uf,Ff),this._renderer.xr.enabled=Nf,e.scissorTest=!1,Su(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Df=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:jn,format:ei,colorSpace:Mr,depthBuffer:!1},s=Em(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E_(r)),this._blurMaterial=w_(r,e,t)}return s}_compileMaterial(e){let t=new Kt(this._lodPlanes[0],e);this._renderer.compile(t,Lf)}_sceneToCubeUV(e,t,n,s){let o=new qn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(bm),f.toneMapping=ys,f.autoClear=!1;let p=new Sr({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),x=new Kt(new ma,p),b=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,b=!0):(p.color.copy(bm),b=!0);for(let m=0;m<6;m++){let I=m%3;I===0?(o.up.set(0,l[m],0),o.lookAt(u[m],0,0)):I===1?(o.up.set(0,0,l[m]),o.lookAt(0,u[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,u[m]));let A=this._cubeSize;Su(s,I*A,m>2?A:0,A,A),f.setRenderTarget(s),b&&f.render(x,o),f.render(e,o)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Rr||e.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Su(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Lf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sm[(s-r-1)%Sm.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Kt(this._lodPlanes[s],u),h=u.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Nr-1),b=r/x,g=isFinite(r)?1+Math.floor(f*b):Nr;g>Nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Nr}`);let m=[],I=0;for(let U=0;U<Nr;++U){let H=U/b,R=Math.exp(-H*H/2);m.push(R),U===0?I+=R:U<g&&(I+=2*R)}for(let U=0;U<m.length;U++)m[U]=m[U]/I;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:A}=this;h.dTheta.value=x,h.mipInt.value=A-n;let w=this._sizeLods[s],z=3*w*(s>A-Ea?s-A+Ea:0),D=4*(this._cubeSize-w);Su(t,z,D,3*w,2*w),l.setRenderTarget(t),l.render(d,Lf)}};function E_(i){let e=[],t=[],n=[],s=i,r=i-Ea+1+Mm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ea?l=Mm[a-i+Ea-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),f=-u,d=1+u,h=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,x=6,b=3,g=2,m=1,I=new Float32Array(b*x*p),A=new Float32Array(g*x*p),w=new Float32Array(m*x*p);for(let D=0;D<p;D++){let U=D%3*2/3-1,H=D>2?0:-1,R=[U,H,0,U+2/3,H,0,U+2/3,H+1,0,U,H,0,U+2/3,H+1,0,U,H+1,0];I.set(R,b*x*D),A.set(h,g*x*D);let M=[D,D,D,D,D,D];w.set(M,m*x*D)}let z=new en;z.setAttribute("position",new bt(I,b)),z.setAttribute("uv",new bt(A,g)),z.setAttribute("faceIndex",new bt(w,m)),e.push(z),s>Ea&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Em(i,e,t){let n=new An(i,e,t);return n.texture.mapping=Uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Su(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function w_(i,e,t){let n=new Float32Array(Nr),s=new O(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qf(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function wm(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qf(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Tm(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function qf(){return`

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
	`}function T_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===kc||l===Hc,f=l===Rr||l===Cr;if(u||f){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new wu(i)),d=u?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return u&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new wu(i)),d=u?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,u=6;for(let f=0;f<u;f++)o[f]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function A_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function u(d){let h=[],p=d.index,x=d.attributes.position,b=0;if(p!==null){let I=p.array;b=p.version;for(let A=0,w=I.length;A<w;A+=3){let z=I[A+0],D=I[A+1],U=I[A+2];h.push(z,D,D,U,U,z)}}else if(x!==void 0){let I=x.array;b=x.version;for(let A=0,w=I.length/3-1;A<w;A+=3){let z=A+0,D=A+1,U=A+2;h.push(z,D,D,U,U,z)}}else return;let g=new(Tf(h)?fo:ho)(h,1);g.version=b;let m=r.get(d);m&&e.remove(m),r.set(d,g)}function f(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&u(d)}else u(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function C_(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*a),t.update(p,n,1)}function u(h,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,h*a,x),t.update(p,n,x))}function f(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];t.update(g,n,1)}function d(h,p,x,b){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)u(h[m]/a,p[m],b[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,b,0,x);let m=0;for(let I=0;I<x;I++)m+=p[I]*b[I];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function P_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I_(i,e,t){let n=new WeakMap,s=new Jt;function r(a,o,l){let u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let R=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),b===!0&&(A=3);let w=o.attributes.position.count*A,z=1;w>e.maxTextureSize&&(z=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let D=new Float32Array(w*z*4*d),U=new uo(D,w,z,d);U.type=Si,U.needsUpdate=!0;let H=A*4;for(let M=0;M<d;M++){let L=g[M],re=m[M],Y=I[M],W=w*z*4*M;for(let ce=0;ce<L.count;ce++){let K=ce*H;p===!0&&(s.fromBufferAttribute(L,ce),D[W+K+0]=s.x,D[W+K+1]=s.y,D[W+K+2]=s.z,D[W+K+3]=0),x===!0&&(s.fromBufferAttribute(re,ce),D[W+K+4]=s.x,D[W+K+5]=s.y,D[W+K+6]=s.z,D[W+K+7]=0),b===!0&&(s.fromBufferAttribute(Y,ce),D[W+K+8]=s.x,D[W+K+9]=s.y,D[W+K+10]=s.z,D[W+K+11]=Y.itemSize===4?s.w:1)}}h={count:d,texture:U,size:new Se(w,z)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<u.length;b++)p+=u[b];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function L_(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,f=l.geometry,d=e.get(l,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var Xm=new Yn,Am=new _o(1,1),qm=new uo,Zm=new ec,Ym=new mo,Rm=[],Cm=[],Pm=new Float32Array(16),Im=new Float32Array(9),Lm=new Float32Array(4);function Ta(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Au(i,e){let t=Cm[e];t===void 0&&(t=new Int32Array(e),Cm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function D_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function B_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,n))return;Lm.set(n),i.uniformMatrix2fv(this.addr,!1,Lm),Cn(t,n)}}function O_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,n))return;Im.set(n),i.uniformMatrix3fv(this.addr,!1,Im),Cn(t,n)}}function z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,n))return;Pm.set(n),i.uniformMatrix4fv(this.addr,!1,Pm),Cn(t,n)}}function k_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function W_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Am.compareFunction=Ef,r=Am):r=Xm,t.setTexture2D(e||r,s)}function K_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zm,s)}function $_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ym,s)}function J_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qm,s)}function Q_(i){switch(i){case 5126:return D_;case 35664:return U_;case 35665:return F_;case 35666:return N_;case 35674:return B_;case 35675:return O_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return H_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return J_}}function j_(i,e){i.uniform1fv(this.addr,e)}function ey(i,e){let t=Ta(e,this.size,2);i.uniform2fv(this.addr,t)}function ty(i,e){let t=Ta(e,this.size,3);i.uniform3fv(this.addr,t)}function ny(i,e){let t=Ta(e,this.size,4);i.uniform4fv(this.addr,t)}function iy(i,e){let t=Ta(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sy(i,e){let t=Ta(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ry(i,e){let t=Ta(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ay(i,e){i.uniform1iv(this.addr,e)}function oy(i,e){i.uniform2iv(this.addr,e)}function ly(i,e){i.uniform3iv(this.addr,e)}function cy(i,e){i.uniform4iv(this.addr,e)}function uy(i,e){i.uniform1uiv(this.addr,e)}function hy(i,e){i.uniform2uiv(this.addr,e)}function fy(i,e){i.uniform3uiv(this.addr,e)}function dy(i,e){i.uniform4uiv(this.addr,e)}function py(i,e,t){let n=this.cache,s=e.length,r=Au(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Xm,r[a])}function my(i,e,t){let n=this.cache,s=e.length,r=Au(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zm,r[a])}function gy(i,e,t){let n=this.cache,s=e.length,r=Au(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ym,r[a])}function vy(i,e,t){let n=this.cache,s=e.length,r=Au(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qm,r[a])}function xy(i){switch(i){case 5126:return j_;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return uy;case 36294:return hy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return vy}}var Of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q_(t.type)}},zf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xy(t.type)}},kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function Dm(i,e){i.seq.push(e),i.map[e.id]=e}function _y(i,e,t){let n=i.name,s=n.length;for(Bf.lastIndex=0;;){let r=Bf.exec(n),a=Bf.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){Dm(t,u===void 0?new Of(o,i,e):new zf(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new kf(o),Dm(t,d)),t=d}}}var wa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);_y(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Um(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yy=37297,My=0;function by(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fm=new At;function Sy(i){Ht._getMatrix(Fm,Ht.workingColorSpace,i);let e=`mat3( ${Fm.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(i)){case oo:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+by(i.getShaderSource(e),a)}else return s}function Ey(i,e){let t=Sy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wy(i,e){let t;switch(e){case Fc:t="Linear";break;case Nc:t="Reinhard";break;case Bc:t="Cineon";break;case Oc:t="ACESFilmic";break;case zc:t="AgX";break;case ya:t="Neutral";break;case jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eu=new O;function Ty(){Ht.getLuminanceCoefficients(Eu);let i=Eu.x.toFixed(4),e=Eu.y.toFixed(4),t=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function Ry(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ho(i){return i!==""}function Bm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Om(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hf(i){return i.replace(Py,Ly)}var Iy=new Map;function Ly(i,e){let t=Lt[e];if(t===void 0){let n=Iy.get(e);if(n!==void 0)t=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hf(t)}var Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zm(i){return i.replace(Dy,Uy)}function Uy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function km(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Fy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Up?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ny(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rr:case Cr:e="ENVMAP_TYPE_CUBE";break;case Uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function By(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cr&&(e="ENVMAP_MODE_REFRACTION"),e}function Oy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ff:e="ENVMAP_BLENDING_MULTIPLY";break;case Jp:e="ENVMAP_BLENDING_MIX";break;case Qp:e="ENVMAP_BLENDING_ADD";break}return e}function zy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ky(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Fy(t),u=Ny(t),f=By(t),d=Oy(t),h=zy(t),p=Ay(t),x=Ry(r),b=s.createProgram(),g,m,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ho).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(g=[km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ys?"#define TONE_MAPPING":"",t.toneMapping!==ys?Lt.tonemapping_pars_fragment:"",t.toneMapping!==ys?wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Ey("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=Hf(a),a=Bm(a,t),a=Om(a,t),o=Hf(o),o=Bm(o,t),o=Om(o,t),a=zm(a),o=zm(o),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=I+g+a,w=I+m+o,z=Um(s,s.VERTEX_SHADER,A),D=Um(s,s.FRAGMENT_SHADER,w);s.attachShader(b,z),s.attachShader(b,D),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function U(L){if(i.debug.checkShaderErrors){let re=s.getProgramInfoLog(b).trim(),Y=s.getShaderInfoLog(z).trim(),W=s.getShaderInfoLog(D).trim(),ce=!0,K=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ce=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,z,D);else{let ye=Nm(s,z,"vertex"),J=Nm(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+re+`
`+ye+`
`+J)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(Y===""||W==="")&&(K=!1);K&&(L.diagnostics={runnable:ce,programLog:re,vertexShader:{log:Y,prefix:g},fragmentShader:{log:W,prefix:m}})}s.deleteShader(z),s.deleteShader(D),H=new wa(s,b),R=Cy(s,b)}let H;this.getUniforms=function(){return H===void 0&&U(this),H};let R;this.getAttributes=function(){return R===void 0&&U(this),R};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,yy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=z,this.fragmentShader=D,this}var Hy=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gf(e),t.set(e,n)),n}},Gf=class{constructor(e){this.id=Hy++,this.code=e,this.usedTimes=0}};function Vy(i,e,t,n,s,r,a){let o=new pa,l=new Vf,u=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(R){return u.add(R),R===0?"uv":`uv${R}`}function g(R,M,L,re,Y){let W=re.fog,ce=Y.geometry,K=R.isMeshStandardMaterial?re.environment:null,ye=(R.isMeshStandardMaterial?t:e).get(R.envMap||K),J=ye&&ye.mapping===Uo?ye.image.height:null,Re=x[R.type];R.precision!==null&&(p=s.getMaxPrecision(R.precision),p!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",p,"instead."));let ke=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Qe=ke!==void 0?ke.length:0,wt=0;ce.morphAttributes.position!==void 0&&(wt=1),ce.morphAttributes.normal!==void 0&&(wt=2),ce.morphAttributes.color!==void 0&&(wt=3);let Zt,ae,fe,Ne;if(Re){let Xt=es[Re];Zt=Xt.vertexShader,ae=Xt.fragmentShader}else Zt=R.vertexShader,ae=R.fragmentShader,l.update(R),fe=l.getVertexShaderID(R),Ne=l.getFragmentShaderID(R);let me=i.getRenderTarget(),qe=i.state.buffers.depth.getReversed(),ut=Y.isInstancedMesh===!0,ht=Y.isBatchedMesh===!0,Ut=!!R.map,ne=!!R.matcap,be=!!ye,C=!!R.aoMap,Ve=!!R.lightMap,_e=!!R.bumpMap,Xe=!!R.normalMap,Ee=!!R.displacementMap,et=!!R.emissiveMap,Le=!!R.metalnessMap,T=!!R.roughnessMap,y=R.anisotropy>0,q=R.clearcoat>0,ie=R.dispersion>0,de=R.iridescence>0,ee=R.sheen>0,it=R.transmission>0,Pe=y&&!!R.anisotropyMap,Te=q&&!!R.clearcoatMap,pt=q&&!!R.clearcoatNormalMap,se=q&&!!R.clearcoatRoughnessMap,He=de&&!!R.iridescenceMap,rt=de&&!!R.iridescenceThicknessMap,gt=ee&&!!R.sheenColorMap,Ze=ee&&!!R.sheenRoughnessMap,Nt=!!R.specularMap,dt=!!R.specularColorMap,$t=!!R.specularIntensityMap,F=it&&!!R.transmissionMap,Ce=it&&!!R.thicknessMap,Q=!!R.gradientMap,oe=!!R.alphaMap,Be=R.alphaTest>0,De=!!R.alphaHash,St=!!R.extensions,nn=ys;R.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(nn=i.toneMapping);let xn={shaderID:Re,shaderType:R.type,shaderName:R.name,vertexShader:Zt,fragmentShader:ae,defines:R.defines,customVertexShaderID:fe,customFragmentShaderID:Ne,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:p,batching:ht,batchingColor:ht&&Y._colorsTexture!==null,instancing:ut,instancingColor:ut&&Y.instanceColor!==null,instancingMorph:ut&&Y.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Mr,alphaToCoverage:!!R.alphaToCoverage,map:Ut,matcap:ne,envMap:be,envMapMode:be&&ye.mapping,envMapCubeUVHeight:J,aoMap:C,lightMap:Ve,bumpMap:_e,normalMap:Xe,displacementMap:h&&Ee,emissiveMap:et,normalMapObjectSpace:Xe&&R.normalMapType===sm,normalMapTangentSpace:Xe&&R.normalMapType===im,metalnessMap:Le,roughnessMap:T,anisotropy:y,anisotropyMap:Pe,clearcoat:q,clearcoatMap:Te,clearcoatNormalMap:pt,clearcoatRoughnessMap:se,dispersion:ie,iridescence:de,iridescenceMap:He,iridescenceThicknessMap:rt,sheen:ee,sheenColorMap:gt,sheenRoughnessMap:Ze,specularMap:Nt,specularColorMap:dt,specularIntensityMap:$t,transmission:it,transmissionMap:F,thicknessMap:Ce,gradientMap:Q,opaque:R.transparent===!1&&R.blending===xr&&R.alphaToCoverage===!1,alphaMap:oe,alphaTest:Be,alphaHash:De,combine:R.combine,mapUv:Ut&&b(R.map.channel),aoMapUv:C&&b(R.aoMap.channel),lightMapUv:Ve&&b(R.lightMap.channel),bumpMapUv:_e&&b(R.bumpMap.channel),normalMapUv:Xe&&b(R.normalMap.channel),displacementMapUv:Ee&&b(R.displacementMap.channel),emissiveMapUv:et&&b(R.emissiveMap.channel),metalnessMapUv:Le&&b(R.metalnessMap.channel),roughnessMapUv:T&&b(R.roughnessMap.channel),anisotropyMapUv:Pe&&b(R.anisotropyMap.channel),clearcoatMapUv:Te&&b(R.clearcoatMap.channel),clearcoatNormalMapUv:pt&&b(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&b(R.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&b(R.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&b(R.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&b(R.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&b(R.sheenRoughnessMap.channel),specularMapUv:Nt&&b(R.specularMap.channel),specularColorMapUv:dt&&b(R.specularColorMap.channel),specularIntensityMapUv:$t&&b(R.specularIntensityMap.channel),transmissionMapUv:F&&b(R.transmissionMap.channel),thicknessMapUv:Ce&&b(R.thicknessMap.channel),alphaMapUv:oe&&b(R.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(Xe||y),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ce.attributes.uv&&(Ut||oe),fog:!!W,useFog:R.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:qe,skinning:Y.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:Qe,morphTextureStride:wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:nn,decodeVideoTexture:Ut&&R.map.isVideoTexture===!0&&Ht.getTransfer(R.map.colorSpace)===Yt,decodeVideoTextureEmissive:et&&R.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(R.emissiveMap.colorSpace)===Yt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Bn,flipSided:R.side===Nn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:St&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&R.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return xn.vertexUv1s=u.has(1),xn.vertexUv2s=u.has(2),xn.vertexUv3s=u.has(3),u.clear(),xn}function m(R){let M=[];if(R.shaderID?M.push(R.shaderID):(M.push(R.customVertexShaderID),M.push(R.customFragmentShaderID)),R.defines!==void 0)for(let L in R.defines)M.push(L),M.push(R.defines[L]);return R.isRawShaderMaterial===!1&&(I(M,R),A(M,R),M.push(i.outputColorSpace)),M.push(R.customProgramCacheKey),M.join()}function I(R,M){R.push(M.precision),R.push(M.outputColorSpace),R.push(M.envMapMode),R.push(M.envMapCubeUVHeight),R.push(M.mapUv),R.push(M.alphaMapUv),R.push(M.lightMapUv),R.push(M.aoMapUv),R.push(M.bumpMapUv),R.push(M.normalMapUv),R.push(M.displacementMapUv),R.push(M.emissiveMapUv),R.push(M.metalnessMapUv),R.push(M.roughnessMapUv),R.push(M.anisotropyMapUv),R.push(M.clearcoatMapUv),R.push(M.clearcoatNormalMapUv),R.push(M.clearcoatRoughnessMapUv),R.push(M.iridescenceMapUv),R.push(M.iridescenceThicknessMapUv),R.push(M.sheenColorMapUv),R.push(M.sheenRoughnessMapUv),R.push(M.specularMapUv),R.push(M.specularColorMapUv),R.push(M.specularIntensityMapUv),R.push(M.transmissionMapUv),R.push(M.thicknessMapUv),R.push(M.combine),R.push(M.fogExp2),R.push(M.sizeAttenuation),R.push(M.morphTargetsCount),R.push(M.morphAttributeCount),R.push(M.numDirLights),R.push(M.numPointLights),R.push(M.numSpotLights),R.push(M.numSpotLightMaps),R.push(M.numHemiLights),R.push(M.numRectAreaLights),R.push(M.numDirLightShadows),R.push(M.numPointLightShadows),R.push(M.numSpotLightShadows),R.push(M.numSpotLightShadowsWithMaps),R.push(M.numLightProbes),R.push(M.shadowMapType),R.push(M.toneMapping),R.push(M.numClippingPlanes),R.push(M.numClipIntersection),R.push(M.depthPacking)}function A(R,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),R.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),R.push(o.mask)}function w(R){let M=x[R.type],L;if(M){let re=es[M];L=bs.clone(re.uniforms)}else L=R.uniforms;return L}function z(R,M){let L;for(let re=0,Y=f.length;re<Y;re++){let W=f[re];if(W.cacheKey===M){L=W,++L.usedTimes;break}}return L===void 0&&(L=new ky(i,M,R,r),f.push(L)),L}function D(R){if(--R.usedTimes===0){let M=f.indexOf(R);f[M]=f[f.length-1],f.pop(),R.destroy()}}function U(R){l.remove(R)}function H(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:w,acquireProgram:z,releaseProgram:D,releaseShaderCache:U,programs:f,dispose:H}}function Gy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,p,x,b,g){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:p,groupOrder:x,renderOrder:d.renderOrder,z:b,group:g},i[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=p,m.groupOrder=x,m.renderOrder=d.renderOrder,m.z=b,m.group=g),e++,m}function o(d,h,p,x,b,g){let m=a(d,h,p,x,b,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(d,h,p,x,b,g){let m=a(d,h,p,x,b,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function u(d,h){t.length>1&&t.sort(d||Wy),n.length>1&&n.sort(h||Hm),s.length>1&&s.sort(h||Hm)}function f(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:u}}function Xy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vm,i.set(n,[a])):s>=r.length?(a=new Vm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Et};break;case"SpotLight":t={position:new O,direction:new O,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Zy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yy=0;function Ky(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $y(i){let e=new qy,t=Zy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new O);let s=new O,r=new cn,a=new cn;function o(u){let f=0,d=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let p=0,x=0,b=0,g=0,m=0,I=0,A=0,w=0,z=0,D=0,U=0;u.sort(Ky);for(let R=0,M=u.length;R<M;R++){let L=u[R],re=L.color,Y=L.intensity,W=L.distance,ce=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=re.r*Y,d+=re.g*Y,h+=re.b*Y;else if(L.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(L.sh.coefficients[K],Y);U++}else if(L.isDirectionalLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ye=L.shadow,J=t.get(L);J.shadowIntensity=ye.intensity,J.shadowBias=ye.bias,J.shadowNormalBias=ye.normalBias,J.shadowRadius=ye.radius,J.shadowMapSize=ye.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=ce,n.directionalShadowMatrix[p]=L.shadow.matrix,I++}n.directional[p]=K,p++}else if(L.isSpotLight){let K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(re).multiplyScalar(Y),K.distance=W,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[b]=K;let ye=L.shadow;if(L.map&&(n.spotLightMap[z]=L.map,z++,ye.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[b]=ye.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=ye.intensity,J.shadowBias=ye.bias,J.shadowNormalBias=ye.normalBias,J.shadowRadius=ye.radius,J.shadowMapSize=ye.mapSize,n.spotShadow[b]=J,n.spotShadowMap[b]=ce,w++}b++}else if(L.isRectAreaLight){let K=e.get(L);K.color.copy(re).multiplyScalar(Y),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=K,g++}else if(L.isPointLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let ye=L.shadow,J=t.get(L);J.shadowIntensity=ye.intensity,J.shadowBias=ye.bias,J.shadowNormalBias=ye.normalBias,J.shadowRadius=ye.radius,J.shadowMapSize=ye.mapSize,J.shadowCameraNear=ye.camera.near,J.shadowCameraFar=ye.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=ce,n.pointShadowMatrix[x]=L.shadow.matrix,A++}n.point[x]=K,x++}else if(L.isHemisphereLight){let K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(Y),K.groundColor.copy(L.groundColor).multiplyScalar(Y),n.hemi[m]=K,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let H=n.hash;(H.directionalLength!==p||H.pointLength!==x||H.spotLength!==b||H.rectAreaLength!==g||H.hemiLength!==m||H.numDirectionalShadows!==I||H.numPointShadows!==A||H.numSpotShadows!==w||H.numSpotMaps!==z||H.numLightProbes!==U)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=g,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=w+z-D,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=U,H.directionalLength=p,H.pointLength=x,H.spotLength=b,H.rectAreaLength=g,H.hemiLength=m,H.numDirectionalShadows=I,H.numPointShadows=A,H.numSpotShadows=w,H.numSpotMaps=z,H.numLightProbes=U,n.version=Yy++)}function l(u,f){let d=0,h=0,p=0,x=0,b=0,g=f.matrixWorldInverse;for(let m=0,I=u.length;m<I;m++){let A=u[m];if(A.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(A.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(A.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let w=n.point[h];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(g),h++}else if(A.isHemisphereLight){let w=n.hemi[b];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(g),b++}}}return{setup:o,setupView:l,state:n}}function Gm(i){let e=new $y(i),t=[],n=[];function s(f){u.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Jy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gm(i),e.set(s,[o])):r>=a.length?(o=new Gm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jy=`uniform sampler2D shadow_pass;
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
}`;function eM(i,e,t){let n=new vo,s=new Se,r=new Se,a=new Jt,o=new pc({depthPacking:nm}),l=new mc,u={},f=t.maxTextureSize,d={[Di]:Nn,[Nn]:Di,[Bn]:Bn},h=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Qy,fragmentShader:jy}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new en;x.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Kt(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let m=this.type;this.render=function(D,U,H){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let R=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),re=i.state;re.setBlending(Ui),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);let Y=m!==Qi&&this.type===Qi,W=m===Qi&&this.type!==Qi;for(let ce=0,K=D.length;ce<K;ce++){let ye=D[ce],J=ye.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ye,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let Re=J.getFrameExtents();if(s.multiply(Re),r.copy(J.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Re.x),s.x=r.x*Re.x,J.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Re.y),s.y=r.y*Re.y,J.mapSize.y=r.y)),J.map===null||Y===!0||W===!0){let Qe=this.type!==Qi?{minFilter:Zn,magFilter:Zn}:{};J.map!==null&&J.map.dispose(),J.map=new An(s.x,s.y,Qe),J.map.texture.name=ye.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let ke=J.getViewportCount();for(let Qe=0;Qe<ke;Qe++){let wt=J.getViewport(Qe);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),re.viewport(a),J.updateMatrices(ye,Qe),n=J.getFrustum(),w(U,H,J.camera,ye,this.type)}J.isPointLightShadow!==!0&&this.type===Qi&&I(J,H),J.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,M,L)};function I(D,U){let H=e.update(b);h.defines.VSM_SAMPLES!==D.blurSamples&&(h.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new An(s.x,s.y)),h.uniforms.shadow_pass.value=D.map.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(U,null,H,h,b,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(U,null,H,p,b,null)}function A(D,U,H,R){let M=null,L=H.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(L!==void 0)M=L;else if(M=H.isPointLight===!0?l:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let re=M.uuid,Y=U.uuid,W=u[re];W===void 0&&(W={},u[re]=W);let ce=W[Y];ce===void 0&&(ce=M.clone(),W[Y]=ce,U.addEventListener("dispose",z)),M=ce}if(M.visible=U.visible,M.wireframe=U.wireframe,R===Qi?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:d[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,H.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let re=i.properties.get(M);re.light=H}return M}function w(D,U,H,R,M){if(D.visible===!1)return;if(D.layers.test(U.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&M===Qi)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,D.matrixWorld);let Y=e.update(D),W=D.material;if(Array.isArray(W)){let ce=Y.groups;for(let K=0,ye=ce.length;K<ye;K++){let J=ce[K],Re=W[J.materialIndex];if(Re&&Re.visible){let ke=A(D,Re,R,M);D.onBeforeShadow(i,D,U,H,Y,ke,J),i.renderBufferDirect(H,null,Y,ke,D,J),D.onAfterShadow(i,D,U,H,Y,ke,J)}}}else if(W.visible){let ce=A(D,W,R,M);D.onBeforeShadow(i,D,U,H,Y,ce,null),i.renderBufferDirect(H,null,Y,ce,D,null),D.onAfterShadow(i,D,U,H,Y,ce,null)}}let re=D.children;for(let Y=0,W=re.length;Y<W;Y++)w(re[Y],U,H,R,M)}function z(D){D.target.removeEventListener("dispose",z);for(let H in u){let R=u[H],M=D.target.uuid;M in R&&(R[M].dispose(),delete R[M])}}}var tM={[Rc]:Cc,[Pc]:Dc,[Ic]:Uc,[_r]:Lc,[Cc]:Rc,[Dc]:Pc,[Uc]:Ic,[Lc]:_r};function nM(i,e){function t(){let F=!1,Ce=new Jt,Q=null,oe=new Jt(0,0,0,0);return{setMask:function(Be){Q!==Be&&!F&&(i.colorMask(Be,Be,Be,Be),Q=Be)},setLocked:function(Be){F=Be},setClear:function(Be,De,St,nn,xn){xn===!0&&(Be*=nn,De*=nn,St*=nn),Ce.set(Be,De,St,nn),oe.equals(Ce)===!1&&(i.clearColor(Be,De,St,nn),oe.copy(Ce))},reset:function(){F=!1,Q=null,oe.set(-1,0,0,0)}}}function n(){let F=!1,Ce=!1,Q=null,oe=null,Be=null;return{setReversed:function(De){if(Ce!==De){let St=e.get("EXT_clip_control");Ce?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT);let nn=Be;Be=null,this.setClear(nn)}Ce=De},getReversed:function(){return Ce},setTest:function(De){De?me(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(De){Q!==De&&!F&&(i.depthMask(De),Q=De)},setFunc:function(De){if(Ce&&(De=tM[De]),oe!==De){switch(De){case Rc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Ic:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=De}},setLocked:function(De){F=De},setClear:function(De){Be!==De&&(Ce&&(De=1-De),i.clearDepth(De),Be=De)},reset:function(){F=!1,Q=null,oe=null,Be=null,Ce=!1}}}function s(){let F=!1,Ce=null,Q=null,oe=null,Be=null,De=null,St=null,nn=null,xn=null;return{setTest:function(Xt){F||(Xt?me(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(Xt){Ce!==Xt&&!F&&(i.stencilMask(Xt),Ce=Xt)},setFunc:function(Xt,ti,Ei){(Q!==Xt||oe!==ti||Be!==Ei)&&(i.stencilFunc(Xt,ti,Ei),Q=Xt,oe=ti,Be=Ei)},setOp:function(Xt,ti,Ei){(De!==Xt||St!==ti||nn!==Ei)&&(i.stencilOp(Xt,ti,Ei),De=Xt,St=ti,nn=Ei)},setLocked:function(Xt){F=Xt},setClear:function(Xt){xn!==Xt&&(i.clearStencil(Xt),xn=Xt)},reset:function(){F=!1,Ce=null,Q=null,oe=null,Be=null,De=null,St=null,nn=null,xn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,f={},d={},h=new WeakMap,p=[],x=null,b=!1,g=null,m=null,I=null,A=null,w=null,z=null,D=null,U=new Et(0,0,0),H=0,R=!1,M=null,L=null,re=null,Y=null,W=null,ce=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ye=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ye=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=ye>=1):J.indexOf("OpenGL ES")!==-1&&(ye=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=ye>=2);let Re=null,ke={},Qe=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Zt=new Jt().fromArray(Qe),ae=new Jt().fromArray(wt);function fe(F,Ce,Q,oe){let Be=new Uint8Array(4),De=i.createTexture();i.bindTexture(F,De),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<Q;St++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(Ce+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return De}let Ne={};Ne[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(_r),_e(!1),Xe(lf),me(i.CULL_FACE),C(Ui);function me(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function qe(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function ut(F,Ce){return d[F]!==Ce?(i.bindFramebuffer(F,Ce),d[F]=Ce,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ce),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function ht(F,Ce){let Q=p,oe=!1;if(F){Q=h.get(Ce),Q===void 0&&(Q=[],h.set(Ce,Q));let Be=F.textures;if(Q.length!==Be.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let De=0,St=Be.length;De<St;De++)Q[De]=i.COLOR_ATTACHMENT0+De;Q.length=Be.length,oe=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,oe=!0);oe&&i.drawBuffers(Q)}function Ut(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let ne={[Zs]:i.FUNC_ADD,[Fp]:i.FUNC_SUBTRACT,[Np]:i.FUNC_REVERSE_SUBTRACT};ne[Bp]=i.MIN,ne[Op]=i.MAX;let be={[zp]:i.ZERO,[Ac]:i.ONE,[kp]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[qp]:i.SRC_ALPHA_SATURATE,[Wp]:i.DST_COLOR,[Vp]:i.DST_ALPHA,[Hp]:i.ONE_MINUS_SRC_COLOR,[ha]:i.ONE_MINUS_SRC_ALPHA,[Xp]:i.ONE_MINUS_DST_COLOR,[Gp]:i.ONE_MINUS_DST_ALPHA,[Zp]:i.CONSTANT_COLOR,[Yp]:i.ONE_MINUS_CONSTANT_COLOR,[Kp]:i.CONSTANT_ALPHA,[$p]:i.ONE_MINUS_CONSTANT_ALPHA};function C(F,Ce,Q,oe,Be,De,St,nn,xn,Xt){if(F===Ui){b===!0&&(qe(i.BLEND),b=!1);return}if(b===!1&&(me(i.BLEND),b=!0),F!==Tc){if(F!==g||Xt!==R){if((m!==Zs||w!==Zs)&&(i.blendEquation(i.FUNC_ADD),m=Zs,w=Zs),Xt)switch(F){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFunc(i.ONE,i.ONE);break;case uf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}I=null,A=null,z=null,D=null,U.set(0,0,0),H=0,g=F,R=Xt}return}Be=Be||Ce,De=De||Q,St=St||oe,(Ce!==m||Be!==w)&&(i.blendEquationSeparate(ne[Ce],ne[Be]),m=Ce,w=Be),(Q!==I||oe!==A||De!==z||St!==D)&&(i.blendFuncSeparate(be[Q],be[oe],be[De],be[St]),I=Q,A=oe,z=De,D=St),(nn.equals(U)===!1||xn!==H)&&(i.blendColor(nn.r,nn.g,nn.b,xn),U.copy(nn),H=xn),g=F,R=!1}function Ve(F,Ce){F.side===Bn?qe(i.CULL_FACE):me(i.CULL_FACE);let Q=F.side===Nn;Ce&&(Q=!Q),_e(Q),F.blending===xr&&F.transparent===!1?C(Ui):C(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let oe=F.stencilWrite;o.setTest(oe),oe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),et(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Xe(F){F!==Lp?(me(i.CULL_FACE),F!==L&&(F===lf?i.cullFace(i.BACK):F===Dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),L=F}function Ee(F){F!==re&&(K&&i.lineWidth(F),re=F)}function et(F,Ce,Q){F?(me(i.POLYGON_OFFSET_FILL),(Y!==Ce||W!==Q)&&(i.polygonOffset(Ce,Q),Y=Ce,W=Q)):qe(i.POLYGON_OFFSET_FILL)}function Le(F){F?me(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function T(F){F===void 0&&(F=i.TEXTURE0+ce-1),Re!==F&&(i.activeTexture(F),Re=F)}function y(F,Ce,Q){Q===void 0&&(Re===null?Q=i.TEXTURE0+ce-1:Q=Re);let oe=ke[Q];oe===void 0&&(oe={type:void 0,texture:void 0},ke[Q]=oe),(oe.type!==F||oe.texture!==Ce)&&(Re!==Q&&(i.activeTexture(Q),Re=Q),i.bindTexture(F,Ce||Ne[F]),oe.type=F,oe.texture=Ce)}function q(){let F=ke[Re];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function He(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(F){Zt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Zt.copy(F))}function Ze(F){ae.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ae.copy(F))}function Nt(F,Ce){let Q=u.get(Ce);Q===void 0&&(Q=new WeakMap,u.set(Ce,Q));let oe=Q.get(F);oe===void 0&&(oe=i.getUniformBlockIndex(Ce,F.name),Q.set(F,oe))}function dt(F,Ce){let oe=u.get(Ce).get(F);l.get(Ce)!==oe&&(i.uniformBlockBinding(Ce,oe,F.__bindingPointIndex),l.set(Ce,oe))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Re=null,ke={},d={},h=new WeakMap,p=[],x=null,b=!1,g=null,m=null,I=null,A=null,w=null,z=null,D=null,U=new Et(0,0,0),H=0,R=!1,M=null,L=null,re=null,Y=null,W=null,Zt.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:qe,bindFramebuffer:ut,drawBuffers:ht,useProgram:Ut,setBlending:C,setMaterial:Ve,setFlipSided:_e,setCullFace:Xe,setLineWidth:Ee,setPolygonOffset:et,setScissorTest:Le,activeTexture:T,bindTexture:y,unbindTexture:q,compressedTexImage2D:ie,compressedTexImage3D:de,texImage2D:He,texImage3D:rt,updateUBOMapping:Nt,uniformBlockBinding:dt,texStorage2D:pt,texStorage3D:se,texSubImage2D:ee,texSubImage3D:it,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Te,scissor:gt,viewport:Ze,reset:$t}}function iM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Se,f=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,y){return p?new OffscreenCanvas(T,y):da("canvas")}function b(T,y,q){let ie=1,de=Le(T);if((de.width>q||de.height>q)&&(ie=q/Math.max(de.width,de.height)),ie<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ee=Math.floor(ie*de.width),it=Math.floor(ie*de.height);d===void 0&&(d=x(ee,it));let Pe=y?x(ee,it):d;return Pe.width=ee,Pe.height=it,Pe.getContext("2d").drawImage(T,0,0,ee,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ee+"x"+it+")."),Pe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),T;return T}function g(T){return T.generateMipmaps}function m(T){i.generateMipmap(T)}function I(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,y,q,ie,de=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee=y;if(y===i.RED&&(q===i.FLOAT&&(ee=i.R32F),q===i.HALF_FLOAT&&(ee=i.R16F),q===i.UNSIGNED_BYTE&&(ee=i.R8)),y===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.R8UI),q===i.UNSIGNED_SHORT&&(ee=i.R16UI),q===i.UNSIGNED_INT&&(ee=i.R32UI),q===i.BYTE&&(ee=i.R8I),q===i.SHORT&&(ee=i.R16I),q===i.INT&&(ee=i.R32I)),y===i.RG&&(q===i.FLOAT&&(ee=i.RG32F),q===i.HALF_FLOAT&&(ee=i.RG16F),q===i.UNSIGNED_BYTE&&(ee=i.RG8)),y===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RG8UI),q===i.UNSIGNED_SHORT&&(ee=i.RG16UI),q===i.UNSIGNED_INT&&(ee=i.RG32UI),q===i.BYTE&&(ee=i.RG8I),q===i.SHORT&&(ee=i.RG16I),q===i.INT&&(ee=i.RG32I)),y===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),q===i.UNSIGNED_INT&&(ee=i.RGB32UI),q===i.BYTE&&(ee=i.RGB8I),q===i.SHORT&&(ee=i.RGB16I),q===i.INT&&(ee=i.RGB32I)),y===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),q===i.UNSIGNED_INT&&(ee=i.RGBA32UI),q===i.BYTE&&(ee=i.RGBA8I),q===i.SHORT&&(ee=i.RGBA16I),q===i.INT&&(ee=i.RGBA32I)),y===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),y===i.RGBA){let it=de?oo:Ht.getTransfer(ie);q===i.FLOAT&&(ee=i.RGBA32F),q===i.HALF_FLOAT&&(ee=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ee=it===Yt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function w(T,y){let q;return T?y===null||y===er||y===Pr?q=i.DEPTH24_STENCIL8:y===Si?q=i.DEPTH32F_STENCIL8:y===Ma&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===er||y===Pr?q=i.DEPTH_COMPONENT24:y===Si?q=i.DEPTH_COMPONENT32F:y===Ma&&(q=i.DEPTH_COMPONENT16),q}function z(T,y){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Zn&&T.minFilter!==Qn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function D(T){let y=T.target;y.removeEventListener("dispose",D),H(y),y.isVideoTexture&&f.delete(y)}function U(T){let y=T.target;y.removeEventListener("dispose",U),M(y)}function H(T){let y=n.get(T);if(y.__webglInit===void 0)return;let q=T.source,ie=h.get(q);if(ie){let de=ie[y.__cacheKey];de.usedTimes--,de.usedTimes===0&&R(T),Object.keys(ie).length===0&&h.delete(q)}n.remove(T)}function R(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let q=T.source,ie=h.get(q);delete ie[y.__cacheKey],a.memory.textures--}function M(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(y.__webglFramebuffer[ie]))for(let de=0;de<y.__webglFramebuffer[ie].length;de++)i.deleteFramebuffer(y.__webglFramebuffer[ie][de]);else i.deleteFramebuffer(y.__webglFramebuffer[ie]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ie])}else{if(Array.isArray(y.__webglFramebuffer))for(let ie=0;ie<y.__webglFramebuffer.length;ie++)i.deleteFramebuffer(y.__webglFramebuffer[ie]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ie=0;ie<y.__webglColorRenderbuffer.length;ie++)y.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ie]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let q=T.textures;for(let ie=0,de=q.length;ie<de;ie++){let ee=n.get(q[ie]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(q[ie])}n.remove(T)}let L=0;function re(){L=0}function Y(){let T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function W(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function ce(T,y){let q=n.get(T);if(T.isVideoTexture&&Ee(T),T.isRenderTargetTexture===!1&&T.version>0&&q.__version!==T.version){let ie=T.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(q,T,y);return}}t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+y)}function K(T,y){let q=n.get(T);if(T.version>0&&q.__version!==T.version){ae(q,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+y)}function ye(T,y){let q=n.get(T);if(T.version>0&&q.__version!==T.version){ae(q,T,y);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+y)}function J(T,y){let q=n.get(T);if(T.version>0&&q.__version!==T.version){fe(q,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+y)}let Re={[fa]:i.REPEAT,[qs]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},ke={[Zn]:i.NEAREST,[em]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[Vc]:i.LINEAR_MIPMAP_NEAREST,[js]:i.LINEAR_MIPMAP_LINEAR},Qe={[rm]:i.NEVER,[hm]:i.ALWAYS,[am]:i.LESS,[Ef]:i.LEQUAL,[om]:i.EQUAL,[um]:i.GEQUAL,[lm]:i.GREATER,[cm]:i.NOTEQUAL};function wt(T,y){if(y.type===Si&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Qn||y.magFilter===Vc||y.magFilter===Fo||y.magFilter===js||y.minFilter===Qn||y.minFilter===Vc||y.minFilter===Fo||y.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Re[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Re[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Re[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ke[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ke[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Qe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Zn||y.minFilter!==Fo&&y.minFilter!==js||y.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Zt(T,y){let q=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",D));let ie=y.source,de=h.get(ie);de===void 0&&(de={},h.set(ie,de));let ee=W(y);if(ee!==T.__cacheKey){de[ee]===void 0&&(de[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),de[ee].usedTimes++;let it=de[T.__cacheKey];it!==void 0&&(de[T.__cacheKey].usedTimes--,it.usedTimes===0&&R(y)),T.__cacheKey=ee,T.__webglTexture=de[ee].texture}return q}function ae(T,y,q){let ie=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ie=i.TEXTURE_3D);let de=Zt(T,y),ee=y.source;t.bindTexture(ie,T.__webglTexture,i.TEXTURE0+q);let it=n.get(ee);if(ee.version!==it.__version||de===!0){t.activeTexture(i.TEXTURE0+q);let Pe=Ht.getPrimaries(Ht.workingColorSpace),Te=y.colorSpace===Ms?null:Ht.getPrimaries(y.colorSpace),pt=y.colorSpace===Ms||Pe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let se=b(y.image,!1,s.maxTextureSize);se=et(y,se);let He=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),gt=A(y.internalFormat,He,rt,y.colorSpace,y.isVideoTexture);wt(ie,y);let Ze,Nt=y.mipmaps,dt=y.isVideoTexture!==!0,$t=it.__version===void 0||de===!0,F=ee.dataReady,Ce=z(y,se);if(y.isDepthTexture)gt=w(y.format===yr,y.type),$t&&(dt?t.texStorage2D(i.TEXTURE_2D,1,gt,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,gt,se.width,se.height,0,He,rt,null));else if(y.isDataTexture)if(Nt.length>0){dt&&$t&&t.texStorage2D(i.TEXTURE_2D,Ce,gt,Nt[0].width,Nt[0].height);for(let Q=0,oe=Nt.length;Q<oe;Q++)Ze=Nt[Q],dt?F&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ze.width,Ze.height,He,rt,Ze.data):t.texImage2D(i.TEXTURE_2D,Q,gt,Ze.width,Ze.height,0,He,rt,Ze.data);y.generateMipmaps=!1}else dt?($t&&t.texStorage2D(i.TEXTURE_2D,Ce,gt,se.width,se.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,He,rt,se.data)):t.texImage2D(i.TEXTURE_2D,0,gt,se.width,se.height,0,He,rt,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){dt&&$t&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,gt,Nt[0].width,Nt[0].height,se.depth);for(let Q=0,oe=Nt.length;Q<oe;Q++)if(Ze=Nt[Q],y.format!==ei)if(He!==null)if(dt){if(F)if(y.layerUpdates.size>0){let Be=If(Ze.width,Ze.height,y.format,y.type);for(let De of y.layerUpdates){let St=Ze.data.subarray(De*Be/Ze.data.BYTES_PER_ELEMENT,(De+1)*Be/Ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,De,Ze.width,Ze.height,1,He,St)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ze.width,Ze.height,se.depth,He,Ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,gt,Ze.width,Ze.height,se.depth,0,Ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ze.width,Ze.height,se.depth,He,rt,Ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,gt,Ze.width,Ze.height,se.depth,0,He,rt,Ze.data)}else{dt&&$t&&t.texStorage2D(i.TEXTURE_2D,Ce,gt,Nt[0].width,Nt[0].height);for(let Q=0,oe=Nt.length;Q<oe;Q++)Ze=Nt[Q],y.format!==ei?He!==null?dt?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Ze.width,Ze.height,He,Ze.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,gt,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?F&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ze.width,Ze.height,He,rt,Ze.data):t.texImage2D(i.TEXTURE_2D,Q,gt,Ze.width,Ze.height,0,He,rt,Ze.data)}else if(y.isDataArrayTexture)if(dt){if($t&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,gt,se.width,se.height,se.depth),F)if(y.layerUpdates.size>0){let Q=If(se.width,se.height,y.format,y.type);for(let oe of y.layerUpdates){let Be=se.data.subarray(oe*Q/se.data.BYTES_PER_ELEMENT,(oe+1)*Q/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,se.width,se.height,1,He,rt,Be)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,He,rt,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,se.width,se.height,se.depth,0,He,rt,se.data);else if(y.isData3DTexture)dt?($t&&t.texStorage3D(i.TEXTURE_3D,Ce,gt,se.width,se.height,se.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,He,rt,se.data)):t.texImage3D(i.TEXTURE_3D,0,gt,se.width,se.height,se.depth,0,He,rt,se.data);else if(y.isFramebufferTexture){if($t)if(dt)t.texStorage2D(i.TEXTURE_2D,Ce,gt,se.width,se.height);else{let Q=se.width,oe=se.height;for(let Be=0;Be<Ce;Be++)t.texImage2D(i.TEXTURE_2D,Be,gt,Q,oe,0,He,rt,null),Q>>=1,oe>>=1}}else if(Nt.length>0){if(dt&&$t){let Q=Le(Nt[0]);t.texStorage2D(i.TEXTURE_2D,Ce,gt,Q.width,Q.height)}for(let Q=0,oe=Nt.length;Q<oe;Q++)Ze=Nt[Q],dt?F&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,He,rt,Ze):t.texImage2D(i.TEXTURE_2D,Q,gt,He,rt,Ze);y.generateMipmaps=!1}else if(dt){if($t){let Q=Le(se);t.texStorage2D(i.TEXTURE_2D,Ce,gt,Q.width,Q.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,rt,se)}else t.texImage2D(i.TEXTURE_2D,0,gt,He,rt,se);g(y)&&m(ie),it.__version=ee.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function fe(T,y,q){if(y.image.length!==6)return;let ie=Zt(T,y),de=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+q);let ee=n.get(de);if(de.version!==ee.__version||ie===!0){t.activeTexture(i.TEXTURE0+q);let it=Ht.getPrimaries(Ht.workingColorSpace),Pe=y.colorSpace===Ms?null:Ht.getPrimaries(y.colorSpace),Te=y.colorSpace===Ms||it===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let pt=y.isCompressedTexture||y.image[0].isCompressedTexture,se=y.image[0]&&y.image[0].isDataTexture,He=[];for(let oe=0;oe<6;oe++)!pt&&!se?He[oe]=b(y.image[oe],!0,s.maxCubemapSize):He[oe]=se?y.image[oe].image:y.image[oe],He[oe]=et(y,He[oe]);let rt=He[0],gt=r.convert(y.format,y.colorSpace),Ze=r.convert(y.type),Nt=A(y.internalFormat,gt,Ze,y.colorSpace),dt=y.isVideoTexture!==!0,$t=ee.__version===void 0||ie===!0,F=de.dataReady,Ce=z(y,rt);wt(i.TEXTURE_CUBE_MAP,y);let Q;if(pt){dt&&$t&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Nt,rt.width,rt.height);for(let oe=0;oe<6;oe++){Q=He[oe].mipmaps;for(let Be=0;Be<Q.length;Be++){let De=Q[Be];y.format!==ei?gt!==null?dt?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,0,0,De.width,De.height,gt,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,Nt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,0,0,De.width,De.height,gt,Ze,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,Nt,De.width,De.height,0,gt,Ze,De.data)}}}else{if(Q=y.mipmaps,dt&&$t){Q.length>0&&Ce++;let oe=Le(He[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Nt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(se){dt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,He[oe].width,He[oe].height,gt,Ze,He[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Nt,He[oe].width,He[oe].height,0,gt,Ze,He[oe].data);for(let Be=0;Be<Q.length;Be++){let St=Q[Be].image[oe].image;dt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,0,0,St.width,St.height,gt,Ze,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,Nt,St.width,St.height,0,gt,Ze,St.data)}}else{dt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,gt,Ze,He[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Nt,gt,Ze,He[oe]);for(let Be=0;Be<Q.length;Be++){let De=Q[Be];dt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,0,0,gt,Ze,De.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,Nt,gt,Ze,De.image[oe])}}}g(y)&&m(i.TEXTURE_CUBE_MAP),ee.__version=de.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ne(T,y,q,ie,de,ee){let it=r.convert(q.format,q.colorSpace),Pe=r.convert(q.type),Te=A(q.internalFormat,it,Pe,q.colorSpace),pt=n.get(y),se=n.get(q);if(se.__renderTarget=y,!pt.__hasExternalTextures){let He=Math.max(1,y.width>>ee),rt=Math.max(1,y.height>>ee);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,ee,Te,He,rt,y.depth,0,it,Pe,null):t.texImage2D(de,ee,Te,He,rt,0,it,Pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Xe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,de,se.__webglTexture,0,_e(y)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,de,se.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(T,y,q){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let ie=y.depthTexture,de=ie&&ie.isDepthTexture?ie.type:null,ee=w(y.stencilBuffer,de),it=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=_e(y);Xe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,ee,y.width,y.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ee,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,T)}else{let ie=y.textures;for(let de=0;de<ie.length;de++){let ee=ie[de],it=r.convert(ee.format,ee.colorSpace),Pe=r.convert(ee.type),Te=A(ee.internalFormat,it,Pe,ee.colorSpace),pt=_e(y);q&&Xe(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Te,y.width,y.height):Xe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Te,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Te,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(y.depthTexture);ie.__renderTarget=y,(!ie.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ce(y.depthTexture,0);let de=ie.__webglTexture,ee=_e(y);if(y.depthTexture.format===vr)Xe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(y.depthTexture.format===yr)Xe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ut(T){let y=n.get(T),q=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let ie=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ie){let de=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ie.removeEventListener("dispose",de)};ie.addEventListener("dispose",de),y.__depthDisposeCallback=de}y.__boundDepthTexture=ie}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");qe(y.__webglFramebuffer,T)}else if(q){y.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ie]),y.__webglDepthbuffer[ie]===void 0)y.__webglDepthbuffer[ie]=i.createRenderbuffer(),me(y.__webglDepthbuffer[ie],T,!1);else{let de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),me(y.__webglDepthbuffer,T,!1);else{let ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(T,y,q){let ie=n.get(T);y!==void 0&&Ne(ie.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ut(T)}function Ut(T){let y=T.texture,q=n.get(T),ie=n.get(y);T.addEventListener("dispose",U);let de=T.textures,ee=T.isWebGLCubeRenderTarget===!0,it=de.length>1;if(it||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=y.version,a.memory.textures++),ee){q.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer[Pe]=[];for(let Te=0;Te<y.mipmaps.length;Te++)q.__webglFramebuffer[Pe][Te]=i.createFramebuffer()}else q.__webglFramebuffer[Pe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer=[];for(let Pe=0;Pe<y.mipmaps.length;Pe++)q.__webglFramebuffer[Pe]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(it)for(let Pe=0,Te=de.length;Pe<Te;Pe++){let pt=n.get(de[Pe]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Xe(T)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Pe=0;Pe<de.length;Pe++){let Te=de[Pe];q.__webglColorRenderbuffer[Pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Pe]);let pt=r.convert(Te.format,Te.colorSpace),se=r.convert(Te.type),He=A(Te.internalFormat,pt,se,Te.colorSpace,T.isXRRenderTarget===!0),rt=_e(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,He,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,q.__webglColorRenderbuffer[Pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),me(q.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),wt(i.TEXTURE_CUBE_MAP,y);for(let Pe=0;Pe<6;Pe++)if(y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)Ne(q.__webglFramebuffer[Pe][Te],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Te);else Ne(q.__webglFramebuffer[Pe],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);g(y)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(it){for(let Pe=0,Te=de.length;Pe<Te;Pe++){let pt=de[Pe],se=n.get(pt);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),wt(i.TEXTURE_2D,pt),Ne(q.__webglFramebuffer,T,pt,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,0),g(pt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Pe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Pe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ie.__webglTexture),wt(Pe,y),y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)Ne(q.__webglFramebuffer[Te],T,y,i.COLOR_ATTACHMENT0,Pe,Te);else Ne(q.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,Pe,0);g(y)&&m(Pe),t.unbindTexture()}T.depthBuffer&&ut(T)}function ne(T){let y=T.textures;for(let q=0,ie=y.length;q<ie;q++){let de=y[q];if(g(de)){let ee=I(T),it=n.get(de).__webglTexture;t.bindTexture(ee,it),m(ee),t.unbindTexture()}}}let be=[],C=[];function Ve(T){if(T.samples>0){if(Xe(T)===!1){let y=T.textures,q=T.width,ie=T.height,de=i.COLOR_BUFFER_BIT,ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(T),Pe=y.length>1;if(Pe)for(let Te=0;Te<y.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[Te]);let pt=n.get(y[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,q,ie,0,0,q,ie,de,i.NEAREST),l===!0&&(be.length=0,C.length=0,be.push(i.COLOR_ATTACHMENT0+Te),T.depthBuffer&&T.resolveDepthBuffer===!1&&(be.push(ee),C.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pe)for(let Te=0;Te<y.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,it.__webglColorRenderbuffer[Te]);let pt=n.get(y[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,pt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function _e(T){return Math.min(s.maxSamples,T.samples)}function Xe(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ee(T){let y=a.render.frame;f.get(T)!==y&&(f.set(T,y),T.update())}function et(T,y){let q=T.colorSpace,ie=T.format,de=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||q!==Mr&&q!==Ms&&(Ht.getTransfer(q)===Yt?(ie!==ei||de!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),y}function Le(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=Y,this.resetTextureUnits=re,this.setTexture2D=ce,this.setTexture2DArray=K,this.setTexture3D=ye,this.setTextureCube=J,this.rebindTextures=ht,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Xe}function sM(i,e){function t(n,s=Ms){let r,a=Ht.getTransfer(s);if(n===ji)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===Ma)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===er)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===vf)return i.ALPHA;if(n===xf)return i.RGB;if(n===ei)return i.RGBA;if(n===_f)return i.LUMINANCE;if(n===yf)return i.LUMINANCE_ALPHA;if(n===vr)return i.DEPTH_COMPONENT;if(n===yr)return i.DEPTH_STENCIL;if(n===Mf)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===bf)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===Yc)return i.RGBA_INTEGER;if(n===No||n===Bo||n===Oo||n===zo)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===$c||n===Jc||n===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===eu||n===tu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===eu)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===lu||n===cu||n===uu||n===hu||n===fu||n===du||n===pu||n===mu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===iu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===su)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ru)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===au)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ou)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===du)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===gu||n===vu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sf||n===xu||n===_u||n===yu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_u)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rM={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(u,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,x=.005;u.inputState.pinching&&h>p+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=p-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ji;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},aM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oM=`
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

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Yn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:aM,fragmentShader:oM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xf=class extends gs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,f=null,d=null,h=null,p=null,x=null,b=new Wf,g=t.getContextAttributes(),m=null,I=null,A=[],w=[],z=new Se,D=null,U=new qn;U.viewport=new Jt;let H=new qn;H.viewport=new Jt;let R=[U,H],M=new wc,L=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let fe=A[ae];return fe===void 0&&(fe=new Vo,A[ae]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ae){let fe=A[ae];return fe===void 0&&(fe=new Vo,A[ae]=fe),fe.getGripSpace()},this.getHand=function(ae){let fe=A[ae];return fe===void 0&&(fe=new Vo,A[ae]=fe),fe.getHandSpace()};function Y(ae){let fe=w.indexOf(ae.inputSource);if(fe===-1)return;let Ne=A[fe];Ne!==void 0&&(Ne.update(ae.inputSource,ae.frame,u||a),Ne.dispatchEvent({type:ae.type,data:ae.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ce);for(let ae=0;ae<A.length;ae++){let fe=w[ae];fe!==null&&(w[ae]=null,A[ae].disconnect(fe))}L=null,re=null,b.reset(),e.setRenderTarget(m),p=null,h=null,d=null,s=null,I=null,Zt.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ae){u=ae},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ce),g.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){let fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),I=new An(p.framebufferWidth,p.framebufferHeight,{format:ei,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let fe=null,Ne=null,me=null;g.depth&&(me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=g.stencil?yr:vr,Ne=g.stencil?Pr:er);let qe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(qe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),I=new An(h.textureWidth,h.textureHeight,{format:ei,type:ji,depthTexture:new _o(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ce(ae){for(let fe=0;fe<ae.removed.length;fe++){let Ne=ae.removed[fe],me=w.indexOf(Ne);me>=0&&(w[me]=null,A[me].disconnect(Ne))}for(let fe=0;fe<ae.added.length;fe++){let Ne=ae.added[fe],me=w.indexOf(Ne);if(me===-1){for(let ut=0;ut<A.length;ut++)if(ut>=w.length){w.push(Ne),me=ut;break}else if(w[ut]===null){w[ut]=Ne,me=ut;break}if(me===-1)break}let qe=A[me];qe&&qe.connect(Ne)}}let K=new O,ye=new O;function J(ae,fe,Ne){K.setFromMatrixPosition(fe.matrixWorld),ye.setFromMatrixPosition(Ne.matrixWorld);let me=K.distanceTo(ye),qe=fe.projectionMatrix.elements,ut=Ne.projectionMatrix.elements,ht=qe[14]/(qe[10]-1),Ut=qe[14]/(qe[10]+1),ne=(qe[9]+1)/qe[5],be=(qe[9]-1)/qe[5],C=(qe[8]-1)/qe[0],Ve=(ut[8]+1)/ut[0],_e=ht*C,Xe=ht*Ve,Ee=me/(-C+Ve),et=Ee*-C;if(fe.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(et),ae.translateZ(Ee),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),qe[10]===-1)ae.projectionMatrix.copy(fe.projectionMatrix),ae.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Le=ht+Ee,T=Ut+Ee,y=_e-et,q=Xe+(me-et),ie=ne*Ut/T*Le,de=be*Ut/T*Le;ae.projectionMatrix.makePerspective(y,q,ie,de,Le,T),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Re(ae,fe){fe===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(fe.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let fe=ae.near,Ne=ae.far;b.texture!==null&&(b.depthNear>0&&(fe=b.depthNear),b.depthFar>0&&(Ne=b.depthFar)),M.near=H.near=U.near=fe,M.far=H.far=U.far=Ne,(L!==M.near||re!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,re=M.far),U.layers.mask=ae.layers.mask|2,H.layers.mask=ae.layers.mask|4,M.layers.mask=U.layers.mask|H.layers.mask;let me=ae.parent,qe=M.cameras;Re(M,me);for(let ut=0;ut<qe.length;ut++)Re(qe[ut],me);qe.length===2?J(M,U,H):M.projectionMatrix.copy(U.projectionMatrix),ke(ae,M,me)};function ke(ae,fe,Ne){Ne===null?ae.matrix.copy(fe.matrixWorld):(ae.matrix.copy(Ne.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(fe.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(fe.projectionMatrix),ae.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Jl*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ae){l=ae,h!==null&&(h.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)};let Qe=null;function wt(ae,fe){if(f=fe.getViewerPose(u||a),x=fe,f!==null){let Ne=f.views;p!==null&&(e.setRenderTargetFramebuffer(I,p.framebuffer),e.setRenderTarget(I));let me=!1;Ne.length!==M.cameras.length&&(M.cameras.length=0,me=!0);for(let ut=0;ut<Ne.length;ut++){let ht=Ne[ut],Ut=null;if(p!==null)Ut=p.getViewport(ht);else{let be=d.getViewSubImage(h,ht);Ut=be.viewport,ut===0&&(e.setRenderTargetTextures(I,be.colorTexture,h.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(I))}let ne=R[ut];ne===void 0&&(ne=new qn,ne.layers.enable(ut),ne.viewport=new Jt,R[ut]=ne),ne.matrix.fromArray(ht.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ht.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),ut===0&&(M.matrix.copy(ne.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),me===!0&&M.cameras.push(ne)}let qe=s.enabledFeatures;if(qe&&qe.includes("depth-sensing")){let ut=d.getDepthInformation(Ne[0]);ut&&ut.isValid&&ut.texture&&b.init(e,ut,s.renderState)}}for(let Ne=0;Ne<A.length;Ne++){let me=w[Ne],qe=A[Ne];me!==null&&qe!==void 0&&qe.update(me,fe,u||a)}Qe&&Qe(ae,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),x=null}let Zt=new Wm;Zt.setAnimationLoop(wt),this.setAnimationLoop=function(ae){Qe=ae},this.dispose=function(){}}},Ur=new Mi,lM=new cn;function cM(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Af(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,I,A,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,I,A):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let I=e.get(m),A=I.envMap,w=I.envMapRotation;A&&(g.envMap.value=A,Ur.copy(w),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),g.envMapRotation.value.setFromMatrix4(lM.makeRotationFromEuler(Ur)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,I,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*I,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,I){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let I=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,A){let w=A.program;n.uniformBlockBinding(I,w)}function u(I,A){let w=s[I.id];w===void 0&&(x(I),w=f(I),s[I.id]=w,I.addEventListener("dispose",g));let z=A.program;n.updateUBOMapping(I,z);let D=e.render.frame;r[I.id]!==D&&(h(I),r[I.id]=D)}function f(I){let A=d();I.__bindingPointIndex=A;let w=i.createBuffer(),z=I.__size,D=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,z,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,w),w}function d(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(I){let A=s[I.id],w=I.uniforms,z=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,U=w.length;D<U;D++){let H=Array.isArray(w[D])?w[D]:[w[D]];for(let R=0,M=H.length;R<M;R++){let L=H[R];if(p(L,D,R,z)===!0){let re=L.__offset,Y=Array.isArray(L.value)?L.value:[L.value],W=0;for(let ce=0;ce<Y.length;ce++){let K=Y[ce],ye=b(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,re+W,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,W),W+=ye.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,re,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(I,A,w,z){let D=I.value,U=A+"_"+w;if(z[U]===void 0)return typeof D=="number"||typeof D=="boolean"?z[U]=D:z[U]=D.clone(),!0;{let H=z[U];if(typeof D=="number"||typeof D=="boolean"){if(H!==D)return z[U]=D,!0}else if(H.equals(D)===!1)return H.copy(D),!0}return!1}function x(I){let A=I.uniforms,w=0,z=16;for(let U=0,H=A.length;U<H;U++){let R=Array.isArray(A[U])?A[U]:[A[U]];for(let M=0,L=R.length;M<L;M++){let re=R[M],Y=Array.isArray(re.value)?re.value:[re.value];for(let W=0,ce=Y.length;W<ce;W++){let K=Y[W],ye=b(K),J=w%z,Re=J%ye.boundary,ke=J+Re;w+=Re,ke!==0&&z-ke<ye.storage&&(w+=z-ke),re.__data=new Float32Array(ye.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=w,w+=ye.storage}}}let D=w%z;return D>0&&(w+=z-D),I.__size=w,I.__cache={},this}function b(I){let A={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(A.boundary=4,A.storage=4):I.isVector2?(A.boundary=8,A.storage=8):I.isVector3||I.isColor?(A.boundary=16,A.storage=12):I.isVector4?(A.boundary=16,A.storage=16):I.isMatrix3?(A.boundary=48,A.storage=48):I.isMatrix4?(A.boundary=64,A.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),A}function g(I){let A=I.target;A.removeEventListener("dispose",g);let w=a.indexOf(A.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let I in s)i.deleteBuffer(s[I]);a=[],s={},r={}}return{bind:l,update:u,dispose:m}}var Tu=class{constructor(e={}){let{canvas:t=fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),b=new Int32Array(4),g=null,m=null,I=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Un,this.toneMapping=ys,this.toneMappingExposure=1;let w=this,z=!1,D=0,U=0,H=null,R=-1,M=null,L=new Jt,re=new Jt,Y=null,W=new Et(0),ce=0,K=t.width,ye=t.height,J=1,Re=null,ke=null,Qe=new Jt(0,0,K,ye),wt=new Jt(0,0,K,ye),Zt=!1,ae=new vo,fe=!1,Ne=!1,me=new cn,qe=new cn,ut=new O,ht=new Jt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function be(){return H===null?J:1}let C=n;function Ve(S,B){return t.getContext(S,B)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",De,!1),C===null){let B="webgl2";if(C=Ve(B,S),C===null)throw Ve(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let _e,Xe,Ee,et,Le,T,y,q,ie,de,ee,it,Pe,Te,pt,se,He,rt,gt,Ze,Nt,dt,$t,F;function Ce(){_e=new A_(C),_e.init(),dt=new sM(C,_e),Xe=new M_(C,_e,e,dt),Ee=new nM(C,_e),Xe.reverseDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),et=new P_(C),Le=new Gy,T=new iM(C,_e,Ee,Le,Xe,dt,et),y=new S_(w),q=new T_(w),ie=new B0(C),$t=new __(C,ie),de=new R_(C,ie,et,$t),ee=new L_(C,de,ie,et),gt=new I_(C,Xe,T),se=new b_(Le),it=new Vy(w,y,q,_e,Xe,$t,se),Pe=new cM(w,Le),Te=new Xy,pt=new Jy(_e),rt=new x_(w,y,q,Ee,ee,p,l),He=new eM(w,ee,Xe),F=new uM(C,et,Xe,Ee),Ze=new y_(C,_e,et),Nt=new C_(C,_e,et),et.programs=it.programs,w.capabilities=Xe,w.extensions=_e,w.properties=Le,w.renderLists=Te,w.shadowMap=He,w.state=Ee,w.info=et}Ce();let Q=new Xf(w,C);this.xr=Q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=_e.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=_e.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(K,ye,!1))},this.getSize=function(S){return S.set(K,ye)},this.setSize=function(S,B,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=S,ye=B,t.width=Math.floor(S*J),t.height=Math.floor(B*J),Z===!0&&(t.style.width=S+"px",t.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(K*J,ye*J).floor()},this.setDrawingBufferSize=function(S,B,Z){K=S,ye=B,J=Z,t.width=Math.floor(S*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Qe)},this.setViewport=function(S,B,Z,$){S.isVector4?Qe.set(S.x,S.y,S.z,S.w):Qe.set(S,B,Z,$),Ee.viewport(L.copy(Qe).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(wt)},this.setScissor=function(S,B,Z,$){S.isVector4?wt.set(S.x,S.y,S.z,S.w):wt.set(S,B,Z,$),Ee.scissor(re.copy(wt).multiplyScalar(J).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(S){Ee.setScissorTest(Zt=S)},this.setOpaqueSort=function(S){Re=S},this.setTransparentSort=function(S){ke=S},this.getClearColor=function(S){return S.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(S=!0,B=!0,Z=!0){let $=0;if(S){let k=!1;if(H!==null){let xe=H.texture.format;k=xe===Yc||xe===Zc||xe===qc}if(k){let xe=H.texture.type,Ae=xe===ji||xe===er||xe===Ma||xe===Pr||xe===Wc||xe===Xc,Ie=rt.getClearColor(),Ge=rt.getClearAlpha(),vt=Ie.r,lt=Ie.g,tt=Ie.b;Ae?(x[0]=vt,x[1]=lt,x[2]=tt,x[3]=Ge,C.clearBufferuiv(C.COLOR,0,x)):(b[0]=vt,b[1]=lt,b[2]=tt,b[3]=Ge,C.clearBufferiv(C.COLOR,0,b))}else $|=C.COLOR_BUFFER_BIT}B&&($|=C.DEPTH_BUFFER_BIT),Z&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",De,!1),rt.dispose(),Te.dispose(),pt.dispose(),Le.dispose(),y.dispose(),q.dispose(),ee.dispose(),$t.dispose(),F.dispose(),it.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",$n),Q.removeEventListener("sessionend",sn),ot.stop()};function oe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let S=et.autoReset,B=He.enabled,Z=He.autoUpdate,$=He.needsUpdate,k=He.type;Ce(),et.autoReset=S,He.enabled=B,He.autoUpdate=Z,He.needsUpdate=$,He.type=k}function De(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function St(S){let B=S.target;B.removeEventListener("dispose",St),nn(B)}function nn(S){xn(S),Le.remove(S)}function xn(S){let B=Le.get(S).programs;B!==void 0&&(B.forEach(function(Z){it.releaseProgram(Z)}),S.isShaderMaterial&&it.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,Z,$,k,xe){B===null&&(B=Ut);let Ae=k.isMesh&&k.matrixWorld.determinant()<0,Ie=ts(S,B,Z,$,k);Ee.setMaterial($,Ae);let Ge=Z.index,vt=1;if($.wireframe===!0){if(Ge=de.getWireframeAttribute(Z),Ge===void 0)return;vt=2}let lt=Z.drawRange,tt=Z.attributes.position,Dt=lt.start*vt,qt=(lt.start+lt.count)*vt;xe!==null&&(Dt=Math.max(Dt,xe.start*vt),qt=Math.min(qt,(xe.start+xe.count)*vt)),Ge!==null?(Dt=Math.max(Dt,0),qt=Math.min(qt,Ge.count)):tt!=null&&(Dt=Math.max(Dt,0),qt=Math.min(qt,tt.count));let un=qt-Dt;if(un<0||un===1/0)return;$t.setup(k,$,Ie,Z,Ge);let Vt,Gt=Ze;if(Ge!==null&&(Vt=ie.get(Ge),Gt=Nt,Gt.setIndex(Vt)),k.isMesh)$.wireframe===!0?(Ee.setLineWidth($.wireframeLinewidth*be()),Gt.setMode(C.LINES)):Gt.setMode(C.TRIANGLES);else if(k.isLine){let at=$.linewidth;at===void 0&&(at=1),Ee.setLineWidth(at*be()),k.isLineSegments?Gt.setMode(C.LINES):k.isLineLoop?Gt.setMode(C.LINE_LOOP):Gt.setMode(C.LINE_STRIP)}else k.isPoints?Gt.setMode(C.POINTS):k.isSprite&&Gt.setMode(C.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Gt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Gt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let at=k._multiDrawStarts,Wt=k._multiDrawCounts,ge=k._multiDrawCount,pn=Ge?ie.get(Ge).bytesPerElement:1,ns=Le.get($).currentProgram.getUniforms();for(let On=0;On<ge;On++)ns.setValue(C,"_gl_DrawID",On),Gt.render(at[On]/pn,Wt[On])}else if(k.isInstancedMesh)Gt.renderInstances(Dt,un,k.count);else if(Z.isInstancedBufferGeometry){let at=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Wt=Math.min(Z.instanceCount,at);Gt.renderInstances(Dt,un,Wt)}else Gt.render(Dt,un)};function Xt(S,B,Z){S.transparent===!0&&S.side===Bn&&S.forceSinglePass===!1?(S.side=Nn,S.needsUpdate=!0,Ni(S,B,Z),S.side=Di,S.needsUpdate=!0,Ni(S,B,Z),S.side=Bn):Ni(S,B,Z)}this.compile=function(S,B,Z=null){Z===null&&(Z=S),m=pt.get(Z),m.init(B),A.push(m),Z.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),S!==Z&&S.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let $=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let xe=k.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){let Ie=xe[Ae];Xt(Ie,Z,k),$.add(Ie)}else Xt(xe,Z,k),$.add(xe)}),A.pop(),m=null,$},this.compileAsync=function(S,B,Z=null){let $=this.compile(S,B,Z);return new Promise(k=>{function xe(){if($.forEach(function(Ae){Le.get(Ae).currentProgram.isReady()&&$.delete(Ae)}),$.size===0){k(S);return}setTimeout(xe,10)}_e.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ti=null;function Ei(S){ti&&ti(S)}function $n(){ot.stop()}function sn(){ot.start()}let ot=new Wm;ot.setAnimationLoop(Ei),typeof self<"u"&&ot.setContext(self),this.setAnimationLoop=function(S){ti=S,Q.setAnimationLoop(S),S===null?ot.stop():ot.start()},Q.addEventListener("sessionstart",$n),Q.addEventListener("sessionend",sn),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(B),B=Q.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,B,H),m=pt.get(S,A.length),m.init(B),A.push(m),qe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ae.setFromProjectionMatrix(qe),Ne=this.localClippingEnabled,fe=se.init(this.clippingPlanes,Ne),g=Te.get(S,I.length),g.init(),I.push(g),Q.enabled===!0&&Q.isPresenting===!0){let xe=w.xr.getDepthSensingMesh();xe!==null&&ze(xe,B,-1/0,w.sortObjects)}ze(S,B,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(Re,ke),ne=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ne&&rt.addToRenderList(g,S),this.info.render.frame++,fe===!0&&se.beginShadows();let Z=m.state.shadowsArray;He.render(Z,S,B),fe===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,k=g.transmissive;if(m.setupLights(),B.isArrayCamera){let xe=B.cameras;if(k.length>0)for(let Ae=0,Ie=xe.length;Ae<Ie;Ae++){let Ge=xe[Ae];dn($,k,S,Ge)}ne&&rt.render(S);for(let Ae=0,Ie=xe.length;Ae<Ie;Ae++){let Ge=xe[Ae];pi(g,S,Ge,Ge.viewport)}}else k.length>0&&dn($,k,S,B),ne&&rt.render(S),pi(g,S,B);H!==null&&(T.updateMultisampleRenderTarget(H),T.updateRenderTargetMipmap(H)),S.isScene===!0&&S.onAfterRender(w,S,B),$t.resetDefaultState(),R=-1,M=null,A.pop(),A.length>0?(m=A[A.length-1],fe===!0&&se.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,I.pop(),I.length>0?g=I[I.length-1]:g=null};function ze(S,B,Z,$){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ae.intersectsSprite(S)){$&&ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(qe);let Ae=ee.update(S),Ie=S.material;Ie.visible&&g.push(S,Ae,Ie,Z,ht.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ae.intersectsObject(S))){let Ae=ee.update(S),Ie=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ht.copy(S.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ht.copy(Ae.boundingSphere.center)),ht.applyMatrix4(S.matrixWorld).applyMatrix4(qe)),Array.isArray(Ie)){let Ge=Ae.groups;for(let vt=0,lt=Ge.length;vt<lt;vt++){let tt=Ge[vt],Dt=Ie[tt.materialIndex];Dt&&Dt.visible&&g.push(S,Ae,Dt,Z,ht.z,tt)}}else Ie.visible&&g.push(S,Ae,Ie,Z,ht.z,null)}}let xe=S.children;for(let Ae=0,Ie=xe.length;Ae<Ie;Ae++)ze(xe[Ae],B,Z,$)}function pi(S,B,Z,$){let k=S.opaque,xe=S.transmissive,Ae=S.transparent;m.setupLightsView(Z),fe===!0&&se.setGlobalState(w.clippingPlanes,Z),$&&Ee.viewport(L.copy($)),k.length>0&&Mn(k,B,Z),xe.length>0&&Mn(xe,B,Z),Ae.length>0&&Mn(Ae,B,Z),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function dn(S,B,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new An(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?jn:ji,minFilter:js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));let xe=m.state.transmissionRenderTarget[$.id],Ae=$.viewport||L;xe.setSize(Ae.z,Ae.w);let Ie=w.getRenderTarget();w.setRenderTarget(xe),w.getClearColor(W),ce=w.getClearAlpha(),ce<1&&w.setClearColor(16777215,.5),w.clear(),ne&&rt.render(Z);let Ge=w.toneMapping;w.toneMapping=ys;let vt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),fe===!0&&se.setGlobalState(w.clippingPlanes,$),Mn(S,Z,$),T.updateMultisampleRenderTarget(xe),T.updateRenderTargetMipmap(xe),_e.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let tt=0,Dt=B.length;tt<Dt;tt++){let qt=B[tt],un=qt.object,Vt=qt.geometry,Gt=qt.material,at=qt.group;if(Gt.side===Bn&&un.layers.test($.layers)){let Wt=Gt.side;Gt.side=Nn,Gt.needsUpdate=!0,Ss(un,Z,$,Vt,Gt,at),Gt.side=Wt,Gt.needsUpdate=!0,lt=!0}}lt===!0&&(T.updateMultisampleRenderTarget(xe),T.updateRenderTargetMipmap(xe))}w.setRenderTarget(Ie),w.setClearColor(W,ce),vt!==void 0&&($.viewport=vt),w.toneMapping=Ge}function Mn(S,B,Z){let $=B.isScene===!0?B.overrideMaterial:null;for(let k=0,xe=S.length;k<xe;k++){let Ae=S[k],Ie=Ae.object,Ge=Ae.geometry,vt=$===null?Ae.material:$,lt=Ae.group;Ie.layers.test(Z.layers)&&Ss(Ie,B,Z,Ge,vt,lt)}}function Ss(S,B,Z,$,k,xe){S.onBeforeRender(w,B,Z,$,k,xe),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(w,B,Z,$,S,xe),k.transparent===!0&&k.side===Bn&&k.forceSinglePass===!1?(k.side=Nn,k.needsUpdate=!0,w.renderBufferDirect(Z,B,$,k,S,xe),k.side=Di,k.needsUpdate=!0,w.renderBufferDirect(Z,B,$,k,S,xe),k.side=Bn):w.renderBufferDirect(Z,B,$,k,S,xe),S.onAfterRender(w,B,Z,$,k,xe)}function Ni(S,B,Z){B.isScene!==!0&&(B=Ut);let $=Le.get(S),k=m.state.lights,xe=m.state.shadowsArray,Ae=k.state.version,Ie=it.getParameters(S,k.state,xe,B,Z),Ge=it.getProgramCacheKey(Ie),vt=$.programs;$.environment=S.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(S.isMeshStandardMaterial?q:y).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,vt===void 0&&(S.addEventListener("dispose",St),vt=new Map,$.programs=vt);let lt=vt.get(Ge);if(lt!==void 0){if($.currentProgram===lt&&$.lightsStateVersion===Ae)return Ca(S,Ie),lt}else Ie.uniforms=it.getUniforms(S),S.onBeforeCompile(Ie,w),lt=it.acquireProgram(Ie,Ge),vt.set(Ge,lt),$.uniforms=Ie.uniforms;let tt=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(tt.clippingPlanes=se.uniform),Ca(S,Ie),$.needsLights=Bi(S),$.lightsStateVersion=Ae,$.needsLights&&(tt.ambientLightColor.value=k.state.ambient,tt.lightProbe.value=k.state.probe,tt.directionalLights.value=k.state.directional,tt.directionalLightShadows.value=k.state.directionalShadow,tt.spotLights.value=k.state.spot,tt.spotLightShadows.value=k.state.spotShadow,tt.rectAreaLights.value=k.state.rectArea,tt.ltc_1.value=k.state.rectAreaLTC1,tt.ltc_2.value=k.state.rectAreaLTC2,tt.pointLights.value=k.state.point,tt.pointLightShadows.value=k.state.pointShadow,tt.hemisphereLights.value=k.state.hemi,tt.directionalShadowMap.value=k.state.directionalShadowMap,tt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,tt.spotShadowMap.value=k.state.spotShadowMap,tt.spotLightMatrix.value=k.state.spotLightMatrix,tt.spotLightMap.value=k.state.spotLightMap,tt.pointShadowMap.value=k.state.pointShadowMap,tt.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=lt,$.uniformsList=null,lt}function Es(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=wa.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Ca(S,B){let Z=Le.get(S);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function ts(S,B,Z,$,k){B.isScene!==!0&&(B=Ut),T.resetTextureUnits();let xe=B.fog,Ae=$.isMeshStandardMaterial?B.environment:null,Ie=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Mr,Ge=($.isMeshStandardMaterial?q:y).get($.envMap||Ae),vt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,lt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),tt=!!Z.morphAttributes.position,Dt=!!Z.morphAttributes.normal,qt=!!Z.morphAttributes.color,un=ys;$.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(un=w.toneMapping);let Vt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Gt=Vt!==void 0?Vt.length:0,at=Le.get($),Wt=m.state.lights;if(fe===!0&&(Ne===!0||S!==M)){let gn=S===M&&$.id===R;se.setState($,S,gn)}let ge=!1;$.version===at.__version?(at.needsLights&&at.lightsStateVersion!==Wt.state.version||at.outputColorSpace!==Ie||k.isBatchedMesh&&at.batching===!1||!k.isBatchedMesh&&at.batching===!0||k.isBatchedMesh&&at.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&at.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&at.instancing===!1||!k.isInstancedMesh&&at.instancing===!0||k.isSkinnedMesh&&at.skinning===!1||!k.isSkinnedMesh&&at.skinning===!0||k.isInstancedMesh&&at.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&at.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&at.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&at.instancingMorph===!1&&k.morphTexture!==null||at.envMap!==Ge||$.fog===!0&&at.fog!==xe||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==se.numPlanes||at.numIntersection!==se.numIntersection)||at.vertexAlphas!==vt||at.vertexTangents!==lt||at.morphTargets!==tt||at.morphNormals!==Dt||at.morphColors!==qt||at.toneMapping!==un||at.morphTargetsCount!==Gt)&&(ge=!0):(ge=!0,at.__version=$.version);let pn=at.currentProgram;ge===!0&&(pn=Ni($,B,k));let ns=!1,On=!1,Oi=!1,Qt=pn.getUniforms(),kn=at.uniforms;if(Ee.useProgram(pn.program)&&(ns=!0,On=!0,Oi=!0),$.id!==R&&(R=$.id,On=!0),ns||M!==S){Ee.buffers.depth.getReversed()?(me.copy(S.projectionMatrix),pm(me),mm(me),Qt.setValue(C,"projectionMatrix",me)):Qt.setValue(C,"projectionMatrix",S.projectionMatrix),Qt.setValue(C,"viewMatrix",S.matrixWorldInverse);let Pn=Qt.map.cameraPosition;Pn!==void 0&&Pn.setValue(C,ut.setFromMatrixPosition(S.matrixWorld)),Xe.logarithmicDepthBuffer&&Qt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Qt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,On=!0,Oi=!0)}if(k.isSkinnedMesh){Qt.setOptional(C,k,"bindMatrix"),Qt.setOptional(C,k,"bindMatrixInverse");let gn=k.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Qt.setValue(C,"boneTexture",gn.boneTexture,T))}k.isBatchedMesh&&(Qt.setOptional(C,k,"batchingTexture"),Qt.setValue(C,"batchingTexture",k._matricesTexture,T),Qt.setOptional(C,k,"batchingIdTexture"),Qt.setValue(C,"batchingIdTexture",k._indirectTexture,T),Qt.setOptional(C,k,"batchingColorTexture"),k._colorsTexture!==null&&Qt.setValue(C,"batchingColorTexture",k._colorsTexture,T));let ni=Z.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&gt.update(k,Z,pn),(On||at.receiveShadow!==k.receiveShadow)&&(at.receiveShadow=k.receiveShadow,Qt.setValue(C,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(kn.envMap.value=Ge,kn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(kn.envMapIntensity.value=B.environmentIntensity),On&&(Qt.setValue(C,"toneMappingExposure",w.toneMappingExposure),at.needsLights&&Pa(kn,Oi),xe&&$.fog===!0&&Pe.refreshFogUniforms(kn,xe),Pe.refreshMaterialUniforms(kn,$,J,ye,m.state.transmissionRenderTarget[S.id]),wa.upload(C,Es(at),kn,T)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(wa.upload(C,Es(at),kn,T),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Qt.setValue(C,"center",k.center),Qt.setValue(C,"modelViewMatrix",k.modelViewMatrix),Qt.setValue(C,"normalMatrix",k.normalMatrix),Qt.setValue(C,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let gn=$.uniformsGroups;for(let Pn=0,nr=gn.length;Pn<nr;Pn++){let ii=gn[Pn];F.update(ii,pn),F.bind(ii,pn)}}return pn}function Pa(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Bi(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(S,B,Z){Le.get(S.texture).__webglTexture=B,Le.get(S.depthTexture).__webglTexture=Z;let $=Le.get(S);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,B){let Z=Le.get(S);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,Z=0){H=S,D=B,U=Z;let $=!0,k=null,xe=!1,Ae=!1;if(S){let Ge=Le.get(S);if(Ge.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(C.FRAMEBUFFER,null),$=!1;else if(Ge.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Ge.__hasExternalTextures)T.rebindTextures(S,Le.get(S.texture).__webglTexture,Le.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let tt=S.depthTexture;if(Ge.__boundDepthTexture!==tt){if(tt!==null&&Le.has(tt)&&(S.width!==tt.image.width||S.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let vt=S.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(Ae=!0);let lt=Le.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(lt[B])?k=lt[B][Z]:k=lt[B],xe=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?k=Le.get(S).__webglMultisampledFramebuffer:Array.isArray(lt)?k=lt[Z]:k=lt,L.copy(S.viewport),re.copy(S.scissor),Y=S.scissorTest}else L.copy(Qe).multiplyScalar(J).floor(),re.copy(wt).multiplyScalar(J).floor(),Y=Zt;if(Ee.bindFramebuffer(C.FRAMEBUFFER,k)&&$&&Ee.drawBuffers(S,k),Ee.viewport(L),Ee.scissor(re),Ee.setScissorTest(Y),xe){let Ge=Le.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ge.__webglTexture,Z)}else if(Ae){let Ge=Le.get(S.texture),vt=B||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ge.__webglTexture,Z||0,vt)}R=-1},this.readRenderTargetPixels=function(S,B,Z,$,k,xe,Ae){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){Ee.bindFramebuffer(C.FRAMEBUFFER,Ie);try{let Ge=S.texture,vt=Ge.format,lt=Ge.type;if(!Xe.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-$&&Z>=0&&Z<=S.height-k&&C.readPixels(B,Z,$,k,dt.convert(vt),dt.convert(lt),xe)}finally{let Ge=H!==null?Le.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(C.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,B,Z,$,k,xe,Ae){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){let Ge=S.texture,vt=Ge.format,lt=Ge.type;if(!Xe.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=S.width-$&&Z>=0&&Z<=S.height-k){Ee.bindFramebuffer(C.FRAMEBUFFER,Ie);let tt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.bufferData(C.PIXEL_PACK_BUFFER,xe.byteLength,C.STREAM_READ),C.readPixels(B,Z,$,k,dt.convert(vt),dt.convert(lt),0);let Dt=H!==null?Le.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(C.FRAMEBUFFER,Dt);let qt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await dm(C,qt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,xe),C.deleteBuffer(tt),C.deleteSync(qt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,B=null,Z=0){S.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,S=arguments[1]);let $=Math.pow(2,-Z),k=Math.floor(S.image.width*$),xe=Math.floor(S.image.height*$),Ae=B!==null?B.x:0,Ie=B!==null?B.y:0;T.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,Z,0,0,Ae,Ie,k,xe),Ee.unbindTexture()};let Ia=C.createFramebuffer(),La=C.createFramebuffer();this.copyTextureToTexture=function(S,B,Z=null,$=null,k=0,xe=null){S.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1],B=arguments[2],xe=arguments[3]||0,Z=null),xe===null&&(k!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=k,k=0):xe=0);let Ae,Ie,Ge,vt,lt,tt,Dt,qt,un,Vt=S.isCompressedTexture?S.mipmaps[xe]:S.image;if(Z!==null)Ae=Z.max.x-Z.min.x,Ie=Z.max.y-Z.min.y,Ge=Z.isBox3?Z.max.z-Z.min.z:1,vt=Z.min.x,lt=Z.min.y,tt=Z.isBox3?Z.min.z:0;else{let ni=Math.pow(2,-k);Ae=Math.floor(Vt.width*ni),Ie=Math.floor(Vt.height*ni),S.isDataArrayTexture?Ge=Vt.depth:S.isData3DTexture?Ge=Math.floor(Vt.depth*ni):Ge=1,vt=0,lt=0,tt=0}$!==null?(Dt=$.x,qt=$.y,un=$.z):(Dt=0,qt=0,un=0);let Gt=dt.convert(B.format),at=dt.convert(B.type),Wt;B.isData3DTexture?(T.setTexture3D(B,0),Wt=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(T.setTexture2DArray(B,0),Wt=C.TEXTURE_2D_ARRAY):(T.setTexture2D(B,0),Wt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);let ge=C.getParameter(C.UNPACK_ROW_LENGTH),pn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ns=C.getParameter(C.UNPACK_SKIP_PIXELS),On=C.getParameter(C.UNPACK_SKIP_ROWS),Oi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Vt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Vt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,vt),C.pixelStorei(C.UNPACK_SKIP_ROWS,lt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,tt);let Qt=S.isDataArrayTexture||S.isData3DTexture,kn=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let ni=Le.get(S),gn=Le.get(B),Pn=Le.get(ni.__renderTarget),nr=Le.get(gn.__renderTarget);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,nr.__webglFramebuffer);for(let ii=0;ii<Ge;ii++)Qt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Le.get(S).__webglTexture,k,tt+ii),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Le.get(B).__webglTexture,xe,un+ii)),C.blitFramebuffer(vt,lt,Ae,Ie,Dt,qt,Ae,Ie,C.DEPTH_BUFFER_BIT,C.NEAREST);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Le.has(S)){let ni=Le.get(S),gn=Le.get(B);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,Ia),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,La);for(let Pn=0;Pn<Ge;Pn++)Qt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ni.__webglTexture,k,tt+Pn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ni.__webglTexture,k),kn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gn.__webglTexture,xe,un+Pn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gn.__webglTexture,xe),k!==0?C.blitFramebuffer(vt,lt,Ae,Ie,Dt,qt,Ae,Ie,C.COLOR_BUFFER_BIT,C.NEAREST):kn?C.copyTexSubImage3D(Wt,xe,Dt,qt,un+Pn,vt,lt,Ae,Ie):C.copyTexSubImage2D(Wt,xe,Dt,qt,vt,lt,Ae,Ie);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else kn?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Wt,xe,Dt,qt,un,Ae,Ie,Ge,Gt,at,Vt.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(Wt,xe,Dt,qt,un,Ae,Ie,Ge,Gt,Vt.data):C.texSubImage3D(Wt,xe,Dt,qt,un,Ae,Ie,Ge,Gt,at,Vt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,xe,Dt,qt,Ae,Ie,Gt,at,Vt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,xe,Dt,qt,Vt.width,Vt.height,Gt,Vt.data):C.texSubImage2D(C.TEXTURE_2D,xe,Dt,qt,Ae,Ie,Gt,at,Vt);C.pixelStorei(C.UNPACK_ROW_LENGTH,ge),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ns),C.pixelStorei(C.UNPACK_SKIP_ROWS,On),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Oi),xe===0&&B.generateMipmaps&&C.generateMipmap(Wt),Ee.unbindTexture()},this.copyTextureToTexture3D=function(S,B,Z=null,$=null,k=0){return S.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,$=arguments[1]||null,S=arguments[2],B=arguments[3],k=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,B,Z,$,k)},this.initRenderTarget=function(S){Le.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){D=0,U=0,H=null,Ee.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};var Ru={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fM=new _a(-1,1,1,-1,0,1),Zf=class extends en{constructor(){super(),this.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ln([0,2,0,0,2,0],2))}},dM=new Zf,tr=class{constructor(e){this._mesh=new Kt(dM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Aa=class extends di{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bs.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new tr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Go=class extends di{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Cu=class extends di{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Se);this._width=n.width,this._height=n.height,t=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Aa(Ru),this.copyPass.material.blending=Ui,this.clock=new Ar}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Go!==void 0&&(a instanceof Go?n=!0:a instanceof Cu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Iu=class extends di{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Et}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Km={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ra=class i extends di{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new Et(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new An(r,a,{type:jn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let h=new An(r,a,{type:jn});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let p=new An(r,a,{type:jn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Km;this.highPassUniforms=bs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=Ru;this.copyUniforms=bs.clone(f.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Qs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Et,this.oldClearAlpha=1,this.basic=new Sr,this.fsQuad=new tr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Tt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ra.BlurDirectionX=new Se(1,0);Ra.BlurDirectionY=new Se(0,1);var $m={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Lu=class extends di{constructor(){super();let e=$m;this.uniforms=bs.clone(e.uniforms),this.material=new Po({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new tr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ht.getTransfer(this._outputColorSpace)===Yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ya&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"";function r(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){r("ruhig");return}let a=null;try{a=document.createElement("canvas").getContext("webgl2")}catch{}if(!a){r("kein-webgl2");return}i.classList.add("lw-3d");let o=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),l=O,u=(c,v,_)=>new l(c,v,_),f=Math.PI*2,d=(c,v,_)=>Math.min(_,Math.max(v,c)),h=(c,v,_)=>{let E=d((_-c)/(v-c),0,1);return E*E*(3-2*E)},p=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),x=()=>{let c=0;for(let v=0;v<4;v++)c+=p();return(c-2)*.87},b=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Et().setRGB(c[0],c[1],c[2],Un));function g(c,v){c=d(c,0,1)*6;let _=Math.min(5,Math.floor(c));return(v||new Et).copy(b[_]).lerp(b[_+1],c-_)}let m=new Et(1,.97,.92),I=c=>1.47+.15*c,A=1.05,w={x:0,z:.34};function z(c){let v=[];for(let _=0;_<3;_++){let E=c+_*f/3;v.push([w.x+A*Math.cos(E),w.z+A*Math.sin(E)])}return v}function D(c,v,_,E,P,X){let V=-(c*_+v*E),N=P/X,G=1-N*N*(1-V*V);if(G<0)return null;let j=N*V-Math.sqrt(G);return[N*c+j*_,N*v+j*E]}function U(c,v){let _=z(c),E=-50,P=0,X=1,V=0,N=!1,G=[];for(let j=0;j<6;j++){let pe=null;for(let Me=0;Me<3;Me++){let ue=_[Me],we=_[(Me+1)%3],We=we[0]-ue[0],ft=we[1]-ue[1],kt=X*ft-V*We;if(Math.abs(kt)<1e-9)continue;let mt=((ue[0]-E)*ft-(ue[1]-P)*We)/kt,Bt=((ue[0]-E)*V-(ue[1]-P)*X)/kt;if(mt>1e-6&&Bt>=0&&Bt<=1&&(!pe||mt<pe.t)){let je=ft,xt=-We,_t=Math.hypot(je,xt);je/=_t,xt/=_t;let an=(ue[0]+we[0])/2-w.x,Ot=(ue[1]+we[1])/2-w.z;je*an+xt*Ot<0&&(je=-je,xt=-xt),pe={t:mt,nx:je,nz:xt,s:Bt,k:Me}}}if(!pe)return null;if(E+=X*pe.t,P+=V*pe.t,G.push([E,P,pe.s,pe.k]),N){let Me=D(X,V,-pe.nx,-pe.nz,v,1);if(Me)return{ein:G[0],aus:[E,P],d:Me};let ue=X*pe.nx+V*pe.nz;X-=2*ue*pe.nx,V-=2*ue*pe.nz}else{let Me=D(X,V,pe.nx,pe.nz,1,v);if(!Me)return null;X=Me[0],V=Me[1],N=!0}}return null}let H=0,R=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let v=U(c,I(.5));if(!v)continue;let _=Math.atan2(v.d[1],v.d[0]);_>.2&&_<R&&v.ein[2]>.3&&v.ein[2]<.7&&(R=_,H=c)}let M={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],eng:[.172,.197],zuend:.197,schuss:.209,linie:.298,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},L=c=>d((c-M.geburt[0])/(M.geburt[1]-M.geburt[0]),0,1),re=M.bruch,Y={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Echte <em>Bilder</em> statt Stockfotos.","Edel, aber nicht steif.","Am liebsten mit <em>Film</em>.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Auf dem <em>Handy</em> genauso stark.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Einstieg, der sofort packt.","Euer Charakter auf jeder Seite.","Bilder, die eure Welt sp\xFCrbar machen.","Werte, die man sp\xFCrt, ohne sie zu lesen.","Bewegung, die Gef\xFChl erzeugt.","Wenige Worte, starke Wirkung.","Ein Weg, der von selbst zur Anfrage f\xFChrt.","Eine Website, die f\xFCr euch arbeitet."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},W=7,ce=o?.4:.25,K=-22,ye=[28,45],J=60,Re=-18.5,ke=-4.6,Qe=-8.6,wt=3.6,Zt=1.1,ae=c=>wt*(1-.93*h(Qe,ke,c)),fe=K+.8,Ne=Re-.75,me=Ne+.3,qe=.64,ut=8,ht=1.28,Ut=1.2,ne=1.15,be=2.6,C=me+be+Ut,Ve=8.6,_e=1,Xe=.35,Ee=1.5,et=9.4,Le=1,T=et+(W-1)*Le,y=c=>Ve+(c-3)*_e,q=c=>Ee*(c-3)*(c-3)/9,ie=c=>2*Ee*(c-3)/(9*_e),de=c=>et+c*Le,ee=Math.ceil(J/ce)+1,it=Math.ceil((T+2)/ce)+1,Pe=c=>c/(W-1),Te=[];for(let c=0;c<W;c++)Te.push(U(H,I(Pe(c))));let pt=Te[0].ein[0],se=[{s:ye[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:ye[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];se.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let He=new Float32Array(W),rt=o?T+1.05:T+.15;function gt(c,v,_){let E=se[c];return v!==E.leit?0:c===se.length-1?1-h(E.unten_s+.6,E.unten_s+3,_):1}let Ze=u(),Nt=u(),dt=[0,0,0,0];function $t(c,v,_){let E=v.d[1]/v.d[0],P=v.aus[1],X=v.aus[0],V=y(c),N=de(c),G=2*(X+(V-P)/E)-N,j=Math.max(N-G,.5),pe=d((_-G)/j,0,1);return _<=G?(dt[0]=P+E*(_-X),dt[1]=E):_>=N?(dt[0]=V,dt[1]=0):(dt[0]=P+E*(G-X)+E*(_-G-j*pe*pe*pe*(1-.5*pe)),dt[1]=E*(1-pe*pe*(3-2*pe))),dt[2]=pe,dt[3]=q(c)*h(G,N+1.5,_),dt}function F(c,v,_,E,P){let X=_[c],V=h(1.5,6,v),N=(X.aus[0]+X.d[0]*v)*(1-V)+v*V,G=$t(c,X,N),j=G[0],pe=G[1],Me=G[2],ue=G[3],we=c===3?0:ue/q(c);E.set(j,-N,ue),P.set(1,pe,ie(c)*we+.42*Math.sin(Math.PI*Me)).normalize();let We=c<W-1?c+1:c-1;G=$t(We,_[We],N);let ft=Math.max(.012,Math.hypot(G[0]-j,G[3]-ue)/Math.sqrt(1+pe*pe)*.52),kt=Math.min(ft,Xe)*(1+.55*He[c]*h(et-1.2,et-.2,v)),mt=1-h(.8,1.15,ft/Xe);for(let xt=0;xt<se.length;xt++){let _t=se[xt],an=xt===se.length-1;if(v<_t.oben_s-7||!an&&v>_t.unten_s+6.4)continue;let Ot=h(_t.oben_s-7,_t.oben_s-.8,v)*(an?1:1-h(_t.unten_s+.8,_t.unten_s+6.4,v)),Gn=0,wn=0;for(let le=0;le<W;le++){let ve=1+1.4*gt(xt,le,v);Gn+=ve,le<c&&(wn+=ve)}let Ke=1+1.4*gt(xt,c,v);Ze.set(Ve+((wn+Ke/2)/Gn-.5)*_t.b,-v,-.06),E.lerp(Ze,Ot),Nt.set(1,0,0),P.lerp(Nt,Ot).normalize(),kt+=(Ke/Gn*_t.b/2*1.02-kt)*Ot,mt=Math.max(mt,Ot)}let Bt=se[1].unten_s+.8,je=d((v-Bt)/(J-.15-Bt),0,1);return je>0&&(E.x+=(Ve-E.x)*je,E.z*=1-je,kt=Math.max(.012,kt*(1-je)*(1+1.8*je))),[kt,mt]}let Ce=new Float32Array(ee*W*4),Q=new Float32Array(ee*W*4),oe=u(),Be=u(),De=Te;function St(c,v){De=c;for(let _=0;_<W;_++)for(let E=0;E<v;E++){let P=F(_,E*ce,c,oe,Be),X=(_*ee+E)*4;Ce[X]=oe.x,Ce[X+1]=oe.y,Ce[X+2]=oe.z,Ce[X+3]=P[0],Q[X]=Be.x,Q[X+1]=Be.y,Q[X+2]=Be.z,Q[X+3]=P[1]}}St(Te,ee);function nn(c){let v=new Er(c,ee,W,ei,Si);return v.minFilter=v.magFilter=Zn,v.needsUpdate=!0,v}let xn=nn(Ce),Xt=nn(Q),ti=!1;function Ei(c,v){let[_,E]=se,P=1-Math.exp(-v*7),X=[h(rt,rt+.6,c)*(1-h(_.unten_s+2,_.unten_s+4,c)),h(_.unten_s+5.15,_.unten_s+5.75,c)*(1-h(E.unten_s+2,E.unten_s+4,c))],V=!1;[_.leit,E.leit].forEach((N,G)=>{let j=He[N]+(X[G]-He[N])*P;Math.abs(X[G]-j)<.002&&(j=X[G]),j!==He[N]&&(He[N]=j,V=!0)}),ze.uLeitA.value=He[_.leit],ze.uLeitB.value=He[E.leit],(V||!ti)&&(ti=!0,St(De,ee),xn.needsUpdate=!0,Xt.needsUpdate=!0)}let $n=new Tu({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});$n.setPixelRatio(Math.min(window.devicePixelRatio||1,o?1.5:2)),$n.setClearColor(65794,1);let sn=new go,ot=new qn(45,1,.05,300),ze={uFront:{value:K},uZeit:{value:0},uMaus:{value:new Se(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:b},tC:{value:xn},tB:{value:Xt},uWelle0:{value:new Jt(0,0,0,-99)},uWelle1:{value:new Jt(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Jt(0,22,0,0)},uStrahlL:{value:new Jt(0,0,0,0)},uScheibeL:{value:new Jt(0,0,0,1)},uScheibeHell:{value:0},uFluss:{value:0},uNebel:{value:1}},pi=(c,v)=>{let _={};return c.forEach(E=>{_[E]=ze[E]}),Object.assign(_,v||{})},dn={blending:Qs,depthWrite:!1,depthTest:!1,transparent:!0},Mn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Ss=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Ni=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .15, .75 * max(s, 1.0), 2.4 * s);
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 64.0 * s);
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,Es=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      float b = 1.0 - smoothstep(c * .1, c, px), unscharf = b * b * 14.61 * k * k / (c * c);   /* im Quadrat: Der Rand l\xE4uft auch f\xFCrs Auge weich aus (nach der Gammakurve) */
      return mix(scharf, unscharf, w); }`,Ca=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${ee}.0; const float NB = ${W}.0; const float DS = ${ce.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${se[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${se[1].leit}.0))) * uLeitB) * smoothstep(${(et-1.2).toFixed(2)}, ${(et-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(et-1.2).toFixed(2)}, ${(et-.2).toFixed(2)}, s); }`;(function(){let c=W*ee*2,v=new Float32Array(c),_=new Float32Array(c),E=new Float32Array(c),P=[];for(let je=0,xt=0;je<W;je++)for(let _t=0;_t<ee;_t++)for(let an=0;an<2;an++,xt++)v[xt]=_t*ce,_[xt]=an?1:-1,E[xt]=je;for(let je=0;je<W;je++)for(let xt=0;xt<ee-1;xt++){let _t=(je*ee+xt)*2;P.push(_t,_t+1,_t+2,_t+1,_t+3,_t+2)}let X=new en;X.setAttribute("position",new bt(new Float32Array(c*3),3)),X.setAttribute("aS",new bt(v,1)),X.setAttribute("aU",new bt(_,1)),X.setAttribute("aI",new bt(E,1)),X.setIndex(P);let V=new Kt(X,new Tt(Object.assign({side:Bn,uniforms:pi(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Mn+Ss+Ca+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Mn+`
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
          gl_FragColor = vec4(c, 1.0); }`},dn)));V.frustumCulled=!1,V.renderOrder=3,sn.add(V),ze.bandHell=V.material.uniforms.uHell;let N=o?900:2600,G=N*2,j=new Float32Array(G),pe=new Float32Array(G),Me=new Float32Array(G),ue=new Float32Array(G),we=new Float32Array(G),We=new Float32Array(G);for(let je=0;je<N;je++){let xt=Math.floor(p()*W),_t=p()*J,an=(p()*2-1)*.95,Ot=1.6+p()*3.4,Gn=p()*100;for(let wn=0;wn<2;wn++){let Ke=je*2+wn;j[Ke]=xt,pe[Ke]=_t,Me[Ke]=an,ue[Ke]=Ot,we[Ke]=Gn,We[Ke]=wn}}let ft=new en;ft.setAttribute("position",new bt(new Float32Array(G*3),3)),[["aI",j],["aS0",pe],["aU",Me],["aV",ue],["aK",we],["aEnde",We]].forEach(je=>ft.setAttribute(je[0],new bt(je[1],1)));let kt=je=>new Tt(Object.assign({uniforms:pi(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Mn+Ss+Ca+Ni+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${J.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${je?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:je?Es+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},dn)),mt=new xs(ft,kt(!1)),Bt=new _s(ft,kt(!0));mt.frustumCulled=Bt.frustumCulled=!1,mt.renderOrder=Bt.renderOrder=4,sn.add(mt,Bt),ze.flussGroesse=Bt.material.uniforms.uGroesse})();let ts=(function(){let c=o?260:480,v=c*2,_=new Float32Array(v),E=new Float32Array(v),P=[];for(let G=0;G<c;G++)for(let j=0;j<2;j++)_[G*2+j]=me+(pt-me)*G/(c-1),E[G*2+j]=j?1:-1;for(let G=0;G<c-1;G++){let j=G*2;P.push(j,j+1,j+2,j+1,j+3,j+2)}let X=new en;X.setAttribute("position",new bt(new Float32Array(v*3),3)),X.setAttribute("aS",new bt(_,1)),X.setAttribute("aSeite",new bt(E,1)),X.setIndex(P);let V=[];for(let G=0;G<ut;G++)V.push(new Jt(99,0,99,0));let N=new Kt(X,new Tt(Object.assign({side:Bn,uniforms:pi(["uFront","uZeit","uPuls","uFluss"],{uHalb:{value:.5},uHalbPx:{value:o?120:170},uKom:{value:V},uGeb:{value:99},uDick:{value:0},uN:{value:0},uHell:{value:1}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uHalb; varying float vS; varying float vU;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p)); p += quer * aSeite * uHalb;
          vS = aS; vU = aSeite; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Mn+`uniform float uFront; uniform float uPuls; uniform float uFluss; uniform float uHalbPx; uniform float uHalb; uniform vec4 uKom[${ut}]; uniform float uGeb; uniform float uDick; uniform float uN; uniform float uHell;
        varying float vS; varying float vU;
        /* Lichtpakete: in jeder Zelle der L\xE4nge 1/.9 sitzt (zuf\xE4llig) ein weicher Knoten mit eigener Helligkeit; das Muster flie\xDFt mit uFluss nach unten */
        float pakete(float x) { float c = floor(x), k = 0.0;
          for (int o = -1; o <= 1; o++) { float cc = c + float(o), h1 = hash(vec2(cc, 3.7)), h2 = hash(vec2(cc, 9.1)), d = (x - cc - .2 - .6 * h1) / (.12 + .14 * h2);   /* L nachgebessert: l\xE4ngliche Pakete (Lichtstreifen), keine Perlen */
            k += exp(-d * d) * (.35 + 1.25 * h2 * h2) * step(.22, h2); }
          return k; }
        void main() {
          /* Gl\xFChen und Streulicht laufen um die Spitze herum rund aus (sonst endet der Schein unten mit einer waagerechten Kante) */
          float da = smoothstep(uFront + .9, uFront + .15, vS) * smoothstep(${(me-.02).toFixed(3)}, ${(me+.5).toFixed(3)}, vS); if (da <= 0.0) discard;
          float pxE = uHalbPx / max(uHalb, 1e-4);                                           /* Bildpunkte je Einheit am Strahl */
          float x = abs(vU) * uHalbPx, unter = max(vS - uFront, 0.0) * pxE, xr = sqrt(x * x + unter * unter);   /* Abstand von der Achse in Bildpunkten; unter der Spitze rund */
          float puls = 0.0;                                                                 /* Pulse der Umsetzungen: Licht, das hinunterl\xE4uft */
          for (int j = 0; j < ${ut}; j++) { vec4 k = uKom[j]; float dp = (vS - k.z) / .42; puls += k.w * exp(-dp * dp); }   /* ein l\xE4ngliches Lichtpaket, keine Beule */
          float dick = 1.0 + .13 * uN + .2 * uDick;                                         /* je eingem\xFCndete Umsetzung eine Stufe, auf der ganzen L\xE4nge */
          float kb = ${o?"1.0":"1.15"} * dick;                                     /* Breite des Kerns (Sigma, Bildpunkte): nur von dick abh\xE4ngig */
          float lauf = vS - uFluss;
          float pak = pakete(lauf * .9);                                                    /* einzelne helle Lichtpakete wandern hinunter */
          float welle = .5 + .5 * sin(lauf * 2.3 + 1.7 * sin(lauf * .37));                 /* lange, weiche Helligkeitswellen, sie laufen mit */
          float faden = rausch(vec2(vU * uHalbPx / (1.7 * kb) + 7.3, lauf * 4.2));          /* feine Lichtf\xE4den im Gl\xFChen, sie str\xF6men nach unten */
          float geb = exp(-uGeb * 7.0);                                                     /* nach der Z\xFCndung ein kurzes Aufleuchten, nur Helligkeit */
          float kc = kb * .82, kern = exp(-xr * xr / (2.0 * kc * kc)) * (2.4 + .5 * pak + .18 * welle + 1.1 * puls);   /* hei\xDFer und schmaler Kern: bleibt auch oben im Bild (wo es zum Rand hin dunkler wird) wei\xDF; die langen Wellen nur schwach */
          float glut = exp(-xr * xr / (2.0 * 11.5 * kb * kb)) * (.29 + .15 * pak + .05 * welle + .3 * puls) * (.72 + .56 * faden);   /* die Pakete leuchten vor allem im Kern: Der Umriss bleibt gerade */
          float strom = rausch(vec2(vU * uHalbPx / 5.0 + 1.7, lauf * 6.5));                       /* feiner Lichtregen im Streulicht, str\xF6mt nach unten */
          float schein = exp(-xr / (10.0 * dick * ${o?".8":"1.0"})) * (.06 + .01 * welle + .05 * puls) * (.65 + .7 * strom * strom);   /* am Handy etwas schmaler (das Bild ist schmal) */
          float hell = (.62 + .05 * uN) * (1.0 + .6 * geb) * (1.0 + uPuls * .3) * ${o?".8":"1.0"};
          vec3 c = (vec3(1.0, .985, .96) * kern + vec3(1.0, .93, .84) * glut + vec3(.72, .83, 1.0) * schein) * hell * da * uHell;
          c *= 1.0 - smoothstep(.78, 1.0, abs(vU));
          gl_FragColor = vec4(c, 1.0); }`},dn)));return N.frustumCulled=!1,N.renderOrder=6,N.visible=!1,sn.add(N),N})(),Pa=(function(){let c=o?22:44,v=new Float32Array(c*4),_=(pt-me+1.5).toFixed(2),E=o?16:30,P=(N,G)=>{let j=Math.sin(N*91.17+G*47.31)*43758.5453;return j-Math.floor(j)};for(let N=0;N<c;N++)v.set(N<E?[p(),p()*f,.035+.15*Math.pow(p(),1.6),.9+p()*.55]:[P(N,1),P(N,2)*f,.035+.15*Math.pow(P(N,3),1.6),.9+P(N,4)*.55],N*4);let X=new en;X.setAttribute("position",new bt(new Float32Array(c*3),3)),X.setAttribute("aF",new bt(v,4));let V=new _s(X,new Tt(Object.assign({uniforms:pi(["uFront","uZeit","uFluss","uBildPx","uFokus"],{uGroesse:{value:1},uHell:{value:0}}),vertexShader:Ni+`attribute vec4 aF; uniform float uFront; uniform float uZeit; uniform float uFluss; uniform float uGroesse; uniform float uHell; varying float vA;
        void main() {
          float L = ${_}, s = ${me.toFixed(3)} + mod(aF.x * L + uFluss * aF.w, L);
          vec3 p = vec3(cos(aF.y + s * .3) * aF.z, -s, sin(aF.y + s * .3) * aF.z);
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vA = uHell * smoothstep(${me.toFixed(3)}, ${(me+.8).toFixed(3)}, s) * smoothstep(uFront + .02, uFront - .5, s) * (.55 + .45 * sin(uZeit * 3.0 + aF.x * 40.0));
          vA *= 1.6 * punktFlaeche(min(uGroesse * (.6 + .5 * aF.w) / max(tief, .3), uGroesse * .5), tief, 0.0, 5.0);
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Es+"varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vec3(1.0, .95, .88) * vA * l, 1.0); }"},dn)));return V.frustumCulled=!1,V.renderOrder=7,V.visible=!1,sn.add(V),V})(),Bi=.42,Ia=u(1,0,0),La=u(0,Math.sin(Bi),-Math.cos(Bi)),S=u(0,Math.cos(Bi),Math.sin(Bi)),B=o?.78:.98,Z=o?1.62:2.15,$=.085,k=128,xe=new Uint8Array(k*4),Ae=new Er(xe,k,1,ei);Ae.wrapS=fa,Ae.magFilter=Ae.minFilter=Qn,Ae.needsUpdate=!0;let Ie=new Kt(new oi(2*Z+1.4,2*Z+1.4),new Tt(Object.assign({side:Bn,uniforms:{uZeit:ze.uZeit,tDep:{value:Ae},uRin:{value:B},uRout:{value:Z},uRingB:{value:.06},uHell:{value:0},uRing:{value:0},uKoerper:{value:.6},uFluss:{value:0}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Mn+`uniform sampler2D tDep; uniform float uRin; uniform float uRout; uniform float uRingB; uniform float uHell; uniform float uRing; uniform float uKoerper; uniform float uFluss;
      varying vec2 vQ;
      void main() {
        float r = length(vQ); vec2 dir = vQ / max(r, 1e-4);
        vec4 dep = texture2D(tDep, vec2(atan(dir.y, dir.x) * .1591549 + .5, .5));
        float dichte = dep.r, frisch = dep.g, breit = dep.b;
        float x = r - uRin, b = uRingB, w = max(uRout - uRin, .1), u = clamp(x / w, 0.0, 1.0);
        float ring = exp(-x * x / (b * b)) * (1.0 + 1.6 * frisch);                            /* der Lichtsaum am Innenrand */
        float hof = exp(-abs(x) / (b * 3.0 + .04)) * .22;                                       /* weicher Schein um den Rand */
        float koerper = smoothstep(-b * .5, b * 2.0, x) * (exp(-max(x, 0.0) / (w * .2 + .03)) * .85 + exp(-max(x, 0.0) / (w * .5 + .04)) * .15) * (1.0 - smoothstep(uRout * .8, uRout + .3, r));
        float rr = r + uFluss * .3;                                                             /* die Bahnen wandern sacht nach innen */
        float wq = rausch(dir * 1.7 + 3.0) * .9;                                                /* die Bahnen sind keine perfekten Kreise */
        float bahnen = .62 * rausch(vec2(rr * 13.0 + wq, 1.5)) + .38 * rausch(vec2(rr * 31.0 + wq * 1.7, 7.5));   /* ungleich breite Bahnen und L\xFCcken */
        bahnen = smoothstep(.25, .8, bahnen);
        float wolk = .6 + .8 * rausch3(vec3(dir * 3.0, rr * 3.5));                               /* sanfte Unterschiede rundherum */
        vec3 gold = mix(mix(vec3(1.0, .84, .56), vec3(1.0, .68, .32), smoothstep(0.0, .3, u)), vec3(.95, .5, .2), smoothstep(.3, .8, u));   /* goldwei\xDF am Rand, nach au\xDFen bernstein */
        float innen = (exp(-r / (uRin * .5 + .02)) * .07 + .025) * (1.0 - smoothstep(-b, 0.0, x));   /* innen ein warmer Hauch vom Funken */
        vec3 c = gold * koerper * (.45 + .75 * bahnen) * wolk * uKoerper * breit * 2.5 + vec3(1.0, .9, .72) * (ring + hof) * dichte * uRing + vec3(1.0, .84, .58) * innen * (.6 + uRing);
        gl_FragColor = vec4(c * uHell, 1.0); }`},dn)));Ie.rotation.x=-Math.PI/2+Bi,Ie.renderOrder=5,Ie.frustumCulled=!1,Ie.visible=!1,sn.add(Ie);let Ge=[];function vt(){for(let c=0;c<k;c++){let v=(c+.5)/k*f-Math.PI,_=0,E=0,P=0;for(let X=0;X<Ge.length;X++){let V=Ge[X],N=v-V.th;N-=f*Math.round(N/f);let G=Math.exp(-N*N/(2*V.sig*V.sig)),j=V.sig+.55;_+=V.w*G,E+=V.f*G,P+=V.w*Math.exp(-N*N/(2*j*j))*V.sig/j}xe[c*4]=Math.min(255,Math.round(255*(1-Math.exp(-_*1.25)))),xe[c*4+1]=Math.min(255,Math.round(255*Math.min(1,E))),xe[c*4+2]=Math.min(255,Math.round(255*(1-Math.exp(-P*1.6))))}Ae.needsUpdate=!0}let lt=new Kt(new oi(1,1),new Tt(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.86, .91, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},dn)));lt.renderOrder=11,lt.frustumCulled=!1,lt.visible=!1,sn.add(lt);let tt=new Kt(new oi(16,16),new Tt(Object.assign({side:Bn,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},dn)));tt.rotation.x=-Math.PI/2+Bi,tt.renderOrder=8,tt.frustumCulled=!1,tt.visible=!1,sn.add(tt);let Dt=Y.linie.map(function(c,v){return{text:c,j:v,seite:v%2===0?1:-1,s:C+v*ht,z0:[-.85,.65,-.35,1,-.7,.45,-1.1,.8][v],p0:u(),p1:u(),p2:u(0,-(C+v*ht),0),kopf:u(),richt:u(),u:0,da:0,ein:!1,tEin:-99,tAn:-99,warm:[0,.6,.25,.85,.4,.1,.7,.3][v]}});function qt(c){Dt.forEach(function(v){let _=(c?1.45:2.2)+(c?.12:.26)*(v.j%3);v.p0.set(v.seite*_,-(v.s-Ut-1.6),v.z0),v.p1.set(v.seite*_*.14,-(v.s-1.05),v.z0*.18)})}function un(c,v,_,E){let P=(1-v)*(1-v),X=2*(1-v)*v,V=v*v;return _.set(P*c.p0.x+X*c.p1.x+V*c.p2.x,P*c.p0.y+X*c.p1.y+V*c.p2.y,P*c.p0.z+X*c.p1.z+V*c.p2.z),E&&E.set(2*(1-v)*(c.p1.x-c.p0.x)+2*v*(c.p2.x-c.p1.x),2*(1-v)*(c.p1.y-c.p0.y)+2*v*(c.p2.y-c.p1.y),2*(1-v)*(c.p1.z-c.p0.z)+2*v*(c.p2.z-c.p1.z)).normalize(),_}let Vt=18,Gt=(function(){let c=ut*(Vt+1)*2,v=new Float32Array(c*3),_=new Float32Array(c*3),E=new Float32Array(c),P=new Float32Array(c),X=new Float32Array(c),V=new Float32Array(c),N=[];for(let pe=0;pe<ut;pe++)for(let Me=0;Me<=Vt;Me++)for(let ue=0;ue<2;ue++){let we=(pe*(Vt+1)+Me)*2+ue;E[we]=ue?1:-1,P[we]=Me/Vt}for(let pe=0;pe<ut;pe++)for(let Me=0;Me<Vt;Me++){let ue=(pe*(Vt+1)+Me)*2;N.push(ue,ue+1,ue+2,ue+1,ue+3,ue+2)}let G=new en;G.setAttribute("position",new bt(v,3).setUsage(Fi)),G.setAttribute("aTan",new bt(_,3).setUsage(Fi)),G.setAttribute("aSeite",new bt(E,1)),G.setAttribute("aK",new bt(P,1)),G.setAttribute("aA",new bt(X,1).setUsage(Fi)),G.setAttribute("aB",new bt(V,1).setUsage(Fi)),G.setIndex(N);let j=new Kt(G,new Tt(Object.assign({side:Bn,uniforms:pi(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .12, vK + .02);   /* nie pow aus einer negativen Zahl (gibt auf manchen Grafikkarten NaN, und das Leuchten f\xE4rbt dann alles schwarz) */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .93), vec3(.8, .87, 1.0), vK) * quer * lang * vA, 1.0); }`},dn)));return j.frustumCulled=!1,j.renderOrder=7,j.visible=!1,sn.add(j),{m:j,g:G,pos:v,tan:_,aa:X,bb:V}})();Dt.forEach(function(c){c.licht=Pn(),c.licht.visible=!1});let at=[-1,-.9,1.5,1.6],Wt=o?56:96,ge=[],pn=new en,ns=new Float32Array(Wt*6),On=new Float32Array(Wt*2),Oi=new Float32Array(Wt*2),Qt=new Float32Array(Wt*2);(function(){let c=Y.ideen,v=o?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],_=[.24,.36,.48,.9],E=0,P=0;for(let V=0;V<Wt;V++){let N=(V+p()*.8)/Wt,G=!1,j=.26+.72*N,pe,Me,ue;if(G)pe=v[V][0],Me=v[V][1],ue=v[V][2];else{let je=p()*f,xt=(.55+.45*p())*(.85+.75*j);pe=Math.cos(je)*xt*(o?1:1.3),Me=Math.sin(je)*xt*(o?1.5:1),Me<.12&&(Me=.12+(.12-Me)*.7),ue=x()*1}let we=j-.25*p()*p(),We=p()*f,ft=Math.acos(p()*2-1),kt=(o?1.5:2.3)+p()*(o?1:1.5),mt=u(Math.sin(ft)*Math.cos(We)*kt*(o?.85:1.25),Math.cos(ft)*kt,Math.sin(ft)*Math.sin(We)*kt);mt.y<0&&(mt.y*=.4);let Bt="";ge.push({g:j,auf:Math.max(0,j-we),reise:G?.14:j>qe?.14+.06*p():.14+.04*p(),ab:u(pe,Me,ue),heim:u(),weit:mt,k:p()*100,gr:G?2.3:Bt?1.6:.72+p()*.95,hell:G?2.2:Bt?1.7:.42+1.55*Math.pow(p(),2.3),text:Bt,versteckt:!G,sicht:0,ort:u(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1}),Qt[V*2+1]=1}ge.forEach(function(V){let N=V.k*.6180339%1;V.geb=d(Math.min(.74*N,.06+1.5*(V.g-V.reise)-.1),0,.74)}),pn.setAttribute("position",new bt(ns,3).setUsage(Fi)),pn.setAttribute("aA",new bt(On,1).setUsage(Fi)),pn.setAttribute("aG",new bt(Oi,1)),pn.setAttribute("aEnde",new bt(Qt,1));for(let V=0;V<Wt;V++)Oi[V*2]=Oi[V*2+1]=ge[V].gr;let X=new Float32Array(Wt*2);for(let V=0;V<Wt;V++)X[V*2]=X[V*2+1]=ge[V].k;pn.setAttribute("aK",new bt(X,1))})();let kn=(function(){let c=E=>new Tt(Object.assign({uniforms:pi(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Mn+Ss+Ni+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${E?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          vFarbe = mix(vec3(1.0, .93, .84), vec3(.86, .93, 1.0), fract(aK * 7.13));
          ${E?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.45, 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:E?Es+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},dn)),v=new _s(pn,c(!0)),_=new xs(pn,c(!1));return v.frustumCulled=_.frustumCulled=!1,v.renderOrder=_.renderOrder=7,sn.add(v,_),ze.ideenGroesse=v.material.uniforms.uGroesse,{punkte:v,striche:_}})();(function(){let c=o?3200:8200,v=new Float32Array(c*3),_=new Float32Array(c),E=new Float32Array(c),P=new Float32Array(c);for(let N=0;N<c;N++){let G=K-12+p()*(J-K+26),j=G<3,pe=(j?5.2:5)+Math.pow(p(),.65)*17,Me=p()*f;j&&Math.sin(Me)*pe>1.2&&(Me=-Me),v.set([Math.cos(Me)*pe+Ve*h(1,9,G),-G,Math.sin(Me)*pe],N*3),_[N]=p()*100,E[N]=(.2+p()*.42)*(1+1.6*h(0,J,G)),P[N]=G<0?0:h(0,20,G)*(p()<.55?1:0)}let X=new en;X.setAttribute("position",new bt(v,3)),X.setAttribute("aK",new bt(_,1)),X.setAttribute("aH",new bt(E,1)),X.setAttribute("aF",new bt(P,1));let V=new _s(X,new Tt(Object.assign({uniforms:pi(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Mn+Ss+Ni+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; varying vec3 vC; varying float vA;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .21 + aK), sin(uZeit * .17 + aK * 1.7), cos(uZeit * .19 + aK * 2.3)) * .14;
          float r0, r1; vec3 st = stoss(p, uWelle0, 9.0, r0) * 1.6; stoss(p, uWelle1, 7.0, r1); p += st;       /* der Sto\xDF des Brechens schiebt sie; ein Klick l\xE4sst sie nur aufleuchten */
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .1 * (-mv.z) * uTanH;
          float da = smoothstep(-position.y - 6.0, -position.y + 1.0, uFront);
          float funkeln = .5 + .5 * sin(uZeit * (.7 + fract(aK) * 1.9) + aK * 6.0);
          vA = aH * (.32 + .68 * da) * funkeln * (1.0 + 3.0 * nah + 4.0 * r0 + 2.0 * r1 + uPuls * .7) * smoothstep(.3, 1.8, -mv.z) * exp(-max(-mv.z - 8.0, 0.0) * .035);
          vC = mix(mix(vec3(.74, .8, 1.0), vec3(1.0, .9, .8), step(.78, fract(aK * 3.17)) * .6), mix(spektrum(fract(aK * .37)), vec3(1.0), .35), max(aF * da, r0));   /* H 07.12.: einzelne Sterne eine Spur w\xE4rmer */
          vA *= 1.15 * punktFlaeche(min(uGroesse * (.6 + fract(aK * 7.3) * .9) * (1.0 + nah * .9 + r0) / max(-mv.z, .3), uGroesse * .42), -mv.z, 1.0, 4.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:Es+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},dn)));V.frustumCulled=!1,V.renderOrder=1,sn.add(V),ze.leereGroesse=V.material.uniforms.uGroesse})();let ni=(function(){let c=o?1e3:2600,v=o?7:16,_=c+v,E=new Float32Array(_*3),P=new Float32Array(_),X=new Float32Array(_);for(let G=0;G<c;G++){let j=p()<.2,pe=j?K-5+p()*(me+5-K+5):K-3+p()*(pt+.5-K+3),Me=j?3.8+p()*5.4:.3+3.3*p(),ue=p()*f,we=Math.cos(ue)*Me,We=Math.sin(ue)*Me;We>.8&&Math.abs(we)<2.4&&(We=-We),E.set([we,-pe,We],G*3),P[G]=p()*100,X[G]=.35+.9*Math.pow(p(),2.2)}{let G=(pe,Me)=>{let ue=Math.sin(pe*12.9898+Me*78.233)*43758.5453;return ue-Math.floor(ue)},j=(fe+Ne)/2;for(let pe=0;pe<v;pe++){let Me=c+pe,ue=G(pe,1)*2-1,we=G(pe,2)*f,We=Math.sqrt(1-ue*ue),ft=4.3+1.2*G(pe,3),kt=We*Math.cos(we),mt=We*Math.sin(we)*.8,Bt=ue;Bt>.55&&(Bt=-Bt),E.set([kt*ft,-j+mt*ft,Bt*ft],Me*3),P[Me]=G(pe,4)*100,X[Me]=4+3*G(pe,5)}}let V=new en;V.setAttribute("position",new bt(E,3)),V.setAttribute("aK",new bt(P,1)),V.setAttribute("aH",new bt(X,1));let N=new _s(V,new Tt(Object.assign({uniforms:pi(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uScheibeL","uScheibeHell"],{uGroesse:{value:1},uHell:{value:1}}),vertexShader:Mn+Ss+Ni+`attribute float aK; attribute float aH; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uScheibeL; uniform float uScheibeHell;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * .06;
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + dot(p.xz, p.xz) * 3.2);
          vec3 q = p - uScheibeL.xyz, nS = vec3(0.0, ${Math.cos(Bi).toFixed(4)}, ${Math.sin(Bi).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uScheibeL.w;
          float lsch = uScheibeHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          vA = uHell * aH * (.06 + licht) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(vec3(.6, .68, 1.0), vec3(1.0, .93, .84), clamp(licht * 1.6, 0.0, 1.0));
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, 1.5, 4.0);   /* nahe K\xF6rnchen deutlich unscharf */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Es+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},dn)));return N.frustumCulled=!1,N.renderOrder=2,sn.add(N),ze.staubGroesse=N.material.uniforms.uGroesse,ze.staubHell=N.material.uniforms.uHell,N})(),gn=new Kt(new Co(150,40,20),new Tt({side:Nn,depthWrite:!1,depthTest:!1,blending:Qs,transparent:!0,uniforms:pi(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Mn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.16, .2, .55), vec3(.42, .22, .5), smoothstep(.35, .8, m)) * wolke * wolke;
        gl_FragColor = vec4(c * .085 * uNebel, 1.0); }`}));gn.renderOrder=0,gn.frustumCulled=!1,sn.add(gn);function Pn(){let c=new Kt(new oi(1,1),new Tt(Object.assign({uniforms:{uZeit:ze.uZeit,uSp:ze.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Se(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Mn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          vec3 farbe = vec3(1.0, .97, .92) * (licht + spl * 1.3 * (1.0 - uFlach)) + vec3(1.0, .8, .52) * exp(-d / (uHof * 1.3 + 8.0)) * .04 * uWarm;   /* L nachgebessert: ein kaum sichtbarer warmer Schein um den Funken, er w\xE4chst mit jeder Idee (\xFCber uHof) */
          if (uBunt > 0.0) {                                                               /* D: der Schlussfunke tr\xE4gt alle Farben (wie in Konzept C): ein Kranz, der langsam uml\xE4uft */
            float w = atan(q.y, q.x); float kranz = pow(rausch(vec2(cos(w), sin(w)) * 3.0 + uZeit * .12), 4.0) * exp(-d / (uHof * .55)) * 2.2;
            farbe += spektrum(fract(w / 6.2832 + uZeit * .03)) * (kranz * 1.6 + exp(-pow((d - uHof * .75) / (uHof * .16), 2.0)) * .3) * uBunt; }
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},dn)));return c.frustumCulled=!1,c.renderOrder=9,sn.add(c),c}function nr(c,v,_,E,P){let X=c.material.uniforms,V=2*(E*3.2+36);X.uKern.value=_,X.uHof.value=E,X.uPx.value=V,c.position.copy(v),c.scale.setScalar(V*P)}let ii=Pn(),Wo=Pn(),Yf=u(Ve,-J,0),ws=1,Br=new Ji;Br.position.set(w.z,-w.x,0);let Or=z(H).map(c=>new Se(c[1]-w.z,-(c[0]-w.x))),Kf=(function(){let c=new va(Or),v=new Ro(c,{depth:2*ws-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return v.translate(0,0,-ws+.07),v.computeVertexNormals(),v})(),$f=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Du=new An(4,4,{type:jn,depthBuffer:!1}),ir=new Tt({transparent:!0,depthWrite:!1,depthTest:!1,side:Di,uniforms:{tHinter:{value:Du.texture},uAufl:{value:new Se(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new O},uZeit:ze.uZeit,uSp:ze.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Mn+$f+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Jf=new Tt(Object.assign({side:Nn,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:$f+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},dn)),Da=new Kt(Kf,ir),Uu=new Kt(Kf,Jf);Da.renderOrder=12,Uu.renderOrder=8;let Ua=(function(){let c=[],v=[],_=[];for(let N=0;N<3;N++){let G=Or[N],j=Or[(N+1)%3];_.push([G.x,G.y,ws,j.x,j.y,ws])}for(let N=0;N<3;N++){let G=Or[N];_.push([G.x,G.y,ws,G.x,G.y,-ws])}for(let N=0;N<3;N++){let G=Or[N],j=Or[(N+1)%3];_.push([G.x,G.y,-ws,j.x,j.y,-ws])}let E=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];_.forEach((N,G)=>{let j=G<3?E[G]:G<6?.54:[.7,.8,.9][G-6],pe=G<3?P[G]:G<6?.7:[.8,.9,1][G-6];c.push(...N),v.push(j,pe)});let X=new en;X.setAttribute("position",new ln(c,3)),X.setAttribute("aL",new ln(v,1));let V=new xs(X,new Tt(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},dn)));return V.renderOrder=13,V})();Br.add(Uu,Da,Ua),sn.add(Br);let zr=new en,Fu=new Float32Array((W+1)*2*3),Nu=new Float32Array((W+1)*2*3),Bu=new Float32Array((W+1)*2),Xo=new Et;{let c=[];for(let v=0;v<W;v++){let _=v*2;c.push(_,_+1,_+2,_+1,_+3,_+2)}zr.setIndex(c);for(let v=0;v<=W;v++)g((v-.5)/(W-1),Xo).lerp(m,.35),Nu.set([1,.97,.92],v*6),Nu.set([Xo.r,Xo.g,Xo.b],v*6+3),Bu[v*2]=0,Bu[v*2+1]=1}zr.setAttribute("position",new bt(Fu,3).setUsage(Fi)),zr.setAttribute("color",new bt(Nu,3)),zr.setAttribute("aD",new bt(Bu,1));let Fa=new Kt(zr,new Tt(Object.assign({side:Bn,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:ze.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},dn)));Fa.frustumCulled=!1,Fa.renderOrder=10,sn.add(Fa);function Qf(c){for(let _=0;_<=W;_++){let E=c[Math.min(_,W-1)],P=c[Math.max(_-1,0)],X=(_/W-.5)*2*.07;Fu.set([E.ein[1]+X,-E.ein[0],0],_*6);let V=(E.aus[1]+P.aus[1])/2,N=-(E.aus[0]+P.aus[0])/2,G=_===0?E.aus[1]-(c[1].aus[1]-E.aus[1])*.5:_===W?P.aus[1]+(P.aus[1]-c[W-2].aus[1])*.5:V,j=_===0?-E.aus[0]+(c[1].aus[0]-E.aus[0])*.5:_===W?-P.aus[0]-(P.aus[0]-c[W-2].aus[0])*.5:N;Fu.set([G,j,0],_*6+3)}zr.attributes.position.needsUpdate=!0}Qf(Te),ir.uniforms.uEin.value.set(Te[0].ein[1],-Te[0].ein[0],0);let Ts=u((Te[0].aus[1]+Te[W-1].aus[1])/2,-(Te[0].aus[0]+Te[W-1].aus[0])/2,0),is=new Kt(new oi(15,15),new Tt(Object.assign({uniforms:{uZeit:ze.uZeit,uSp:ze.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Mn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},dn)));is.position.copy(Ts),is.frustumCulled=!1,is.renderOrder=14,sn.add(is);let zi=new Kt(new oi(56,56),new Tt(Object.assign({side:Bn,uniforms:{uSp:ze.uSp,uZeit:ze.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Mn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},dn)));zi.position.copy(Ts),zi.frustumCulled=!1,zi.renderOrder=14,sn.add(zi);let jf=[Da,is,zi];function Jm(c){let v=[];for(let _=0;_<W;_++)v.push(U(c,I(Pe(_)))||Te[_]);St(v,it),xn.needsUpdate=!0,Xt.needsUpdate=!0,Qf(v)}let Qm=new Lo;function Ou(c){let v=Qm.load(c);return v.colorSpace=Un,v.anisotropy=4,v}let qo=new Er(new Uint8Array([6,7,10,255]),1,1);qo.needsUpdate=!0,se.forEach(function(c){let v=new Ji;v.position.set(Ve,-c.s,0),sn.add(v);let _=new Kt(new oi(c.b,c.h),new Tt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Tc,blendSrc:Ac,blendDst:ha,uniforms:{uBild:{value:qo},uBild2:{value:qo},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:ze.uZeit,uSp:ze.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Mn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));_.renderOrder=15,_.frustumCulled=!1;let E=new Kt(new oi(c.b+5,c.h+5),new Tt(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Se(c.b/(c.b+5),c.h/(c.h+5))},uZeit:ze.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},dn)));E.position.z=-.08,E.renderOrder=2,E.frustumCulled=!1,v.add(E,_);let P=new Kt(zi.geometry,zi.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,v.add(P),c.ring=P,c.moment=-99,c.gruppe=v,c.flaeche=_.material.uniforms,c.schein=E.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let ed=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),kr=[],Zo=0,Yo=0,jm=Ou(ed[0]);se[0].flaeche.uBild.value=jm;let eg=Ou("/assets/img/ref-golf-film.webp");se[1].flaeche.uBild.value=eg;let Jn=null,Na=null;function tg(){Jn||(Jn=document.createElement("video"),Jn.muted=!0,Jn.loop=!0,Jn.playsInline=!0,Jn.setAttribute("playsinline",""),Jn.preload="auto",Jn.src="/assets/img/ref-golf-film.mp4",Jn.addEventListener("playing",function(){Na||(Na=new xo(Jn),Na.colorSpace=Un,se[1].flaeche.uBild2.value=Na)}))}let ng=new An(4,4,{type:jn,samples:o?0:4}),Hr=new Pu($n,ng);Hr.addPass(new Iu(sn,ot));let As=new Ra(new Se(256,256),.5,.6,.78);Hr.addPass(As),(function(){let c=[1.36,2.45,3.53,4.6,5.7];As.separableBlurMaterials.forEach(v=>v.dispose()),As.separableBlurMaterials=c.map(function(v){let _=Math.ceil(v*3)+1,E=As.getSeperableBlurMaterial(_),P=[];for(let X=0;X<_;X++)P.push(Math.exp(-.5*X*X/(v*v)));return E.uniforms.gaussianCoefficients.value=P,E}),As.threshold=.6,As.highPassUniforms.smoothWidth.value=.38})(),$n.toneMapping=ya,$n.toneMappingExposure=1,Hr.addPass(new Lu);let zu=new Aa({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float z(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uZeit) * 43758.5453); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; c += (z(vUv * 900.0) - .5) * .024; gl_FragColor = vec4(c, 1.0); }`});Hr.addPass(zu);let Rt=(function(){let c=null,v,_,E,P,X=[],V,N,G=!1,j=!1,pe=!1,Me=0,ue=0,we=0,We=0,ft=1.5;try{G=sessionStorage.getItem("lw-ton")==="aus"}catch{}let kt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],mt=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Bt=.55,je=0,xt=()=>G||pe?0:Bt*(1-.8*Me)*(1-.85*je);function _t(Ke,le){let ve=Math.floor(c.sampleRate*Ke),Oe=c.createBuffer(2,ve,c.sampleRate);for(let $e=0;$e<2;$e++){let st=Oe.getChannelData($e);for(let Je=0;Je<ve;Je++)st[Je]=(Math.random()*2-1)*(le?Math.pow(1-Je/ve,le):1)}return Oe}function an(){let Ke=window.AudioContext||window.webkitAudioContext;if(!Ke)return!1;c=new Ke,v=c.createGain(),v.gain.value=0;let le=c.createDynamicsCompressor();le.threshold.value=-16,le.ratio.value=4,le.attack.value=.01,le.release.value=.3,P=c.createAnalyser(),P.fftSize=1024,v.connect(le),le.connect(P),P.connect(c.destination),E=c.createConvolver(),E.buffer=_t(3.8,2.6);let ve=c.createGain();ve.gain.value=.6,E.connect(ve),ve.connect(v),_=c.createBiquadFilter(),_.type="lowpass",_.frequency.value=230,_.Q.value=.5,_.connect(v),_.connect(E),kt[0].forEach(function($e,st){let Je=c.createGain();Je.gain.value=0,Je.connect(_);let yt=[-7,6].map(function(si){let zn=c.createOscillator();return zn.type="sawtooth",zn.frequency.value=$e,zn.detune.value=si+(st-2)*1.5,zn.connect(Je),zn.start(),zn}),Pt=c.createOscillator(),jt=c.createGain();Pt.frequency.value=.05+st*.023,jt.gain.value=.012,Pt.connect(jt),jt.connect(Je.gain),Pt.start(),X.push({g:Je,os:yt})});let Oe=c.createBufferSource();return Oe.buffer=_t(2,0),Oe.loop=!0,N=c.createBiquadFilter(),N.type="bandpass",N.frequency.value=500,N.Q.value=.7,V=c.createGain(),V.gain.value=0,Oe.connect(N),N.connect(V),V.connect(v),V.connect(E),Oe.start(),!0}function Ot(Ke,le,ve,Oe){if(!j||G)return;let $e=c.currentTime+(ve||0),st=Oe||2.4,Je=c.createGain();Je.gain.setValueAtTime(0,$e),Je.gain.linearRampToValueAtTime(le,$e+.008),Je.gain.exponentialRampToValueAtTime(1e-4,$e+st);let yt=c.createOscillator();yt.type="sine",yt.frequency.value=Ke,yt.connect(Je);let Pt=c.createOscillator(),jt=c.createGain();Pt.type="sine",Pt.frequency.value=Ke*2.76,jt.gain.value=.22,Pt.connect(jt),jt.connect(Je);let si=Je;if(c.createStereoPanner){let lr=c.createStereoPanner();lr.pan.value=Math.random()*1.4-.7,Je.connect(lr),si=lr}let zn=c.createGain();zn.gain.value=.45,si.connect(zn),zn.connect(v),si.connect(E),yt.start($e),Pt.start($e),yt.stop($e+st+.1),Pt.stop($e+st+.1)}function Gn(){if(!c)return;let Ke=c.currentTime,le=[.17,.13,.1*ue,.085*ue,.07*ue];X.forEach((ve,Oe)=>{ve.g.gain.setTargetAtTime(le[Oe],Ke,1.4)}),_.frequency.setTargetAtTime(230+2500*Math.pow(ue,1.4),Ke,1)}function wn(){if(G||!c&&!an())return!1;if(c.state==="suspended"&&c.resume(),!j){j=!0,v.gain.setTargetAtTime(xt(),c.currentTime,.9),Gn();try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:wn,laeuft:()=>j&&!G,aus:()=>G,schalte(){G=!G;try{sessionStorage.setItem("lw-ton",G?"aus":"an")}catch{}return G?(c&&v.gain.setTargetAtTime(0,c.currentTime,.15),j=!1):wn(),!G},takt(Ke,le,ve,Oe,$e){if(!j||G)return;let st=c.currentTime;Math.abs(($e||0)-Me)>.02&&(Me=$e||0,pe||v.gain.setTargetAtTime(xt(),st,2.2));let Je=Oe?(.35+.65*h(re+.005,.62,le))*(1-.72*h(.84,.97,le)):0;Math.abs(Je-ue)>.02&&(ue=Je,Gn());let yt=Math.min(1,Math.abs(ve)*9);if(V.gain.setTargetAtTime(yt*.16,st,.12),N.frequency.setTargetAtTime(350+yt*1500,st,.2),We+=Ke,We>13&&(We=0,we=(we+1)%kt.length,X.forEach((Pt,jt)=>Pt.os.forEach(si=>si.frequency.setTargetAtTime(kt[we][jt],st,1.3)))),ft-=Ke*(1+yt*2),ft<=0){ft=((Oe?.7:1.8)+Math.random()*(Oe?1.9:3.2))*(1+2.5*Me);let Pt=Oe?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);Ot(mt[Pt]*(we===1?.943874:1),(Oe?.05:.035)*(1-.5*Me),0,3)}},ereignis(Ke,le){if(!j||G)return;let ve=c.currentTime;if(Ke==="bruch"){let Oe=c.createOscillator(),$e=c.createGain();Oe.type="sine",Oe.frequency.setValueAtTime(96,ve),Oe.frequency.exponentialRampToValueAtTime(30,ve+1.5),$e.gain.setValueAtTime(.9,ve),$e.gain.exponentialRampToValueAtTime(1e-4,ve+2),Oe.connect($e),$e.connect(v),Oe.start(ve),Oe.stop(ve+2.1);let st=c.createBufferSource(),Je=c.createBiquadFilter(),yt=c.createGain();st.buffer=_t(1.6,1.5),Je.type="lowpass",Je.frequency.setValueAtTime(8e3,ve),Je.frequency.exponentialRampToValueAtTime(160,ve+1.4),yt.gain.value=.4,st.connect(Je),Je.connect(yt),yt.connect(v),yt.connect(E),st.start(ve),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Pt,jt)=>Ot(Pt,.11,.03+jt*.07,4.5)),ue=.5,Gn()}else if(Ke==="werk"){let Oe=c.createOscillator(),$e=c.createGain();Oe.type="sine",Oe.frequency.setValueAtTime(110,ve),Oe.frequency.exponentialRampToValueAtTime(41,ve+1.2),$e.gain.setValueAtTime(.55,ve),$e.gain.exponentialRampToValueAtTime(1e-4,ve+1.6),Oe.connect($e),$e.connect(v),Oe.start(ve),Oe.stop(ve+1.7);let st=c.createBufferSource(),Je=c.createBiquadFilter(),yt=c.createGain();st.buffer=_t(1.3,1.8),Je.type="lowpass",Je.frequency.setValueAtTime(400,ve),Je.frequency.exponentialRampToValueAtTime(5200,ve+.5),yt.gain.value=.16,st.connect(Je),Je.connect(yt),yt.connect(v),yt.connect(E),st.start(ve),(le?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Pt,jt)=>Ot(Pt,.1-jt*.012,.04+jt*.09,4.2))}else if(Ke==="enger"){let Oe=c.createBufferSource(),$e=c.createBiquadFilter(),st=c.createGain();Oe.buffer=_t(3.2,.6),$e.type="bandpass",$e.Q.value=7,$e.frequency.setValueAtTime(420,ve),$e.frequency.exponentialRampToValueAtTime(1900,ve+3),st.gain.setValueAtTime(1e-4,ve),st.gain.exponentialRampToValueAtTime(.06,ve+1.6),st.gain.exponentialRampToValueAtTime(1e-4,ve+3.2),Oe.connect($e),$e.connect(st),st.connect(v),st.connect(E),Oe.start(ve),[587.33,880].forEach((Je,yt)=>Ot(Je,.028,.3+yt*.5,3.6))}else if(Ke==="zuenden2"){let Oe=c.createOscillator(),$e=c.createOscillator(),st=c.createGain();Oe.type="sine",$e.type="triangle",Oe.frequency.setValueAtTime(98,ve),Oe.frequency.exponentialRampToValueAtTime(65.41,ve+1.2),$e.frequency.setValueAtTime(196,ve),$e.frequency.exponentialRampToValueAtTime(130.81,ve+1.2);let Je=c.createGain();Je.gain.value=.25,$e.connect(Je),Je.connect(st),st.gain.setValueAtTime(1e-4,ve),st.gain.exponentialRampToValueAtTime(.28,ve+.03),st.gain.exponentialRampToValueAtTime(1e-4,ve+1.5),Oe.connect(st),st.connect(v),st.connect(E),Oe.start(ve),$e.start(ve),Oe.stop(ve+1.6),$e.stop(ve+1.6);let yt=c.createBufferSource(),Pt=c.createBiquadFilter(),jt=c.createGain();yt.buffer=_t(.9,2.4),Pt.type="lowpass",Pt.frequency.setValueAtTime(5200,ve),Pt.frequency.exponentialRampToValueAtTime(260,ve+.8),jt.gain.value=.09,yt.connect(Pt),Pt.connect(jt),jt.connect(v),jt.connect(E),yt.start(ve),Ot(1760,.085,.02,3.8),Ot(2637.02,.035,.05,3),Ot(1318.51,.04,.16,3.4)}else if(Ke==="komet"){let Oe=mt[[2,3,4,5,6,7,8,9][le%8]];Ot(Oe,.06,0,3),Ot(Oe*2,.018,.05,2.2);let $e=c.createBufferSource(),st=c.createBiquadFilter(),Je=c.createGain();$e.buffer=_t(.9,2.4),st.type="bandpass",st.Q.value=2.5,st.frequency.setValueAtTime(2400,ve),st.frequency.exponentialRampToValueAtTime(500,ve+.7),Je.gain.value=.05,$e.connect(st),st.connect(Je),Je.connect(v),Je.connect(E),$e.start(ve);let yt=c.createOscillator(),Pt=c.createGain();yt.type="sine",yt.frequency.setValueAtTime(Oe/4,ve),Pt.gain.setValueAtTime(1e-4,ve),Pt.gain.exponentialRampToValueAtTime(.07,ve+.05),Pt.gain.exponentialRampToValueAtTime(1e-4,ve+1.2),yt.connect(Pt),Pt.connect(v),yt.start(ve),yt.stop(ve+1.3)}else if(Ke==="landen")Ot(mt[[6,7,9,8,10][le%5]],.016,0,2.2);else if(Ke==="zuenden")Ot(1174.66,.11,0,3.6),Ot(2349.32,.035,.015,2.2),Ot(1760,.045,.11,3.2);else if(Ke==="welle")Ot(mt[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(Ke==="tipp")Ot(mt[4+le%9],.016,0,.8);else if(Ke==="funke")Ot(1174.66,.09,0,3),Ot(1760,.06,.12,3.4);else if(Ke==="feld")Ot(1174.66,.045,0,2.6),Ot(1760,.03,.12,2.8);else if(Ke==="bahn")Ot(mt[2+le%7],.04,0,2.2);else if(Ke==="idee")Ot(mt[[4,6,7,9,5][le%5]],.026,0,1.5);else if(Ke==="wunsch"){let Oe=mt[[4,6,5,7][le%4]];Ot(Oe,.048,0,3.2),Ot(Oe*1.5,.02,.07,2.6)}},ducke(Ke){pe=Ke,c&&j&&v.gain.setTargetAtTime(xt(),c.currentTime,Ke?.25:.8)},pegel(){if(!P)return 0;let Ke=new Float32Array(P.fftSize);P.getFloatTimeDomainData(Ke);let le=0;for(let ve=0;ve<Ke.length;ve++)le+=Ke[ve]*Ke[ve];return Math.sqrt(le/Ke.length)},zustand(){return c?c.state:"keiner"},leiser(){return Me},stille(Ke){Math.abs(Ke-je)<.01||(je=Ke,c&&j&&!pe&&v.gain.setTargetAtTime(xt(),c.currentTime,.6))},stilleWert(){return je}}})();function ss(c){let v=c.length,_=[];for(let E=0;E<v;E++){let P=c[Math.max(0,E-1)],X=c[Math.min(v-1,E+1)],V=(X[1]-P[1])/(X[0]-P[0]);if(E>0&&E<v-1){let N=(c[E][1]-P[1])/(c[E][0]-P[0]),G=(X[1]-c[E][1])/(X[0]-c[E][0]);V=N*G<=0?0:Math.sign(N)*Math.min(Math.abs(V),3*Math.abs(N),3*Math.abs(G))}_.push(V)}return function(E){let P=0;for(;P<v-2&&E>c[P+1][0];)P++;let X=c[P],V=c[P+1],N=V[0]-X[0],G=d((E-X[0])/N,0,1),j=G*G,pe=j*G;return(2*pe-3*j+1)*X[1]+(pe-2*j+G)*N*_[P]+(-2*pe+3*j)*V[1]+(pe-j)*N*_[P+1]}}let ig=1.35,td=.25,ku=[5,5],Hu=null,Ba=null,nd=null,id=null,sd=null,rd=null,ad=null,od=null,ld=null,Vr=45,sg=112;function rg(){let c=ot.aspect,v=Math.tan(Vr*Math.PI/360),_=c<.8;ku=se.map(We=>Math.max(We.b/((_?.94:.7)*2*v*c),We.h/(.62*2*v)));let[E,P]=se,X=ku,V=J,N=M,G=_?1.25:1;Ba=ss([[0,K],[N.auftakt,K+.1],[N.ideen[0],fe],[.106,fe+(Ne-fe)*.205],[.13,fe+(Ne-fe)*.494],[.152,fe+(Ne-fe)*.759],[N.ideen[1],Ne],[N.zuend,me],[N.schuss,me+be],[N.linie,-5],[.32,-2.3],[.347,-1.15],[N.eintritt,pt-.05],[N.bruch,0],[.378,3.4],[.392,5.2],[N.faecher,7.6],[N.lenken[0],et],[N.lenken[1],T],[N.bahnen,T+2.2],[.62,E.oben_s-2.8],[N.werk1[0],E.oben_s],[N.werk1[1],E.unten_s+.4],[N.werk1[2],E.unten_s+1.3],[N.andere,E.unten_s+4.8],[.762,P.oben_s-3.85],[N.werk2[0],P.oben_s],[N.werk2[1],P.unten_s+.4],[N.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,V-2.5],[N.schluss,V],[.945,V+1.5],[1,V+3]]);let j=_?.74:1,pe=[[0,.05,4.4],[N.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[.166,-.07,5.75],[N.zuend,-.06,5],[N.schuss,.17,5.2],[.226,.13,5.6],[.2667,.12,6.4],[.2862,0,6.7]].map(We=>[We[0],Ba(We[0])-We[1]*2*We[2]*j*v,We[2]*j]),Me=We=>[We,Ba(We)-ig];Hu=ss(pe.map(We=>[We[0],We[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Me(.408),Me(N.faecher),Me(N.lenken[0]),Me(N.lenken[1]),Me(N.bahnen),Me(.62),[.638,E.s-2.9],[N.werk1[1],E.s-.12],[N.werk1[2],E.s+.45],Me(N.andere),Me(.762),[.779,P.s-3],[N.werk2[1],P.s-.12],[N.werk2[2],P.s+.45],Me(.875),[.915,V-3.2],[.935,V-.1],[1,V]]));let ue=_?(6*_e+1.6)/(2*v*c):Math.max(d(innerHeight/(224*v)*.93,6.4,9.2),4.9/(v*c)),we=6.2;sg=_?0:112,nd=ss(pe.map(We=>[We[1],We[2]]).concat([[-3.3,6.3*j],[-1.6,(_?5.3:6)*G],[-.4,(_?5.35:5.45)*G],[1.5,5.6*G],[4.2,ue*.94],[6.5,ue],[E.s-6.2,ue],[E.s-1.6,X[0]],[E.s+.8,X[0]],[E.s+5.5,ue],[P.s-6.5,ue],[P.s-1.6,X[1]],[P.s+.8,X[1]],[V-2,we],[V,we]])),id=ss([[K-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[V,0]]),sd=ss([[K-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[E.s-5.5,.5],[E.s-1.2,0],[E.s+.8,0],[E.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[V-6,.5],[V-1,0],[V,0]]),rd=ss([[K-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[E.s-5.5,1.5],[E.s-1.2,0],[E.s+.8,0],[E.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[V-6,1.5],[V-1,0],[V,0]]),gl=Kd(),ad=ss([[K-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Ve],[V,Ve]]),od=ss([[K-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Ve],[V,Ve]]),ld=ss([[K-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[E.s-4,.42],[E.s-1.2,.24],[E.s+.8,.24],[E.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[V-3,.4],[V-.5,.17],[V,.17]]),td=.04*2*4.5*j*v*c,ze.uRadK.value=_?.85:1,qt(_),_g()}let wi=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let v=c.getAttribute("data-lw-st").split(",");return{el:c,von:+v[0],bis:+v[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(_=>({el:_,ab:+_.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),cd=wi.find(c=>c.ort==="anfrage"),Ko=cd?cd.von:.935;function ud(c){let v=wi.length?wi[0].ort:"";return wi.forEach(_=>{_.ort&&c>=_.von-.004&&(v=_.ort)}),v}let hd=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),$o=e.querySelector(".lw-weg");function Vu(){return Math.max(1,($o?$o.offsetHeight:i.scrollHeight)-innerHeight)}let Gu=[.34,.52];function ag(c,v){let _=innerHeight;wi.forEach((E,P)=>{let X=1/Ju(E.von),V=1/Ju(E.bis),N=E.von<=0?1:h(E.von-.004*X,E.von+.012*X,c),G=E.bis>=1?1:1-h(E.bis-.012*V,E.bis+.004*V,c),j=Math.min(N,G),pe=!E.bleibt||c<=E.bis?0:c<E.bis+.06?(ka(c)-ka(E.bis))*Vu()/_:9;if(j<=0&&E.sicht===0&&!(pe>0&&pe<Gu[1]))return;let Me=j;if(E.bleibt){let we=1-h(Gu[0],Gu[1],pe),We=Math.min(N,we);Me=Math.max(j,We);let ft=Me>.001?j/Me:0;E.el.style.setProperty("--lw-rest",ft.toFixed(3)),E.el.style.setProperty("--lw-glanz",d((We-j)*1.4,0,1).toFixed(3))}E.sicht=Me,E.el.style.opacity=Me.toFixed(3);let ue=P===0?-h(0,M.auftakt*1.12,c)*.12*_:(G-N)*.07*_+((E.von+E.bis)/2-c)*60;E.el.style.transform="translate3d("+(E.ort==="anfrage"?0:-v*9).toFixed(1)+"px,"+ue.toFixed(1)+"px,0)",E.el.classList.toggle("lw-da",j>.6),E.spaet.forEach(we=>{we.el.style.opacity=(h(we.ab,we.ab+.014/Ju(we.ab),c)*(E.bleibt&&Me>.001?j/Me:1)).toFixed(3)})}),hd.forEach(E=>{let P=+E.getAttribute("data-lw-sprung");E.setAttribute("aria-current",Math.abs(c-P)<.06?"true":"false")})}function Jo(c,v){window.scrollTo({top:ka(c)*Vu(),behavior:v?"auto":"smooth"})}wi.forEach((c,v)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||Jo(v===0?0:(c.von+c.bis)/2,!0)})}),hd.forEach(c=>{c.addEventListener("click",function(){Jo(+c.getAttribute("data-lw-sprung"))})});let fd=document.querySelector("#menue [data-kontakt]");fd&&fd.addEventListener("click",function(c){c.preventDefault(),Jo(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let v=ud(Math.max(0,Ft));c.href=c.getAttribute("href").split("#")[0]+(v&&v!=="anfang"?"#zu="+v:"")})});let Oa=e.querySelector(".lw-weiter"),Wu=Oa?Oa.querySelector("span"):null,dd=performance.now(),Xu=!1,qu=0,pM=e.querySelector(".lw-start"),ki=null;function Rs(){let c=Rt.laeuft();i.classList.toggle("lw-ton-an",c),ki&&(ki.setAttribute("aria-pressed",c?"true":"false"),ki.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),ki.title=c?"Musik aus":"Musik an")}function Zu(){i.classList.add("lw-gewaehlt"),qu=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(ki=document.createElement("button"),ki.type="button",ki.className="rund lw-ton",ki.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(ki,c.firstChild),ki.addEventListener("click",function(){Rt.laeuft()||Rt.aus()?Rt.schalte():Rt.start(),Rs(),Zu()}));let v=e.querySelector("[data-lw-los]"),_=e.querySelector("[data-lw-leise]");v&&v.addEventListener("click",function(){Rt.aus()?Rt.schalte():Rt.start(),Rs(),Zu(),Rt.ereignis("funke"),ze.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),_&&_.addEventListener("click",function(){Rt.aus()||Rt.schalte(),Rs(),Zu()});let E="";try{E=sessionStorage.getItem("lw-ton")||""}catch{}if(E&&i.classList.add("lw-gewaehlt"),E==="an"){Rt.start();let P=function(){Rt.start(),Rs(),window.removeEventListener("pointerdown",P,!0),window.removeEventListener("keydown",P,!0)};window.addEventListener("pointerdown",P,!0),window.addEventListener("keydown",P,!0)}Rs()})();let Yu=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),bn=e.querySelector(".lw-live"),Ku=bn?bn.querySelector("iframe"):null,og=bn?bn.querySelector("[data-lw-live-name]"):null,lg=bn?bn.querySelector("[data-lw-live-neu]"):null,mi=!1;function pd(c){let v=se[c],_=Yu[c];if(!bn||mi)return;let E=_.getBoundingClientRect();bn.style.setProperty("--x",E.left+"px"),bn.style.setProperty("--y",E.top+"px"),bn.style.setProperty("--w",E.width+"px"),bn.style.setProperty("--h",E.height+"px"),og.textContent=v.name,lg.href=v.url.split("?")[0],Ku.title="Website "+v.name,Ku.src=v.url,bn.hidden=!1,bn.offsetWidth,bn.classList.add("lw-auf"),i.classList.add("lw-fest"),mi=!0,Rt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+v.name);let P=bn.querySelector("[data-lw-live-zu]");P&&P.focus()}function Qo(c){if(mi){if(mi=!1,bn.classList.remove("lw-auf"),i.classList.remove("lw-fest"),Rt.ducke(!1),setTimeout(function(){mi||(bn.hidden=!0,Ku.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}dh.getDelta(),qu=performance.now()+7e3}}if(Yu.forEach((c,v)=>{c.addEventListener("click",function(){Rt.start(),Rs(),pd(v)})}),bn){let c=bn.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){Qo(!1)})}window.addEventListener("popstate",function(){Qo(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&mi&&Qo(!1)});let Cs=e.querySelector("form"),Gr=0,cg=0;function ug(){if(!Cs)return;let c=_=>{let E=Cs.querySelector('[name="'+_+'"]');return E&&E.value.trim()?1:0},v=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");v>Gr&&Rt.ereignis("feld"),Gr=v,Cs.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}Cs&&(Cs.addEventListener("input",function(){ze.uPuls.value=Math.min(1,ze.uPuls.value+.5),Rt.ereignis("tipp",cg++),ug()}),Cs.addEventListener("focusin",function(){ze.uPuls.value=Math.max(ze.uPuls.value,.6),Rt.start(),Rs()}));let Ps=0,Ft=-1,jo=0,Sn=0,sr=0,rr=0,gi=0,Ti=0,Is=!1,Hi=null,md=0,Ls=0,Ds=0,za=0;window.addEventListener("wheel",function(c){!mi&&c.deltaX&&(Ds=d(Ds+c.deltaX*.0018,-1,1)),!mi&&Ft>.985&&c.deltaY&&(Vi=d(Vi+c.deltaY*.0011,0,1))},{passive:!0});let Vi=0,el=null;window.addEventListener("touchstart",function(c){el=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(el===null||!c.touches[0]||Ft<.985)return;let v=c.touches[0].clientY;Vi=d(Vi+(el-v)*.0025,0,1),el=v},{passive:!0}),document.addEventListener("keydown",function(c){Ft<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Vi=d(Vi+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Vi=d(Vi-.15,0,1)))}),document.addEventListener("keydown",function(c){mi||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?Ds=d(Ds-.55,-1,1):c.key==="ArrowRight"&&(Ds=d(Ds+.55,-1,1)))});let gd=1773,vd=[[0,0],[.07,0],[.084,1],[.146,1],[.156,.32],[.193,.32],[.199,.05],[.207,.05],[.214,.5],[.292,.5],[.304,0],[1,0]],hg=[[0,0],[.07,0],[.084,1],[.146,1],[.156,.32],[.193,.32],[.199,.05],[.207,.05],[.214,1.25],[.292,1.25],[.304,0],[1,0]],xd=c=>v=>{let _=0;for(;_<c.length-2&&v>c[_+1][0];)_++;let E=c[_],P=c[_+1];return E[1]+(P[1]-E[1])*h(E[0],P[0],v)},$u=xd(o?hg:vd),Gi={r:gd/1400},rs=4e3,Wi=new Float64Array(rs+1);{let c=1/rs,v=P=>{let X=0,V=P(0);for(let N=1;N<=rs;N++){let G=P(N*c);X+=(V+G)*c/2,V=G}return X};Gi.f=1+(Gi.r-1)/v(xd(vd));let _=0,E=$u(0);for(let P=1;P<=rs;P++){let X=$u(P*c);_+=(E+X)*c/2,E=X,Wi[P]=_}if(o){Gi.r=1+(Gi.f-1)*_;let P=Gi.r*1400-gd;if($o&&P>.5){let X=document.createElement("div");X.style.height=P.toFixed(1)+"vh",$o.appendChild(X)}}for(let P=0;P<=rs;P++)Wi[P]=P*c+(Gi.f-1)*Wi[P]}function Ju(c){return 1+(Gi.f-1)*$u(c)}function ka(c){let v=d(c,0,1)*rs,_=Math.min(rs-1,Math.floor(v));return d((Wi[_]+(Wi[_+1]-Wi[_])*(v-_))/Gi.r,0,1)}function fg(c){let v=d(c,0,1)*Gi.r,_=0,E=rs;for(;E-_>1;){let P=_+E>>1;Wi[P]<=v?_=P:E=P}return d((_+(v-Wi[_])/Math.max(1e-12,Wi[E]-Wi[_]))/rs,0,1)}function tl(){Ps=Hi!==null?Hi:fg(d((window.scrollY||i.scrollTop)/Vu(),0,1))}window.addEventListener("scroll",function(){tl(),dd=performance.now(),(window.scrollY||0)>30&&(Xu=!0,Ps>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let as=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let v=c.clientX/innerWidth*2-1,_=c.clientY/innerHeight*2-1;if(md+=Math.hypot(v-sr,_-rr),sr=v,rr=_,Is=!0,as&&c.pointerType==="mouse"){as.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",as.classList.add("lw-an");let E=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;as.classList.toggle("lw-tauchen",!!(E&&E.hasAttribute("data-lw-tauch"))),as.classList.toggle("lw-klick",!!(E&&!E.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Is=!1,as&&as.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Is=!1)});let nl=new Do,mM=u(),Ai=u(),_d=new yi,Wr=u();function dg(c,v,_){return nl.setFromCamera({x:c,y:-v},ot),ot.getWorldDirection(Ai),_d.setFromNormalAndCoplanarPoint(Ai,Wr),nl.ray.intersectPlane(_d,_)}window.addEventListener("pointerdown",function(c){if(mi)return;let v=c.target;if(v&&v.closest&&v.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let _=dg(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,u());_&&(ze.uWelle1.value.set(_.x,_.y,_.z,ze.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!Rt.aus()&&(Rt.start(),Rs()),Rt.ereignis("welle"))});let yd=e.querySelector(".lw-buehne");function Qu(){let c=yd.clientWidth||innerWidth,v=yd.clientHeight||innerHeight,_=c/v;$n.setSize(c,v,!1),Hr.setSize(c,v);let E=$n.getPixelRatio();Du.setSize(Math.max(2,Math.round(c*E*(o?.5:.75))),Math.max(2,Math.round(v*E*(o?.5:.75)))),ir.uniforms.uAufl.value.set(c*E,v*E),ot.aspect=_,Vr=_>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/_)*180/Math.PI,45,92),ot.fov=Vr,ot.updateProjectionMatrix();let P=v*E;ze.uSeit.value=_,ze.uTanH.value=Math.tan(Vr*Math.PI/360),ze.uBildPx.value=P,ze.leereGroesse.value=P*.012,ze.staubGroesse.value=P*.014,ze.ideenGroesse.value=P*.028,ze.flussGroesse.value=P*.01,Pa.material.uniforms.uGroesse.value=P*.016,rg(),Ft=-1,Xr.forEach(X=>{X.breit=0})}let Md=e.querySelector(".lw-schilder"),Xr=[],Ha=u();function il(c,v){let _=document.createElement("span");_.className="lw-schild"+(v?" "+v:""),_.innerHTML=c,Md&&Md.appendChild(_);let E={el:_,ort:u(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,X,V){let N=d(P||0,0,1),G=1;if(E.k=1,N>.004){Ha.copy(E.ort).applyMatrix4(ot.matrixWorldInverse);let j=-Ha.z;if(j<.3)N=0;else{N*=h(E.nah*.5,E.nah,j)*(1-h(E.fern*.7,E.fern,j)),G=E.fest?1:d(5.5/j,E.kMin||.55,E.kMax||1.3),E.zug&&(G*=1-.3*E.zug),E.k=G,Ha.applyMatrix4(ot.projectionMatrix),E.breit||(E.breit=Math.max(_.offsetWidth,E.platz?E.platz.offsetWidth:0)||1);let pe=E.breit*G/2;E.x=E.randX?E.randX>0?innerWidth-16-pe:16+pe:d((Ha.x*.5+.5)*innerWidth+(X||0)+E.seite*(pe+E.luft),pe+10,innerWidth-pe-10),E.y=(-Ha.y*.5+.5)*innerHeight+(V||0)+E.hoch,N*=h(o?112:64,o?150:104,E.y)}}if(N<=.004){E.da&&(E.da=!1,_.style.opacity="0",_.style.visibility="hidden");return}E.da||(E.da=!0,_.style.visibility="visible"),_.style.opacity=N.toFixed(3),_.style.transform="translate3d("+E.x.toFixed(1)+"px,"+E.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+G.toFixed(3)+")"}};return Xr.push(E),E}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Xr.forEach(c=>{c.breit=0})});let sl=e.querySelector(".lw-satzpunkt"),qr=wi.length?wi[0].el:null,hn=u(),Va=u(),gM=u(),En=u(),ar=0,vM=0,xM=0,_M=0,pg=-1,or=0,yM=0,bd=0,Sd=0,mg=0,Us=u(),Ed=u(),MM=u(),Ri=u(),wd=u(),Td=new Fn,Ad=new Fn;function bM(c,v){if(ar<.3)return-1;let _=-1,E=o?38:26;for(let P=0;P<Wt;P++){let X=ge[P];if(X.sx<-900)continue;let V=Math.hypot(X.sx-c,X.sy-v);V<E&&(E=V,_=P)}return _}let gg=null,SM=6,rl=-9,ju=.5,eh=2.2,al=-1,Rd=0,th=!1,Cd=0,Pd=0,EM=null,Fs=-9,nh=-99,Id=0,Ld=qe,rn=0,Hn=0,os=B,ol=Z,Zr=!1,ll=0,Ga=null,Xi=-99,Dd=new Fn,Ud=new Fn,ih=u(),Fd=new Fn,Wa=0,cl=0,sh=-9,Nd=-9,Bd=!1,Xa=u(0,-me,0),vg=ge.filter(c=>c.g>qe).length;function Od(c,v){let _=h(K+.05,K+.7,c)*(1-h(fe+.9,Ne-.45,c));return v.set(Math.sin((c-K)*1.9)*td*_,-c,0)}let rh=u();function xg(c){rh.copy(c.los).sub(hn);let v=rh.dot(Ia),_=rh.dot(La),E=Math.hypot(v,_);c.th=E>.05?Math.atan2(_,v):c.k*2.39996%f,c.rho=d((E-.9)/2.8,0,1)*.7+.3*(c.k*3.7%1),c.ebene=E,c.hoeh=(c.k*5.13%1-.5)*.07,c.rand=(c.k*7.31%1-.5)*.07}function zd(c,v,_){let E=h(0,.2,c.seitL||0),P=(os+c.rho*(ol-os)*(1-E)*(1-rn)+c.rand*(1-rn)*E)*(1-Hn),X=Math.cos(c.th),V=Math.sin(c.th),N=(c.ebene+P)*.5,G=(1-v)*(1-v),j=2*(1-v)*v,pe=v*v;return _.copy(c.los).multiplyScalar(G).addScaledVector(hn,j+pe).addScaledVector(Ia,X*(j*N+pe*P)).addScaledVector(La,V*(j*N+pe*P)).addScaledVector(S,c.hoeh*pe*(1-Hn))}function wM(c,v,_){nl.setFromCamera({x:c/innerWidth*2-1,y:-(v/innerHeight*2-1)},ot);let E=nl.ray;return Math.abs(E.direction.z)<1e-5?null:_.copy(E.direction).multiplyScalar(-E.origin.z/E.direction.z).add(E.origin)}function _g(){ge.forEach(function(c){Od(fe+(Ne-fe)*c.g,c.heim).add(c.ab)})}let qa=il(Y.funke,o?"lw-marke lw-mittig":"lw-marke");o?qa.hoch=30:(qa.seite=1,qa.luft=20),qa.wo=function(){return qa.ort.copy(hn),h(M.funke[0]+.001,M.funke[0]+.012,Ft)*(1-h(M.funke[1]-.01,M.funke[1]+.001,Ft))};function ul(c,v){let _=il(c,"lw-wunsch");return _.kMin=.98,o?(_.seite=v?1:-1,_.luft=-22,_.hoch=-19,_.kMax=1):(_.seite=v?1:-1,_.luft=13,_.el.classList.add(v?"lw-nach-rechts":"lw-nach-links")),_}let yg=Y.fest.slice(),hl=[];function Mg(){let c=yg.shift();if(!c){let v=Y.versteckt.filter(_=>hl.indexOf(_)<0);c=v[Math.floor(Math.random()*v.length)]||Y.versteckt[0]}return hl.push(c),hl.length>10&&hl.shift(),c}let bg=[];for(let c=0;c<6;c++){let v=ul("",!0);v.el.classList.add("lw-versteckt"),v.pt=-1,v.a=0,v.ziel=0,v.rechts=null,v.wo=function(){if(v.pt<0||v.a<.004)return 0;let _=ge[v.pt];v.ort.copy(_.ort);let E=_.sx>=innerWidth/2;return E!==v.rechts&&(v.rechts=E,v.seite=E?1:-1,v.breit=0,o||(v.el.classList.toggle("lw-nach-rechts",E),v.el.classList.toggle("lw-nach-links",!E))),v.a},bg.push(v)}let Vn=ge.map((c,v)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,v)),kd=(function(){let c=Y.versteckt.slice();for(let v=c.length-1;v>0;v--){let _=Math.floor(p()*(v+1)),E=c[v];c[v]=c[_],c[_]=E}return Y.fest.concat(c).map(function(v){let _=ul(v,!0);_.el.classList.add("lw-versteckt"),_.text=v,_.id=null,_.hoch0=_.hoch;let E=null;return _.wo=function(){let P=_.id;return!P||P.lbl<.004?(E=null,_.zug=0,0):(_.ort.copy(P.ort),E===null&&(E=P.sx>=qi||P.sx<-900,_.seite=o?0:E?1:-1,_.breit=0,o||(_.el.classList.toggle("lw-nach-rechts",E),_.el.classList.toggle("lw-nach-links",!E)),_.el.classList.remove("lw-plopp"),_.el.offsetWidth,_.el.classList.add("lw-plopp")),_.hoch=_.hoch0+(P.schieb||0),_.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*h(Ns-8,Ns-34,P.sy+_.hoch+12))},_})})(),Hd=()=>kd.find(c=>!c.id)||kd.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004);function Sg(c){if(c.schild)return!0;let v=Hd();return v?(v.id&&(v.id.schild=null,v.id.spruch=null),v.id=c,c.schild=v,c.spruch=v.text,!0):!1}ge.forEach(function(c){if(!c.text)return;let v=ul(c.text,c.ab.x>0);if(!c.versteckt){v.wo=function(){return v.ort.copy(c.ort),c.sicht};return}v.el.classList.add("lw-versteckt");let _=null,E=!1;v.wo=function(){if(c.sicht<.004)return E=!1,0;E||(E=!0,v.el.innerHTML=Mg(),v.breit=0),v.ort.copy(c.ort);let P=c.sx>=innerWidth/2;return P!==_&&(_=P,v.seite=P?1:-1,v.breit=0,o||(v.el.classList.toggle("lw-nach-rechts",P),v.el.classList.toggle("lw-nach-links",!P))),c.sicht}});let qi=0,Zi=0,fl=wi.find(c=>c.ort==="ideen")||null,Vd=fl?fl.el.querySelector("h2"):null,Ns=600;function ah(c,v){let _=innerWidth,E=innerHeight;if(c.sx<-900)return!1;let P=1;if(o)return v?c.vz>=.3*P&&c.nah>=.45*P&&c.sy>=170&&c.sy<=Zi-40:c.vz>=.1&&c.sy>=120&&c.sy<=Zi-8;if(v){if(c.vz<.3*P||c.nah<.45*P||c.sy<165||c.sy>Math.min(E*.66,Ns-80))return!1}else if(c.vz<.1||c.sy<90||c.sy>Ns-30||c.sx<8||c.sx>_-8)return!1;let X=c.schild||Hd(),V=(X&&(X.breit||X.el.offsetWidth)||230)*d(5.5/Math.max(.5,ze.uFokus.value-c.nah),.98,1.3),N=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=qi;if((N?_-c.sx:c.sx)<13+V+(v?18:0))return!1;let G=N?c.sx:c.sx-13-V,j=N?c.sx+13+V:c.sx;return!(Math.abs(c.sy-Zi)<34&&qi>G-26&&qi<j+26)}function Eg(c){let v=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(o)return c.sy>=110&&c.sy<=Zi-8&&c.sx>20&&c.sx<v-20;if(c.sy<80||c.sy>Ns-30||c.sx<8||c.sx>v-8)return!1;let _=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?v-c.sx:c.sx)>=13+_*.9}function Gd(c){let v=c.schild;if(!v||c.sx<-900)return 0;let _=(v.breit||230)*(v.k||1)/2,E=(v.seite||0)*(_+(v.luft||13));for(let P=0;P<Vn.length;P++){let X=ge[Vn[P]];if(X===c||!(X.lbl>.03)||!X.schild||!X.schild.da)continue;let V=X.schild,N=V.breit*(V.k||1)/2;for(let G=1;G<=5;G++){let j=G/6,pe=c.sx+(qi-c.sx)*j+E,Me=c.sy+(Zi-c.sy)*j+(v.hoch||0);if(Math.abs(pe-V.x)<_+N+10&&Math.abs(Me-V.y)<30)return 0}}return 1}let oh=[],dl=u();function wg(c){if(!(Zr||rn>0)||c<qe)return null;oh.length=0;for(let v=0;v<48;v++){let _=v/48*f;dl.copy(hn).addScaledVector(Ia,Math.cos(_)*os).addScaledVector(La,Math.sin(_)*os).project(ot),dl.z<1&&oh.push((dl.x*.5+.5)*innerWidth,(-dl.y*.5+.5)*innerHeight)}return oh}let Wd=u();Dt.forEach(function(c){let v=ul(c.text,c.seite>0);v.el.classList.add("lw-antwort","lw-komet"),c.schild=v,o&&(v.randX=c.seite,v.hoch=-30,v.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links"));let _=c.j===0,E=c.j===ut-1;v.wo=function(){let P=ze.uFront.value-c.s;if(c.u<=0||P>ne+.8)return 0;if(v.ort.copy(c.u<1?c.kopf:c.p2),o)return(_?h(.08,.2,c.u):h(ne-ht-.02,ne-ht+.06,P))*(1-(E?h(ne+.15,ne+.4,P):h(ne-.06,ne+.02,P)));v.luft=13+52*h(.5,1,c.u),Wd.copy(c.kopf).project(ot);let X=(Wd.x*.5+.5)*innerWidth,V=(c.seite>0?innerWidth-X:X)-v.luft-(v.breit||320)-12;return h(.06,.2,c.u)*h(-6,30,V)*(1-h(ne-.05,ne+.25,P))}});function Tg(c,v,_){let E=Math.tan(ot.fov*Math.PI/360),P=d(_,K,pt);Od(P,Va),ot.getWorldDirection(Ai);let X=2*Math.max(.5,En.copy(Va).sub(ot.position).dot(Ai))*E/innerHeight,V=1-h(fe+.9,Ne-.45,P);Va.x+=gi*20*X*V*Ls,Va.y-=Ti*12*X*V*Ls,hn.copy(Va),mn.copy(hn).project(ot),qi=(mn.x*.5+.5)*innerWidth,Zi=(-mn.y*.5+.5)*innerHeight;let N=ii.material.uniforms,G=1,j=0,pe=2.4,Me=v*.045/M.auftakt,ue=Math.exp(-Math.pow((Me-.036)/.0055,2));Pd<.034&&Me>=.034&&Me<.05&&Sn>0&&(Rt.ereignis("zuenden"),rl=Ye,ju=Ye*7.31%1),Pd=Me,Me<.05?(G=h(.031,.037,Me),j=0,pe=2.4,sl&&(sl.style.opacity=(1-h(.016,.025,Me)).toFixed(3)),qr&&(qr.style.setProperty("--lw-weg",h(.004,.026,Me).toFixed(3)),qr.style.setProperty("--lw-fort",h(.002,.012,Me).toFixed(3))),th=!1):th||(th=!0,sl&&(sl.style.opacity="0"),qr&&(qr.style.setProperty("--lw-weg","1"),qr.style.setProperty("--lw-fort","1")));let we=(_-fe)/(Ne-fe),We=L(v),ft=We>0&&v<M.zuend+.004;Id=we;let kt=!ft&&v>=M.zuend?Wt:0,mt=0,Bt=0;{let ct=d((v-M.eng[0])/(M.zuend-M.eng[0]),0,1);rn=ct*ct*(.55+.45*ct)}if(Hn=h(M.zuend-.003,M.zuend+.0015,v),os=$+(B-$)*Math.pow(1-rn,1.25),ol=os+(Z-B)*(1-.8*rn),ft){let ct=ze.uZug.value*.18/(Ne-fe),cs=h(.03,.4,Math.abs(ze.uZug.value)),vi=h(.3,1,We);ar=h(at[0],at[1],we)*(1-h(at[2],at[3],we));{let It=o?.5:1.85,Tn=Math.max(Math.abs(gi),Math.abs(Ti)),xi=d((Tn-.1)/(.88-.1),0,1),Ln=It*xi*xi/Math.max(.05,Math.hypot(gi,Ti))*Ls*h(.8,1,We),tn=1-h(qe-.12,qe-.04,we),_n=vi*tn,li=Is?sr-bd:0,Ci=Is?rr-Sd:0;bd=sr,Sd=rr;let Ki=Math.abs(li)<.4&&Math.abs(Ci)<.4?1:0,ci=1-Math.exp(-c*3.2),Mt=Math.max(c,.008),te=(-(li/Mt)*.8*Ki-gi*Ln-za*1+(o?.3:.03))*_n,Ue=(-(Ci/Mt)*.8*Ki-Ti*Ln-d(Sn*22,-.5,.5)*vi*(1-h(.45,.62,we)))*_n;Ri.x+=(Ue-Ri.x)*ci,Ri.y+=(te-Ri.y)*ci;{let vn=Math.hypot(Ri.x,Ri.y);vn>2.4&&Ri.multiplyScalar(2.4/vn)}let nt=Math.hypot(Ri.x,Ri.y),Ct=nt*tn;Ct>1e-5&&(wd.set(Ri.x/nt,Ri.y/nt,0),Ad.setFromAxisAngle(wd,Ct*c),Td.premultiply(Ad).normalize(),mg+=Ct*c),or=Ct}ot.getWorldDirection(Ai),Ed.copy(ot.position).sub(hn).normalize(),ih.set(0,-_,0),Dd.copy(Fd).invert().premultiply(Bs),Fd.copy(Bs),Ge.length=0;let Kr=0;for(let In=0;In<Wt;In++){let he=ge[In],It=d((we-(he.g-he.reise))/he.reise,0,1),Tn=he.g>qe;It>0&&!he.los&&(he.flugMit=!!(he.zeigen&&he.schild));let xi=It>0&&he.flugMit&&!Tn,Ln=Tn?It*It*(3-2*It):xi?It*(.55+.45*It):It*It*(.3+.7*It);he.eFlug=Ln;let tn=h(he.geb,he.geb+.26,We),_n=.8+.2*Math.sin(Ye*(.45+he.k%.9)+he.k)+.55*Math.pow(Math.max(0,Math.sin(Ye*(.11+he.k*7.7%.09)+he.k*3.1)),60),li=tn*(Tn?1-Hn:1-h(.88,1,It)),Ci=.024*(1-Ln);if(Us.copy(he.heim),!he.text||he.versteckt){mn.copy(hn).addScaledVector(he.weit,1+.6*(1-tn)*(1-tn)),Us.lerp(mn,ar);let te=he.weit.dot(Ed),Ue=te/Math.max(.01,he.weit.length());he.dvz=(he.dvz||0)+((Ue-(he.vz||0))/Math.max(c,.001)-(he.dvz||0))*(1-Math.exp(-c*4)),he.vz=Ue,he.nah=te}if(It>0){if(he.los||(he.los=u().copy(Us),he.tVor=It,he.tBew=Ye,Tn&&xg(he)),It>he.tVor+1e-6&&(he.tBew=Ye),xi){let te=h(0,.4,It)*d((It-he.tVor)/Math.max(c,.001)/.25,0,1);te>.001&&(Ud.identity().slerp(Dd,te),he.los.sub(ih).applyQuaternion(Ud).add(ih))}he.tVor=It,Us.copy(he.los)}else he.los=null,he.flugMit=!1;he.t=It;let Ki=Math.exp(-Math.max(0,Ye-he.klick)*1.6),ci=d(It-ct/he.reise,0,1);if(Tn&&he.los)if(he.seitL=Math.max(0,we-he.g),zd(he,Ln,he.ort),zd(he,ci*ci*(3-2*ci),En),It>=.96){Kr++;let te=Math.max(0,we-he.g),Ue=Math.exp(-te/.03)*(1-Hn);Ge.push({th:he.th,w:.055*(.6+.4*he.hell)*(1+2.5*Ue),sig:.06+.32*Math.pow(d(te/.36,0,1),1.3)+2.6*Math.pow(rn,1.5),f:Ue}),he.gelandet||(he.gelandet=!0,Sn>0&&!he.mit&&Rt.ereignis("landen",In))}else It<.9&&(he.gelandet=!1);else{he.ort.set(Us.x+Math.sin(Ye*.33+he.k)*Ci,Us.y+Math.sin(Ye*.29+he.k*1.7)*Ci,Us.z).lerp(hn,Ln);let te=xi?ci*(.55+.45*ci):ci*ci*(.3+.7*ci);En.copy(Us).lerp(hn,te)}if(li>.05){mn.copy(he.ort).project(ot);let te=(mn.x*.5+.5)*innerWidth,Ue=(-mn.y*.5+.5)*innerHeight,nt=1-Math.exp(-c*6),Ct=Math.max(c,.004);he.sx>-900?(he.vx=(he.vx||0)+((te-he.sx)/Ct-(he.vx||0))*nt,he.vy=(he.vy||0)+((Ue-he.sy)/Ct-(he.vy||0))*nt):he.vx=he.vy=0,he.sx=te,he.sy=Ue}else he.sx=-999;he.hov=he.lbl,ns.set([he.ort.x,he.ort.y,he.ort.z,En.x,En.y,En.z],In*6);let Mt=Tn&&It>=1?(.72+.28*Math.sin(Ye*(1.7+he.k*3.3%1.6)+he.k*5)+.35*Math.pow(Math.max(0,Math.sin(Ye*(.9+he.k*1.9%.7)+he.k)),24))*(1.15+.5*h(0,.2,he.seitL||0)):1;if(On[In*2]=li*he.hell*(_n+1.3*Ln*(Tn?.5:1))*(1+1.4*he.hov+2.2*Ki)*(Tn?(1+1.6*rn*rn)*Mt:1),On[In*2+1]=li*he.hell*(It>0&&It<1?1:0)*cs,Oi[In*2]=he.gr*(1+.6*he.hov+.9*Ki)*(Tn&&It>=1?1.3:1),he.sicht=he.versteckt?he.hov*li:h(he.auf,he.auf+.07,we)*(1-h(.55,.92,It)),Tn)kt+=Hn;else{kt+=h(0,.028,we-he.g);let te=(we-he.g)/.06;te>0&&te<1&&(mt+=Math.sin(te*Math.PI)*(1-te)),we>=he.g&&Bt++}}mt=Math.min(mt,1.1),cl+=(mt-cl)*(1-Math.exp(-c*5)),mt=cl,ll=Kr,(Ge.length||Zr)&&(vt(),Zr=Ge.length>0);{let In=o?1:3,he=1-Math.exp(-c*(7+9*h(.4,1.1,or))),It=we>Ld,Tn=innerWidth;Vd&&(Ns=Vd.getBoundingClientRect().top);let xi=!fl||fl.sicht>.9;Vn.forEach(Mt=>{let te=ge[Mt];te.t>=.985?te.zeigen&&(te.zeigen=!1,te.sperre=Ye+2):te.zeigen&&te.t===0&&!(It?te.sx>0&&te.sx<Tn&&te.sy>60&&te.sy<Ns-24:Ye-te.seit<1.5&&(or<.5||te.vz>=.1)?Eg(te):ah(te,!1))&&(te.zeigen=!1,te.sperre=Ye+1.6)}),we<Fs-.02&&(Fs=-9);let Ln=-1,tn=9;for(let Mt=0;Mt<Wt;Mt++){let te=ge[Mt],Ue=te.g-te.reise;te.t===0&&Ue>we&&Ue<tn&&(tn=Ue,Ln=Mt)}let _n=(Mt,te)=>Gd(ge[te])-Gd(ge[Mt])||ge[Mt].seit-ge[te].seit;if(It&&Sn>0&&we-Fs>.045){let Mt=Vn.filter(te=>{let Ue=ge[te];return Ue.zeigen&&Ue.t===0&&Ue.lbl>.3}).sort(_n)[0];if(Mt!==void 0){let te=ge[Mt];te.reise=.17,te.g=we+.171,Fs=we}}else if(Ln>=0&&!ge[Ln].zeigen&&tn-we<.03&&Sn>0&&tn-Fs>.06){let Mt=Vn.filter(Ue=>ge[Ue].t>0&&ge[Ue].t<.985&&ge[Ue].flugMit&&ge[Ue].schild).map(Ue=>ge[Ue].schild.seite),te=Vn.filter(Ue=>{let nt=ge[Ue];return nt.zeigen&&nt.t===0&&nt.lbl>.5&&(It||Ye-nt.seit>.9)&&(we>Ld+.12||Mt.indexOf(nt.schild.seite)<0)}).sort(_n)[0];if(te!==void 0){let Ue=ge[Ln],nt=ge[te];[Ue.g,nt.g]=[nt.g,Ue.g],[Ue.reise,nt.reise]=[nt.reise,Ue.reise],nt.reise=.17,nt.g=tn+.17,Fs=tn}}let li=Vn.filter(Mt=>{let te=ge[Mt];return te.zeigen&&te.t===0||te.lbl>.02}).length,Ci=h(.4,1.1,or),Ki=.5-.28*Ci,ci=Mt=>{let Ue=Mt.sx+(Mt.vx||0)*.55,nt=Mt.sy+(Mt.vy||0)*.55;return Mt.vz+(Mt.dvz||0)*.55>.2&&Ue>40&&Ue<Tn-40&&nt>110&&nt<Ns-40&&!(Math.abs(nt-Zi)<40&&(Mt.sx-qi)*(Mt.sx+(Mt.vx||0)*.55*1.6-qi)<0)};if(li<In&&!It&&We>.62&&xi&&Ye-sh>Ki){let Mt=Vn.filter(te=>{let Ue=ge[te];return!Ue.zeigen&&Ue.t===0&&!(Ue.sperre>Ye)&&Ue.g-Ue.reise-we>.035&&ah(Ue,!0)&&(Ci<.3||ci(Ue))}).sort((te,Ue)=>(Ci>.3?((ge[Ue].dvz||0)>0)-((ge[te].dvz||0)>0):0)||ge[Ue].nah-ge[te].nah);for(let te=0;te<Mt.length&&li<In&&Ye-sh>Ki;te++){let Ue=ge[Mt[te]];if(Vn.some(Ct=>(ge[Ct].zeigen&&ge[Ct].t===0||ge[Ct].lbl>.02)&&ge[Ct].sx>-900&&Math.abs(ge[Ct].sy-Ue.sy)<48&&Math.abs(ge[Ct].sx-Ue.sx)<330))continue;if(!Sg(Ue))break;Ue.zeigen=!0,Ue.seit=Ye,Ue.schieb=0,Ue.dimm=1,li++,sh=Ye,or>.2&&Ye-Nd>.45&&(Nd=Ye,Rt.ereignis("tipp",Mt[te]));let nt=null;for(let Ct=0;Ct<Wt;Ct++){let vn=ge[Ct];!vn.zeigen&&vn.t===0&&(!nt||vn.g-vn.reise>nt.g-nt.reise)&&(nt=vn)}nt&&nt.g-nt.reise>Ue.g-Ue.reise&&([Ue.g,nt.g]=[nt.g,Ue.g],[Ue.reise,nt.reise]=[nt.reise,Ue.reise])}}ge.forEach(Mt=>{Mt.vorn=0}),Vn.forEach(Mt=>{let te=ge[Mt];te.dimmZ=1,te.schiebZ=0});{let Mt=Vn.filter(Ue=>ge[Ue].lbl>.03&&ge[Ue].schild&&ge[Ue].schild.da),te=wg(we);Mt.forEach(Ue=>{let nt=ge[Ue],Ct=nt.schild,vn=It&&nt.t===0?34:14,cr=Ct.breit*(Ct.k||1)/2+vn,ur=11*(Ct.k||1)+vn,hr=Math.abs(qi-Ct.x)<cr&&Math.abs(Zi-Ct.y)<ur;if(!hr&&te){for(let Os=0;Os<te.length;Os+=2)if(Math.abs(te[Os]-Ct.x)<cr&&Math.abs(te[Os+1]-Ct.y)<ur){hr=!0;break}}hr&&(nt.dimmZ=0,nt.t>0?nt.wegF=!0:It&&nt.lbl*(nt.dimm===void 0?1:nt.dimm)<.3&&(nt.zeigen=!1,nt.sperre=Ye+9))});for(let Ue=0;Ue<Mt.length;Ue++)for(let nt=Ue+1;nt<Mt.length;nt++){let Ct=ge[Mt[Ue]],vn=ge[Mt[nt]],cr=Ct.schild,ur=vn.schild,hr=cr.y-(Ct.schieb||0),Os=ur.y-(vn.schieb||0),Mh=Ct.t>0&&Ye-(Ct.tBew||-9)<.4,jd=vn.t>0&&Ye-(vn.tBew||-9)<.4,bh=Mh||jd;if(Math.abs(cr.x-ur.x)>(cr.breit*(cr.k||1)+ur.breit*(ur.k||1))/2+(bh?34:12)||Math.abs(hr-Os)>=(bh?66:46))continue;if(bh){(Mh&&jd?Ct.t>vn.t?Ct:vn:Mh?vn:Ct).dimmZ=0;continue}let ep=(46-Math.abs(hr-Os))/2,tp=hr<=Os?Ct:vn,Ug=tp===Ct?vn:Ct;tp.schiebZ-=ep,Ug.schiebZ+=ep}Vn.forEach(Ue=>{let nt=ge[Ue];nt.t>0&&nt.wegF?nt.dimmZ=0:nt.t===0&&(nt.wegF=!1)})}Wa=0,Vn.forEach(Mt=>{let te=ge[Mt];te.dimm=(te.dimm===void 0?1:te.dimm)+(te.dimmZ-(te.dimm===void 0?1:te.dimm))*(1-Math.exp(-c*(te.dimmZ<te.dimm?15:9))),te.schieb=(te.schieb||0)+(te.schiebZ-(te.schieb||0))*(1-Math.exp(-c*5));let Ue=te.zeigen?(te.t>0?1:h(.1,.3,te.vz))*h(.3,.7,ar):0;if(te.lbl+=(Ue-te.lbl)*he,te.t>0){let nt;if(te.g>qe)nt=h(.05,.22,1-(te.eFlug||0))*(1-h(.9,.975,te.t));else{let Ct=te.sx>-900?Math.hypot(te.sx-qi,te.sy-Zi):0;(te.d0===null||te.d0===void 0)&&(te.d0=Math.max(Ct,40)),nt=Math.min(h(.08,.26,Ct/te.d0),h(22,58,Ct))*(1-h(.9,.975,te.t))}nt*=1-h(.15,.5,En.copy(te.ort).distanceTo(ot.position)-hn.distanceTo(ot.position)),te.lbl=Math.min(te.lbl,nt),te.zug=1-nt}else te.d0=null,te.zug=0;te.vorn=te.lbl,te.zeigen&&te.t>0&&(te.mit=!0),te.mit&&te.t<.985&&te.g<=qe&&(Wa=Math.max(Wa,h(.8,.985,te.t))),te.mit&&te.t>=.985?(te.mit=!1,Sn>0&&(te.g<=qe&&(nh=Ye),Rt.ereignis("wunsch",Mt))):te.t===0&&(te.mit=!1)})}pn.attributes.position.needsUpdate=!0,pn.attributes.aA.needsUpdate=!0,pn.attributes.aG.needsUpdate=!0,kn.striche.material.uniforms.uStrich.value=cs,Bt>al&&al>=0&&Sn>0&&Ye-Rd>.11&&(Rd=Ye,Rt.ereignis("idee",Bt)),al=Bt}else al=we<=-.02?0:Wt,ar=0,pg=-1,Fs=-9,ll=0,Wa=0,cl=0,Zr&&(Ge.length=0,vt(),Zr=!1),Vn.forEach(ct=>{ge[ct].zeigen=!1,ge[ct].lbl=0,ge[ct].mit=!1,ge[ct].zug=0});kn.punkte.visible=kn.striche.visible=ft;{let ct=ft&&ar>.5&&we<.9&&!o;ct!==Bd&&(Bd=ct,i.classList.toggle("lw-l-wolke",ct))}Ga!==null&&Ga<M.eng[0]+.004&&v>=M.eng[0]+.004&&Sn>0&&Rt.ereignis("enger"),Ga!==null&&Ga<M.zuend&&v>=M.zuend&&Sn>0&&(Xi=Ye,ze.uWelle0.value.set(Xa.x,Xa.y,Xa.z,Ye),Rt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Ga=v;let je=Ye-Xi,xt=Xi>0&&je>=0&&je<4,_t=xt?(1-Math.exp(-je*30))*Math.exp(-je*3):0,an=Ie.material.uniforms;Ie.visible=v<M.zuend+.004&&(Zr||rn>0&&Hn<1),Ie.visible&&(Ie.position.copy(hn),an.uRin.value=os,an.uRout.value=ol,an.uRingB.value=(o?.05:.045)*(1-.6*rn)+.011,an.uRing.value=(.26+3*rn*rn)*(1-Hn),an.uKoerper.value=.62*Math.pow(1-rn,1.3)*(1-Hn),an.uHell.value=h(qe+.03,qe+.16,we),an.uFluss.value=Ye*.06+rn*.9);let Ot=Ie.visible?d(ll/Math.max(1,vg),0,1):0,Gn=lt.material.uniforms;if(lt.visible=xt||rn>.02&&Hn<1,lt.visible){let ct=xt?Xa:hn,cs=2*Math.max(.5,En.copy(ct).sub(ot.position).dot(Ai))*E/innerHeight;lt.position.copy(ct),Gn.uPx.value=o?620:900,lt.scale.setScalar(Gn.uPx.value*cs),Gn.uA.value=xt?je:-1,Gn.uEng.value=rn*rn*(1-Hn)}if(tt.visible=xt&&je<1,tt.visible){let ct=tt.material.uniforms;tt.position.copy(Xa),ct.uR.value=.1+(o?2.4:3.2)*(1-Math.exp(-je*4.5)),ct.uB.value=.012+.03*je,ct.uA.value=Math.exp(-je*5.5)*.55*(1-Math.exp(-je*40))}let wn=ts.material.uniforms;ts.visible=v>=M.zuend-.001&&_>me+.005,ts.visible&&(wn.uHalb.value=wn.uHalbPx.value*2*Math.max(.5,Math.hypot(ot.position.x,ot.position.z))*E/innerHeight,wn.uGeb.value=xt?je:99,wn.uDick.value=h(-7,pt,_)),Pa.visible=ts.visible,Pa.material.uniforms.uHell.value=h(me+.4,me+2.2,_);let Ke=0,le=0,ve=!1,Oe=v>M.zuend,$e=Gt;Dt.forEach(function(ct,cs){let vi=Oe?d((_-(ct.s-Ut))/(Ut+ne),0,1):0,Kr=.3*vi+.7*vi*vi,In=h(0,.16,vi)*(1-h(.9,1,vi));ct.u=vi,ct.da=In,un(ct,Kr,ct.kopf,ct.richt);let he=Oe?h(ct.s+ne-.2,ct.s+ne,_):0;le+=he,he>.5&&!ct.ein?(ct.ein=!0,ct.tAn=-99,Sn>0&&_-ct.s-ne<.6?(ct.tEin=Ye,Rt.ereignis("komet",cs)):ct.tEin=-99):he<.2&&ct.ein&&(ct.ein=!1,ct.tEin=-99);let It=Ye-ct.tEin,Tn=ct.tEin>0&&It<4,xi=Tn?ct.s+It*2.6:99;if(Tn&&xi>=_-.05&&ct.tAn<0&&(ct.tAn=Ye),wn.uKom.value[cs].set(ct.s,he,xi,Tn?Math.exp(-It*.9)*(1-Math.exp(-It*25))*(1-h(_-.1,_+.3,xi))*1.1:0),ct.tAn>0){let tn=Ye-ct.tAn;tn<2.5&&(Ke=Math.max(Ke,(1-Math.exp(-tn*14))*Math.exp(-tn*2.4)))}let Ln=ct.licht;if(Ln.visible=In>.004,Ln.visible){let tn=2*Math.max(.5,En.copy(ct.kopf).sub(ot.position).dot(Ai))*E/innerHeight,_n=Ln.material.uniforms;_n.uStark.value=In*(.8+.25*ct.warm),_n.uUnruhe.value=.2,_n.uGlimm.value=.1*Math.sin(Ye*1.7+cs*2.1),_n.uFlach.value=0,_n.uWeich.value=1,nr(Ln,ct.kopf,(o?3.4:4.6)*(1+.3*vi),(o?19:29)*(1+.2*vi)*(1-.45*h(.82,1,vi)),tn)}for(let tn=0;tn<=Vt;tn++){let _n=(cs*(Vt+1)+tn)*2,li=Math.max(0,Kr-tn*.15/Vt);un(ct,li,mn,ls),$e.pos.set([mn.x,mn.y,mn.z,mn.x,mn.y,mn.z],_n*3),$e.tan.set([ls.x,ls.y,ls.z,ls.x,ls.y,ls.z],_n*3);let Ci=In*.5*(Kr>tn*.15/Vt?1:0),Ki=(o?7:9.5)*(1-.8*tn/Vt);$e.aa[_n]=$e.aa[_n+1]=Ci,$e.bb[_n]=$e.bb[_n+1]=Ki}In>.004&&(ve=!0)}),wn.uN.value=le,$e.m.visible=ve,ve&&["position","aTan","aA","aB"].forEach(ct=>{$e.g.attributes[ct].needsUpdate=!0});let st=kt/Wt,Je=h(me,ke,_),yt=1-h(.5,.9,st),Pt=Math.abs(Sn);eh-=c,(eh<=0||Pt>.02&&Cd<=.02&&Ye-rl>.7)&&yt>0&&G>.9&&(rl=Ye,ju=Ye*7.31%1,eh=3+Ye*3.7%1*1.4),Cd=Pt;let jt=Ye-rl;N.uSplit.value.set(yt>0?jt:9,ju);let si=Ye-nh,zn=Math.max(Wa,si>=0&&si<3.5?Math.exp(-si*2.3):0)*1.45;N.uGlimm.value=(Math.exp(-jt*5)*.55+Math.min(.6,Pt*7))*(.35+.65*yt)+mt*.7+ze.uPuls.value*.5+ue*1.4+zn*1.05+rn*rn*(1-Hn)*.8+_t*1.2+Ke*.9,N.uUnruhe.value=(1-.62*st)*(1-.5*Je)+rn*(1-Hn)*.5,N.uFlach.value=j,N.uStark.value=G*(1-h(-.2,4,_)*.85);let lr=h(M.zuend-.0015,M.zuend+.0025,v),Jd=(Me<.05?pe:2.4+4.6*st+.6*Je+mt*.9)*(1+.9*ue+.36*zn+.25*Ke),Qd=(13+37*st+14*Je)*(1+mt*.12+1.5*ue+.42*zn+.18*Ke)*(o?.65:1),Lg=(2.4+.2*le)*(1+.35*Ke)*(o?.85:1),Dg=(16+1.5*le)*(1+.45*Ke+.35*_t)*(o?.75:1);nr(ii,hn,Jd+(Lg-Jd)*lr,Qd+(Dg-Qd)*lr,X),ii.visible=N.uStark.value>.002,N.uWarm.value=h(0,.3,st)*(1-lr)*(1-.6*rn),ze.uFunkeL.value.set(hn.x,hn.y,hn.z,N.uStark.value*(.6+.9*st+.5*rn*(1-Hn)+1.6*_t+.6*Ke)),ze.uScheibeL.value.set(hn.x,hn.y,hn.z,os),ze.uScheibeHell.value=Ot*(.5+2.2*rn)*(1-Hn),ze.uStrahlL.value.set(me,_,ts.visible?(.45+.07*le)*(1+1.5*_t):0,le)}se.forEach(function(c){let v=c.b/2+.04,_=c.h/2+.04,E=[],P=[];[[0,_,v,_,0,.25],[v,_,v,-_,.25,.7],[v,-_,0,-_,.7,1]].forEach(N=>{[1,-1].forEach(G=>{E.push(N[0]*G,N[1],0,N[2]*G,N[3],0),P.push(N[4],N[5])})});let X=new en;X.setAttribute("position",new ln(E,3)),X.setAttribute("aL",new ln(P,1));let V=new xs(X,Ua.material.clone());V.renderOrder=16,V.frustumCulled=!1,c.gruppe.add(V),c.rahmen=V.material.uniforms});let Xd=Y.farben.map(function(c,v){let _=il("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");_.fest=!0,_.platz=_.el.querySelector("i"),_.platzA=-1,_.sicht=0;let E={};return g(Pe(v)).getRGB(E,Un),_.el.style.setProperty("--lw-f","rgb("+[E.r,E.g,E.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),_.wo=function(){return _.sicht},_}),Yr=[],lh=[],qd=new Float32Array(W),ch=new Float32Array(W),uh=u(),pl=u(),mn=u(),ls=u();for(let c=0;c<W;c++)Yr.push(u()),lh.push({x:0,y:0,w:0});let Za=new en,Zd=new Float32Array(W*6),hh=new Float32Array(W*2);Za.setAttribute("position",new bt(Zd,3).setUsage(Fi)),Za.setAttribute("aA",new bt(hh,1).setUsage(Fi));let ml=new xs(Za,new Tt(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},dn)));ml.frustumCulled=!1,ml.renderOrder=5,sn.add(ml);let fh=-1,Yd=0,gl=1.4,vl=null;function Kd(){let c=Math.tan(Vr*Math.PI/360),v=ot.aspect<.8;!vl&&Cs&&(vl=Cs.closest(".lw-text"));let _=vl?vl.offsetTop:0;return(_>20?1-2*Math.max(v?120:96,_-(v?26:58))/innerHeight:v?.7:.53)*6.2*c}function Ag(c,v){let _=Math.tan(ot.fov*Math.PI/360),[E,P]=se;if(v>4.7&&v<P.oben_s-3){ot.getWorldDirection(Ai),uh.setFromMatrixColumn(ot.matrixWorld,0),pl.setFromMatrixColumn(ot.matrixWorld,1);let j=0;for(let ue=0;ue<W;ue++){let we=lh[ue];F(ue,v,De,Yr[ue],ls),we.w=2*Math.max(.5,En.copy(Yr[ue]).sub(ot.position).dot(Ai))*_/innerHeight,En.copy(Yr[ue]).project(ot),we.x=(En.x*.5+.5)*innerWidth,we.y=(-En.y*.5+.5)*innerHeight,j=Math.max(j,we.y),F(ue,v+.85,De,mn,ls),mn.project(ot),qd[ue]=(mn.x*.5+.5)*innerWidth}let pe=j+(o?46:70);for(let ue=0;ue<W;ue++)ch[ue]=d(qd[ue],70,innerWidth-70);let Me=1-h(T+2.6,T+4.2,v);for(let ue=0;ue<W;ue++){let we=Xd[ue],We=lh[ue],ft=de(ue),kt=o?4.9+.5*ue:5+.29*ue,mt,Bt;if(o)mt=h(kt-.1,kt+.05,v)*(1-h(kt+.27,kt+.39,v))+h(ft-.83,ft-.63,v)*(ue<W-1?1-h(ft-.05,ft+.13,v):1-h(ft+.35,ft+.7,v)),Bt=h(ft-.83,ft-.63,v);else{mt=h(ft-.95,ft-.45,v)*Me,Bt=h(ft-.4,ft-.15,v)*(ue<W-1?1-h(ft+Le-.65,ft+Le-.42,v):1)*(1-h(T+1.6,T+2.6,v));let _t=d(Math.round((v-et)/Le),0,W-1),an=h(et-1.2,et-.7,v)*(1-h(T+.4,T+1.2,v));ue!==_t&&(mt*=1-.55*an)}let je=ue===E.leit?h(rt+.05,rt+1.05,v)*(1-h(E.oben_s-4.6,E.oben_s-3.4,v)):ue===P.leit?h(E.unten_s+5.2,E.unten_s+6.2,v)*(1-h(P.oben_s-4.6,P.oben_s-3.4,v)):0;mt=Math.max(mt,je),Bt=Math.max(Bt,h(.5,1,je));{let _t=je>.02?ue===E.leit?E.leitText:P.leitText:Y.farben[ue][1];we.platz.textContent!==_t&&(we.el.classList.toggle("lw-leit",je>.02),we.platz.textContent=_t,we.breit=Math.max(we.el.offsetWidth,we.platz.offsetWidth)+8||0)}we.sicht=mt,we.ort.copy(Yr[ue]).addScaledVector(uh,(ch[ue]-We.x)*We.w).addScaledVector(pl,(We.y-pe)*We.w),Math.abs(Bt-we.platzA)>.004&&(we.platzA=Bt,we.platz.style.opacity=Bt.toFixed(3));let xt=(pe-15-We.y-10)/Math.max(1,pe-We.y);En.copy(Yr[ue]).addScaledVector(pl,-10*We.w),mn.copy(En).addScaledVector(uh,(ch[ue]-We.x)*We.w*xt).addScaledVector(pl,-(pe-15-We.y-10)*We.w),Zd.set([En.x,En.y,En.z,mn.x,mn.y,mn.z],ue*6),hh[ue*2]=mt*.22,hh[ue*2+1]=mt*.8}Za.attributes.position.needsUpdate=!0,Za.attributes.aA.needsUpdate=!0}else for(let j=0;j<W;j++)Xd[j].sicht=0;ml.visible=!1;let V=d(Math.floor((v-et)/Le)+1,0,W);V>fh&&fh>=0&&Sn>0&&Ye-Yd>.09&&(Yd=Ye,Rt.ereignis("bahn",V-1)),fh=V;let N=h(J-1.5,J+1.2,v),G=Wo.material.uniforms;if(Wo.visible=N>.001,Wo.visible){ot.getWorldDirection(Ai);let j=2*Math.max(.5,En.copy(Yf).sub(ot.position).dot(Ai))*_/innerHeight;gl+=(Kd()-gl)*(1-Math.exp(-c*5)),G.uStark.value=N,G.uGlimm.value=ze.uPuls.value*.7,G.uUnruhe.value=.8-.1*Gr,G.uBunt.value=.6+.1*Gr,nr(Wo,Yf,3.2+Gr*1.5+ze.uPuls.value*1.2,(24+Gr*13)*(o?.7:1),j)}}window.addEventListener("resize",Qu),Qu(),tl();let dh=new Ar,Ya=H,ph=!0,mh=!document.hidden,Ye=0,Ka=0,xl=0,_l=0,$a=null,yl=-99,gh=null,Ml=0,$d=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){mh=!document.hidden,mh&&(dh.getDelta(),Ka=0,xl=0,requestAnimationFrame(_h))});let vh=u(),Yi=u(),Ja=u(),xh=u(),Bs=new Fn,Rg=new Fn,Cg=new Fn,Pg=new Mi;function _h(){if(!mh)return;requestAnimationFrame(_h);let c=Math.min(dh.getDelta(),.05);if(mi)return;Ye+=c,Ft<0?(Ft=Ps,jo=Ft):Ft+=(Ps-Ft)*(1-Math.exp(-c*6.5)),Math.abs(Ps-Ft)<2e-5&&(Ft=Ps),Sn+=((Ft-jo)/Math.max(c,.001)-Sn)*(1-Math.exp(-c*8)),jo=Ft;let v=Hu(Ft),_=Ba(Ft);Ei(_,ph?9:c),Ml+=((_-(gh===null?_:gh))/Math.max(c,.001)-Ml)*(1-Math.exp(-c*10)),gh=_,ze.uZug.value=d(Ml*.11,-1.3,1.3),ze.uFront.value=_,ze.uZeit.value=Ye,zu.uniforms.uZeit.value=Ye%10,ze.uPuls.value*=Math.exp(-c*2.2),ze.uFluss.value+=c*(1.6+1.3*Math.max(0,Ml)),ze.uNebel.value=1-h(-3,2,_),gn.visible=ze.uNebel.value>.001,ze.staubHell.value=1-h(-1.5,1.5,_),ni.visible=ze.staubHell.value>.001,gi+=(sr-gi)*(1-Math.exp(-c*3.5)),Ti+=(rr-Ti)*(1-Math.exp(-c*3.5)),Ls+=((Is?1:0)-Ls)*(1-Math.exp(-c*5)),ze.uMausAn.value=Ls,Is&&ze.uMaus.value.set(sr,-rr),Ds*=Math.exp(-c*1.4),za+=(Ds-za)*(1-Math.exp(-c*5));let E=d(gi+za,-1.4,1.4);ag(Ft,E),$a===null?_>=0&&i.classList.add("lw-gebrochen"):$a<0&&_>=0?(yl=Ye,i.classList.add("lw-gebrochen"),ze.uWelle0.value.set(Ts.x,Ts.y,Ts.z,Ye),Rt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):_<-.3&&$a>=-.3&&i.classList.remove("lw-gebrochen"),$a=_,$d!==null&&(yl=Ye-$d,ze.uWelle0.value.set(Ts.x,Ts.y,Ts.z,yl));let P=Ye-yl,X=P<6?Math.exp(-P*1.7):0,V=P<2?Math.exp(-P*11):0,N=P<3?Math.exp(-P*2.4)*(1-Math.exp(-P*22)):0,G=h(-2,-1.3,_),j=h(-1.5,-1,_)*(1-h(14,22,_)),pe=.44*(1-h(-1.6,-.9,_)),Me=Math.exp(-Math.pow((_+.86)/.1,2));Ua.material.uniforms.uZeichne.value=G,Ua.material.uniforms.uAn.value=1-h(12,20,_)*.9+Me*1.5,Ua.visible=G>0&&_<24,ir.uniforms.uLicht.value=j,Jf.uniforms.uLicht.value=j,ir.uniforms.uBruch.value=X,ir.uniforms.uGlut.value=h(pt-2.5,pt+.1,_)*(1-h(10,20,_)*.7)+X*1.2,ir.uniforms.uFarbig.value=h(-.1,.3,_),Da.visible=Uu.visible=j>.002,Fa.material.uniforms.uInnen.value=d((_-pt)/-pt,0,1)*1.15,Fa.visible=_>pt&&_<26;let ue=h(-2,-1.3,_)*(1-h(.6,3.5,_)),we=H+(Math.sin(Ye*.5)*.012+gi*.13)*ue;Math.abs(we-Ya)>1e-5&&(Ya+=(we-Ya)*(1-Math.exp(-c*7)),Jm(Ya)),Br.rotation.z=Ya-H+pe,Br.rotation.x=Ti*.1*ue,Br.rotation.y=Math.sin(Ye*.3)*.03+gi*.06*ue,is.material.uniforms.uBruch.value=X,is.material.uniforms.uGrell.value=V,is.material.uniforms.uRest.value=h(-.05,.4,_)*(1-h(3,7,_)),is.visible=_>-.1&&_<8,zi.material.uniforms.uR.value=P*.16,zi.material.uniforms.uA.value=P<5?Math.exp(-P*1.1)*1.4:0,zi.visible=P<5,ze.bandHell.value=1+X*.9;let We=-1,ft=-1,kt=0,mt=0;if(se.forEach((le,ve)=>{let Oe=d((_-le.oben_s)/(le.unten_s+.4-le.oben_s),0,1),$e=h(le.s+1,le.s+2.6,v),st=h(le.oben_s-2.2,le.oben_s-.3,_);le.auf=Oe,le.fern=$e,le.flaeche.uAuf.value=Oe,le.schein.uAn.value=h(.1,1,Oe),le.rahmen.uZeichne.value=st,le.rahmen.uAn.value=1-.8*h(.05,.9,Oe),le.gruppe.visible=st>0&&v<le.s+9,Oe>.985&&$e<.03&&(We=ve),Oe>.3&&$e<.6&&(ft=ve),Oe>.985&&!le.fertig?(le.fertig=!0,$a!==null&&Sn>1e-5&&(le.moment=Ye,ze.uWelle0.value.set(Ve,-le.s,0,Ye),ze.uWelle1.value.set(Ve,-le.s,0,Ye),Rt.ereignis("werk",ve))):Oe<.5&&(le.fertig=!1);let Je=Ye-le.moment,yt=Je<3?Math.exp(-Je*3.2)*(1-Math.exp(-Je*30)):0;le.flaeche.uBlitz.value=yt,le.schein.uAn.value*=1+2.6*yt,le.ring.visible=Je<4.5,le.ring.visible&&(le.ring.material.uniforms.uR.value=Je*.2+.12,le.ring.material.uniforms.uA.value=Math.exp(-Je*1.2)*1.1),kt=Math.max(kt,yt),mt=Math.max(mt,Je<3?Math.exp(-Je*2.6)*(1-Math.exp(-Je*22)):0);let Pt=We===ve?1:0;le.gruppe.rotation.y+=(gi*.09*Pt-le.gruppe.rotation.y)*(1-Math.exp(-c*4)),le.gruppe.rotation.x+=(Ti*.06*Pt-le.gruppe.rotation.x)*(1-Math.exp(-c*4))}),_>ye[0]-9&&!kr.length&&(kr=ed.map(Ou)),We===0&&kr.length){Yo+=c;let le=se[0].flaeche;Yo>4.2?(le.uBild.value=kr[Zo],Zo=(Zo+1)%kr.length,le.uBild2.value=kr[Zo],le.uMisch.value=0,Yo=0):le.uBild2.value!==qo&&(le.uMisch.value=h(3,4.2,Yo))}if(_>ye[1]-12&&tg(),Jn){let le=se[1].auf>.5&&se[1].fern<.6;if(le&&Jn.paused){let Oe=Jn.play();Oe&&Oe.catch&&Oe.catch(function(){})}else!le&&!Jn.paused&&Jn.pause();let ve=se[1].flaeche;ve.uMisch.value+=((Na&&le?1:0)-ve.uMisch.value)*(1-Math.exp(-c*3))}let Bt=Xi>0&&Ye-Xi>=0&&Ye-Xi<2?Math.exp(-(Ye-Xi)*9)*.6:0;As.strength=.5+.22*h(.3,1,Ft)+V*.9+X*.2+kt*.45+Bt*.5,zu.uniforms.uSaum.value=7e-4*h(-.5,.5,_)+X*.012+Math.min(.004,Math.abs(Sn)*.02)*h(-.6,.4,_);let je=ld(v),xt=Ye-Xi,_t=Xi>0&&xt>=0&&xt<3?Math.exp(-xt*2.6)*(1-Math.exp(-xt*22)):0,an=nd(v)+N*1.3+mt*.55+_t*.45,Ot=id(v)+E*.3*je+Math.sin(Ye*.17)*.015*je,Gn=sd(v)-Ti*.5*je+Math.sin(Ye*.23)*.03*je;if(Yi.set(od(v)+Math.sin(Ot)*an,-v+Gn,Math.cos(Ot)*an),Wr.set(ad(v)+E*.42*je,-v-rd(v)-h(J-6,J-1,v)*gl-Ti*.2*je,0),N>.001&&(Yi.x+=Math.sin(P*41)*.05*N,Yi.y+=Math.cos(P*53)*.05*N),_t>.001&&(Yi.x+=Math.sin(xt*37)*.025*_t,Yi.y+=Math.cos(xt*47)*.03*_t),o){let le=se[0],ve=h(rt-.2,rt+1.3,_)*(1-h(le.oben_s-7,le.oben_s-3.2,_))*1.05;Yi.x-=ve,Wr.x-=ve}{let le=(_-fe)/(Ne-fe),ve=h(.15,.85,L(Ft))*(1-h(qe-.04,qe+.17,le));Bs.identity(),ve>.001?(Ja.set(0,-_,0),Bs.slerp(Rg.copy(Td).invert(),ve),Bs.multiply(Cg.setFromEuler(Pg.set(Ti*.05*ve*Ls,gi*.07*ve*Ls,0))),Yi.sub(Ja).applyQuaternion(Bs).add(Ja),Wr.sub(Ja).applyQuaternion(Bs).add(Ja),xh.set(0,1,0).applyQuaternion(Bs)):xh.set(0,1,0)}ot.position.copy(Yi),ot.up.copy(xh),ot.lookAt(Wr),gn.position.copy(Yi),ze.uFokus.value=Yi.distanceTo(Wr);let wn=h(M.zuend-.004,M.zuend+.004,Ft)*(1-h(re-.01,re+.02,Ft));ot.rotateZ(d(Sn*1.4,-.07,.07)*(1-.7*h(1,6,v))*(1-.8*wn)-E*.055*je);let Ke=Vr+d(Math.abs(Sn)*70,0,7)+N*6+mt*3.5+_t*2.5;Math.abs(ot.fov-Ke)>.01&&(ot.fov+=(Ke-ot.fov)*(1-Math.exp(-c*6)),ot.updateProjectionMatrix()),ot.updateMatrixWorld(),Tg(c,Ft,_),Ag(c,_);for(let le=0;le<Xr.length;le++){let ve=Xr[le];ve.wo&&ve.zeige(ve.wo())}if(Yu.forEach((le,ve)=>{let Oe=se[ve],$e=ft===ve;if($e){Oe.gruppe.updateMatrixWorld();let st=1e9,Je=1e9,yt=-1e9,Pt=-1e9;for(let jt=0;jt<4;jt++){vh.set((jt%2?.5:-.5)*Oe.b,(jt<2?.5:-.5)*Oe.h,0).applyMatrix4(Oe.gruppe.matrixWorld).project(ot);let si=(vh.x*.5+.5)*innerWidth,zn=(-vh.y*.5+.5)*innerHeight;st=Math.min(st,si),Je=Math.min(Je,zn),yt=Math.max(yt,si),Pt=Math.max(Pt,zn)}le.style.left=st+"px",le.style.top=Je+"px",le.style.width=yt-st+"px",le.style.height=Pt-Je+"px"}le.hidden===$e&&(le.hidden=!$e,!$e&&as&&as.classList.remove("lw-tauchen"))}),Oa){let le=performance.now(),ve=le-dd,Oe=!Xu&&Ft<.02,$e=le<qu&&ve>250,st=ar>.5&&Ft<.16,Je=(Oe||$e||ve>(st?900:1800)&&Ft<Ko-.04)&&!mi&&Ft<Ko-.005;if(Oa.classList.toggle("lw-an",Je),Oa.classList.toggle("lw-gross",Oe||$e||st&&ve>2600),Wu){let yt=Oe?"Nach unten scrollen":ft>=0?o?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Wu.textContent!==yt&&(Wu.textContent=yt)}}if(Ft<Ko-.01&&(Vi*=Math.exp(-c*.8)),Rt.stille(Vi),Rt.takt(c,Ft,Sn,_>=0,h(.86,Ko+.02,Ft)),Da.visible&&(jf.forEach(le=>{le.userData.s=le.visible,le.visible=!1}),$n.setRenderTarget(Du),$n.clear(),$n.render(sn,ot),$n.setRenderTarget(null),jf.forEach(le=>{le.visible=le.userData.s})),Hr.render(c),ph&&(ph=!1,i.classList.add("lw-bereit")),Ka+=c,xl++,Ka>2.5){let le=xl/Ka;Ka=0,xl=0,le<30&&_l<2&&(_l++,_l===1?($n.setPixelRatio(1),Qu()):As.enabled=!1,i.setAttribute("data-lw-stufe",_l))}}n.has("p")&&(Hi=d(parseFloat(n.get("p"))||0,0,1),Ps=Hi);let yh=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Ig={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2"};if(yh&&Hi===null){let c=wi.find(v=>v.ort===yh[1])||wi.find(v=>v.ort===Ig[yh[1]]);c&&c.von>0&&(Jo((c.von+c.bis)/2,!0),tl(),Xu=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Ft,ort:ud(Math.max(0,Ft)),tau:Hu(Math.max(0,Ft)),front:ze.uFront.value,leicht:o,abstand:ku,ton:Rt.zustand(),pegel:Rt.pegel(),tonAn:Rt.laeuft(),leiser:Rt.leiser(),neigung:gi+za,sEin:pt,funke:[hn.x,hn.y,hn.z],punktOk:gg}},wolke:function(){return ge.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Vn.map(c=>[+ge[c].vz.toFixed(2),+(ge[c].g-ge[c].reise).toFixed(3),+ge[c].t.toFixed(2),Math.round(ge[c].sx),Math.round(ge[c].sy),ge[c].zeigen?1:0,+ge[c].lbl.toFixed(2),+(ge[c].nah||0).toFixed(2),(ge[c].spruch||"").replace(/<[^>]+>/g,"")])},wolkeStand:function(){return{g:(Ba(Math.max(0,Ft))-fe)/(Ne-fe),geburt:L(Math.max(0,Ft)),wunschLetzt:Fs,wunschAb:nh,zeit:Ye,roh:ka(Math.max(0,Ft)),dehnF:Gi.f,dreh:or}},roh:function(c){return ka(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,kommt:0,ok:0,tempo:+or.toFixed(2)};return Vn.forEach(v=>{let _=ge[v];if(_.zeigen){c.zeigen++;return}if(_.t>0){c.fliegt++;return}if(_.sperre>Ye){c.sperre++;return}if(!(_.g-_.reise-Id>.035)){c.baldLos++;return}if(!ah(_,!0)){c.platz++;return}if(!((_.dvz||0)>.03&&_.vz<.95&&Math.abs(_.sy-Zi)>60)){c.kommt++;return}c.ok++}),c},zuendung:function(){return{kEng:+rn.toFixed(3),koll:+Hn.toFixed(3),rIn:+os.toFixed(3),rAus:+ol.toFixed(3),gelandet:ll,scheibe:Ie.visible,deps:Ge.length,licht:Array.from(xe.filter((c,v)=>v%16===0)),front:+ze.uFront.value.toFixed(3),sZuend:me,zuendZeit:Xi,jet:ts.visible,funke:[ii.visible,+ii.material.uniforms.uStark.value.toFixed(3),+ii.scale.x.toFixed(4)],kometen:Dt.map(c=>[+c.u.toFixed(3),+c.da.toFixed(3),c.kopf.toArray().map(v=>+v.toFixed(2)),c.ein?1:0]),uKom:ts.material.uniforms.uKom.value.map(c=>c.toArray().map(v=>+v.toFixed(2)))}},szene:sn,oeffne:pd,zu:Qo,klang:Rt,schild:il,schilder:Xr,kamera:ot,zeiger:function(c,v){sr=c,rr=v,Is=!0,md+=.05},setze:function(c,v){if(c===null){Hi=null,tl();return}Hi=d(+c||0,0,1),Ps=Hi,v&&(Ft=Hi,jo=Hi)}},requestAnimationFrame(_h)})();
