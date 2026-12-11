/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var xg=0,Ip=1,_g=2;var Lp=1,yg=2,_r=3,lr=0,Ki=1,Ui=2,cr=0,Ka=1,Aa=2,Dp=3,Up=4,Eh=5,Ma=100,Mg=101,bg=102,Sg=103,wg=104,Eg=200,Th=201,Tg=202,Ag=203,Xu=204,Ko=205,Rg=206,Cg=207,Pg=208,Ig=209,Lg=210,Dg=211,Ug=212,Fg=213,Ng=214,Ah=0,Rh=1,Ch=2,$a=3,Ph=4,Ih=5,Lh=6,Dh=7,Fp=0,Bg=1,Og=2,qr=0,Uh=1,Fh=2,Nh=3,Bh=4,zg=5,Oh=6,sl=7;var Np=300,ro=301,ao=302,zh=303,kh=304,bc=306,Zu=1e3,ya=1001,Yu=1002,as=1003,kg=1004;var Sc=1005;var Bs=1006,Hh=1007;var Ra=1008;var yr=1009,Bp=1010,Op=1011,rl=1012,Vh=1013,Ca=1014,$s=1015,os=1016,Gh=1017,Wh=1018,oo=1020,zp=35902,kp=1021,Hp=1022,Rs=1023,Vp=1024,Gp=1025,Ya=1026,Ja=1027,Wp=1028,qh=1029,qp=1030,Xh=1031;var Zh=1033,wc=33776,Ec=33777,Tc=33778,Ac=33779,Yh=35840,Kh=35841,$h=35842,Jh=35843,Qh=36196,jh=37492,ef=37496,tf=37808,nf=37809,sf=37810,rf=37811,af=37812,of=37813,lf=37814,cf=37815,uf=37816,hf=37817,ff=37818,df=37819,pf=37820,mf=37821,Rc=36492,gf=36494,vf=36495,Xp=36283,xf=36284,_f=36285,yf=36286;var $l=2300,Ku=2301,qu=2302,_p=2400,yp=2401,Mp=2402;var Hg=3200,Vg=3201;var Gg=0,Wg=1,Xr="",Ti="srgb",Qa="srgb-linear",Jl="linear",Zn="srgb";var Za=7680;var bp=519,qg=512,Xg=513,Zg=514,Zp=515,Yg=516,Kg=517,$g=518,Jg=519,Sp=35044,Js=35048;var Yp="300 es",vr=2e3,Ql=2001,Vr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},is=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zd=Math.PI/180,$u=180/Math.PI;function al(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(is[i&255]+is[i>>8&255]+is[i>>16&255]+is[i>>24&255]+"-"+is[e&255]+is[e>>8&255]+"-"+is[e>>16&15|64]+is[e>>24&255]+"-"+is[t&63|128]+is[t>>8&255]+"-"+is[t>>16&255]+is[t>>24&255]+is[n&255]+is[n>>8&255]+is[n>>16&255]+is[n>>24&255]).toLowerCase()}function Pn(i,e,t){return Math.max(e,Math.min(t,i))}function xx(i,e){return(i%e+e)%e}function Yd(i,e,t){return(1-t)*i+t*e}function Vl(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Es(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class i{constructor(e,t,n,s,r,a,o,u,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,c)}set(e,t,n,s,r,a,o,u,c){let m=this.elements;return m[0]=e,m[1]=s,m[2]=o,m[3]=t,m[4]=r,m[5]=u,m[6]=n,m[7]=a,m[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],u=n[6],c=n[1],m=n[4],g=n[7],_=n[2],v=n[5],x=n[8],A=s[0],w=s[3],y=s[6],Z=s[1],B=s[4],D=s[7],re=s[2],Y=s[5],ee=s[8];return r[0]=a*A+o*Z+u*re,r[3]=a*w+o*B+u*Y,r[6]=a*y+o*D+u*ee,r[1]=c*A+m*Z+g*re,r[4]=c*w+m*B+g*Y,r[7]=c*y+m*D+g*ee,r[2]=_*A+v*Z+x*re,r[5]=_*w+v*B+x*Y,r[8]=_*y+v*D+x*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],c=e[7],m=e[8];return t*a*m-t*o*c-n*r*m+n*o*u+s*r*c-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],c=e[7],m=e[8],g=m*a-o*c,_=o*u-m*r,v=c*r-a*u,x=t*g+n*_+s*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/x;return e[0]=g*A,e[1]=(s*c-m*n)*A,e[2]=(o*n-s*a)*A,e[3]=_*A,e[4]=(m*t-s*u)*A,e[5]=(s*r-o*t)*A,e[6]=v*A,e[7]=(n*u-c*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let u=Math.cos(r),c=Math.sin(r);return this.set(n*u,n*c,-n*(u*a+c*o)+a+e,-s*c,s*u,-s*(-c*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kd.makeScale(e,t)),this}rotate(e){return this.premultiply(Kd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kd=new vn;function Kp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qg(){let i=$o("canvas");return i.style.display="block",i}var V0={};function lo(i){i in V0||(V0[i]=!0,console.warn(i))}function jg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ev(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tv(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var G0=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W0=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _x(){let i={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zn&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zn&&(s.r=Zo(s.r),s.g=Zo(s.g),s.b=Zo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xr?Jl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qa]:{primaries:e,whitePoint:n,transfer:Jl,toXYZ:G0,fromXYZ:W0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:e,whitePoint:n,transfer:Zn,toXYZ:G0,fromXYZ:W0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),i}var Dn=_x();function Hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Uo,Ju=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Uo===void 0&&(Uo=$o("canvas")),Uo.width=e.width,Uo.height=e.height;let n=Uo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Uo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hr(t[n]/255)*255):t[n]=Hr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yx=0,jl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=al(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($d(s[a].image)):r.push($d(s[a]))}else r=$d(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $d(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ju.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mx=0,Yi=class i extends Vr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ya,s=ya,r=Bs,a=Ra,o=Rs,u=yr,c=i.DEFAULT_ANISOTROPY,m=Xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=al(),this.name="",this.source=new jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zu:e.x=e.x-Math.floor(e.x);break;case ya:e.x=e.x<0?0:1;break;case Yu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zu:e.y=e.y-Math.floor(e.y);break;case ya:e.y=e.y<0?0:1;break;case Yu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yi.DEFAULT_IMAGE=null;Yi.DEFAULT_MAPPING=Np;Yi.DEFAULT_ANISOTROPY=1;var $n=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,c=u[0],m=u[4],g=u[8],_=u[1],v=u[5],x=u[9],A=u[2],w=u[6],y=u[10];if(Math.abs(m-_)<.01&&Math.abs(g-A)<.01&&Math.abs(x-w)<.01){if(Math.abs(m+_)<.1&&Math.abs(g+A)<.1&&Math.abs(x+w)<.1&&Math.abs(c+v+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(c+1)/2,D=(v+1)/2,re=(y+1)/2,Y=(m+_)/4,ee=(g+A)/4,ce=(x+w)/4;return B>D&&B>re?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=Y/n,r=ee/n):D>re?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=Y/s,r=ce/s):re<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(re),n=ee/r,s=ce/r),this.set(n,s,r,t),this}let Z=Math.sqrt((w-x)*(w-x)+(g-A)*(g-A)+(_-m)*(_-m));return Math.abs(Z)<.001&&(Z=1),this.x=(w-x)/Z,this.y=(g-A)/Z,this.z=(_-m)/Z,this.w=Math.acos((c+v+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this.z=Pn(this.z,e.z,t.z),this.w=Pn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this.z=Pn(this.z,e,t),this.w=Pn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qu=class extends Vr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $n(0,0,e,t),this.scissorTest=!1,this.viewport=new $n(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Yi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new jl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ec=class extends Yi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=as,this.minFilter=as,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ju=class extends Yi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=as,this.minFilter=as,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let u=n[s+0],c=n[s+1],m=n[s+2],g=n[s+3],_=r[a+0],v=r[a+1],x=r[a+2],A=r[a+3];if(o===0){e[t+0]=u,e[t+1]=c,e[t+2]=m,e[t+3]=g;return}if(o===1){e[t+0]=_,e[t+1]=v,e[t+2]=x,e[t+3]=A;return}if(g!==A||u!==_||c!==v||m!==x){let w=1-o,y=u*_+c*v+m*x+g*A,Z=y>=0?1:-1,B=1-y*y;if(B>Number.EPSILON){let re=Math.sqrt(B),Y=Math.atan2(re,y*Z);w=Math.sin(w*Y)/re,o=Math.sin(o*Y)/re}let D=o*Z;if(u=u*w+_*D,c=c*w+v*D,m=m*w+x*D,g=g*w+A*D,w===1-o){let re=1/Math.sqrt(u*u+c*c+m*m+g*g);u*=re,c*=re,m*=re,g*=re}}e[t]=u,e[t+1]=c,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],u=n[s+1],c=n[s+2],m=n[s+3],g=r[a],_=r[a+1],v=r[a+2],x=r[a+3];return e[t]=o*x+m*g+u*v-c*_,e[t+1]=u*x+m*_+c*g-o*v,e[t+2]=c*x+m*v+o*_-u*g,e[t+3]=m*x-o*g-u*_-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,u=Math.sin,c=o(n/2),m=o(s/2),g=o(r/2),_=u(n/2),v=u(s/2),x=u(r/2);switch(a){case"XYZ":this._x=_*m*g+c*v*x,this._y=c*v*g-_*m*x,this._z=c*m*x+_*v*g,this._w=c*m*g-_*v*x;break;case"YXZ":this._x=_*m*g+c*v*x,this._y=c*v*g-_*m*x,this._z=c*m*x-_*v*g,this._w=c*m*g+_*v*x;break;case"ZXY":this._x=_*m*g-c*v*x,this._y=c*v*g+_*m*x,this._z=c*m*x+_*v*g,this._w=c*m*g-_*v*x;break;case"ZYX":this._x=_*m*g-c*v*x,this._y=c*v*g+_*m*x,this._z=c*m*x-_*v*g,this._w=c*m*g+_*v*x;break;case"YZX":this._x=_*m*g+c*v*x,this._y=c*v*g+_*m*x,this._z=c*m*x-_*v*g,this._w=c*m*g-_*v*x;break;case"XZY":this._x=_*m*g-c*v*x,this._y=c*v*g-_*m*x,this._z=c*m*x+_*v*g,this._w=c*m*g+_*v*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],u=t[9],c=t[2],m=t[6],g=t[10],_=n+o+g;if(_>0){let v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(m-u)*v,this._y=(r-c)*v,this._z=(a-s)*v}else if(n>o&&n>g){let v=2*Math.sqrt(1+n-o-g);this._w=(m-u)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+c)/v}else if(o>g){let v=2*Math.sqrt(1+o-n-g);this._w=(r-c)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(u+m)/v}else{let v=2*Math.sqrt(1+g-n-o);this._w=(a-s)/v,this._x=(r+c)/v,this._y=(u+m)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,u=t._y,c=t._z,m=t._w;return this._x=n*m+a*o+s*c-r*u,this._y=s*m+a*u+r*o-n*c,this._z=r*m+a*c+n*u-s*o,this._w=a*m-n*o-s*u-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let u=1-o*o;if(u<=Number.EPSILON){let v=1-t;return this._w=v*a+t*this._w,this._x=v*n+t*this._x,this._y=v*s+t*this._y,this._z=v*r+t*this._z,this.normalize(),this}let c=Math.sqrt(u),m=Math.atan2(c,o),g=Math.sin((1-t)*m)/c,_=Math.sin(t*m)/c;return this._w=a*g+this._w*_,this._x=n*g+this._x*_,this._y=s*g+this._y*_,this._z=r*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ie=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(q0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(q0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,u=e.w,c=2*(a*s-o*n),m=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+u*c+a*g-o*m,this.y=n+u*m+o*c-r*g,this.z=s+u*g+r*m-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this.z=Pn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this.z=Pn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,u=t.z;return this.x=s*u-r*o,this.y=r*a-n*u,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jd.copy(this).projectOnVector(e),this.sub(Jd)}reflect(e){return this.sub(Jd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jd=new ie,q0=new Ri,ba=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rr):rr.fromBufferAttribute(r,a),rr.applyMatrix4(e.matrixWorld),this.expandByPoint(rr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yu.copy(n.boundingBox)),yu.applyMatrix4(e.matrixWorld),this.union(yu)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rr),rr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gl),Mu.subVectors(this.max,Gl),Fo.subVectors(e.a,Gl),No.subVectors(e.b,Gl),Bo.subVectors(e.c,Gl),da.subVectors(No,Fo),pa.subVectors(Bo,No),Ga.subVectors(Fo,Bo);let t=[0,-da.z,da.y,0,-pa.z,pa.y,0,-Ga.z,Ga.y,da.z,0,-da.x,pa.z,0,-pa.x,Ga.z,0,-Ga.x,-da.y,da.x,0,-pa.y,pa.x,0,-Ga.y,Ga.x,0];return!Qd(t,Fo,No,Bo,Mu)||(t=[1,0,0,0,1,0,0,0,1],!Qd(t,Fo,No,Bo,Mu))?!1:(bu.crossVectors(da,pa),t=[bu.x,bu.y,bu.z],Qd(t,Fo,No,Bo,Mu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Nr=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],rr=new ie,yu=new ba,Fo=new ie,No=new ie,Bo=new ie,da=new ie,pa=new ie,Ga=new ie,Gl=new ie,Mu=new ie,bu=new ie,Wa=new ie;function Qd(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wa.fromArray(i,r);let o=s.x*Math.abs(Wa.x)+s.y*Math.abs(Wa.y)+s.z*Math.abs(Wa.z),u=e.dot(Wa),c=t.dot(Wa),m=n.dot(Wa);if(Math.max(-Math.max(u,c,m),Math.min(u,c,m))>o)return!1}return!0}var bx=new ba,Wl=new ie,jd=new ie,Sa=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wl.subVectors(e,this.center);let t=Wl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wl.copy(e.center).add(jd)),this.expandByPoint(Wl.copy(e.center).sub(jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Br=new ie,ep=new ie,Su=new ie,ma=new ie,tp=new ie,wu=new ie,np=new ie,ja=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Br.copy(this.origin).addScaledVector(this.direction,t),Br.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ep.copy(e).add(t).multiplyScalar(.5),Su.copy(t).sub(e).normalize(),ma.copy(this.origin).sub(ep);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Su),o=ma.dot(this.direction),u=-ma.dot(Su),c=ma.lengthSq(),m=Math.abs(1-a*a),g,_,v,x;if(m>0)if(g=a*u-o,_=a*o-u,x=r*m,g>=0)if(_>=-x)if(_<=x){let A=1/m;g*=A,_*=A,v=g*(g+a*_+2*o)+_*(a*g+_+2*u)+c}else _=r,g=Math.max(0,-(a*_+o)),v=-g*g+_*(_+2*u)+c;else _=-r,g=Math.max(0,-(a*_+o)),v=-g*g+_*(_+2*u)+c;else _<=-x?(g=Math.max(0,-(-a*r+o)),_=g>0?-r:Math.min(Math.max(-r,-u),r),v=-g*g+_*(_+2*u)+c):_<=x?(g=0,_=Math.min(Math.max(-r,-u),r),v=_*(_+2*u)+c):(g=Math.max(0,-(a*r+o)),_=g>0?r:Math.min(Math.max(-r,-u),r),v=-g*g+_*(_+2*u)+c);else _=a>0?-r:r,g=Math.max(0,-(a*_+o)),v=-g*g+_*(_+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(ep).addScaledVector(Su,_),v}intersectSphere(e,t){Br.subVectors(e.center,this.origin);let n=Br.dot(this.direction),s=Br.dot(Br)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,u,c=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,_=this.origin;return c>=0?(n=(e.min.x-_.x)*c,s=(e.max.x-_.x)*c):(n=(e.max.x-_.x)*c,s=(e.min.x-_.x)*c),m>=0?(r=(e.min.y-_.y)*m,a=(e.max.y-_.y)*m):(r=(e.max.y-_.y)*m,a=(e.min.y-_.y)*m),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-_.z)*g,u=(e.max.z-_.z)*g):(o=(e.max.z-_.z)*g,u=(e.min.z-_.z)*g),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Br)!==null}intersectTriangle(e,t,n,s,r){tp.subVectors(t,e),wu.subVectors(n,e),np.crossVectors(tp,wu);let a=this.direction.dot(np),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ma.subVectors(this.origin,e);let u=o*this.direction.dot(wu.crossVectors(ma,wu));if(u<0)return null;let c=o*this.direction.dot(tp.cross(ma));if(c<0||u+c>a)return null;let m=-o*ma.dot(np);return m<0?null:this.at(m/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class i{constructor(e,t,n,s,r,a,o,u,c,m,g,_,v,x,A,w){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,c,m,g,_,v,x,A,w)}set(e,t,n,s,r,a,o,u,c,m,g,_,v,x,A,w){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=u,y[2]=c,y[6]=m,y[10]=g,y[14]=_,y[3]=v,y[7]=x,y[11]=A,y[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Oo.setFromMatrixColumn(e,0).length(),r=1/Oo.setFromMatrixColumn(e,1).length(),a=1/Oo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(s),c=Math.sin(s),m=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let _=a*m,v=a*g,x=o*m,A=o*g;t[0]=u*m,t[4]=-u*g,t[8]=c,t[1]=v+x*c,t[5]=_-A*c,t[9]=-o*u,t[2]=A-_*c,t[6]=x+v*c,t[10]=a*u}else if(e.order==="YXZ"){let _=u*m,v=u*g,x=c*m,A=c*g;t[0]=_+A*o,t[4]=x*o-v,t[8]=a*c,t[1]=a*g,t[5]=a*m,t[9]=-o,t[2]=v*o-x,t[6]=A+_*o,t[10]=a*u}else if(e.order==="ZXY"){let _=u*m,v=u*g,x=c*m,A=c*g;t[0]=_-A*o,t[4]=-a*g,t[8]=x+v*o,t[1]=v+x*o,t[5]=a*m,t[9]=A-_*o,t[2]=-a*c,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let _=a*m,v=a*g,x=o*m,A=o*g;t[0]=u*m,t[4]=x*c-v,t[8]=_*c+A,t[1]=u*g,t[5]=A*c+_,t[9]=v*c-x,t[2]=-c,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let _=a*u,v=a*c,x=o*u,A=o*c;t[0]=u*m,t[4]=A-_*g,t[8]=x*g+v,t[1]=g,t[5]=a*m,t[9]=-o*m,t[2]=-c*m,t[6]=v*g+x,t[10]=_-A*g}else if(e.order==="XZY"){let _=a*u,v=a*c,x=o*u,A=o*c;t[0]=u*m,t[4]=-g,t[8]=c*m,t[1]=_*g+A,t[5]=a*m,t[9]=v*g-x,t[2]=x*g-v,t[6]=o*m,t[10]=A*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sx,e,wx)}lookAt(e,t,n){let s=this.elements;return Fs.subVectors(e,t),Fs.lengthSq()===0&&(Fs.z=1),Fs.normalize(),ga.crossVectors(n,Fs),ga.lengthSq()===0&&(Math.abs(n.z)===1?Fs.x+=1e-4:Fs.z+=1e-4,Fs.normalize(),ga.crossVectors(n,Fs)),ga.normalize(),Eu.crossVectors(Fs,ga),s[0]=ga.x,s[4]=Eu.x,s[8]=Fs.x,s[1]=ga.y,s[5]=Eu.y,s[9]=Fs.y,s[2]=ga.z,s[6]=Eu.z,s[10]=Fs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],u=n[8],c=n[12],m=n[1],g=n[5],_=n[9],v=n[13],x=n[2],A=n[6],w=n[10],y=n[14],Z=n[3],B=n[7],D=n[11],re=n[15],Y=s[0],ee=s[4],ce=s[8],O=s[12],I=s[1],K=s[5],X=s[9],_e=s[13],be=s[2],ze=s[6],Me=s[10],Se=s[14],we=s[3],Xe=s[7],dt=s[11],It=s[15];return r[0]=a*Y+o*I+u*be+c*we,r[4]=a*ee+o*K+u*ze+c*Xe,r[8]=a*ce+o*X+u*Me+c*dt,r[12]=a*O+o*_e+u*Se+c*It,r[1]=m*Y+g*I+_*be+v*we,r[5]=m*ee+g*K+_*ze+v*Xe,r[9]=m*ce+g*X+_*Me+v*dt,r[13]=m*O+g*_e+_*Se+v*It,r[2]=x*Y+A*I+w*be+y*we,r[6]=x*ee+A*K+w*ze+y*Xe,r[10]=x*ce+A*X+w*Me+y*dt,r[14]=x*O+A*_e+w*Se+y*It,r[3]=Z*Y+B*I+D*be+re*we,r[7]=Z*ee+B*K+D*ze+re*Xe,r[11]=Z*ce+B*X+D*Me+re*dt,r[15]=Z*O+B*_e+D*Se+re*It,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],u=e[9],c=e[13],m=e[2],g=e[6],_=e[10],v=e[14],x=e[3],A=e[7],w=e[11],y=e[15];return x*(+r*u*g-s*c*g-r*o*_+n*c*_+s*o*v-n*u*v)+A*(+t*u*v-t*c*_+r*a*_-s*a*v+s*c*m-r*u*m)+w*(+t*c*g-t*o*v-r*a*g+n*a*v+r*o*m-n*c*m)+y*(-s*o*m-t*u*g+t*o*_+s*a*g-n*a*_+n*u*m)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],c=e[7],m=e[8],g=e[9],_=e[10],v=e[11],x=e[12],A=e[13],w=e[14],y=e[15],Z=g*w*c-A*_*c+A*u*v-o*w*v-g*u*y+o*_*y,B=x*_*c-m*w*c-x*u*v+a*w*v+m*u*y-a*_*y,D=m*A*c-x*g*c+x*o*v-a*A*v-m*o*y+a*g*y,re=x*g*u-m*A*u-x*o*_+a*A*_+m*o*w-a*g*w,Y=t*Z+n*B+s*D+r*re;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/Y;return e[0]=Z*ee,e[1]=(A*_*r-g*w*r-A*s*v+n*w*v+g*s*y-n*_*y)*ee,e[2]=(o*w*r-A*u*r+A*s*c-n*w*c-o*s*y+n*u*y)*ee,e[3]=(g*u*r-o*_*r-g*s*c+n*_*c+o*s*v-n*u*v)*ee,e[4]=B*ee,e[5]=(m*w*r-x*_*r+x*s*v-t*w*v-m*s*y+t*_*y)*ee,e[6]=(x*u*r-a*w*r-x*s*c+t*w*c+a*s*y-t*u*y)*ee,e[7]=(a*_*r-m*u*r+m*s*c-t*_*c-a*s*v+t*u*v)*ee,e[8]=D*ee,e[9]=(x*g*r-m*A*r-x*n*v+t*A*v+m*n*y-t*g*y)*ee,e[10]=(a*A*r-x*o*r+x*n*c-t*A*c-a*n*y+t*o*y)*ee,e[11]=(m*o*r-a*g*r-m*n*c+t*g*c+a*n*v-t*o*v)*ee,e[12]=re*ee,e[13]=(m*A*s-x*g*s+x*n*_-t*A*_-m*n*w+t*g*w)*ee,e[14]=(x*o*s-a*A*s-x*n*u+t*A*u+a*n*w-t*o*w)*ee,e[15]=(a*g*s-m*o*s+m*n*u-t*g*u-a*n*_+t*o*_)*ee,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,u=e.z,c=r*a,m=r*o;return this.set(c*a+n,c*o-s*u,c*u+s*o,0,c*o+s*u,m*o+n,m*u-s*a,0,c*u-s*o,m*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,u=t._w,c=r+r,m=a+a,g=o+o,_=r*c,v=r*m,x=r*g,A=a*m,w=a*g,y=o*g,Z=u*c,B=u*m,D=u*g,re=n.x,Y=n.y,ee=n.z;return s[0]=(1-(A+y))*re,s[1]=(v+D)*re,s[2]=(x-B)*re,s[3]=0,s[4]=(v-D)*Y,s[5]=(1-(_+y))*Y,s[6]=(w+Z)*Y,s[7]=0,s[8]=(x+B)*ee,s[9]=(w-Z)*ee,s[10]=(1-(_+A))*ee,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Oo.set(s[0],s[1],s[2]).length(),a=Oo.set(s[4],s[5],s[6]).length(),o=Oo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ar.copy(this);let c=1/r,m=1/a,g=1/o;return ar.elements[0]*=c,ar.elements[1]*=c,ar.elements[2]*=c,ar.elements[4]*=m,ar.elements[5]*=m,ar.elements[6]*=m,ar.elements[8]*=g,ar.elements[9]*=g,ar.elements[10]*=g,t.setFromRotationMatrix(ar),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=vr){let u=this.elements,c=2*r/(t-e),m=2*r/(n-s),g=(t+e)/(t-e),_=(n+s)/(n-s),v,x;if(o===vr)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ql)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=m,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vr){let u=this.elements,c=1/(t-e),m=1/(n-s),g=1/(a-r),_=(t+e)*c,v=(n+s)*m,x,A;if(o===vr)x=(a+r)*g,A=-2*g;else if(o===Ql)x=r*g,A=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=2*c,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*m,u[9]=0,u[13]=-v,u[2]=0,u[6]=0,u[10]=A,u[14]=-x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Oo=new ie,ar=new li,Sx=new ie(0,0,0),wx=new ie(1,1,1),ga=new ie,Eu=new ie,Fs=new ie,X0=new li,Z0=new Ri,Ys=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],u=s[1],c=s[5],m=s[9],g=s[2],_=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-m,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(_,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Pn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-m,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return X0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(X0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ys.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ex=0,Y0=new ie,zo=new Ri,Or=new li,Tu=new ie,ql=new ie,Tx=new ie,Ax=new Ri,K0=new ie(1,0,0),$0=new ie(0,1,0),J0=new ie(0,0,1),Q0={type:"added"},Rx={type:"removed"},ko={type:"childadded",child:null},ip={type:"childremoved",child:null},Ts=class i extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=al(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ie,t=new Ys,n=new Ri,s=new ie(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new li},normalMatrix:{value:new vn}}),this.matrix=new li,this.matrixWorld=new li,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zo.setFromAxisAngle(e,t),this.quaternion.multiply(zo),this}rotateOnWorldAxis(e,t){return zo.setFromAxisAngle(e,t),this.quaternion.premultiply(zo),this}rotateX(e){return this.rotateOnAxis(K0,e)}rotateY(e){return this.rotateOnAxis($0,e)}rotateZ(e){return this.rotateOnAxis(J0,e)}translateOnAxis(e,t){return Y0.copy(e).applyQuaternion(this.quaternion),this.position.add(Y0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(K0,e)}translateY(e){return this.translateOnAxis($0,e)}translateZ(e){return this.translateOnAxis(J0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tu.copy(e):Tu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ql.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(ql,Tu,this.up):Or.lookAt(Tu,ql,this.up),this.quaternion.setFromRotationMatrix(Or),s&&(Or.extractRotation(s.matrixWorld),zo.setFromRotationMatrix(Or),this.quaternion.premultiply(zo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Q0),ko.child=e,this.dispatchEvent(ko),ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rx),ip.child=e,this.dispatchEvent(ip),ip.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Or.multiply(e.parent.matrixWorld)),e.applyMatrix4(Or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Q0),ko.child=e,this.dispatchEvent(ko),ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ql,e,Tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ql,Ax,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let c=0,m=u.length;c<m;c++){let g=u[c];r(e.shapes,g)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(r(e.materials,this.material[u]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];s.animations.push(r(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),c=a(e.textures),m=a(e.images),g=a(e.shapes),_=a(e.skeletons),v=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),m.length>0&&(n.images=m),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let u=[];for(let c in o){let m=o[c];delete m.metadata,u.push(m)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ts.DEFAULT_UP=new ie(0,1,0);Ts.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ts.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var or=new ie,zr=new ie,sp=new ie,kr=new ie,Ho=new ie,Vo=new ie,j0=new ie,rp=new ie,ap=new ie,op=new ie,lp=new $n,cp=new $n,up=new $n,_a=class i{constructor(e=new ie,t=new ie,n=new ie){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),or.subVectors(e,t),s.cross(or);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){or.subVectors(s,t),zr.subVectors(n,t),sp.subVectors(e,t);let a=or.dot(or),o=or.dot(zr),u=or.dot(sp),c=zr.dot(zr),m=zr.dot(sp),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let _=1/g,v=(c*u-o*m)*_,x=(a*m-o*u)*_;return r.set(1-v-x,x,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kr)===null?!1:kr.x>=0&&kr.y>=0&&kr.x+kr.y<=1}static getInterpolation(e,t,n,s,r,a,o,u){return this.getBarycoord(e,t,n,s,kr)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,kr.x),u.addScaledVector(a,kr.y),u.addScaledVector(o,kr.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return lp.setScalar(0),cp.setScalar(0),up.setScalar(0),lp.fromBufferAttribute(e,t),cp.fromBufferAttribute(e,n),up.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lp,r.x),a.addScaledVector(cp,r.y),a.addScaledVector(up,r.z),a}static isFrontFacing(e,t,n,s){return or.subVectors(n,t),zr.subVectors(e,t),or.cross(zr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return or.subVectors(this.c,this.b),zr.subVectors(this.a,this.b),or.cross(zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ho.subVectors(s,n),Vo.subVectors(r,n),rp.subVectors(e,n);let u=Ho.dot(rp),c=Vo.dot(rp);if(u<=0&&c<=0)return t.copy(n);ap.subVectors(e,s);let m=Ho.dot(ap),g=Vo.dot(ap);if(m>=0&&g<=m)return t.copy(s);let _=u*g-m*c;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(n).addScaledVector(Ho,a);op.subVectors(e,r);let v=Ho.dot(op),x=Vo.dot(op);if(x>=0&&v<=x)return t.copy(r);let A=v*c-u*x;if(A<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Vo,o);let w=m*x-v*g;if(w<=0&&g-m>=0&&v-x>=0)return j0.subVectors(r,s),o=(g-m)/(g-m+(v-x)),t.copy(s).addScaledVector(j0,o);let y=1/(w+A+_);return a=A*y,o=_*y,t.copy(n).addScaledVector(Ho,a).addScaledVector(Vo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},va={h:0,s:0,l:0},Au={h:0,s:0,l:0};function hp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var hn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Dn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Dn.workingColorSpace){if(e=xx(e,1),t=Pn(t,0,1),n=Pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hp(a,r,e+1/3),this.g=hp(a,r,e),this.b=hp(a,r,e-1/3)}return Dn.toWorkingColorSpace(this,s),this}setStyle(e,t=Ti){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ti){let n=nv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}copyLinearToSRGB(e){return this.r=Zo(e.r),this.g=Zo(e.g),this.b=Zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return Dn.fromWorkingColorSpace(ss.copy(this),e),Math.round(Pn(ss.r*255,0,255))*65536+Math.round(Pn(ss.g*255,0,255))*256+Math.round(Pn(ss.b*255,0,255))}getHexString(e=Ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dn.workingColorSpace){Dn.fromWorkingColorSpace(ss.copy(this),t);let n=ss.r,s=ss.g,r=ss.b,a=Math.max(n,s,r),o=Math.min(n,s,r),u,c,m=(o+a)/2;if(o===a)u=0,c=0;else{let g=a-o;switch(c=m<=.5?g/(a+o):g/(2-a-o),a){case n:u=(s-r)/g+(s<r?6:0);break;case s:u=(r-n)/g+2;break;case r:u=(n-s)/g+4;break}u/=6}return e.h=u,e.s=c,e.l=m,e}getRGB(e,t=Dn.workingColorSpace){return Dn.fromWorkingColorSpace(ss.copy(this),t),e.r=ss.r,e.g=ss.g,e.b=ss.b,e}getStyle(e=Ti){Dn.fromWorkingColorSpace(ss.copy(this),e);let t=ss.r,n=ss.g,s=ss.b;return e!==Ti?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(va),this.setHSL(va.h+e,va.s+t,va.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(va),e.getHSL(Au);let n=Yd(va.h,Au.h,t),s=Yd(va.s,Au.s,t),r=Yd(va.l,Au.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ss=new hn;hn.NAMES=nv;var Cx=0,Gr=class extends Vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=al(),this.name="",this.type="Material",this.blending=Ka,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xu,this.blendDst=Ko,this.blendEquation=Ma,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new hn(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ka&&(n.blending=this.blending),this.side!==lr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xu&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==Ma&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$a&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Za&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Za&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Za&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let u=r[o];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},eo=class extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new hn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ys,this.combine=Fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ei=new ie,Ru=new Je,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sp,this.updateRanges=[],this.gpuType=$s,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ru.fromBufferAttribute(this,t),Ru.applyMatrix3(e),this.setXY(t,Ru.x,Ru.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix3(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix4(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyNormalMatrix(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.transformDirection(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vl(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Es(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vl(t,this.array)),t}setX(e,t){return this.normalized&&(t=Es(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vl(t,this.array)),t}setY(e,t){return this.normalized&&(t=Es(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vl(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Es(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vl(t,this.array)),t}setW(e,t){return this.normalized&&(t=Es(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Es(t,this.array),n=Es(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Es(t,this.array),n=Es(n,this.array),s=Es(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Es(t,this.array),n=Es(n,this.array),s=Es(s,this.array),r=Es(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sp&&(e.usage=this.usage),e}};var tc=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var nc=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ai=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Px=0,Xs=new li,fp=new Ts,Go=new ie,Ns=new ba,Xl=new ba,Zi=new ie,ni=class i extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=al(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?nc:tc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xs.makeRotationFromQuaternion(e),this.applyMatrix4(Xs),this}rotateX(e){return Xs.makeRotationX(e),this.applyMatrix4(Xs),this}rotateY(e){return Xs.makeRotationY(e),this.applyMatrix4(Xs),this}rotateZ(e){return Xs.makeRotationZ(e),this.applyMatrix4(Xs),this}translate(e,t,n){return Xs.makeTranslation(e,t,n),this.applyMatrix4(Xs),this}scale(e,t,n){return Xs.makeScale(e,t,n),this.applyMatrix4(Xs),this}lookAt(e){return fp.lookAt(e),fp.updateMatrix(),this.applyMatrix4(fp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ai(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ns.setFromBufferAttribute(r),this.morphTargetsRelative?(Zi.addVectors(this.boundingBox.min,Ns.min),this.boundingBox.expandByPoint(Zi),Zi.addVectors(this.boundingBox.max,Ns.max),this.boundingBox.expandByPoint(Zi)):(this.boundingBox.expandByPoint(Ns.min),this.boundingBox.expandByPoint(Ns.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let n=this.boundingSphere.center;if(Ns.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xl.setFromBufferAttribute(o),this.morphTargetsRelative?(Zi.addVectors(Ns.min,Xl.min),Ns.expandByPoint(Zi),Zi.addVectors(Ns.max,Xl.max),Ns.expandByPoint(Zi)):(Ns.expandByPoint(Xl.min),Ns.expandByPoint(Xl.max))}Ns.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],u=this.morphTargetsRelative;for(let c=0,m=o.count;c<m;c++)Zi.fromBufferAttribute(o,c),u&&(Go.fromBufferAttribute(e,c),Zi.add(Go)),s=Math.max(s,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let ce=0;ce<n.count;ce++)o[ce]=new ie,u[ce]=new ie;let c=new ie,m=new ie,g=new ie,_=new Je,v=new Je,x=new Je,A=new ie,w=new ie;function y(ce,O,I){c.fromBufferAttribute(n,ce),m.fromBufferAttribute(n,O),g.fromBufferAttribute(n,I),_.fromBufferAttribute(r,ce),v.fromBufferAttribute(r,O),x.fromBufferAttribute(r,I),m.sub(c),g.sub(c),v.sub(_),x.sub(_);let K=1/(v.x*x.y-x.x*v.y);isFinite(K)&&(A.copy(m).multiplyScalar(x.y).addScaledVector(g,-v.y).multiplyScalar(K),w.copy(g).multiplyScalar(v.x).addScaledVector(m,-x.x).multiplyScalar(K),o[ce].add(A),o[O].add(A),o[I].add(A),u[ce].add(w),u[O].add(w),u[I].add(w))}let Z=this.groups;Z.length===0&&(Z=[{start:0,count:e.count}]);for(let ce=0,O=Z.length;ce<O;++ce){let I=Z[ce],K=I.start,X=I.count;for(let _e=K,be=K+X;_e<be;_e+=3)y(e.getX(_e+0),e.getX(_e+1),e.getX(_e+2))}let B=new ie,D=new ie,re=new ie,Y=new ie;function ee(ce){re.fromBufferAttribute(s,ce),Y.copy(re);let O=o[ce];B.copy(O),B.sub(re.multiplyScalar(re.dot(O))).normalize(),D.crossVectors(Y,O);let K=D.dot(u[ce])<0?-1:1;a.setXYZW(ce,B.x,B.y,B.z,K)}for(let ce=0,O=Z.length;ce<O;++ce){let I=Z[ce],K=I.start,X=I.count;for(let _e=K,be=K+X;_e<be;_e+=3)ee(e.getX(_e+0)),ee(e.getX(_e+1)),ee(e.getX(_e+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,v=n.count;_<v;_++)n.setXYZ(_,0,0,0);let s=new ie,r=new ie,a=new ie,o=new ie,u=new ie,c=new ie,m=new ie,g=new ie;if(e)for(let _=0,v=e.count;_<v;_+=3){let x=e.getX(_+0),A=e.getX(_+1),w=e.getX(_+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,w),m.subVectors(a,r),g.subVectors(s,r),m.cross(g),o.fromBufferAttribute(n,x),u.fromBufferAttribute(n,A),c.fromBufferAttribute(n,w),o.add(m),u.add(m),c.add(m),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(A,u.x,u.y,u.z),n.setXYZ(w,c.x,c.y,c.z)}else for(let _=0,v=t.count;_<v;_+=3)s.fromBufferAttribute(t,_+0),r.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),m.subVectors(a,r),g.subVectors(s,r),m.cross(g),n.setXYZ(_+0,m.x,m.y,m.z),n.setXYZ(_+1,m.x,m.y,m.z),n.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zi.fromBufferAttribute(e,t),Zi.normalize(),e.setXYZ(t,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function e(o,u){let c=o.array,m=o.itemSize,g=o.normalized,_=new c.constructor(u.length*m),v=0,x=0;for(let A=0,w=u.length;A<w;A++){o.isInterleavedBufferAttribute?v=u[A]*o.data.stride+o.offset:v=u[A]*m;for(let y=0;y<m;y++)_[x++]=c[v++]}return new tn(_,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let u=s[o],c=e(u,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let u=[],c=r[o];for(let m=0,g=c.length;m<g;m++){let _=c[m],v=e(_,n);u.push(v)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let c=n[u];e.data.attributes[u]=c.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let c=this.morphAttributes[u],m=[];for(let g=0,_=c.length;g<_;g++){let v=c[g];m.push(v.toJSON(e.data))}m.length>0&&(s[u]=m,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let m=s[c];this.setAttribute(c,m.clone(t))}let r=e.morphAttributes;for(let c in r){let m=[],g=r[c];for(let _=0,v=g.length;_<v;_++)m.push(g[_].clone(t));this.morphAttributes[c]=m}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,m=a.length;c<m;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eg=new li,qa=new ja,Cu=new Sa,tg=new ie,Pu=new ie,Iu=new ie,Lu=new ie,dp=new ie,Du=new ie,ng=new ie,Uu=new ie,Vn=class extends Ts{constructor(e=new ni,t=new eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Du.set(0,0,0);for(let u=0,c=r.length;u<c;u++){let m=o[u],g=r[u];m!==0&&(dp.fromBufferAttribute(g,e),a?Du.addScaledVector(dp,m):Du.addScaledVector(dp.sub(t),m))}t.add(Du)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cu.copy(n.boundingSphere),Cu.applyMatrix4(r),qa.copy(e.ray).recast(e.near),!(Cu.containsPoint(qa.origin)===!1&&(qa.intersectSphere(Cu,tg)===null||qa.origin.distanceToSquared(tg)>(e.far-e.near)**2))&&(eg.copy(r).invert(),qa.copy(e.ray).applyMatrix4(eg),!(n.boundingBox!==null&&qa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qa)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,c=r.attributes.uv,m=r.attributes.uv1,g=r.attributes.normal,_=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,A=_.length;x<A;x++){let w=_[x],y=a[w.materialIndex],Z=Math.max(w.start,v.start),B=Math.min(o.count,Math.min(w.start+w.count,v.start+v.count));for(let D=Z,re=B;D<re;D+=3){let Y=o.getX(D),ee=o.getX(D+1),ce=o.getX(D+2);s=Fu(this,y,e,n,c,m,g,Y,ee,ce),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=w.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),A=Math.min(o.count,v.start+v.count);for(let w=x,y=A;w<y;w+=3){let Z=o.getX(w),B=o.getX(w+1),D=o.getX(w+2);s=Fu(this,a,e,n,c,m,g,Z,B,D),s&&(s.faceIndex=Math.floor(w/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let x=0,A=_.length;x<A;x++){let w=_[x],y=a[w.materialIndex],Z=Math.max(w.start,v.start),B=Math.min(u.count,Math.min(w.start+w.count,v.start+v.count));for(let D=Z,re=B;D<re;D+=3){let Y=D,ee=D+1,ce=D+2;s=Fu(this,y,e,n,c,m,g,Y,ee,ce),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=w.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),A=Math.min(u.count,v.start+v.count);for(let w=x,y=A;w<y;w+=3){let Z=w,B=w+1,D=w+2;s=Fu(this,a,e,n,c,m,g,Z,B,D),s&&(s.faceIndex=Math.floor(w/3),t.push(s))}}}};function Ix(i,e,t,n,s,r,a,o){let u;if(e.side===Ki?u=n.intersectTriangle(a,r,s,!0,o):u=n.intersectTriangle(s,r,a,e.side===lr,o),u===null)return null;Uu.copy(o),Uu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Uu);return c<t.near||c>t.far?null:{distance:c,point:Uu.clone(),object:i}}function Fu(i,e,t,n,s,r,a,o,u,c){i.getVertexPosition(o,Pu),i.getVertexPosition(u,Iu),i.getVertexPosition(c,Lu);let m=Ix(i,e,t,n,Pu,Iu,Lu,ng);if(m){let g=new ie;_a.getBarycoord(ng,Pu,Iu,Lu,g),s&&(m.uv=_a.getInterpolatedAttribute(s,o,u,c,g,new Je)),r&&(m.uv1=_a.getInterpolatedAttribute(r,o,u,c,g,new Je)),a&&(m.normal=_a.getInterpolatedAttribute(a,o,u,c,g,new ie),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let _={a:o,b:u,c,normal:new ie,materialIndex:0};_a.getNormal(Pu,Iu,Lu,_.normal),m.face=_,m.barycoord=g}return m}var Qo=class i extends ni{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],c=[],m=[],g=[],_=0,v=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new ai(c,3)),this.setAttribute("normal",new ai(m,3)),this.setAttribute("uv",new ai(g,2));function x(A,w,y,Z,B,D,re,Y,ee,ce,O){let I=D/ee,K=re/ce,X=D/2,_e=re/2,be=Y/2,ze=ee+1,Me=ce+1,Se=0,we=0,Xe=new ie;for(let dt=0;dt<Me;dt++){let It=dt*K-_e;for(let zt=0;zt<ze;zt++){let Ln=zt*I-X;Xe[A]=Ln*Z,Xe[w]=It*B,Xe[y]=be,c.push(Xe.x,Xe.y,Xe.z),Xe[A]=0,Xe[w]=0,Xe[y]=Y>0?1:-1,m.push(Xe.x,Xe.y,Xe.z),g.push(zt/ee),g.push(1-dt/ce),Se+=1}}for(let dt=0;dt<ce;dt++)for(let It=0;It<ee;It++){let zt=_+It+ze*dt,Ln=_+It+ze*(dt+1),De=_+(It+1)+ze*(dt+1),$e=_+(It+1)+ze*dt;u.push(zt,Ln,$e),u.push(Ln,De,$e),we+=6}o.addGroup(v,we,O),v+=we,_+=Se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function co(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ls(i){let e={};for(let t=0;t<i.length;t++){let n=co(i[t]);for(let s in n)e[s]=n[s]}return e}function Lx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $p(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dn.workingColorSpace}var Zr={clone:co,merge:ls},Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=Lx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ic=class extends Ts{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new li,this.projectionMatrix=new li,this.projectionMatrixInverse=new li,this.coordinateSystem=vr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xa=new ie,ig=new Je,sg=new Je,rs=class extends ic{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$u*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $u*2*Math.atan(Math.tan(Zd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xa.x,xa.y).multiplyScalar(-e/xa.z),xa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xa.x,xa.y).multiplyScalar(-e/xa.z)}getViewSize(e,t){return this.getViewBounds(e,ig,sg),t.subVectors(sg,ig)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/c,s*=a.width/u,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wo=-90,qo=1,eh=class extends Ts{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rs(Wo,qo,e,t);s.layers=this.layers,this.add(s);let r=new rs(Wo,qo,e,t);r.layers=this.layers,this.add(r);let a=new rs(Wo,qo,e,t);a.layers=this.layers,this.add(a);let o=new rs(Wo,qo,e,t);o.layers=this.layers,this.add(o);let u=new rs(Wo,qo,e,t);u.layers=this.layers,this.add(u);let c=new rs(Wo,qo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,u]=t;for(let c of t)this.remove(c);if(e===vr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Ql)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,u,c,m]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,s),e.render(t,m),e.setRenderTarget(g,_,v),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},sc=class extends Yi{constructor(e,t,n,s,r,a,o,u,c,m){e=e!==void 0?e:[],t=t!==void 0?t:ro,super(e,t,n,s,r,a,o,u,c,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},th=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bs}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qo(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ki,blending:cr});r.uniforms.tEquirect.value=t;let a=new Vn(s,r),o=t.minFilter;return t.minFilter===Ra&&(t.minFilter=Bs),new eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var rc=class extends Ts{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ys,this.environmentIntensity=1,this.environmentRotation=new Ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var jo=class extends Yi{constructor(e=null,t=1,n=1,s,r,a,o,u,c=as,m=as,g,_){super(null,a,o,u,c,m,s,r,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pp=new ie,Fx=new ie,Nx=new vn,Zs=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pp.subVectors(n,t).cross(Fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pp),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nx.getNormalMatrix(e),s=this.coplanarPoint(pp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xa=new Sa,Nu=new ie,ac=class{constructor(e=new Zs,t=new Zs,n=new Zs,s=new Zs,r=new Zs,a=new Zs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vr){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],u=s[3],c=s[4],m=s[5],g=s[6],_=s[7],v=s[8],x=s[9],A=s[10],w=s[11],y=s[12],Z=s[13],B=s[14],D=s[15];if(n[0].setComponents(u-r,_-c,w-v,D-y).normalize(),n[1].setComponents(u+r,_+c,w+v,D+y).normalize(),n[2].setComponents(u+a,_+m,w+x,D+Z).normalize(),n[3].setComponents(u-a,_-m,w-x,D-Z).normalize(),n[4].setComponents(u-o,_-g,w-A,D-B).normalize(),t===vr)n[5].setComponents(u+o,_+g,w+A,D+B).normalize();else if(t===Ql)n[5].setComponents(o,g,A,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xa)}intersectsSprite(e){return Xa.center.set(0,0,0),Xa.radius=.7071067811865476,Xa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xa)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Nu.x=s.normal.x>0?e.max.x:e.min.x,Nu.y=s.normal.y>0?e.max.y:e.min.y,Nu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nh=class extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new hn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ih=new ie,sh=new ie,rg=new li,Zl=new ja,Bu=new Sa,mp=new ie,ag=new ie,rh=class extends Ts{constructor(e=new ni,t=new nh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ih.fromBufferAttribute(t,s-1),sh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ih.distanceTo(sh);e.setAttribute("lineDistance",new ai(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bu.copy(n.boundingSphere),Bu.applyMatrix4(s),Bu.radius+=r,e.ray.intersectsSphere(Bu)===!1)return;rg.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(rg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,m=n.index,_=n.attributes.position;if(m!==null){let v=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let A=v,w=x-1;A<w;A+=c){let y=m.getX(A),Z=m.getX(A+1),B=Ou(this,e,Zl,u,y,Z);B&&t.push(B)}if(this.isLineLoop){let A=m.getX(x-1),w=m.getX(v),y=Ou(this,e,Zl,u,A,w);y&&t.push(y)}}else{let v=Math.max(0,a.start),x=Math.min(_.count,a.start+a.count);for(let A=v,w=x-1;A<w;A+=c){let y=Ou(this,e,Zl,u,A,A+1);y&&t.push(y)}if(this.isLineLoop){let A=Ou(this,e,Zl,u,x-1,v);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ou(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ih.fromBufferAttribute(a,s),sh.fromBufferAttribute(a,r),t.distanceSqToSegment(ih,sh,mp,ag)>n)return;mp.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(mp);if(!(u<e.near||u>e.far))return{distance:u,point:ag.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var og=new ie,lg=new ie,Wr=class extends rh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)og.fromBufferAttribute(t,s),lg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+og.distanceTo(lg);e.setAttribute("lineDistance",new ai(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ah=class extends Gr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new hn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cg=new li,wp=new ja,zu=new Sa,ku=new ie,wa=class extends Ts{constructor(e=new ni,t=new ah){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zu.copy(n.boundingSphere),zu.applyMatrix4(s),zu.radius+=r,e.ray.intersectsSphere(zu)===!1)return;cg.copy(s).invert(),wp.copy(e.ray).applyMatrix4(cg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=n.index,g=n.attributes.position;if(c!==null){let _=Math.max(0,a.start),v=Math.min(c.count,a.start+a.count);for(let x=_,A=v;x<A;x++){let w=c.getX(x);ku.fromBufferAttribute(g,w),ug(ku,w,u,s,e,t,this)}}else{let _=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let x=_,A=v;x<A;x++)ku.fromBufferAttribute(g,x),ug(ku,x,u,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ug(i,e,t,n,s,r,a){let o=wp.distanceSqToPoint(i);if(o<t){let u=new ie;wp.closestPointToPoint(i,u),u.applyMatrix4(n);let c=s.ray.origin.distanceTo(u);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xr=class extends Ts{constructor(){super(),this.isGroup=!0,this.type="Group"}},to=class extends Yi{constructor(e,t,n,s,r,a,o,u,c){super(e,t,n,s,r,a,o,u,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Bs,this.magFilter=r!==void 0?r:Bs,this.generateMipmaps=!1;let m=this;function g(){m.needsUpdate=!0,e.requestVideoFrameCallback(g)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(g)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var oc=class extends Yi{constructor(e,t,n,s,r,a,o,u,c,m=Ya){if(m!==Ya&&m!==Ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&m===Ya&&(n=Ca),n===void 0&&m===Ja&&(n=oo),super(null,s,r,a,o,u,m,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:as,this.minFilter=u!==void 0?u:as,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Os=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,u=r-1,c;for(;o<=u;)if(s=Math.floor(o+(u-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)u=s-1;else{u=s;break}if(s=u,n[s]===a)return s/(r-1);let m=n[s],_=n[s+1]-m,v=(a-m)/_;return(s+v)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),u=t||(a.isVector2?new Je:new ie);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new ie,s=[],r=[],a=[],o=new ie,u=new li;for(let v=0;v<=e;v++){let x=v/e;s[v]=this.getTangentAt(x,new ie)}r[0]=new ie,a[0]=new ie;let c=Number.MAX_VALUE,m=Math.abs(s[0].x),g=Math.abs(s[0].y),_=Math.abs(s[0].z);m<=c&&(c=m,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),_<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let v=1;v<=e;v++){if(r[v]=r[v-1].clone(),a[v]=a[v-1].clone(),o.crossVectors(s[v-1],s[v]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Pn(s[v-1].dot(s[v]),-1,1));r[v].applyMatrix4(u.makeRotationAxis(o,x))}a[v].crossVectors(s[v],r[v])}if(t===!0){let v=Math.acos(Pn(r[0].dot(r[e]),-1,1));v/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(v=-v);for(let x=1;x<=e;x++)r[x].applyMatrix4(u.makeRotationAxis(s[x],v*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},el=class extends Os{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new Je){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,u=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let m=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=u-this.aX,v=c-this.aY;u=_*m-v*g+this.aX,c=_*g+v*m+this.aY}return n.set(u,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oh=class extends el{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jp(){let i=0,e=0,t=0,n=0;function s(r,a,o,u){i=r,e=o,t=-3*r+3*a-2*o-u,n=2*r-2*a+o+u}return{initCatmullRom:function(r,a,o,u,c){s(a,o,c*(o-r),c*(u-a))},initNonuniformCatmullRom:function(r,a,o,u,c,m,g){let _=(a-r)/c-(o-r)/(c+m)+(o-a)/m,v=(o-a)/m-(u-a)/(m+g)+(u-o)/g;_*=m,v*=m,s(a,o,_,v)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Hu=new ie,gp=new Jp,vp=new Jp,xp=new Jp,lh=class extends Os{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new ie){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:u===0&&o===r-1&&(o=r-2,u=1);let c,m;this.closed||o>0?c=s[(o-1)%r]:(Hu.subVectors(s[0],s[1]).add(s[0]),c=Hu);let g=s[o%r],_=s[(o+1)%r];if(this.closed||o+2<r?m=s[(o+2)%r]:(Hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),m=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(g),v),A=Math.pow(g.distanceToSquared(_),v),w=Math.pow(_.distanceToSquared(m),v);A<1e-4&&(A=1),x<1e-4&&(x=A),w<1e-4&&(w=A),gp.initNonuniformCatmullRom(c.x,g.x,_.x,m.x,x,A,w),vp.initNonuniformCatmullRom(c.y,g.y,_.y,m.y,x,A,w),xp.initNonuniformCatmullRom(c.z,g.z,_.z,m.z,x,A,w)}else this.curveType==="catmullrom"&&(gp.initCatmullRom(c.x,g.x,_.x,m.x,this.tension),vp.initCatmullRom(c.y,g.y,_.y,m.y,this.tension),xp.initCatmullRom(c.z,g.z,_.z,m.z,this.tension));return n.set(gp.calc(u),vp.calc(u),xp.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hg(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,u=i*o;return(2*t-2*n+r+a)*u+(-3*t+3*n-2*r-a)*o+r*i+t}function Bx(i,e){let t=1-i;return t*t*e}function Ox(i,e){return 2*(1-i)*i*e}function zx(i,e){return i*i*e}function Yl(i,e,t,n){return Bx(i,e)+Ox(i,t)+zx(i,n)}function kx(i,e){let t=1-i;return t*t*t*e}function Hx(i,e){let t=1-i;return 3*t*t*i*e}function Vx(i,e){return 3*(1-i)*i*i*e}function Gx(i,e){return i*i*i*e}function Kl(i,e,t,n,s){return kx(i,e)+Hx(i,t)+Vx(i,n)+Gx(i,s)}var lc=class extends Os{constructor(e=new Je,t=new Je,n=new Je,s=new Je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Je){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kl(e,s.x,r.x,a.x,o.x),Kl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ch=class extends Os{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kl(e,s.x,r.x,a.x,o.x),Kl(e,s.y,r.y,a.y,o.y),Kl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cc=class extends Os{constructor(e=new Je,t=new Je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Je){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends Os{constructor(e=new ie,t=new ie){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends Os{constructor(e=new Je,t=new Je,n=new Je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Je){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yl(e,s.x,r.x,a.x),Yl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hh=class extends Os{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yl(e,s.x,r.x,a.x),Yl(e,s.y,r.y,a.y),Yl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Os{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Je){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,u=s[a===0?a:a-1],c=s[a],m=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(hg(o,u.x,c.x,m.x,g.x),hg(o,u.y,c.y,m.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Je().fromArray(s))}return this}},Ep=Object.freeze({__proto__:null,ArcCurve:oh,CatmullRomCurve3:lh,CubicBezierCurve:lc,CubicBezierCurve3:ch,EllipseCurve:el,LineCurve:cc,LineCurve3:uh,QuadraticBezierCurve:uc,QuadraticBezierCurve3:hh,SplineCurve:hc}),fh=class extends Os{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ep[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],u=o.getLength(),c=u===0?0:1-a/u;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let c=0;c<u.length;c++){let m=u[c];n&&n.equals(m)||(t.push(m),n=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ep[s.type]().fromJSON(s))}return this}},fc=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new Je,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cc(this.currentPoint.clone(),new Je(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new uc(this.currentPoint.clone(),new Je(e,t),new Je(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new lc(this.currentPoint.clone(),new Je(e,t),new Je(n,s),new Je(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new hc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,u){let c=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+c,t+m,n,s,r,a,o,u),this}absellipse(e,t,n,s,r,a,o,u){let c=new el(e,t,n,s,r,a,o,u);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let m=c.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var tl=class extends fc{constructor(e){super(e),this.uuid=al(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fc().fromJSON(s))}return this}},Wx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=iv(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,u,c,m,g,_,v;if(n&&(r=Kx(i,e,r,t)),i.length>80*t){o=c=i[0],u=m=i[1];for(let x=t;x<s;x+=t)g=i[x],_=i[x+1],g<o&&(o=g),_<u&&(u=_),g>c&&(c=g),_>m&&(m=_);v=Math.max(c-o,m-u),v=v!==0?32767/v:0}return dc(r,a,t,o,u,v,0),a}};function iv(i,e,t,n,s){let r,a;if(s===a_(i,e,t,n)>0)for(r=e;r<t;r+=n)a=fg(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=fg(r,i[r],i[r+1],a);return a&&Mf(a,a.next)&&(mc(a),a=a.next),a}function no(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mf(t,t.next)||di(t.prev,t,t.next)===0)){if(mc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function dc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&e_(i,n,s,r);let o=i,u,c;for(;i.prev!==i.next;){if(u=i.prev,c=i.next,r?Xx(i,n,s,r):qx(i)){e.push(u.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),mc(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Zx(no(i),e,t),dc(i,e,t,n,s,r,2)):a===2&&Yx(i,e,t,n,s,r):dc(no(i),e,t,n,s,r,1);break}}}function qx(i){let e=i.prev,t=i,n=i.next;if(di(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,u=t.y,c=n.y,m=s<r?s<a?s:a:r<a?r:a,g=o<u?o<c?o:c:u<c?u:c,_=s>r?s>a?s:a:r>a?r:a,v=o>u?o>c?o:c:u>c?u:c,x=n.next;for(;x!==e;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=v&&Xo(s,o,r,u,a,c,x.x,x.y)&&di(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Xx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(di(s,r,a)>=0)return!1;let o=s.x,u=r.x,c=a.x,m=s.y,g=r.y,_=a.y,v=o<u?o<c?o:c:u<c?u:c,x=m<g?m<_?m:_:g<_?g:_,A=o>u?o>c?o:c:u>c?u:c,w=m>g?m>_?m:_:g>_?g:_,y=Tp(v,x,e,t,n),Z=Tp(A,w,e,t,n),B=i.prevZ,D=i.nextZ;for(;B&&B.z>=y&&D&&D.z<=Z;){if(B.x>=v&&B.x<=A&&B.y>=x&&B.y<=w&&B!==s&&B!==a&&Xo(o,m,u,g,c,_,B.x,B.y)&&di(B.prev,B,B.next)>=0||(B=B.prevZ,D.x>=v&&D.x<=A&&D.y>=x&&D.y<=w&&D!==s&&D!==a&&Xo(o,m,u,g,c,_,D.x,D.y)&&di(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;B&&B.z>=y;){if(B.x>=v&&B.x<=A&&B.y>=x&&B.y<=w&&B!==s&&B!==a&&Xo(o,m,u,g,c,_,B.x,B.y)&&di(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;D&&D.z<=Z;){if(D.x>=v&&D.x<=A&&D.y>=x&&D.y<=w&&D!==s&&D!==a&&Xo(o,m,u,g,c,_,D.x,D.y)&&di(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function Zx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Mf(s,r)&&sv(s,n,n.next,r)&&pc(s,r)&&pc(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),mc(n),mc(n.next),n=i=r),n=n.next}while(n!==i);return no(n)}function Yx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&i_(a,o)){let u=rv(a,o);a=no(a,a.next),u=no(u,u.next),dc(a,e,t,n,s,r,0),dc(u,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Kx(i,e,t,n){let s=[],r,a,o,u,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,u=r<a-1?e[r+1]*n:i.length,c=iv(i,o,u,n,!1),c===c.next&&(c.steiner=!0),s.push(n_(c));for(s.sort($x),r=0;r<s.length;r++)t=Jx(s[r],t);return t}function $x(i,e){return i.x-e.x}function Jx(i,e){let t=Qx(i,e);if(!t)return e;let n=rv(t,i);return no(n,n.next),no(t,t.next)}function Qx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>n&&(n=_,s=t.x<t.next.x?t:t.next,_===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,u=s.x,c=s.y,m=1/0,g;t=s;do r>=t.x&&t.x>=u&&r!==t.x&&Xo(a<c?r:n,a,u,c,a<c?n:r,a,t.x,t.y)&&(g=Math.abs(a-t.y)/(r-t.x),pc(t,i)&&(g<m||g===m&&(t.x>s.x||t.x===s.x&&jx(s,t)))&&(s=t,m=g)),t=t.next;while(t!==o);return s}function jx(i,e){return di(i.prev,i,e.prev)<0&&di(e.next,i,i.next)<0}function e_(i,e,t,n){let s=i;do s.z===0&&(s.z=Tp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t_(s)}function t_(i){let e,t,n,s,r,a,o,u,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(u=c;o>0||u>0&&n;)o!==0&&(u===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Tp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function n_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xo(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function i_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!s_(i,e)&&(pc(i,e)&&pc(e,i)&&r_(i,e)&&(di(i.prev,i,e.prev)||di(i,e.prev,e))||Mf(i,e)&&di(i.prev,i,i.next)>0&&di(e.prev,e,e.next)>0)}function di(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mf(i,e){return i.x===e.x&&i.y===e.y}function sv(i,e,t,n){let s=Gu(di(i,e,t)),r=Gu(di(i,e,n)),a=Gu(di(t,n,i)),o=Gu(di(t,n,e));return!!(s!==r&&a!==o||s===0&&Vu(i,t,e)||r===0&&Vu(i,n,e)||a===0&&Vu(t,i,n)||o===0&&Vu(t,e,n))}function Vu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Gu(i){return i>0?1:i<0?-1:0}function s_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pc(i,e){return di(i.prev,i,i.next)<0?di(i,e,i.next)>=0&&di(i,i.prev,e)>=0:di(i,e,i.prev)<0||di(i,i.next,e)<0}function r_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rv(i,e){let t=new Ap(i.i,i.x,i.y),n=new Ap(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fg(i,e,t,n){let s=new Ap(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ap(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function a_(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];dg(e),pg(n,e);let a=e.length;t.forEach(dg);for(let u=0;u<t.length;u++)s.push(a),a+=t[u].length,pg(n,t[u]);let o=Wx.triangulate(n,s);for(let u=0;u<o.length;u+=3)r.push(o.slice(u,u+3));return r}};function dg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gc=class i extends ni{constructor(e=new tl([new Je(.5,.5),new Je(-.5,.5),new Je(-.5,-.5),new Je(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,u=e.length;o<u;o++){let c=e[o];a(c)}this.setAttribute("position",new ai(s,3)),this.setAttribute("uv",new ai(r,2)),this.computeVertexNormals();function a(o){let u=[],c=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,v=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:v-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,w=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,Z=t.UVGenerator!==void 0?t.UVGenerator:o_,B,D=!1,re,Y,ee,ce;y&&(B=y.getSpacedPoints(m),D=!0,_=!1,re=y.computeFrenetFrames(m,!1),Y=new ie,ee=new ie,ce=new ie),_||(w=0,v=0,x=0,A=0);let O=o.extractPoints(c),I=O.shape,K=O.holes;if(!Yo.isClockWise(I)){I=I.reverse();for(let Ve=0,Qe=K.length;Ve<Qe;Ve++){let k=K[Ve];Yo.isClockWise(k)&&(K[Ve]=k.reverse())}}let _e=Yo.triangulateShape(I,K),be=I;for(let Ve=0,Qe=K.length;Ve<Qe;Ve++){let k=K[Ve];I=I.concat(k)}function ze(Ve,Qe,k){return Qe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ve.clone().addScaledVector(Qe,k)}let Me=I.length,Se=_e.length;function we(Ve,Qe,k){let Gt,Ze,At,tt=Ve.x-Qe.x,Rt=Ve.y-Qe.y,st=k.x-Ve.x,U=k.y-Ve.y,C=tt*tt+Rt*Rt,oe=tt*U-Rt*st;if(Math.abs(oe)>Number.EPSILON){let Le=Math.sqrt(C),Be=Math.sqrt(st*st+U*U),Fe=Qe.x-Rt/Le,Nt=Qe.y+tt/Le,lt=k.x-U/Be,pt=k.y+st/Be,xn=((lt-Fe)*U-(pt-Nt)*st)/(tt*U-Rt*st);Gt=Fe+tt*xn-Ve.x,Ze=Nt+Rt*xn-Ve.y;let Ke=Gt*Gt+Ze*Ze;if(Ke<=2)return new Je(Gt,Ze);At=Math.sqrt(Ke/2)}else{let Le=!1;tt>Number.EPSILON?st>Number.EPSILON&&(Le=!0):tt<-Number.EPSILON?st<-Number.EPSILON&&(Le=!0):Math.sign(Rt)===Math.sign(U)&&(Le=!0),Le?(Gt=-Rt,Ze=tt,At=Math.sqrt(C)):(Gt=tt,Ze=Rt,At=Math.sqrt(C/2))}return new Je(Gt/At,Ze/At)}let Xe=[];for(let Ve=0,Qe=be.length,k=Qe-1,Gt=Ve+1;Ve<Qe;Ve++,k++,Gt++)k===Qe&&(k=0),Gt===Qe&&(Gt=0),Xe[Ve]=we(be[Ve],be[k],be[Gt]);let dt=[],It,zt=Xe.concat();for(let Ve=0,Qe=K.length;Ve<Qe;Ve++){let k=K[Ve];It=[];for(let Gt=0,Ze=k.length,At=Ze-1,tt=Gt+1;Gt<Ze;Gt++,At++,tt++)At===Ze&&(At=0),tt===Ze&&(tt=0),It[Gt]=we(k[Gt],k[At],k[tt]);dt.push(It),zt=zt.concat(It)}for(let Ve=0;Ve<w;Ve++){let Qe=Ve/w,k=v*Math.cos(Qe*Math.PI/2),Gt=x*Math.sin(Qe*Math.PI/2)+A;for(let Ze=0,At=be.length;Ze<At;Ze++){let tt=ze(be[Ze],Xe[Ze],Gt);qe(tt.x,tt.y,-k)}for(let Ze=0,At=K.length;Ze<At;Ze++){let tt=K[Ze];It=dt[Ze];for(let Rt=0,st=tt.length;Rt<st;Rt++){let U=ze(tt[Rt],It[Rt],Gt);qe(U.x,U.y,-k)}}}let Ln=x+A;for(let Ve=0;Ve<Me;Ve++){let Qe=_?ze(I[Ve],zt[Ve],Ln):I[Ve];D?(ee.copy(re.normals[0]).multiplyScalar(Qe.x),Y.copy(re.binormals[0]).multiplyScalar(Qe.y),ce.copy(B[0]).add(ee).add(Y),qe(ce.x,ce.y,ce.z)):qe(Qe.x,Qe.y,0)}for(let Ve=1;Ve<=m;Ve++)for(let Qe=0;Qe<Me;Qe++){let k=_?ze(I[Qe],zt[Qe],Ln):I[Qe];D?(ee.copy(re.normals[Ve]).multiplyScalar(k.x),Y.copy(re.binormals[Ve]).multiplyScalar(k.y),ce.copy(B[Ve]).add(ee).add(Y),qe(ce.x,ce.y,ce.z)):qe(k.x,k.y,g/m*Ve)}for(let Ve=w-1;Ve>=0;Ve--){let Qe=Ve/w,k=v*Math.cos(Qe*Math.PI/2),Gt=x*Math.sin(Qe*Math.PI/2)+A;for(let Ze=0,At=be.length;Ze<At;Ze++){let tt=ze(be[Ze],Xe[Ze],Gt);qe(tt.x,tt.y,g+k)}for(let Ze=0,At=K.length;Ze<At;Ze++){let tt=K[Ze];It=dt[Ze];for(let Rt=0,st=tt.length;Rt<st;Rt++){let U=ze(tt[Rt],It[Rt],Gt);D?qe(U.x,U.y+B[m-1].y,B[m-1].x+k):qe(U.x,U.y,g+k)}}}De(),$e();function De(){let Ve=s.length/3;if(_){let Qe=0,k=Me*Qe;for(let Gt=0;Gt<Se;Gt++){let Ze=_e[Gt];kt(Ze[2]+k,Ze[1]+k,Ze[0]+k)}Qe=m+w*2,k=Me*Qe;for(let Gt=0;Gt<Se;Gt++){let Ze=_e[Gt];kt(Ze[0]+k,Ze[1]+k,Ze[2]+k)}}else{for(let Qe=0;Qe<Se;Qe++){let k=_e[Qe];kt(k[2],k[1],k[0])}for(let Qe=0;Qe<Se;Qe++){let k=_e[Qe];kt(k[0]+Me*m,k[1]+Me*m,k[2]+Me*m)}}n.addGroup(Ve,s.length/3-Ve,0)}function $e(){let Ve=s.length/3,Qe=0;bt(be,Qe),Qe+=be.length;for(let k=0,Gt=K.length;k<Gt;k++){let Ze=K[k];bt(Ze,Qe),Qe+=Ze.length}n.addGroup(Ve,s.length/3-Ve,1)}function bt(Ve,Qe){let k=Ve.length;for(;--k>=0;){let Gt=k,Ze=k-1;Ze<0&&(Ze=Ve.length-1);for(let At=0,tt=m+w*2;At<tt;At++){let Rt=Me*At,st=Me*(At+1),U=Qe+Gt+Rt,C=Qe+Ze+Rt,oe=Qe+Ze+st,Le=Qe+Gt+st;on(U,C,oe,Le)}}}function qe(Ve,Qe,k){u.push(Ve),u.push(Qe),u.push(k)}function kt(Ve,Qe,k){nn(Ve),nn(Qe),nn(k);let Gt=s.length/3,Ze=Z.generateTopUV(n,s,Gt-3,Gt-2,Gt-1);Mn(Ze[0]),Mn(Ze[1]),Mn(Ze[2])}function on(Ve,Qe,k,Gt){nn(Ve),nn(Qe),nn(Gt),nn(Qe),nn(k),nn(Gt);let Ze=s.length/3,At=Z.generateSideWallUV(n,s,Ze-6,Ze-3,Ze-2,Ze-1);Mn(At[0]),Mn(At[1]),Mn(At[3]),Mn(At[1]),Mn(At[2]),Mn(At[3])}function nn(Ve){s.push(u[Ve*3+0]),s.push(u[Ve*3+1]),s.push(u[Ve*3+2])}function Mn(Ve){r.push(Ve.x),r.push(Ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return l_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ep[s.type]().fromJSON(s)),new i(n,e.options)}},o_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],c=e[s*3],m=e[s*3+1];return[new Je(r,a),new Je(o,u),new Je(c,m)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],u=e[t*3+2],c=e[n*3],m=e[n*3+1],g=e[n*3+2],_=e[s*3],v=e[s*3+1],x=e[s*3+2],A=e[r*3],w=e[r*3+1],y=e[r*3+2];return Math.abs(o-m)<Math.abs(a-c)?[new Je(a,1-u),new Je(c,1-g),new Je(_,1-x),new Je(A,1-y)]:[new Je(o,1-u),new Je(m,1-g),new Je(v,1-x),new Je(w,1-y)]}};function l_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var As=class i extends ni{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),u=Math.floor(s),c=o+1,m=u+1,g=e/o,_=t/u,v=[],x=[],A=[],w=[];for(let y=0;y<m;y++){let Z=y*_-a;for(let B=0;B<c;B++){let D=B*g-r;x.push(D,-Z,0),A.push(0,0,1),w.push(B/o),w.push(1-y/u)}}for(let y=0;y<u;y++)for(let Z=0;Z<o;Z++){let B=Z+c*y,D=Z+c*(y+1),re=Z+1+c*(y+1),Y=Z+1+c*y;v.push(B,D,Y),v.push(D,re,Y)}this.setIndex(v),this.setAttribute("position",new ai(x,3)),this.setAttribute("normal",new ai(A,3)),this.setAttribute("uv",new ai(w,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vc=class i extends ni{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),c=0,m=[],g=new ie,_=new ie,v=[],x=[],A=[],w=[];for(let y=0;y<=n;y++){let Z=[],B=y/n,D=0;y===0&&a===0?D=.5/t:y===n&&u===Math.PI&&(D=-.5/t);for(let re=0;re<=t;re++){let Y=re/t;g.x=-e*Math.cos(s+Y*r)*Math.sin(a+B*o),g.y=e*Math.cos(a+B*o),g.z=e*Math.sin(s+Y*r)*Math.sin(a+B*o),x.push(g.x,g.y,g.z),_.copy(g).normalize(),A.push(_.x,_.y,_.z),w.push(Y+D,1-B),Z.push(c++)}m.push(Z)}for(let y=0;y<n;y++)for(let Z=0;Z<t;Z++){let B=m[y][Z+1],D=m[y][Z],re=m[y+1][Z],Y=m[y+1][Z+1];(y!==0||a>0)&&v.push(B,D,Y),(y!==n-1||u<Math.PI)&&v.push(D,re,Y)}this.setIndex(v),this.setAttribute("position",new ai(x,3)),this.setAttribute("normal",new ai(A,3)),this.setAttribute("uv",new ai(w,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xc=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var dh=class extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ph=class extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wu(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function c_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var io=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mh=class extends io{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_p,endingEnd:_p}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],u=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yp:r=e,o=2*t-n;break;case Mp:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case yp:a=e,u=2*n-t;break;case Mp:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let c=(n-t)*.5,m=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(u-n),this._offsetPrev=r*m,this._offsetNext=a*m}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,m=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,v=this._weightNext,x=(n-t)/(s-t),A=x*x,w=A*x,y=-_*w+2*_*A-_*x,Z=(1+_)*w+(-1.5-2*_)*A+(-.5+_)*x+1,B=(-1-v)*w+(1.5+v)*A+.5*x,D=v*w-v*A;for(let re=0;re!==o;++re)r[re]=y*a[m+re]+Z*a[c+re]+B*a[u+re]+D*a[g+re];return r}},gh=class extends io{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,m=(n-t)/(s-t),g=1-m;for(let _=0;_!==o;++_)r[_]=a[c+_]*g+a[u+_]*m;return r}},vh=class extends io{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ks=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wu(t,this.TimeBufferType),this.values=Wu(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wu(e.times,Array),values:Wu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $l:t=this.InterpolantFactoryMethodDiscrete;break;case Ku:t=this.InterpolantFactoryMethodLinear;break;case qu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $l;case this.InterpolantFactoryMethodLinear:return Ku;case this.InterpolantFactoryMethodSmooth:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(s!==void 0&&c_(s))for(let o=0,u=s.length;o!==u;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qu,r=e.length-1,a=1;for(let o=1;o<r;++o){let u=!1,c=e[o],m=e[o+1];if(c!==m&&(o!==1||c!==e[0]))if(s)u=!0;else{let g=o*n,_=g-n,v=g+n;for(let x=0;x!==n;++x){let A=t[g+x];if(A!==t[_+x]||A!==t[v+x]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let g=o*n,_=a*n;for(let v=0;v!==n;++v)t[_+v]=t[g+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,u=a*n,c=0;c!==n;++c)t[u+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ks.prototype.TimeBufferType=Float32Array;Ks.prototype.ValueBufferType=Float32Array;Ks.prototype.DefaultInterpolation=Ku;var Ea=class extends Ks{constructor(e,t,n){super(e,t,n)}};Ea.prototype.ValueTypeName="bool";Ea.prototype.ValueBufferType=Array;Ea.prototype.DefaultInterpolation=$l;Ea.prototype.InterpolantFactoryMethodLinear=void 0;Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends Ks{};xh.prototype.ValueTypeName="color";var _h=class extends Ks{};_h.prototype.ValueTypeName="number";var yh=class extends io{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(s-t),c=e*o;for(let m=c+o;c!==m;c+=4)Ri.slerpFlat(r,0,a,c-o,a,c,u);return r}},_c=class extends Ks{InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}};_c.prototype.ValueTypeName="quaternion";_c.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Ks{constructor(e,t,n){super(e,t,n)}};Ta.prototype.ValueTypeName="string";Ta.prototype.ValueBufferType=Array;Ta.prototype.DefaultInterpolation=$l;Ta.prototype.InterpolantFactoryMethodLinear=void 0;Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Mh=class extends Ks{};Mh.prototype.ValueTypeName="vector";var Rp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},bh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,u,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(m){o++,r===!1&&s.onStart!==void 0&&s.onStart(m,a,o),r=!0},this.itemEnd=function(m){a++,s.onProgress!==void 0&&s.onProgress(m,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return u?u(m):m},this.setURLModifier=function(m){return u=m,this},this.addHandler=function(m,g){return c.push(m,g),this},this.removeHandler=function(m){let g=c.indexOf(m);return g!==-1&&c.splice(g,2),this},this.getHandler=function(m){for(let g=0,_=c.length;g<_;g+=2){let v=c[g],x=c[g+1];if(v.global&&(v.lastIndex=0),v.test(m))return x}return null}}},av=new bh,nl=class{constructor(e){this.manager=e!==void 0?e:av,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sh=class extends nl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Rp.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=$o("img");function u(){m(),Rp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(g){m(),s&&s(g),r.manager.itemError(e),r.manager.itemEnd(e)}function m(){o.removeEventListener("load",u,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var yc=class extends nl{constructor(e){super(e)}load(e,t,n,s){let r=new Yi,a=new Sh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var il=class extends ic{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=m*this.view.offsetY,u=o-m*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var wh=class extends rs{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},so=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=mg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function mg(){return performance.now()}var Qp="\\[\\]\\.:\\/",u_=new RegExp("["+Qp+"]","g"),jp="[^"+Qp+"]",h_="[^"+Qp.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",jp),d_=/(WCOD+)?/.source.replace("WCOD",h_),p_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jp),m_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jp),g_=new RegExp("^"+f_+d_+p_+m_+"$"),v_=["material","materials","bones","map"],Cp=class{constructor(e,t,n){let s=n||ri.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ri=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u_,"")}static parseTrackName(e){let t=g_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===c){c=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ri.Composite=Cp;ri.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ri.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ri.prototype.GetterByBindingType=[ri.prototype._getValue_direct,ri.prototype._getValue_array,ri.prototype._getValue_arrayElement,ri.prototype._getValue_toArray];ri.prototype.SetterByBindingTypeAndVersioning=[[ri.prototype._setValue_direct,ri.prototype._setValue_direct_setNeedsUpdate,ri.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_array,ri.prototype._setValue_array_setNeedsUpdate,ri.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_arrayElement,ri.prototype._setValue_arrayElement_setNeedsUpdate,ri.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_fromArray,ri.prototype._setValue_fromArray_setNeedsUpdate,ri.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uS=new Float32Array(1);var gg=new li,Mc=class{constructor(e,t,n=0,s=1/0){this.ray=new ja(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gg),this}intersectObject(e,t=!0,n=[]){return Pp(e,this,n,t),n.sort(vg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pp(e[s],this,n,t);return n.sort(vg),n}};function vg(i,e){return i.distance-e.distance}function Pp(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pp(r[a],e,t,!0)}}function em(i,e,t,n){let s=x_(n);switch(t){case kp:return i*e;case Vp:return i*e;case Gp:return i*e*2;case Wp:return i*e/s.components*s.byteLength;case qh:return i*e/s.components*s.byteLength;case qp:return i*e*2/s.components*s.byteLength;case Xh:return i*e*2/s.components*s.byteLength;case Hp:return i*e*3/s.components*s.byteLength;case Rs:return i*e*4/s.components*s.byteLength;case Zh:return i*e*4/s.components*s.byteLength;case wc:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kh:case Jh:return Math.max(i,16)*Math.max(e,8)/4;case Yh:case $h:return Math.max(i,8)*Math.max(e,8)/2;case Qh:case jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ef:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case af:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case of:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ff:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case df:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rc:case gf:case vf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xp:case xf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _f:case yf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x_(i){switch(i){case yr:case Bp:return{byteLength:1,components:1};case rl:case Op:case os:return{byteLength:2,components:1};case Gh:case Wh:return{byteLength:2,components:4};case Ca:case Vh:case $s:return{byteLength:4,components:1};case zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Pv(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function y_(i){let e=new WeakMap;function t(o,u){let c=o.array,m=o.usage,g=c.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,c,m),o.onUploadCallback();let v;if(c instanceof Float32Array)v=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=i.SHORT;else if(c instanceof Uint32Array)v=i.UNSIGNED_INT;else if(c instanceof Int32Array)v=i.INT;else if(c instanceof Int8Array)v=i.BYTE;else if(c instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:_,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,u,c){let m=u.array,g=u.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,m);else{g.sort((v,x)=>v.start-x.start);let _=0;for(let v=1;v<g.length;v++){let x=g[_],A=g[v];A.start<=x.start+x.count+1?x.count=Math.max(x.count,A.start+A.count-x.start):(++_,g[_]=A)}g.length=_+1;for(let v=0,x=g.length;v<x;v++){let A=g[v];i.bufferSubData(c,A.start*m.BYTES_PER_ELEMENT,m,A.start,A.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=e.get(o);(!m||m.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,u),c.version=o.version}}return{get:s,remove:r,update:a}}var M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b_=`#ifdef USE_ALPHAHASH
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
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A_=`#ifdef USE_AOMAP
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
#endif`,R_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C_=`#ifdef USE_BATCHING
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
#endif`,P_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U_=`#ifdef USE_IRIDESCENCE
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
#endif`,F_=`#ifdef USE_BUMPMAP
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W_=`#define PI 3.141592653589793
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
} // validated`,q_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X_=`vec3 transformedNormal = objectNormal;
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
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j_=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ly=`#ifdef USE_GRADIENTMAP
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
}`,cy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fy=`uniform bool receiveShadow;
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
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xy=`PhysicalMaterial material;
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
#endif`,_y=`struct PhysicalMaterial {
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
}`,yy=`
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Py=`#if defined( USE_POINTS_UV )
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
#endif`,Iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`#ifdef USE_MORPHTARGETS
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
#endif`,By=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r2=`float getShadowMask() {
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
}`,a2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o2=`#ifdef USE_SKINNING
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
#endif`,l2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c2=`#ifdef USE_SKINNING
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
#endif`,u2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p2=`#ifdef USE_TRANSMISSION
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
#endif`,m2=`#ifdef USE_TRANSMISSION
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
#endif`,g2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M2=`uniform sampler2D t2D;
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
}`,b2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T2=`#include <common>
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
}`,A2=`#if DEPTH_PACKING == 3200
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
}`,R2=`#define DISTANCE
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
}`,C2=`#define DISTANCE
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L2=`uniform float scale;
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
}`,D2=`uniform vec3 diffuse;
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
}`,U2=`#include <common>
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
}`,F2=`uniform vec3 diffuse;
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
}`,N2=`#define LAMBERT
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
}`,B2=`#define LAMBERT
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
}`,O2=`#define MATCAP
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
}`,z2=`#define MATCAP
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
}`,k2=`#define NORMAL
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
}`,H2=`#define NORMAL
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
}`,V2=`#define PHONG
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
}`,G2=`#define PHONG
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
}`,W2=`#define STANDARD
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
}`,q2=`#define STANDARD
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
}`,X2=`#define TOON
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
}`,Z2=`#define TOON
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
}`,Y2=`uniform float size;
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
}`,K2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,J2=`uniform vec3 color;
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
}`,Q2=`uniform float rotation;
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
}`,j2=`uniform vec3 diffuse;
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
}`,yn={alphahash_fragment:M_,alphahash_pars_fragment:b_,alphamap_fragment:S_,alphamap_pars_fragment:w_,alphatest_fragment:E_,alphatest_pars_fragment:T_,aomap_fragment:A_,aomap_pars_fragment:R_,batching_pars_vertex:C_,batching_vertex:P_,begin_vertex:I_,beginnormal_vertex:L_,bsdfs:D_,iridescence_fragment:U_,bumpmap_pars_fragment:F_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:B_,clipping_planes_pars_vertex:O_,clipping_planes_vertex:z_,color_fragment:k_,color_pars_fragment:H_,color_pars_vertex:V_,color_vertex:G_,common:W_,cube_uv_reflection_fragment:q_,defaultnormal_vertex:X_,displacementmap_pars_vertex:Z_,displacementmap_vertex:Y_,emissivemap_fragment:K_,emissivemap_pars_fragment:$_,colorspace_fragment:J_,colorspace_pars_fragment:Q_,envmap_fragment:j_,envmap_common_pars_fragment:ey,envmap_pars_fragment:ty,envmap_pars_vertex:ny,envmap_physical_pars_fragment:dy,envmap_vertex:iy,fog_vertex:sy,fog_pars_vertex:ry,fog_fragment:ay,fog_pars_fragment:oy,gradientmap_pars_fragment:ly,lightmap_pars_fragment:cy,lights_lambert_fragment:uy,lights_lambert_pars_fragment:hy,lights_pars_begin:fy,lights_toon_fragment:py,lights_toon_pars_fragment:my,lights_phong_fragment:gy,lights_phong_pars_fragment:vy,lights_physical_fragment:xy,lights_physical_pars_fragment:_y,lights_fragment_begin:yy,lights_fragment_maps:My,lights_fragment_end:by,logdepthbuf_fragment:Sy,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:Ty,map_fragment:Ay,map_pars_fragment:Ry,map_particle_fragment:Cy,map_particle_pars_fragment:Py,metalnessmap_fragment:Iy,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Dy,morphcolor_vertex:Uy,morphnormal_vertex:Fy,morphtarget_pars_vertex:Ny,morphtarget_vertex:By,normal_fragment_begin:Oy,normal_fragment_maps:zy,normal_pars_fragment:ky,normal_pars_vertex:Hy,normal_vertex:Vy,normalmap_pars_fragment:Gy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:qy,clearcoat_pars_fragment:Xy,iridescence_pars_fragment:Zy,opaque_fragment:Yy,packing:Ky,premultiplied_alpha_fragment:$y,project_vertex:Jy,dithering_fragment:Qy,dithering_pars_fragment:jy,roughnessmap_fragment:e2,roughnessmap_pars_fragment:t2,shadowmap_pars_fragment:n2,shadowmap_pars_vertex:i2,shadowmap_vertex:s2,shadowmask_pars_fragment:r2,skinbase_vertex:a2,skinning_pars_vertex:o2,skinning_vertex:l2,skinnormal_vertex:c2,specularmap_fragment:u2,specularmap_pars_fragment:h2,tonemapping_fragment:f2,tonemapping_pars_fragment:d2,transmission_fragment:p2,transmission_pars_fragment:m2,uv_pars_fragment:g2,uv_pars_vertex:v2,uv_vertex:x2,worldpos_vertex:_2,background_vert:y2,background_frag:M2,backgroundCube_vert:b2,backgroundCube_frag:S2,cube_vert:w2,cube_frag:E2,depth_vert:T2,depth_frag:A2,distanceRGBA_vert:R2,distanceRGBA_frag:C2,equirect_vert:P2,equirect_frag:I2,linedashed_vert:L2,linedashed_frag:D2,meshbasic_vert:U2,meshbasic_frag:F2,meshlambert_vert:N2,meshlambert_frag:B2,meshmatcap_vert:O2,meshmatcap_frag:z2,meshnormal_vert:k2,meshnormal_frag:H2,meshphong_vert:V2,meshphong_frag:G2,meshphysical_vert:W2,meshphysical_frag:q2,meshtoon_vert:X2,meshtoon_frag:Z2,points_vert:Y2,points_frag:K2,shadow_vert:$2,shadow_frag:J2,sprite_vert:Q2,sprite_frag:j2},yt={common:{diffuse:{value:new hn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new hn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new hn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new hn(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},Mr={basic:{uniforms:ls([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:yn.meshbasic_vert,fragmentShader:yn.meshbasic_frag},lambert:{uniforms:ls([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new hn(0)}}]),vertexShader:yn.meshlambert_vert,fragmentShader:yn.meshlambert_frag},phong:{uniforms:ls([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new hn(0)},specular:{value:new hn(1118481)},shininess:{value:30}}]),vertexShader:yn.meshphong_vert,fragmentShader:yn.meshphong_frag},standard:{uniforms:ls([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new hn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yn.meshphysical_vert,fragmentShader:yn.meshphysical_frag},toon:{uniforms:ls([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new hn(0)}}]),vertexShader:yn.meshtoon_vert,fragmentShader:yn.meshtoon_frag},matcap:{uniforms:ls([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:yn.meshmatcap_vert,fragmentShader:yn.meshmatcap_frag},points:{uniforms:ls([yt.points,yt.fog]),vertexShader:yn.points_vert,fragmentShader:yn.points_frag},dashed:{uniforms:ls([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yn.linedashed_vert,fragmentShader:yn.linedashed_frag},depth:{uniforms:ls([yt.common,yt.displacementmap]),vertexShader:yn.depth_vert,fragmentShader:yn.depth_frag},normal:{uniforms:ls([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:yn.meshnormal_vert,fragmentShader:yn.meshnormal_frag},sprite:{uniforms:ls([yt.sprite,yt.fog]),vertexShader:yn.sprite_vert,fragmentShader:yn.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yn.background_vert,fragmentShader:yn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:yn.backgroundCube_vert,fragmentShader:yn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yn.cube_vert,fragmentShader:yn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yn.equirect_vert,fragmentShader:yn.equirect_frag},distanceRGBA:{uniforms:ls([yt.common,yt.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yn.distanceRGBA_vert,fragmentShader:yn.distanceRGBA_frag},shadow:{uniforms:ls([yt.lights,yt.fog,{color:{value:new hn(0)},opacity:{value:1}}]),vertexShader:yn.shadow_vert,fragmentShader:yn.shadow_frag}};Mr.physical={uniforms:ls([Mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new hn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new hn(0)},specularColor:{value:new hn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:yn.meshphysical_vert,fragmentShader:yn.meshphysical_frag};var bf={r:0,b:0,g:0},uo=new Ys,eM=new li;function tM(i,e,t,n,s,r,a){let o=new hn(0),u=r===!0?0:1,c,m,g=null,_=0,v=null;function x(B){let D=B.isScene===!0?B.background:null;return D&&D.isTexture&&(D=(B.backgroundBlurriness>0?t:e).get(D)),D}function A(B){let D=!1,re=x(B);re===null?y(o,u):re&&re.isColor&&(y(re,1),D=!0);let Y=i.xr.getEnvironmentBlendMode();Y==="additive"?n.buffers.color.setClear(0,0,0,1,a):Y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(B,D){let re=x(D);re&&(re.isCubeTexture||re.mapping===bc)?(m===void 0&&(m=new Vn(new Qo(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:co(Mr.backgroundCube.uniforms),vertexShader:Mr.backgroundCube.vertexShader,fragmentShader:Mr.backgroundCube.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(Y,ee,ce){this.matrixWorld.copyPosition(ce.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),uo.copy(D.backgroundRotation),uo.x*=-1,uo.y*=-1,uo.z*=-1,re.isCubeTexture&&re.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),m.material.uniforms.envMap.value=re,m.material.uniforms.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(eM.makeRotationFromEuler(uo)),m.material.toneMapped=Dn.getTransfer(re.colorSpace)!==Zn,(g!==re||_!==re.version||v!==i.toneMapping)&&(m.material.needsUpdate=!0,g=re,_=re.version,v=i.toneMapping),m.layers.enableAll(),B.unshift(m,m.geometry,m.material,0,0,null)):re&&re.isTexture&&(c===void 0&&(c=new Vn(new As(2,2),new gn({name:"BackgroundMaterial",uniforms:co(Mr.background.uniforms),vertexShader:Mr.background.vertexShader,fragmentShader:Mr.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=re,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.toneMapped=Dn.getTransfer(re.colorSpace)!==Zn,re.matrixAutoUpdate===!0&&re.updateMatrix(),c.material.uniforms.uvTransform.value.copy(re.matrix),(g!==re||_!==re.version||v!==i.toneMapping)&&(c.material.needsUpdate=!0,g=re,_=re.version,v=i.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null))}function y(B,D){B.getRGB(bf,$p(i)),n.buffers.color.setClear(bf.r,bf.g,bf.b,D,a)}function Z(){m!==void 0&&(m.geometry.dispose(),m.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(B,D=1){o.set(B),u=D,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(B){u=B,y(o,u)},render:A,addToRenderList:w,dispose:Z}}function nM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=_(null),r=s,a=!1;function o(I,K,X,_e,be){let ze=!1,Me=g(_e,X,K);r!==Me&&(r=Me,c(r.object)),ze=v(I,_e,X,be),ze&&x(I,_e,X,be),be!==null&&e.update(be,i.ELEMENT_ARRAY_BUFFER),(ze||a)&&(a=!1,D(I,K,X,_e),be!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(be).buffer))}function u(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function m(I){return i.deleteVertexArray(I)}function g(I,K,X){let _e=X.wireframe===!0,be=n[I.id];be===void 0&&(be={},n[I.id]=be);let ze=be[K.id];ze===void 0&&(ze={},be[K.id]=ze);let Me=ze[_e];return Me===void 0&&(Me=_(u()),ze[_e]=Me),Me}function _(I){let K=[],X=[],_e=[];for(let be=0;be<t;be++)K[be]=0,X[be]=0,_e[be]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:X,attributeDivisors:_e,object:I,attributes:{},index:null}}function v(I,K,X,_e){let be=r.attributes,ze=K.attributes,Me=0,Se=X.getAttributes();for(let we in Se)if(Se[we].location>=0){let dt=be[we],It=ze[we];if(It===void 0&&(we==="instanceMatrix"&&I.instanceMatrix&&(It=I.instanceMatrix),we==="instanceColor"&&I.instanceColor&&(It=I.instanceColor)),dt===void 0||dt.attribute!==It||It&&dt.data!==It.data)return!0;Me++}return r.attributesNum!==Me||r.index!==_e}function x(I,K,X,_e){let be={},ze=K.attributes,Me=0,Se=X.getAttributes();for(let we in Se)if(Se[we].location>=0){let dt=ze[we];dt===void 0&&(we==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),we==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor));let It={};It.attribute=dt,dt&&dt.data&&(It.data=dt.data),be[we]=It,Me++}r.attributes=be,r.attributesNum=Me,r.index=_e}function A(){let I=r.newAttributes;for(let K=0,X=I.length;K<X;K++)I[K]=0}function w(I){y(I,0)}function y(I,K){let X=r.newAttributes,_e=r.enabledAttributes,be=r.attributeDivisors;X[I]=1,_e[I]===0&&(i.enableVertexAttribArray(I),_e[I]=1),be[I]!==K&&(i.vertexAttribDivisor(I,K),be[I]=K)}function Z(){let I=r.newAttributes,K=r.enabledAttributes;for(let X=0,_e=K.length;X<_e;X++)K[X]!==I[X]&&(i.disableVertexAttribArray(X),K[X]=0)}function B(I,K,X,_e,be,ze,Me){Me===!0?i.vertexAttribIPointer(I,K,X,be,ze):i.vertexAttribPointer(I,K,X,_e,be,ze)}function D(I,K,X,_e){A();let be=_e.attributes,ze=X.getAttributes(),Me=K.defaultAttributeValues;for(let Se in ze){let we=ze[Se];if(we.location>=0){let Xe=be[Se];if(Xe===void 0&&(Se==="instanceMatrix"&&I.instanceMatrix&&(Xe=I.instanceMatrix),Se==="instanceColor"&&I.instanceColor&&(Xe=I.instanceColor)),Xe!==void 0){let dt=Xe.normalized,It=Xe.itemSize,zt=e.get(Xe);if(zt===void 0)continue;let Ln=zt.buffer,De=zt.type,$e=zt.bytesPerElement,bt=De===i.INT||De===i.UNSIGNED_INT||Xe.gpuType===Vh;if(Xe.isInterleavedBufferAttribute){let qe=Xe.data,kt=qe.stride,on=Xe.offset;if(qe.isInstancedInterleavedBuffer){for(let nn=0;nn<we.locationSize;nn++)y(we.location+nn,qe.meshPerAttribute);I.isInstancedMesh!==!0&&_e._maxInstanceCount===void 0&&(_e._maxInstanceCount=qe.meshPerAttribute*qe.count)}else for(let nn=0;nn<we.locationSize;nn++)w(we.location+nn);i.bindBuffer(i.ARRAY_BUFFER,Ln);for(let nn=0;nn<we.locationSize;nn++)B(we.location+nn,It/we.locationSize,De,dt,kt*$e,(on+It/we.locationSize*nn)*$e,bt)}else{if(Xe.isInstancedBufferAttribute){for(let qe=0;qe<we.locationSize;qe++)y(we.location+qe,Xe.meshPerAttribute);I.isInstancedMesh!==!0&&_e._maxInstanceCount===void 0&&(_e._maxInstanceCount=Xe.meshPerAttribute*Xe.count)}else for(let qe=0;qe<we.locationSize;qe++)w(we.location+qe);i.bindBuffer(i.ARRAY_BUFFER,Ln);for(let qe=0;qe<we.locationSize;qe++)B(we.location+qe,It/we.locationSize,De,dt,It*$e,It/we.locationSize*qe*$e,bt)}}else if(Me!==void 0){let dt=Me[Se];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(we.location,dt);break;case 3:i.vertexAttrib3fv(we.location,dt);break;case 4:i.vertexAttrib4fv(we.location,dt);break;default:i.vertexAttrib1fv(we.location,dt)}}}}Z()}function re(){ce();for(let I in n){let K=n[I];for(let X in K){let _e=K[X];for(let be in _e)m(_e[be].object),delete _e[be];delete K[X]}delete n[I]}}function Y(I){if(n[I.id]===void 0)return;let K=n[I.id];for(let X in K){let _e=K[X];for(let be in _e)m(_e[be].object),delete _e[be];delete K[X]}delete n[I.id]}function ee(I){for(let K in n){let X=n[K];if(X[I.id]===void 0)continue;let _e=X[I.id];for(let be in _e)m(_e[be].object),delete _e[be];delete X[I.id]}}function ce(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:ce,resetDefaultState:O,dispose:re,releaseStatesOfGeometry:Y,releaseStatesOfProgram:ee,initAttributes:A,enableAttribute:w,disableUnusedAttributes:Z}}function iM(i,e,t){let n;function s(c){n=c}function r(c,m){i.drawArrays(n,c,m),t.update(m,n,1)}function a(c,m,g){g!==0&&(i.drawArraysInstanced(n,c,m,g),t.update(m,n,g))}function o(c,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,m,0,g);let v=0;for(let x=0;x<g;x++)v+=m[x];t.update(v,n,1)}function u(c,m,g,_){if(g===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<c.length;x++)a(c[x],m[x],_[x]);else{v.multiDrawArraysInstancedWEBGL(n,c,0,m,0,_,0,g);let x=0;for(let A=0;A<g;A++)x+=m[A]*_[A];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function sM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let ee=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(ee.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(ee){return!(ee!==Rs&&n.convert(ee)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(ee){let ce=ee===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(ee!==yr&&n.convert(ee)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&ee!==$s&&!ce)}function u(ee){if(ee==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";ee="mediump"}return ee==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",m=u(c);m!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",m,"instead."),c=m);let g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),w=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),Z=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),re=x>0,Y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:v,maxVertexTextures:x,maxTextureSize:A,maxCubemapSize:w,maxAttributes:y,maxVertexUniforms:Z,maxVaryings:B,maxFragmentUniforms:D,vertexTextures:re,maxSamples:Y}}function rM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zs,o=new vn,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let v=g.length!==0||_||n!==0||s;return s=_,n=g.length,v},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,_){t=m(g,_,0)},this.setState=function(g,_,v){let x=g.clippingPlanes,A=g.clipIntersection,w=g.clipShadows,y=i.get(g);if(!s||x===null||x.length===0||r&&!w)r?m(null):c();else{let Z=r?0:n,B=Z*4,D=y.clippingState||null;u.value=D,D=m(x,_,B,v);for(let re=0;re!==B;++re)D[re]=t[re];y.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=Z}};function c(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(g,_,v,x){let A=g!==null?g.length:0,w=null;if(A!==0){if(w=u.value,x!==!0||w===null){let y=v+A*4,Z=_.matrixWorldInverse;o.getNormalMatrix(Z),(w===null||w.length<y)&&(w=new Float32Array(y));for(let B=0,D=v;B!==A;++B,D+=4)a.copy(g[B]).applyMatrix4(Z,o),a.normal.toArray(w,D),w[D+3]=a.constant}u.value=w,u.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,w}}function aM(i){let e=new WeakMap;function t(a,o){return o===zh?a.mapping=ro:o===kh&&(a.mapping=ao),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===zh||o===kh)if(e.has(a)){let u=e.get(a).texture;return t(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let c=new th(u.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ll=4,ov=[.125,.215,.35,.446,.526,.582],po=20,tm=new il,lv=new hn,nm=null,im=0,sm=0,rm=!1,fo=(1+Math.sqrt(5))/2,ol=1/fo,cv=[new ie(-fo,ol,0),new ie(fo,ol,0),new ie(-ol,0,fo),new ie(ol,0,fo),new ie(0,fo,-ol),new ie(0,fo,ol),new ie(-1,1,-1),new ie(1,1,-1),new ie(-1,1,1),new ie(1,1,1)],Ef=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){nm=this._renderer.getRenderTarget(),im=this._renderer.getActiveCubeFace(),sm=this._renderer.getActiveMipmapLevel(),rm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nm,im,sm),this._renderer.xr.enabled=rm,e.scissorTest=!1,Sf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ro||e.mapping===ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nm=this._renderer.getRenderTarget(),im=this._renderer.getActiveCubeFace(),sm=this._renderer.getActiveMipmapLevel(),rm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bs,minFilter:Bs,generateMipmaps:!1,type:os,format:Rs,colorSpace:Qa,depthBuffer:!1},s=uv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uv(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oM(r)),this._blurMaterial=lM(r,e,t)}return s}_compileMaterial(e){let t=new Vn(this._lodPlanes[0],e);this._renderer.compile(t,tm)}_sceneToCubeUV(e,t,n,s){let o=new rs(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,_=m.toneMapping;m.getClearColor(lv),m.toneMapping=qr,m.autoClear=!1;let v=new eo({name:"PMREM.Background",side:Ki,depthWrite:!1,depthTest:!1}),x=new Vn(new Qo,v),A=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,A=!0):(v.color.copy(lv),A=!0);for(let y=0;y<6;y++){let Z=y%3;Z===0?(o.up.set(0,u[y],0),o.lookAt(c[y],0,0)):Z===1?(o.up.set(0,0,u[y]),o.lookAt(0,c[y],0)):(o.up.set(0,u[y],0),o.lookAt(0,0,c[y]));let B=this._cubeSize;Sf(s,Z*B,y>2?B:0,B,B),m.setRenderTarget(s),A&&m.render(x,o),m.render(e,o)}x.geometry.dispose(),x.material.dispose(),m.toneMapping=_,m.autoClear=g,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ro||e.mapping===ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hv());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Vn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let u=this._cubeSize;Sf(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,tm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cv[(s-r-1)%cv.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let u=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let m=3,g=new Vn(this._lodPlanes[s],c),_=c.uniforms,v=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*v):2*Math.PI/(2*po-1),A=r/x,w=isFinite(r)?1+Math.floor(m*A):po;w>po&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${w} samples when the maximum is set to ${po}`);let y=[],Z=0;for(let ee=0;ee<po;++ee){let ce=ee/A,O=Math.exp(-ce*ce/2);y.push(O),ee===0?Z+=O:ee<w&&(Z+=2*O)}for(let ee=0;ee<y.length;ee++)y[ee]=y[ee]/Z;_.envMap.value=e.texture,_.samples.value=w,_.weights.value=y,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:B}=this;_.dTheta.value=x,_.mipInt.value=B-n;let D=this._sizeLods[s],re=3*D*(s>B-ll?s-B+ll:0),Y=4*(this._cubeSize-D);Sf(t,re,Y,3*D,2*D),u.setRenderTarget(t),u.render(g,tm)}};function oM(i){let e=[],t=[],n=[],s=i,r=i-ll+1+ov.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let u=1/o;a>i-ll?u=ov[a-i+ll-1]:a===0&&(u=0),n.push(u);let c=1/(o-2),m=-c,g=1+c,_=[m,m,g,m,g,g,m,m,g,g,m,g],v=6,x=6,A=3,w=2,y=1,Z=new Float32Array(A*x*v),B=new Float32Array(w*x*v),D=new Float32Array(y*x*v);for(let Y=0;Y<v;Y++){let ee=Y%3*2/3-1,ce=Y>2?0:-1,O=[ee,ce,0,ee+2/3,ce,0,ee+2/3,ce+1,0,ee,ce,0,ee+2/3,ce+1,0,ee,ce+1,0];Z.set(O,A*x*Y),B.set(_,w*x*Y);let I=[Y,Y,Y,Y,Y,Y];D.set(I,y*x*Y)}let re=new ni;re.setAttribute("position",new tn(Z,A)),re.setAttribute("uv",new tn(B,w)),re.setAttribute("faceIndex",new tn(D,y)),e.push(re),s>ll&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uv(i,e,t){let n=new Ai(i,e,t);return n.texture.mapping=bc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sf(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function lM(i,e,t){let n=new Float32Array(po),s=new ie(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:po,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mm(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function hv(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mm(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function fv(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function mm(){return`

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
	`}function cM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let u=o.mapping,c=u===zh||u===kh,m=u===ro||u===ao;if(c||m){let g=e.get(o),_=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new Ef(i)),g=c?t.fromEquirectangular(o,g):t.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),g.texture;if(g!==void 0)return g.texture;{let v=o.image;return c&&v&&v.height>0||m&&v&&s(v)?(t===null&&(t=new Ef(i)),g=c?t.fromEquirectangular(o):t.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),o.addEventListener("dispose",r),g.texture):null}}}return o}function s(o){let u=0,c=6;for(let m=0;m<c;m++)o[m]!==void 0&&u++;return u===c}function r(o){let u=o.target;u.removeEventListener("dispose",r);let c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function uM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hM(i,e,t,n){let s={},r=new WeakMap;function a(g){let _=g.target;_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",a),delete s[_.id];let v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(g,_){return s[_.id]===!0||(_.addEventListener("dispose",a),s[_.id]=!0,t.memory.geometries++),_}function u(g){let _=g.attributes;for(let v in _)e.update(_[v],i.ARRAY_BUFFER)}function c(g){let _=[],v=g.index,x=g.attributes.position,A=0;if(v!==null){let Z=v.array;A=v.version;for(let B=0,D=Z.length;B<D;B+=3){let re=Z[B+0],Y=Z[B+1],ee=Z[B+2];_.push(re,Y,Y,ee,ee,re)}}else if(x!==void 0){let Z=x.array;A=x.version;for(let B=0,D=Z.length/3-1;B<D;B+=3){let re=B+0,Y=B+1,ee=B+2;_.push(re,Y,Y,ee,ee,re)}}else return;let w=new(Kp(_)?nc:tc)(_,1);w.version=A;let y=r.get(g);y&&e.remove(y),r.set(g,w)}function m(g){let _=r.get(g);if(_){let v=g.index;v!==null&&_.version<v.version&&c(g)}else c(g);return r.get(g)}return{get:o,update:u,getWireframeAttribute:m}}function fM(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function u(_,v){i.drawElements(n,v,r,_*a),t.update(v,n,1)}function c(_,v,x){x!==0&&(i.drawElementsInstanced(n,v,r,_*a,x),t.update(v,n,x))}function m(_,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,r,_,0,x);let w=0;for(let y=0;y<x;y++)w+=v[y];t.update(w,n,1)}function g(_,v,x,A){if(x===0)return;let w=e.get("WEBGL_multi_draw");if(w===null)for(let y=0;y<_.length;y++)c(_[y]/a,v[y],A[y]);else{w.multiDrawElementsInstancedWEBGL(n,v,0,r,_,0,A,0,x);let y=0;for(let Z=0;Z<x;Z++)y+=v[Z]*A[Z];t.update(y,n,1)}}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function dM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pM(i,e,t){let n=new WeakMap,s=new $n;function r(a,o,u){let c=a.morphTargetInfluences,m=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=m!==void 0?m.length:0,_=n.get(o);if(_===void 0||_.count!==g){let O=function(){ee.dispose(),n.delete(o),o.removeEventListener("dispose",O)};_!==void 0&&_.texture.dispose();let v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,w=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],Z=o.morphAttributes.color||[],B=0;v===!0&&(B=1),x===!0&&(B=2),A===!0&&(B=3);let D=o.attributes.position.count*B,re=1;D>e.maxTextureSize&&(re=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let Y=new Float32Array(D*re*4*g),ee=new ec(Y,D,re,g);ee.type=$s,ee.needsUpdate=!0;let ce=B*4;for(let I=0;I<g;I++){let K=w[I],X=y[I],_e=Z[I],be=D*re*4*I;for(let ze=0;ze<K.count;ze++){let Me=ze*ce;v===!0&&(s.fromBufferAttribute(K,ze),Y[be+Me+0]=s.x,Y[be+Me+1]=s.y,Y[be+Me+2]=s.z,Y[be+Me+3]=0),x===!0&&(s.fromBufferAttribute(X,ze),Y[be+Me+4]=s.x,Y[be+Me+5]=s.y,Y[be+Me+6]=s.z,Y[be+Me+7]=0),A===!0&&(s.fromBufferAttribute(_e,ze),Y[be+Me+8]=s.x,Y[be+Me+9]=s.y,Y[be+Me+10]=s.z,Y[be+Me+11]=_e.itemSize===4?s.w:1)}}_={count:g,texture:ee,size:new Je(D,re)},n.set(o,_),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let A=0;A<c.length;A++)v+=c[A];let x=o.morphTargetsRelative?1:1-v;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:r}}function mM(i,e,t,n){let s=new WeakMap;function r(u){let c=n.render.frame,m=u.geometry,g=e.get(u,m);if(s.get(g)!==c&&(e.update(g),s.set(g,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),s.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){let _=u.skeleton;s.get(_)!==c&&(_.update(),s.set(_,c))}return g}function a(){s=new WeakMap}function o(u){let c=u.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Iv=new Yi,dv=new oc(1,1),Lv=new ec,Dv=new ju,Uv=new sc,pv=[],mv=[],gv=new Float32Array(16),vv=new Float32Array(9),xv=new Float32Array(4);function ul(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pv[s];if(r===void 0&&(r=new Float32Array(s),pv[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Fi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ni(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Af(i,e){let t=mv[e];t===void 0&&(t=new Int32Array(e),mv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fi(t,e))return;i.uniform2fv(this.addr,e),Ni(t,e)}}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fi(t,e))return;i.uniform3fv(this.addr,e),Ni(t,e)}}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fi(t,e))return;i.uniform4fv(this.addr,e),Ni(t,e)}}function yM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ni(t,e)}else{if(Fi(t,n))return;xv.set(n),i.uniformMatrix2fv(this.addr,!1,xv),Ni(t,n)}}function MM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ni(t,e)}else{if(Fi(t,n))return;vv.set(n),i.uniformMatrix3fv(this.addr,!1,vv),Ni(t,n)}}function bM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ni(t,e)}else{if(Fi(t,n))return;gv.set(n),i.uniformMatrix4fv(this.addr,!1,gv),Ni(t,n)}}function SM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fi(t,e))return;i.uniform2iv(this.addr,e),Ni(t,e)}}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fi(t,e))return;i.uniform3iv(this.addr,e),Ni(t,e)}}function TM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fi(t,e))return;i.uniform4iv(this.addr,e),Ni(t,e)}}function AM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fi(t,e))return;i.uniform2uiv(this.addr,e),Ni(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fi(t,e))return;i.uniform3uiv(this.addr,e),Ni(t,e)}}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fi(t,e))return;i.uniform4uiv(this.addr,e),Ni(t,e)}}function IM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dv.compareFunction=Zp,r=dv):r=Iv,t.setTexture2D(e||r,s)}function LM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dv,s)}function DM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Uv,s)}function UM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lv,s)}function FM(i){switch(i){case 5126:return gM;case 35664:return vM;case 35665:return xM;case 35666:return _M;case 35674:return yM;case 35675:return MM;case 35676:return bM;case 5124:case 35670:return SM;case 35667:case 35671:return wM;case 35668:case 35672:return EM;case 35669:case 35673:return TM;case 5125:return AM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return UM}}function NM(i,e){i.uniform1fv(this.addr,e)}function BM(i,e){let t=ul(e,this.size,2);i.uniform2fv(this.addr,t)}function OM(i,e){let t=ul(e,this.size,3);i.uniform3fv(this.addr,t)}function zM(i,e){let t=ul(e,this.size,4);i.uniform4fv(this.addr,t)}function kM(i,e){let t=ul(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function HM(i,e){let t=ul(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function VM(i,e){let t=ul(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function GM(i,e){i.uniform1iv(this.addr,e)}function WM(i,e){i.uniform2iv(this.addr,e)}function qM(i,e){i.uniform3iv(this.addr,e)}function XM(i,e){i.uniform4iv(this.addr,e)}function ZM(i,e){i.uniform1uiv(this.addr,e)}function YM(i,e){i.uniform2uiv(this.addr,e)}function KM(i,e){i.uniform3uiv(this.addr,e)}function $M(i,e){i.uniform4uiv(this.addr,e)}function JM(i,e,t){let n=this.cache,s=e.length,r=Af(t,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Iv,r[a])}function QM(i,e,t){let n=this.cache,s=e.length,r=Af(t,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dv,r[a])}function jM(i,e,t){let n=this.cache,s=e.length,r=Af(t,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Uv,r[a])}function eb(i,e,t){let n=this.cache,s=e.length,r=Af(t,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lv,r[a])}function tb(i){switch(i){case 5126:return NM;case 35664:return BM;case 35665:return OM;case 35666:return zM;case 35674:return kM;case 35675:return HM;case 35676:return VM;case 5124:case 35670:return GM;case 35667:case 35671:return WM;case 35668:case 35672:return qM;case 35669:case 35673:return XM;case 5125:return ZM;case 36294:return YM;case 36295:return KM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return QM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return eb}}var om=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=FM(t.type)}},lm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tb(t.type)}},cm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},am=/(\w+)(\])?(\[|\.)?/g;function _v(i,e){i.seq.push(e),i.map[e.id]=e}function nb(i,e,t){let n=i.name,s=n.length;for(am.lastIndex=0;;){let r=am.exec(n),a=am.lastIndex,o=r[1],u=r[2]==="]",c=r[3];if(u&&(o=o|0),c===void 0||c==="["&&a+2===s){_v(t,c===void 0?new om(o,i,e):new lm(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new cm(o),_v(t,g)),t=g}}}var cl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);nb(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ib=37297,sb=0;function rb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mv=new vn;function ab(i){Dn._getMatrix(Mv,Dn.workingColorSpace,i);let e=`mat3( ${Mv.elements.map(t=>t.toFixed(4))} )`;switch(Dn.getTransfer(i)){case Jl:return[e,"LinearTransferOETF"];case Zn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+rb(i.getShaderSource(e),a)}else return s}function ob(i,e){let t=ab(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lb(i,e){let t;switch(e){case Uh:t="Linear";break;case Fh:t="Reinhard";break;case Nh:t="Cineon";break;case Bh:t="ACESFilmic";break;case Oh:t="AgX";break;case sl:t="Neutral";break;case zg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wf=new ie;function cb(){Dn.getLuminanceCoefficients(wf);let i=wf.x.toFixed(4),e=wf.y.toFixed(4),t=wf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function hb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Cc(i){return i!==""}function Sv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var db=/^[ \t]*#include +<([\w\d./]+)>/gm;function um(i){return i.replace(db,mb)}var pb=new Map;function mb(i,e){let t=yn[e];if(t===void 0){let n=pb.get(e);if(n!==void 0)t=yn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return um(t)}var gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ev(i){return i.replace(gb,vb)}function vb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function xb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===yg?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_r&&(e="SHADOWMAP_TYPE_VSM"),e}function _b(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ro:case ao:e="ENVMAP_TYPE_CUBE";break;case bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ao&&(e="ENVMAP_MODE_REFRACTION"),e}function Mb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fp:e="ENVMAP_BLENDING_MULTIPLY";break;case Bg:e="ENVMAP_BLENDING_MIX";break;case Og:e="ENVMAP_BLENDING_ADD";break}return e}function bb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,u=xb(t),c=_b(t),m=yb(t),g=Mb(t),_=bb(t),v=ub(t),x=hb(r),A=s.createProgram(),w,y,Z=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cc).join(`
`),w.length>0&&(w+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cc).join(`
`),y.length>0&&(y+=`
`)):(w=[Tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),y=[Tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qr?"#define TONE_MAPPING":"",t.toneMapping!==qr?yn.tonemapping_pars_fragment:"",t.toneMapping!==qr?lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yn.colorspace_pars_fragment,ob("linearToOutputTexel",t.outputColorSpace),cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cc).join(`
`)),a=um(a),a=Sv(a,t),a=wv(a,t),o=um(o),o=Sv(o,t),o=wv(o,t),a=Ev(a),o=Ev(o),t.isRawShaderMaterial!==!0&&(Z=`#version 300 es
`,w=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,y=["#define varying in",t.glslVersion===Yp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let B=Z+w+a,D=Z+y+o,re=yv(s,s.VERTEX_SHADER,B),Y=yv(s,s.FRAGMENT_SHADER,D);s.attachShader(A,re),s.attachShader(A,Y),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function ee(K){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(A).trim(),_e=s.getShaderInfoLog(re).trim(),be=s.getShaderInfoLog(Y).trim(),ze=!0,Me=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(ze=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,re,Y);else{let Se=bv(s,re,"vertex"),we=bv(s,Y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+X+`
`+Se+`
`+we)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(_e===""||be==="")&&(Me=!1);Me&&(K.diagnostics={runnable:ze,programLog:X,vertexShader:{log:_e,prefix:w},fragmentShader:{log:be,prefix:y}})}s.deleteShader(re),s.deleteShader(Y),ce=new cl(s,A),O=fb(s,A)}let ce;this.getUniforms=function(){return ce===void 0&&ee(this),ce};let O;this.getAttributes=function(){return O===void 0&&ee(this),O};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(A,ib)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sb++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=re,this.fragmentShader=Y,this}var wb=0,hm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fm(e),t.set(e,n)),n}},fm=class{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}};function Eb(i,e,t,n,s,r,a){let o=new Jo,u=new hm,c=new Set,m=[],g=s.logarithmicDepthBuffer,_=s.vertexTextures,v=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(O){return c.add(O),O===0?"uv":`uv${O}`}function w(O,I,K,X,_e){let be=X.fog,ze=_e.geometry,Me=O.isMeshStandardMaterial?X.environment:null,Se=(O.isMeshStandardMaterial?t:e).get(O.envMap||Me),we=Se&&Se.mapping===bc?Se.image.height:null,Xe=x[O.type];O.precision!==null&&(v=s.getMaxPrecision(O.precision),v!==O.precision&&console.warn("THREE.WebGLProgram.getParameters:",O.precision,"not supported, using",v,"instead."));let dt=ze.morphAttributes.position||ze.morphAttributes.normal||ze.morphAttributes.color,It=dt!==void 0?dt.length:0,zt=0;ze.morphAttributes.position!==void 0&&(zt=1),ze.morphAttributes.normal!==void 0&&(zt=2),ze.morphAttributes.color!==void 0&&(zt=3);let Ln,De,$e,bt;if(Xe){let On=Mr[Xe];Ln=On.vertexShader,De=On.fragmentShader}else Ln=O.vertexShader,De=O.fragmentShader,u.update(O),$e=u.getVertexShaderID(O),bt=u.getFragmentShaderID(O);let qe=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),on=_e.isInstancedMesh===!0,nn=_e.isBatchedMesh===!0,Mn=!!O.map,Ve=!!O.matcap,Qe=!!Se,k=!!O.aoMap,Gt=!!O.lightMap,Ze=!!O.bumpMap,At=!!O.normalMap,tt=!!O.displacementMap,Rt=!!O.emissiveMap,st=!!O.metalnessMap,U=!!O.roughnessMap,C=O.anisotropy>0,oe=O.clearcoat>0,Le=O.dispersion>0,Be=O.iridescence>0,Fe=O.sheen>0,Nt=O.transmission>0,lt=C&&!!O.anisotropyMap,pt=oe&&!!O.clearcoatMap,xn=oe&&!!O.clearcoatNormalMap,Ke=oe&&!!O.clearcoatRoughnessMap,Ct=Be&&!!O.iridescenceMap,Ut=Be&&!!O.iridescenceThicknessMap,Qt=Fe&&!!O.sheenColorMap,xt=Fe&&!!O.sheenRoughnessMap,In=!!O.specularMap,dn=!!O.specularColorMap,Jn=!!O.specularIntensityMap,te=Nt&&!!O.transmissionMap,nt=Nt&&!!O.thicknessMap,Ae=!!O.gradientMap,ke=!!O.alphaMap,rt=O.alphaTest>0,at=!!O.alphaHash,gt=!!O.extensions,Gn=qr;O.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(Gn=i.toneMapping);let ci={shaderID:Xe,shaderType:O.type,shaderName:O.name,vertexShader:Ln,fragmentShader:De,defines:O.defines,customVertexShaderID:$e,customFragmentShaderID:bt,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:v,batching:nn,batchingColor:nn&&_e._colorsTexture!==null,instancing:on,instancingColor:on&&_e.instanceColor!==null,instancingMorph:on&&_e.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Qa,alphaToCoverage:!!O.alphaToCoverage,map:Mn,matcap:Ve,envMap:Qe,envMapMode:Qe&&Se.mapping,envMapCubeUVHeight:we,aoMap:k,lightMap:Gt,bumpMap:Ze,normalMap:At,displacementMap:_&&tt,emissiveMap:Rt,normalMapObjectSpace:At&&O.normalMapType===Wg,normalMapTangentSpace:At&&O.normalMapType===Gg,metalnessMap:st,roughnessMap:U,anisotropy:C,anisotropyMap:lt,clearcoat:oe,clearcoatMap:pt,clearcoatNormalMap:xn,clearcoatRoughnessMap:Ke,dispersion:Le,iridescence:Be,iridescenceMap:Ct,iridescenceThicknessMap:Ut,sheen:Fe,sheenColorMap:Qt,sheenRoughnessMap:xt,specularMap:In,specularColorMap:dn,specularIntensityMap:Jn,transmission:Nt,transmissionMap:te,thicknessMap:nt,gradientMap:Ae,opaque:O.transparent===!1&&O.blending===Ka&&O.alphaToCoverage===!1,alphaMap:ke,alphaTest:rt,alphaHash:at,combine:O.combine,mapUv:Mn&&A(O.map.channel),aoMapUv:k&&A(O.aoMap.channel),lightMapUv:Gt&&A(O.lightMap.channel),bumpMapUv:Ze&&A(O.bumpMap.channel),normalMapUv:At&&A(O.normalMap.channel),displacementMapUv:tt&&A(O.displacementMap.channel),emissiveMapUv:Rt&&A(O.emissiveMap.channel),metalnessMapUv:st&&A(O.metalnessMap.channel),roughnessMapUv:U&&A(O.roughnessMap.channel),anisotropyMapUv:lt&&A(O.anisotropyMap.channel),clearcoatMapUv:pt&&A(O.clearcoatMap.channel),clearcoatNormalMapUv:xn&&A(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ke&&A(O.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&A(O.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&A(O.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&A(O.sheenColorMap.channel),sheenRoughnessMapUv:xt&&A(O.sheenRoughnessMap.channel),specularMapUv:In&&A(O.specularMap.channel),specularColorMapUv:dn&&A(O.specularColorMap.channel),specularIntensityMapUv:Jn&&A(O.specularIntensityMap.channel),transmissionMapUv:te&&A(O.transmissionMap.channel),thicknessMapUv:nt&&A(O.thicknessMap.channel),alphaMapUv:ke&&A(O.alphaMap.channel),vertexTangents:!!ze.attributes.tangent&&(At||C),vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!ze.attributes.color&&ze.attributes.color.itemSize===4,pointsUvs:_e.isPoints===!0&&!!ze.attributes.uv&&(Mn||ke),fog:!!be,useFog:O.fog===!0,fogExp2:!!be&&be.isFogExp2,flatShading:O.flatShading===!0,sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:kt,skinning:_e.isSkinnedMesh===!0,morphTargets:ze.morphAttributes.position!==void 0,morphNormals:ze.morphAttributes.normal!==void 0,morphColors:ze.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:zt,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:O.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gn,decodeVideoTexture:Mn&&O.map.isVideoTexture===!0&&Dn.getTransfer(O.map.colorSpace)===Zn,decodeVideoTextureEmissive:Rt&&O.emissiveMap.isVideoTexture===!0&&Dn.getTransfer(O.emissiveMap.colorSpace)===Zn,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===Ui,flipSided:O.side===Ki,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:gt&&O.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&O.extensions.multiDraw===!0||nn)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return ci.vertexUv1s=c.has(1),ci.vertexUv2s=c.has(2),ci.vertexUv3s=c.has(3),c.clear(),ci}function y(O){let I=[];if(O.shaderID?I.push(O.shaderID):(I.push(O.customVertexShaderID),I.push(O.customFragmentShaderID)),O.defines!==void 0)for(let K in O.defines)I.push(K),I.push(O.defines[K]);return O.isRawShaderMaterial===!1&&(Z(I,O),B(I,O),I.push(i.outputColorSpace)),I.push(O.customProgramCacheKey),I.join()}function Z(O,I){O.push(I.precision),O.push(I.outputColorSpace),O.push(I.envMapMode),O.push(I.envMapCubeUVHeight),O.push(I.mapUv),O.push(I.alphaMapUv),O.push(I.lightMapUv),O.push(I.aoMapUv),O.push(I.bumpMapUv),O.push(I.normalMapUv),O.push(I.displacementMapUv),O.push(I.emissiveMapUv),O.push(I.metalnessMapUv),O.push(I.roughnessMapUv),O.push(I.anisotropyMapUv),O.push(I.clearcoatMapUv),O.push(I.clearcoatNormalMapUv),O.push(I.clearcoatRoughnessMapUv),O.push(I.iridescenceMapUv),O.push(I.iridescenceThicknessMapUv),O.push(I.sheenColorMapUv),O.push(I.sheenRoughnessMapUv),O.push(I.specularMapUv),O.push(I.specularColorMapUv),O.push(I.specularIntensityMapUv),O.push(I.transmissionMapUv),O.push(I.thicknessMapUv),O.push(I.combine),O.push(I.fogExp2),O.push(I.sizeAttenuation),O.push(I.morphTargetsCount),O.push(I.morphAttributeCount),O.push(I.numDirLights),O.push(I.numPointLights),O.push(I.numSpotLights),O.push(I.numSpotLightMaps),O.push(I.numHemiLights),O.push(I.numRectAreaLights),O.push(I.numDirLightShadows),O.push(I.numPointLightShadows),O.push(I.numSpotLightShadows),O.push(I.numSpotLightShadowsWithMaps),O.push(I.numLightProbes),O.push(I.shadowMapType),O.push(I.toneMapping),O.push(I.numClippingPlanes),O.push(I.numClipIntersection),O.push(I.depthPacking)}function B(O,I){o.disableAll(),I.supportsVertexTextures&&o.enable(0),I.instancing&&o.enable(1),I.instancingColor&&o.enable(2),I.instancingMorph&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),I.dispersion&&o.enable(20),I.batchingColor&&o.enable(21),O.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reverseDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),O.push(o.mask)}function D(O){let I=x[O.type],K;if(I){let X=Mr[I];K=Zr.clone(X.uniforms)}else K=O.uniforms;return K}function re(O,I){let K;for(let X=0,_e=m.length;X<_e;X++){let be=m[X];if(be.cacheKey===I){K=be,++K.usedTimes;break}}return K===void 0&&(K=new Sb(i,I,O,r),m.push(K)),K}function Y(O){if(--O.usedTimes===0){let I=m.indexOf(O);m[I]=m[m.length-1],m.pop(),O.destroy()}}function ee(O){u.remove(O)}function ce(){u.dispose()}return{getParameters:w,getProgramCacheKey:y,getUniforms:D,acquireProgram:re,releaseProgram:Y,releaseShaderCache:ee,programs:m,dispose:ce}}function Tb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,u){i.get(a)[o]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ab(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Av(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(g,_,v,x,A,w){let y=i[e];return y===void 0?(y={id:g.id,object:g,geometry:_,material:v,groupOrder:x,renderOrder:g.renderOrder,z:A,group:w},i[e]=y):(y.id=g.id,y.object=g,y.geometry=_,y.material=v,y.groupOrder=x,y.renderOrder=g.renderOrder,y.z=A,y.group=w),e++,y}function o(g,_,v,x,A,w){let y=a(g,_,v,x,A,w);v.transmission>0?n.push(y):v.transparent===!0?s.push(y):t.push(y)}function u(g,_,v,x,A,w){let y=a(g,_,v,x,A,w);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function c(g,_){t.length>1&&t.sort(g||Ab),n.length>1&&n.sort(_||Av),s.length>1&&s.sort(_||Av)}function m(){for(let g=e,_=i.length;g<_;g++){let v=i[g];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:u,finish:m,sort:c}}function Rb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rv,i.set(n,[a])):s>=r.length?(a=new Rv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ie,color:new hn};break;case"SpotLight":t={position:new ie,direction:new ie,color:new hn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new hn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new hn,groundColor:new hn};break;case"RectAreaLight":t={color:new hn,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function Pb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ib=0;function Lb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Db(i){let e=new Cb,t=Pb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ie);let s=new ie,r=new li,a=new li;function o(c){let m=0,g=0,_=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let v=0,x=0,A=0,w=0,y=0,Z=0,B=0,D=0,re=0,Y=0,ee=0;c.sort(Lb);for(let O=0,I=c.length;O<I;O++){let K=c[O],X=K.color,_e=K.intensity,be=K.distance,ze=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)m+=X.r*_e,g+=X.g*_e,_+=X.b*_e;else if(K.isLightProbe){for(let Me=0;Me<9;Me++)n.probe[Me].addScaledVector(K.sh.coefficients[Me],_e);ee++}else if(K.isDirectionalLight){let Me=e.get(K);if(Me.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let Se=K.shadow,we=t.get(K);we.shadowIntensity=Se.intensity,we.shadowBias=Se.bias,we.shadowNormalBias=Se.normalBias,we.shadowRadius=Se.radius,we.shadowMapSize=Se.mapSize,n.directionalShadow[v]=we,n.directionalShadowMap[v]=ze,n.directionalShadowMatrix[v]=K.shadow.matrix,Z++}n.directional[v]=Me,v++}else if(K.isSpotLight){let Me=e.get(K);Me.position.setFromMatrixPosition(K.matrixWorld),Me.color.copy(X).multiplyScalar(_e),Me.distance=be,Me.coneCos=Math.cos(K.angle),Me.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),Me.decay=K.decay,n.spot[A]=Me;let Se=K.shadow;if(K.map&&(n.spotLightMap[re]=K.map,re++,Se.updateMatrices(K),K.castShadow&&Y++),n.spotLightMatrix[A]=Se.matrix,K.castShadow){let we=t.get(K);we.shadowIntensity=Se.intensity,we.shadowBias=Se.bias,we.shadowNormalBias=Se.normalBias,we.shadowRadius=Se.radius,we.shadowMapSize=Se.mapSize,n.spotShadow[A]=we,n.spotShadowMap[A]=ze,D++}A++}else if(K.isRectAreaLight){let Me=e.get(K);Me.color.copy(X).multiplyScalar(_e),Me.halfWidth.set(K.width*.5,0,0),Me.halfHeight.set(0,K.height*.5,0),n.rectArea[w]=Me,w++}else if(K.isPointLight){let Me=e.get(K);if(Me.color.copy(K.color).multiplyScalar(K.intensity),Me.distance=K.distance,Me.decay=K.decay,K.castShadow){let Se=K.shadow,we=t.get(K);we.shadowIntensity=Se.intensity,we.shadowBias=Se.bias,we.shadowNormalBias=Se.normalBias,we.shadowRadius=Se.radius,we.shadowMapSize=Se.mapSize,we.shadowCameraNear=Se.camera.near,we.shadowCameraFar=Se.camera.far,n.pointShadow[x]=we,n.pointShadowMap[x]=ze,n.pointShadowMatrix[x]=K.shadow.matrix,B++}n.point[x]=Me,x++}else if(K.isHemisphereLight){let Me=e.get(K);Me.skyColor.copy(K.color).multiplyScalar(_e),Me.groundColor.copy(K.groundColor).multiplyScalar(_e),n.hemi[y]=Me,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=g,n.ambient[2]=_;let ce=n.hash;(ce.directionalLength!==v||ce.pointLength!==x||ce.spotLength!==A||ce.rectAreaLength!==w||ce.hemiLength!==y||ce.numDirectionalShadows!==Z||ce.numPointShadows!==B||ce.numSpotShadows!==D||ce.numSpotMaps!==re||ce.numLightProbes!==ee)&&(n.directional.length=v,n.spot.length=A,n.rectArea.length=w,n.point.length=x,n.hemi.length=y,n.directionalShadow.length=Z,n.directionalShadowMap.length=Z,n.pointShadow.length=B,n.pointShadowMap.length=B,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=Z,n.pointShadowMatrix.length=B,n.spotLightMatrix.length=D+re-Y,n.spotLightMap.length=re,n.numSpotLightShadowsWithMaps=Y,n.numLightProbes=ee,ce.directionalLength=v,ce.pointLength=x,ce.spotLength=A,ce.rectAreaLength=w,ce.hemiLength=y,ce.numDirectionalShadows=Z,ce.numPointShadows=B,ce.numSpotShadows=D,ce.numSpotMaps=re,ce.numLightProbes=ee,n.version=Ib++)}function u(c,m){let g=0,_=0,v=0,x=0,A=0,w=m.matrixWorldInverse;for(let y=0,Z=c.length;y<Z;y++){let B=c[y];if(B.isDirectionalLight){let D=n.directional[g];D.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(w),g++}else if(B.isSpotLight){let D=n.spot[v];D.position.setFromMatrixPosition(B.matrixWorld),D.position.applyMatrix4(w),D.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(w),v++}else if(B.isRectAreaLight){let D=n.rectArea[x];D.position.setFromMatrixPosition(B.matrixWorld),D.position.applyMatrix4(w),a.identity(),r.copy(B.matrixWorld),r.premultiply(w),a.extractRotation(r),D.halfWidth.set(B.width*.5,0,0),D.halfHeight.set(0,B.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),x++}else if(B.isPointLight){let D=n.point[_];D.position.setFromMatrixPosition(B.matrixWorld),D.position.applyMatrix4(w),_++}else if(B.isHemisphereLight){let D=n.hemi[A];D.direction.setFromMatrixPosition(B.matrixWorld),D.direction.transformDirection(w),A++}}}return{setup:o,setupView:u,state:n}}function Cv(i){let e=new Db(i),t=[],n=[];function s(m){c.camera=m,t.length=0,n.length=0}function r(m){t.push(m)}function a(m){n.push(m)}function o(){e.setup(t)}function u(m){e.setupView(t,m)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:u,pushLight:r,pushShadow:a}}function Ub(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cv(i),e.set(s,[o])):r>=a.length?(o=new Cv(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nb=`uniform sampler2D shadow_pass;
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
}`;function Bb(i,e,t){let n=new ac,s=new Je,r=new Je,a=new $n,o=new dh({depthPacking:Vg}),u=new ph,c={},m=t.maxTextureSize,g={[lr]:Ki,[Ki]:lr,[Ui]:Ui},_=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Fb,fragmentShader:Nb}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let x=new ni;x.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Vn(x,_),w=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lp;let y=this.type;this.render=function(Y,ee,ce){if(w.enabled===!1||w.autoUpdate===!1&&w.needsUpdate===!1||Y.length===0)return;let O=i.getRenderTarget(),I=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),X=i.state;X.setBlending(cr),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let _e=y!==_r&&this.type===_r,be=y===_r&&this.type!==_r;for(let ze=0,Me=Y.length;ze<Me;ze++){let Se=Y[ze],we=Se.shadow;if(we===void 0){console.warn("THREE.WebGLShadowMap:",Se,"has no shadow.");continue}if(we.autoUpdate===!1&&we.needsUpdate===!1)continue;s.copy(we.mapSize);let Xe=we.getFrameExtents();if(s.multiply(Xe),r.copy(we.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/Xe.x),s.x=r.x*Xe.x,we.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/Xe.y),s.y=r.y*Xe.y,we.mapSize.y=r.y)),we.map===null||_e===!0||be===!0){let It=this.type!==_r?{minFilter:as,magFilter:as}:{};we.map!==null&&we.map.dispose(),we.map=new Ai(s.x,s.y,It),we.map.texture.name=Se.name+".shadowMap",we.camera.updateProjectionMatrix()}i.setRenderTarget(we.map),i.clear();let dt=we.getViewportCount();for(let It=0;It<dt;It++){let zt=we.getViewport(It);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),X.viewport(a),we.updateMatrices(Se,It),n=we.getFrustum(),D(ee,ce,we.camera,Se,this.type)}we.isPointLightShadow!==!0&&this.type===_r&&Z(we,ce),we.needsUpdate=!1}y=this.type,w.needsUpdate=!1,i.setRenderTarget(O,I,K)};function Z(Y,ee){let ce=e.update(A);_.defines.VSM_SAMPLES!==Y.blurSamples&&(_.defines.VSM_SAMPLES=Y.blurSamples,v.defines.VSM_SAMPLES=Y.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),Y.mapPass===null&&(Y.mapPass=new Ai(s.x,s.y)),_.uniforms.shadow_pass.value=Y.map.texture,_.uniforms.resolution.value=Y.mapSize,_.uniforms.radius.value=Y.radius,i.setRenderTarget(Y.mapPass),i.clear(),i.renderBufferDirect(ee,null,ce,_,A,null),v.uniforms.shadow_pass.value=Y.mapPass.texture,v.uniforms.resolution.value=Y.mapSize,v.uniforms.radius.value=Y.radius,i.setRenderTarget(Y.map),i.clear(),i.renderBufferDirect(ee,null,ce,v,A,null)}function B(Y,ee,ce,O){let I=null,K=ce.isPointLight===!0?Y.customDistanceMaterial:Y.customDepthMaterial;if(K!==void 0)I=K;else if(I=ce.isPointLight===!0?u:o,i.localClippingEnabled&&ee.clipShadows===!0&&Array.isArray(ee.clippingPlanes)&&ee.clippingPlanes.length!==0||ee.displacementMap&&ee.displacementScale!==0||ee.alphaMap&&ee.alphaTest>0||ee.map&&ee.alphaTest>0){let X=I.uuid,_e=ee.uuid,be=c[X];be===void 0&&(be={},c[X]=be);let ze=be[_e];ze===void 0&&(ze=I.clone(),be[_e]=ze,ee.addEventListener("dispose",re)),I=ze}if(I.visible=ee.visible,I.wireframe=ee.wireframe,O===_r?I.side=ee.shadowSide!==null?ee.shadowSide:ee.side:I.side=ee.shadowSide!==null?ee.shadowSide:g[ee.side],I.alphaMap=ee.alphaMap,I.alphaTest=ee.alphaTest,I.map=ee.map,I.clipShadows=ee.clipShadows,I.clippingPlanes=ee.clippingPlanes,I.clipIntersection=ee.clipIntersection,I.displacementMap=ee.displacementMap,I.displacementScale=ee.displacementScale,I.displacementBias=ee.displacementBias,I.wireframeLinewidth=ee.wireframeLinewidth,I.linewidth=ee.linewidth,ce.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let X=i.properties.get(I);X.light=ce}return I}function D(Y,ee,ce,O,I){if(Y.visible===!1)return;if(Y.layers.test(ee.layers)&&(Y.isMesh||Y.isLine||Y.isPoints)&&(Y.castShadow||Y.receiveShadow&&I===_r)&&(!Y.frustumCulled||n.intersectsObject(Y))){Y.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,Y.matrixWorld);let _e=e.update(Y),be=Y.material;if(Array.isArray(be)){let ze=_e.groups;for(let Me=0,Se=ze.length;Me<Se;Me++){let we=ze[Me],Xe=be[we.materialIndex];if(Xe&&Xe.visible){let dt=B(Y,Xe,O,I);Y.onBeforeShadow(i,Y,ee,ce,_e,dt,we),i.renderBufferDirect(ce,null,_e,dt,Y,we),Y.onAfterShadow(i,Y,ee,ce,_e,dt,we)}}}else if(be.visible){let ze=B(Y,be,O,I);Y.onBeforeShadow(i,Y,ee,ce,_e,ze,null),i.renderBufferDirect(ce,null,_e,ze,Y,null),Y.onAfterShadow(i,Y,ee,ce,_e,ze,null)}}let X=Y.children;for(let _e=0,be=X.length;_e<be;_e++)D(X[_e],ee,ce,O,I)}function re(Y){Y.target.removeEventListener("dispose",re);for(let ce in c){let O=c[ce],I=Y.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}var Ob={[Ah]:Rh,[Ch]:Lh,[Ph]:Dh,[$a]:Ih,[Rh]:Ah,[Lh]:Ch,[Dh]:Ph,[Ih]:$a};function zb(i,e){function t(){let te=!1,nt=new $n,Ae=null,ke=new $n(0,0,0,0);return{setMask:function(rt){Ae!==rt&&!te&&(i.colorMask(rt,rt,rt,rt),Ae=rt)},setLocked:function(rt){te=rt},setClear:function(rt,at,gt,Gn,ci){ci===!0&&(rt*=Gn,at*=Gn,gt*=Gn),nt.set(rt,at,gt,Gn),ke.equals(nt)===!1&&(i.clearColor(rt,at,gt,Gn),ke.copy(nt))},reset:function(){te=!1,Ae=null,ke.set(-1,0,0,0)}}}function n(){let te=!1,nt=!1,Ae=null,ke=null,rt=null;return{setReversed:function(at){if(nt!==at){let gt=e.get("EXT_clip_control");nt?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT);let Gn=rt;rt=null,this.setClear(Gn)}nt=at},getReversed:function(){return nt},setTest:function(at){at?qe(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(at){Ae!==at&&!te&&(i.depthMask(at),Ae=at)},setFunc:function(at){if(nt&&(at=Ob[at]),ke!==at){switch(at){case Ah:i.depthFunc(i.NEVER);break;case Rh:i.depthFunc(i.ALWAYS);break;case Ch:i.depthFunc(i.LESS);break;case $a:i.depthFunc(i.LEQUAL);break;case Ph:i.depthFunc(i.EQUAL);break;case Ih:i.depthFunc(i.GEQUAL);break;case Lh:i.depthFunc(i.GREATER);break;case Dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=at}},setLocked:function(at){te=at},setClear:function(at){rt!==at&&(nt&&(at=1-at),i.clearDepth(at),rt=at)},reset:function(){te=!1,Ae=null,ke=null,rt=null,nt=!1}}}function s(){let te=!1,nt=null,Ae=null,ke=null,rt=null,at=null,gt=null,Gn=null,ci=null;return{setTest:function(On){te||(On?qe(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(On){nt!==On&&!te&&(i.stencilMask(On),nt=On)},setFunc:function(On,gs,ks){(Ae!==On||ke!==gs||rt!==ks)&&(i.stencilFunc(On,gs,ks),Ae=On,ke=gs,rt=ks)},setOp:function(On,gs,ks){(at!==On||gt!==gs||Gn!==ks)&&(i.stencilOp(On,gs,ks),at=On,gt=gs,Gn=ks)},setLocked:function(On){te=On},setClear:function(On){ci!==On&&(i.clearStencil(On),ci=On)},reset:function(){te=!1,nt=null,Ae=null,ke=null,rt=null,at=null,gt=null,Gn=null,ci=null}}}let r=new t,a=new n,o=new s,u=new WeakMap,c=new WeakMap,m={},g={},_=new WeakMap,v=[],x=null,A=!1,w=null,y=null,Z=null,B=null,D=null,re=null,Y=null,ee=new hn(0,0,0),ce=0,O=!1,I=null,K=null,X=null,_e=null,be=null,ze=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Me=!1,Se=0,we=i.getParameter(i.VERSION);we.indexOf("WebGL")!==-1?(Se=parseFloat(/^WebGL (\d)/.exec(we)[1]),Me=Se>=1):we.indexOf("OpenGL ES")!==-1&&(Se=parseFloat(/^OpenGL ES (\d)/.exec(we)[1]),Me=Se>=2);let Xe=null,dt={},It=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Ln=new $n().fromArray(It),De=new $n().fromArray(zt);function $e(te,nt,Ae,ke){let rt=new Uint8Array(4),at=i.createTexture();i.bindTexture(te,at),i.texParameteri(te,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(te,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let gt=0;gt<Ae;gt++)te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(nt+gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return at}let bt={};bt[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),qe(i.DEPTH_TEST),a.setFunc($a),Ze(!1),At(Ip),qe(i.CULL_FACE),k(cr);function qe(te){m[te]!==!0&&(i.enable(te),m[te]=!0)}function kt(te){m[te]!==!1&&(i.disable(te),m[te]=!1)}function on(te,nt){return g[te]!==nt?(i.bindFramebuffer(te,nt),g[te]=nt,te===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=nt),te===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function nn(te,nt){let Ae=v,ke=!1;if(te){Ae=_.get(nt),Ae===void 0&&(Ae=[],_.set(nt,Ae));let rt=te.textures;if(Ae.length!==rt.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let at=0,gt=rt.length;at<gt;at++)Ae[at]=i.COLOR_ATTACHMENT0+at;Ae.length=rt.length,ke=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Ae)}function Mn(te){return x!==te?(i.useProgram(te),x=te,!0):!1}let Ve={[Ma]:i.FUNC_ADD,[Mg]:i.FUNC_SUBTRACT,[bg]:i.FUNC_REVERSE_SUBTRACT};Ve[Sg]=i.MIN,Ve[wg]=i.MAX;let Qe={[Eg]:i.ZERO,[Th]:i.ONE,[Tg]:i.SRC_COLOR,[Xu]:i.SRC_ALPHA,[Lg]:i.SRC_ALPHA_SATURATE,[Pg]:i.DST_COLOR,[Rg]:i.DST_ALPHA,[Ag]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Ig]:i.ONE_MINUS_DST_COLOR,[Cg]:i.ONE_MINUS_DST_ALPHA,[Dg]:i.CONSTANT_COLOR,[Ug]:i.ONE_MINUS_CONSTANT_COLOR,[Fg]:i.CONSTANT_ALPHA,[Ng]:i.ONE_MINUS_CONSTANT_ALPHA};function k(te,nt,Ae,ke,rt,at,gt,Gn,ci,On){if(te===cr){A===!0&&(kt(i.BLEND),A=!1);return}if(A===!1&&(qe(i.BLEND),A=!0),te!==Eh){if(te!==w||On!==O){if((y!==Ma||D!==Ma)&&(i.blendEquation(i.FUNC_ADD),y=Ma,D=Ma),On)switch(te){case Ka:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFunc(i.ONE,i.ONE);break;case Dp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Up:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}else switch(te){case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Up:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}Z=null,B=null,re=null,Y=null,ee.set(0,0,0),ce=0,w=te,O=On}return}rt=rt||nt,at=at||Ae,gt=gt||ke,(nt!==y||rt!==D)&&(i.blendEquationSeparate(Ve[nt],Ve[rt]),y=nt,D=rt),(Ae!==Z||ke!==B||at!==re||gt!==Y)&&(i.blendFuncSeparate(Qe[Ae],Qe[ke],Qe[at],Qe[gt]),Z=Ae,B=ke,re=at,Y=gt),(Gn.equals(ee)===!1||ci!==ce)&&(i.blendColor(Gn.r,Gn.g,Gn.b,ci),ee.copy(Gn),ce=ci),w=te,O=!1}function Gt(te,nt){te.side===Ui?kt(i.CULL_FACE):qe(i.CULL_FACE);let Ae=te.side===Ki;nt&&(Ae=!Ae),Ze(Ae),te.blending===Ka&&te.transparent===!1?k(cr):k(te.blending,te.blendEquation,te.blendSrc,te.blendDst,te.blendEquationAlpha,te.blendSrcAlpha,te.blendDstAlpha,te.blendColor,te.blendAlpha,te.premultipliedAlpha),a.setFunc(te.depthFunc),a.setTest(te.depthTest),a.setMask(te.depthWrite),r.setMask(te.colorWrite);let ke=te.stencilWrite;o.setTest(ke),ke&&(o.setMask(te.stencilWriteMask),o.setFunc(te.stencilFunc,te.stencilRef,te.stencilFuncMask),o.setOp(te.stencilFail,te.stencilZFail,te.stencilZPass)),Rt(te.polygonOffset,te.polygonOffsetFactor,te.polygonOffsetUnits),te.alphaToCoverage===!0?qe(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(te){I!==te&&(te?i.frontFace(i.CW):i.frontFace(i.CCW),I=te)}function At(te){te!==xg?(qe(i.CULL_FACE),te!==K&&(te===Ip?i.cullFace(i.BACK):te===_g?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),K=te}function tt(te){te!==X&&(Me&&i.lineWidth(te),X=te)}function Rt(te,nt,Ae){te?(qe(i.POLYGON_OFFSET_FILL),(_e!==nt||be!==Ae)&&(i.polygonOffset(nt,Ae),_e=nt,be=Ae)):kt(i.POLYGON_OFFSET_FILL)}function st(te){te?qe(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function U(te){te===void 0&&(te=i.TEXTURE0+ze-1),Xe!==te&&(i.activeTexture(te),Xe=te)}function C(te,nt,Ae){Ae===void 0&&(Xe===null?Ae=i.TEXTURE0+ze-1:Ae=Xe);let ke=dt[Ae];ke===void 0&&(ke={type:void 0,texture:void 0},dt[Ae]=ke),(ke.type!==te||ke.texture!==nt)&&(Xe!==Ae&&(i.activeTexture(Ae),Xe=Ae),i.bindTexture(te,nt||bt[te]),ke.type=te,ke.texture=nt)}function oe(){let te=dt[Xe];te!==void 0&&te.type!==void 0&&(i.bindTexture(te.type,null),te.type=void 0,te.texture=void 0)}function Le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Be(){try{i.compressedTexImage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Fe(){try{i.texSubImage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function xn(){try{i.texStorage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ke(){try{i.texStorage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Qt(te){Ln.equals(te)===!1&&(i.scissor(te.x,te.y,te.z,te.w),Ln.copy(te))}function xt(te){De.equals(te)===!1&&(i.viewport(te.x,te.y,te.z,te.w),De.copy(te))}function In(te,nt){let Ae=c.get(nt);Ae===void 0&&(Ae=new WeakMap,c.set(nt,Ae));let ke=Ae.get(te);ke===void 0&&(ke=i.getUniformBlockIndex(nt,te.name),Ae.set(te,ke))}function dn(te,nt){let ke=c.get(nt).get(te);u.get(nt)!==ke&&(i.uniformBlockBinding(nt,ke,te.__bindingPointIndex),u.set(nt,ke))}function Jn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},Xe=null,dt={},g={},_=new WeakMap,v=[],x=null,A=!1,w=null,y=null,Z=null,B=null,D=null,re=null,Y=null,ee=new hn(0,0,0),ce=0,O=!1,I=null,K=null,X=null,_e=null,be=null,Ln.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:qe,disable:kt,bindFramebuffer:on,drawBuffers:nn,useProgram:Mn,setBlending:k,setMaterial:Gt,setFlipSided:Ze,setCullFace:At,setLineWidth:tt,setPolygonOffset:Rt,setScissorTest:st,activeTexture:U,bindTexture:C,unbindTexture:oe,compressedTexImage2D:Le,compressedTexImage3D:Be,texImage2D:Ct,texImage3D:Ut,updateUBOMapping:In,uniformBlockBinding:dn,texStorage2D:xn,texStorage3D:Ke,texSubImage2D:Fe,texSubImage3D:Nt,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Qt,viewport:xt,reset:Jn}}function kb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,m=new WeakMap,g,_=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,C){return v?new OffscreenCanvas(U,C):$o("canvas")}function A(U,C,oe){let Le=1,Be=st(U);if((Be.width>oe||Be.height>oe)&&(Le=oe/Math.max(Be.width,Be.height)),Le<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Fe=Math.floor(Le*Be.width),Nt=Math.floor(Le*Be.height);g===void 0&&(g=x(Fe,Nt));let lt=C?x(Fe,Nt):g;return lt.width=Fe,lt.height=Nt,lt.getContext("2d").drawImage(U,0,0,Fe,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Be.width+"x"+Be.height+") to ("+Fe+"x"+Nt+")."),lt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Be.width+"x"+Be.height+")."),U;return U}function w(U){return U.generateMipmaps}function y(U){i.generateMipmap(U)}function Z(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(U,C,oe,Le,Be=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Fe=C;if(C===i.RED&&(oe===i.FLOAT&&(Fe=i.R32F),oe===i.HALF_FLOAT&&(Fe=i.R16F),oe===i.UNSIGNED_BYTE&&(Fe=i.R8)),C===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Fe=i.R8UI),oe===i.UNSIGNED_SHORT&&(Fe=i.R16UI),oe===i.UNSIGNED_INT&&(Fe=i.R32UI),oe===i.BYTE&&(Fe=i.R8I),oe===i.SHORT&&(Fe=i.R16I),oe===i.INT&&(Fe=i.R32I)),C===i.RG&&(oe===i.FLOAT&&(Fe=i.RG32F),oe===i.HALF_FLOAT&&(Fe=i.RG16F),oe===i.UNSIGNED_BYTE&&(Fe=i.RG8)),C===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Fe=i.RG8UI),oe===i.UNSIGNED_SHORT&&(Fe=i.RG16UI),oe===i.UNSIGNED_INT&&(Fe=i.RG32UI),oe===i.BYTE&&(Fe=i.RG8I),oe===i.SHORT&&(Fe=i.RG16I),oe===i.INT&&(Fe=i.RG32I)),C===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Fe=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(Fe=i.RGB16UI),oe===i.UNSIGNED_INT&&(Fe=i.RGB32UI),oe===i.BYTE&&(Fe=i.RGB8I),oe===i.SHORT&&(Fe=i.RGB16I),oe===i.INT&&(Fe=i.RGB32I)),C===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Fe=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(Fe=i.RGBA16UI),oe===i.UNSIGNED_INT&&(Fe=i.RGBA32UI),oe===i.BYTE&&(Fe=i.RGBA8I),oe===i.SHORT&&(Fe=i.RGBA16I),oe===i.INT&&(Fe=i.RGBA32I)),C===i.RGB&&oe===i.UNSIGNED_INT_5_9_9_9_REV&&(Fe=i.RGB9_E5),C===i.RGBA){let Nt=Be?Jl:Dn.getTransfer(Le);oe===i.FLOAT&&(Fe=i.RGBA32F),oe===i.HALF_FLOAT&&(Fe=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(Fe=Nt===Zn?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT_4_4_4_4&&(Fe=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(Fe=i.RGB5_A1)}return(Fe===i.R16F||Fe===i.R32F||Fe===i.RG16F||Fe===i.RG32F||Fe===i.RGBA16F||Fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Fe}function D(U,C){let oe;return U?C===null||C===Ca||C===oo?oe=i.DEPTH24_STENCIL8:C===$s?oe=i.DEPTH32F_STENCIL8:C===rl&&(oe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ca||C===oo?oe=i.DEPTH_COMPONENT24:C===$s?oe=i.DEPTH_COMPONENT32F:C===rl&&(oe=i.DEPTH_COMPONENT16),oe}function re(U,C){return w(U)===!0||U.isFramebufferTexture&&U.minFilter!==as&&U.minFilter!==Bs?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function Y(U){let C=U.target;C.removeEventListener("dispose",Y),ce(C),C.isVideoTexture&&m.delete(C)}function ee(U){let C=U.target;C.removeEventListener("dispose",ee),I(C)}function ce(U){let C=n.get(U);if(C.__webglInit===void 0)return;let oe=U.source,Le=_.get(oe);if(Le){let Be=Le[C.__cacheKey];Be.usedTimes--,Be.usedTimes===0&&O(U),Object.keys(Le).length===0&&_.delete(oe)}n.remove(U)}function O(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let oe=U.source,Le=_.get(oe);delete Le[C.__cacheKey],a.memory.textures--}function I(U){let C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Le=0;Le<6;Le++){if(Array.isArray(C.__webglFramebuffer[Le]))for(let Be=0;Be<C.__webglFramebuffer[Le].length;Be++)i.deleteFramebuffer(C.__webglFramebuffer[Le][Be]);else i.deleteFramebuffer(C.__webglFramebuffer[Le]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Le])}else{if(Array.isArray(C.__webglFramebuffer))for(let Le=0;Le<C.__webglFramebuffer.length;Le++)i.deleteFramebuffer(C.__webglFramebuffer[Le]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Le=0;Le<C.__webglColorRenderbuffer.length;Le++)C.__webglColorRenderbuffer[Le]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Le]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let oe=U.textures;for(let Le=0,Be=oe.length;Le<Be;Le++){let Fe=n.get(oe[Le]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),a.memory.textures--),n.remove(oe[Le])}n.remove(U)}let K=0;function X(){K=0}function _e(){let U=K;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),K+=1,U}function be(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function ze(U,C){let oe=n.get(U);if(U.isVideoTexture&&tt(U),U.isRenderTargetTexture===!1&&U.version>0&&oe.__version!==U.version){let Le=U.image;if(Le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{De(oe,U,C);return}}t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+C)}function Me(U,C){let oe=n.get(U);if(U.version>0&&oe.__version!==U.version){De(oe,U,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+C)}function Se(U,C){let oe=n.get(U);if(U.version>0&&oe.__version!==U.version){De(oe,U,C);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+C)}function we(U,C){let oe=n.get(U);if(U.version>0&&oe.__version!==U.version){$e(oe,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+C)}let Xe={[Zu]:i.REPEAT,[ya]:i.CLAMP_TO_EDGE,[Yu]:i.MIRRORED_REPEAT},dt={[as]:i.NEAREST,[kg]:i.NEAREST_MIPMAP_NEAREST,[Sc]:i.NEAREST_MIPMAP_LINEAR,[Bs]:i.LINEAR,[Hh]:i.LINEAR_MIPMAP_NEAREST,[Ra]:i.LINEAR_MIPMAP_LINEAR},It={[qg]:i.NEVER,[Jg]:i.ALWAYS,[Xg]:i.LESS,[Zp]:i.LEQUAL,[Zg]:i.EQUAL,[$g]:i.GEQUAL,[Yg]:i.GREATER,[Kg]:i.NOTEQUAL};function zt(U,C){if(C.type===$s&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Bs||C.magFilter===Hh||C.magFilter===Sc||C.magFilter===Ra||C.minFilter===Bs||C.minFilter===Hh||C.minFilter===Sc||C.minFilter===Ra)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Xe[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Xe[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Xe[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,dt[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,dt[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,It[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===as||C.minFilter!==Sc&&C.minFilter!==Ra||C.type===$s&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ln(U,C){let oe=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",Y));let Le=C.source,Be=_.get(Le);Be===void 0&&(Be={},_.set(Le,Be));let Fe=be(C);if(Fe!==U.__cacheKey){Be[Fe]===void 0&&(Be[Fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),Be[Fe].usedTimes++;let Nt=Be[U.__cacheKey];Nt!==void 0&&(Be[U.__cacheKey].usedTimes--,Nt.usedTimes===0&&O(C)),U.__cacheKey=Fe,U.__webglTexture=Be[Fe].texture}return oe}function De(U,C,oe){let Le=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Le=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Le=i.TEXTURE_3D);let Be=Ln(U,C),Fe=C.source;t.bindTexture(Le,U.__webglTexture,i.TEXTURE0+oe);let Nt=n.get(Fe);if(Fe.version!==Nt.__version||Be===!0){t.activeTexture(i.TEXTURE0+oe);let lt=Dn.getPrimaries(Dn.workingColorSpace),pt=C.colorSpace===Xr?null:Dn.getPrimaries(C.colorSpace),xn=C.colorSpace===Xr||lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xn);let Ke=A(C.image,!1,s.maxTextureSize);Ke=Rt(C,Ke);let Ct=r.convert(C.format,C.colorSpace),Ut=r.convert(C.type),Qt=B(C.internalFormat,Ct,Ut,C.colorSpace,C.isVideoTexture);zt(Le,C);let xt,In=C.mipmaps,dn=C.isVideoTexture!==!0,Jn=Nt.__version===void 0||Be===!0,te=Fe.dataReady,nt=re(C,Ke);if(C.isDepthTexture)Qt=D(C.format===Ja,C.type),Jn&&(dn?t.texStorage2D(i.TEXTURE_2D,1,Qt,Ke.width,Ke.height):t.texImage2D(i.TEXTURE_2D,0,Qt,Ke.width,Ke.height,0,Ct,Ut,null));else if(C.isDataTexture)if(In.length>0){dn&&Jn&&t.texStorage2D(i.TEXTURE_2D,nt,Qt,In[0].width,In[0].height);for(let Ae=0,ke=In.length;Ae<ke;Ae++)xt=In[Ae],dn?te&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,xt.width,xt.height,Ct,Ut,xt.data):t.texImage2D(i.TEXTURE_2D,Ae,Qt,xt.width,xt.height,0,Ct,Ut,xt.data);C.generateMipmaps=!1}else dn?(Jn&&t.texStorage2D(i.TEXTURE_2D,nt,Qt,Ke.width,Ke.height),te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ke.width,Ke.height,Ct,Ut,Ke.data)):t.texImage2D(i.TEXTURE_2D,0,Qt,Ke.width,Ke.height,0,Ct,Ut,Ke.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){dn&&Jn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Qt,In[0].width,In[0].height,Ke.depth);for(let Ae=0,ke=In.length;Ae<ke;Ae++)if(xt=In[Ae],C.format!==Rs)if(Ct!==null)if(dn){if(te)if(C.layerUpdates.size>0){let rt=em(xt.width,xt.height,C.format,C.type);for(let at of C.layerUpdates){let gt=xt.data.subarray(at*rt/xt.data.BYTES_PER_ELEMENT,(at+1)*rt/xt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,at,xt.width,xt.height,1,Ct,gt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,xt.width,xt.height,Ke.depth,Ct,xt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,Qt,xt.width,xt.height,Ke.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dn?te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,xt.width,xt.height,Ke.depth,Ct,Ut,xt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,Qt,xt.width,xt.height,Ke.depth,0,Ct,Ut,xt.data)}else{dn&&Jn&&t.texStorage2D(i.TEXTURE_2D,nt,Qt,In[0].width,In[0].height);for(let Ae=0,ke=In.length;Ae<ke;Ae++)xt=In[Ae],C.format!==Rs?Ct!==null?dn?te&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,xt.width,xt.height,Ct,xt.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,Qt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dn?te&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,xt.width,xt.height,Ct,Ut,xt.data):t.texImage2D(i.TEXTURE_2D,Ae,Qt,xt.width,xt.height,0,Ct,Ut,xt.data)}else if(C.isDataArrayTexture)if(dn){if(Jn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Qt,Ke.width,Ke.height,Ke.depth),te)if(C.layerUpdates.size>0){let Ae=em(Ke.width,Ke.height,C.format,C.type);for(let ke of C.layerUpdates){let rt=Ke.data.subarray(ke*Ae/Ke.data.BYTES_PER_ELEMENT,(ke+1)*Ae/Ke.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,Ke.width,Ke.height,1,Ct,Ut,rt)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ke.width,Ke.height,Ke.depth,Ct,Ut,Ke.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,Ke.width,Ke.height,Ke.depth,0,Ct,Ut,Ke.data);else if(C.isData3DTexture)dn?(Jn&&t.texStorage3D(i.TEXTURE_3D,nt,Qt,Ke.width,Ke.height,Ke.depth),te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ke.width,Ke.height,Ke.depth,Ct,Ut,Ke.data)):t.texImage3D(i.TEXTURE_3D,0,Qt,Ke.width,Ke.height,Ke.depth,0,Ct,Ut,Ke.data);else if(C.isFramebufferTexture){if(Jn)if(dn)t.texStorage2D(i.TEXTURE_2D,nt,Qt,Ke.width,Ke.height);else{let Ae=Ke.width,ke=Ke.height;for(let rt=0;rt<nt;rt++)t.texImage2D(i.TEXTURE_2D,rt,Qt,Ae,ke,0,Ct,Ut,null),Ae>>=1,ke>>=1}}else if(In.length>0){if(dn&&Jn){let Ae=st(In[0]);t.texStorage2D(i.TEXTURE_2D,nt,Qt,Ae.width,Ae.height)}for(let Ae=0,ke=In.length;Ae<ke;Ae++)xt=In[Ae],dn?te&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Ct,Ut,xt):t.texImage2D(i.TEXTURE_2D,Ae,Qt,Ct,Ut,xt);C.generateMipmaps=!1}else if(dn){if(Jn){let Ae=st(Ke);t.texStorage2D(i.TEXTURE_2D,nt,Qt,Ae.width,Ae.height)}te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Ut,Ke)}else t.texImage2D(i.TEXTURE_2D,0,Qt,Ct,Ut,Ke);w(C)&&y(Le),Nt.__version=Fe.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function $e(U,C,oe){if(C.image.length!==6)return;let Le=Ln(U,C),Be=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+oe);let Fe=n.get(Be);if(Be.version!==Fe.__version||Le===!0){t.activeTexture(i.TEXTURE0+oe);let Nt=Dn.getPrimaries(Dn.workingColorSpace),lt=C.colorSpace===Xr?null:Dn.getPrimaries(C.colorSpace),pt=C.colorSpace===Xr||Nt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let xn=C.isCompressedTexture||C.image[0].isCompressedTexture,Ke=C.image[0]&&C.image[0].isDataTexture,Ct=[];for(let ke=0;ke<6;ke++)!xn&&!Ke?Ct[ke]=A(C.image[ke],!0,s.maxCubemapSize):Ct[ke]=Ke?C.image[ke].image:C.image[ke],Ct[ke]=Rt(C,Ct[ke]);let Ut=Ct[0],Qt=r.convert(C.format,C.colorSpace),xt=r.convert(C.type),In=B(C.internalFormat,Qt,xt,C.colorSpace),dn=C.isVideoTexture!==!0,Jn=Fe.__version===void 0||Le===!0,te=Be.dataReady,nt=re(C,Ut);zt(i.TEXTURE_CUBE_MAP,C);let Ae;if(xn){dn&&Jn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,In,Ut.width,Ut.height);for(let ke=0;ke<6;ke++){Ae=Ct[ke].mipmaps;for(let rt=0;rt<Ae.length;rt++){let at=Ae[rt];C.format!==Rs?Qt!==null?dn?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,rt,0,0,at.width,at.height,Qt,at.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,rt,In,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dn?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,rt,0,0,at.width,at.height,Qt,xt,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,rt,In,at.width,at.height,0,Qt,xt,at.data)}}}else{if(Ae=C.mipmaps,dn&&Jn){Ae.length>0&&nt++;let ke=st(Ct[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,In,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Ke){dn?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Ct[ke].width,Ct[ke].height,Qt,xt,Ct[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,In,Ct[ke].width,Ct[ke].height,0,Qt,xt,Ct[ke].data);for(let rt=0;rt<Ae.length;rt++){let gt=Ae[rt].image[ke].image;dn?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,rt+1,0,0,gt.width,gt.height,Qt,xt,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,rt+1,In,gt.width,gt.height,0,Qt,xt,gt.data)}}else{dn?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Qt,xt,Ct[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,In,Qt,xt,Ct[ke]);for(let rt=0;rt<Ae.length;rt++){let at=Ae[rt];dn?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,rt+1,0,0,Qt,xt,at.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,rt+1,In,Qt,xt,at.image[ke])}}}w(C)&&y(i.TEXTURE_CUBE_MAP),Fe.__version=Be.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function bt(U,C,oe,Le,Be,Fe){let Nt=r.convert(oe.format,oe.colorSpace),lt=r.convert(oe.type),pt=B(oe.internalFormat,Nt,lt,oe.colorSpace),xn=n.get(C),Ke=n.get(oe);if(Ke.__renderTarget=C,!xn.__hasExternalTextures){let Ct=Math.max(1,C.width>>Fe),Ut=Math.max(1,C.height>>Fe);Be===i.TEXTURE_3D||Be===i.TEXTURE_2D_ARRAY?t.texImage3D(Be,Fe,pt,Ct,Ut,C.depth,0,Nt,lt,null):t.texImage2D(Be,Fe,pt,Ct,Ut,0,Nt,lt,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),At(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,Be,Ke.__webglTexture,0,Ze(C)):(Be===i.TEXTURE_2D||Be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Le,Be,Ke.__webglTexture,Fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(U,C,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let Le=C.depthTexture,Be=Le&&Le.isDepthTexture?Le.type:null,Fe=D(C.stencilBuffer,Be),Nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Ze(C);At(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Fe,C.width,C.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Fe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,U)}else{let Le=C.textures;for(let Be=0;Be<Le.length;Be++){let Fe=Le[Be],Nt=r.convert(Fe.format,Fe.colorSpace),lt=r.convert(Fe.type),pt=B(Fe.internalFormat,Nt,lt,Fe.colorSpace),xn=Ze(C);oe&&At(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xn,pt,C.width,C.height):At(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xn,pt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,pt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Le=n.get(C.depthTexture);Le.__renderTarget=C,(!Le.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ze(C.depthTexture,0);let Be=Le.__webglTexture,Fe=Ze(C);if(C.depthTexture.format===Ya)At(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Be,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Be,0);else if(C.depthTexture.format===Ja)At(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Be,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Be,0);else throw new Error("Unknown depthTexture format")}function on(U){let C=n.get(U),oe=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let Le=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Le){let Be=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Le.removeEventListener("dispose",Be)};Le.addEventListener("dispose",Be),C.__depthDisposeCallback=Be}C.__boundDepthTexture=Le}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(oe)throw new Error("target.depthTexture not supported in Cube render targets");kt(C.__webglFramebuffer,U)}else if(oe){C.__webglDepthbuffer=[];for(let Le=0;Le<6;Le++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Le]),C.__webglDepthbuffer[Le]===void 0)C.__webglDepthbuffer[Le]=i.createRenderbuffer(),qe(C.__webglDepthbuffer[Le],U,!1);else{let Be=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=C.__webglDepthbuffer[Le];i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,Fe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),qe(C.__webglDepthbuffer,U,!1);else{let Le=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(U,C,oe){let Le=n.get(U);C!==void 0&&bt(Le.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&on(U)}function Mn(U){let C=U.texture,oe=n.get(U),Le=n.get(C);U.addEventListener("dispose",ee);let Be=U.textures,Fe=U.isWebGLCubeRenderTarget===!0,Nt=Be.length>1;if(Nt||(Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture()),Le.__version=C.version,a.memory.textures++),Fe){oe.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(C.mipmaps&&C.mipmaps.length>0){oe.__webglFramebuffer[lt]=[];for(let pt=0;pt<C.mipmaps.length;pt++)oe.__webglFramebuffer[lt][pt]=i.createFramebuffer()}else oe.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){oe.__webglFramebuffer=[];for(let lt=0;lt<C.mipmaps.length;lt++)oe.__webglFramebuffer[lt]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let lt=0,pt=Be.length;lt<pt;lt++){let xn=n.get(Be[lt]);xn.__webglTexture===void 0&&(xn.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&At(U)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let lt=0;lt<Be.length;lt++){let pt=Be[lt];oe.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[lt]);let xn=r.convert(pt.format,pt.colorSpace),Ke=r.convert(pt.type),Ct=B(pt.internalFormat,xn,Ke,pt.colorSpace,U.isXRRenderTarget===!0),Ut=Ze(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Ct,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,oe.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(oe.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(i.TEXTURE_CUBE_MAP,Le.__webglTexture),zt(i.TEXTURE_CUBE_MAP,C);for(let lt=0;lt<6;lt++)if(C.mipmaps&&C.mipmaps.length>0)for(let pt=0;pt<C.mipmaps.length;pt++)bt(oe.__webglFramebuffer[lt][pt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else bt(oe.__webglFramebuffer[lt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);w(C)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Nt){for(let lt=0,pt=Be.length;lt<pt;lt++){let xn=Be[lt],Ke=n.get(xn);t.bindTexture(i.TEXTURE_2D,Ke.__webglTexture),zt(i.TEXTURE_2D,xn),bt(oe.__webglFramebuffer,U,xn,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),w(xn)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let lt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(lt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(lt,Le.__webglTexture),zt(lt,C),C.mipmaps&&C.mipmaps.length>0)for(let pt=0;pt<C.mipmaps.length;pt++)bt(oe.__webglFramebuffer[pt],U,C,i.COLOR_ATTACHMENT0,lt,pt);else bt(oe.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,lt,0);w(C)&&y(lt),t.unbindTexture()}U.depthBuffer&&on(U)}function Ve(U){let C=U.textures;for(let oe=0,Le=C.length;oe<Le;oe++){let Be=C[oe];if(w(Be)){let Fe=Z(U),Nt=n.get(Be).__webglTexture;t.bindTexture(Fe,Nt),y(Fe),t.unbindTexture()}}}let Qe=[],k=[];function Gt(U){if(U.samples>0){if(At(U)===!1){let C=U.textures,oe=U.width,Le=U.height,Be=i.COLOR_BUFFER_BIT,Fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(U),lt=C.length>1;if(lt)for(let pt=0;pt<C.length;pt++)t.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let pt=0;pt<C.length;pt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Be|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Be|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[pt]);let xn=n.get(C[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xn,0)}i.blitFramebuffer(0,0,oe,Le,0,0,oe,Le,Be,i.NEAREST),u===!0&&(Qe.length=0,k.length=0,Qe.push(i.COLOR_ATTACHMENT0+pt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Qe.push(Fe),k.push(Fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<C.length;pt++){t.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[pt]);let xn=n.get(C[pt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,xn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&u){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ze(U){return Math.min(s.maxSamples,U.samples)}function At(U){let C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function tt(U){let C=a.render.frame;m.get(U)!==C&&(m.set(U,C),U.update())}function Rt(U,C){let oe=U.colorSpace,Le=U.format,Be=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||oe!==Qa&&oe!==Xr&&(Dn.getTransfer(oe)===Zn?(Le!==Rs||Be!==yr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",oe)),C}function st(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=X,this.setTexture2D=ze,this.setTexture2DArray=Me,this.setTexture3D=Se,this.setTextureCube=we,this.rebindTextures=nn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=At}function Hb(i,e){function t(n,s=Xr){let r,a=Dn.getTransfer(s);if(n===yr)return i.UNSIGNED_BYTE;if(n===Gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bp)return i.BYTE;if(n===Op)return i.SHORT;if(n===rl)return i.UNSIGNED_SHORT;if(n===Vh)return i.INT;if(n===Ca)return i.UNSIGNED_INT;if(n===$s)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===kp)return i.ALPHA;if(n===Hp)return i.RGB;if(n===Rs)return i.RGBA;if(n===Vp)return i.LUMINANCE;if(n===Gp)return i.LUMINANCE_ALPHA;if(n===Ya)return i.DEPTH_COMPONENT;if(n===Ja)return i.DEPTH_STENCIL;if(n===Wp)return i.RED;if(n===qh)return i.RED_INTEGER;if(n===qp)return i.RG;if(n===Xh)return i.RG_INTEGER;if(n===Zh)return i.RGBA_INTEGER;if(n===wc||n===Ec||n===Tc||n===Ac)if(a===Zn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ac)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yh||n===Kh||n===$h||n===Jh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qh||n===jh||n===ef)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qh||n===jh)return a===Zn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ef)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tf||n===nf||n===sf||n===rf||n===af||n===of||n===lf||n===cf||n===uf||n===hf||n===ff||n===df||n===pf||n===mf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===af)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===of)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ff)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===df)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===gf||n===vf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return a===Zn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xp||n===xf||n===_f||n===yf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_f)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vb={type:"move"},Pc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,u=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let w=t.getJointPose(A,n),y=this._getHandJoint(c,A);w!==null&&(y.matrix.fromArray(w.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=w.radius),y.visible=w!==null}let m=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],_=m.position.distanceTo(g.position),v=.02,x=.005;c.inputState.pinching&&_>v+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&_<=v-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vb)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wb=`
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

}`,dm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Yi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Gb,fragmentShader:Wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vn(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pm=class extends Vr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",u=1,c=null,m=null,g=null,_=null,v=null,x=null,A=new dm,w=t.getContextAttributes(),y=null,Z=null,B=[],D=[],re=new Je,Y=null,ee=new rs;ee.viewport=new $n;let ce=new rs;ce.viewport=new $n;let O=[ee,ce],I=new wh,K=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(De){let $e=B[De];return $e===void 0&&($e=new Pc,B[De]=$e),$e.getTargetRaySpace()},this.getControllerGrip=function(De){let $e=B[De];return $e===void 0&&($e=new Pc,B[De]=$e),$e.getGripSpace()},this.getHand=function(De){let $e=B[De];return $e===void 0&&($e=new Pc,B[De]=$e),$e.getHandSpace()};function _e(De){let $e=D.indexOf(De.inputSource);if($e===-1)return;let bt=B[$e];bt!==void 0&&(bt.update(De.inputSource,De.frame,c||a),bt.dispatchEvent({type:De.type,data:De.inputSource}))}function be(){s.removeEventListener("select",_e),s.removeEventListener("selectstart",_e),s.removeEventListener("selectend",_e),s.removeEventListener("squeeze",_e),s.removeEventListener("squeezestart",_e),s.removeEventListener("squeezeend",_e),s.removeEventListener("end",be),s.removeEventListener("inputsourceschange",ze);for(let De=0;De<B.length;De++){let $e=D[De];$e!==null&&(D[De]=null,B[De].disconnect($e))}K=null,X=null,A.reset(),e.setRenderTarget(y),v=null,_=null,g=null,s=null,Z=null,Ln.stop(),n.isPresenting=!1,e.setPixelRatio(Y),e.setSize(re.width,re.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(De){r=De,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(De){o=De,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(De){c=De},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return g},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(De){if(s=De,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",_e),s.addEventListener("selectstart",_e),s.addEventListener("selectend",_e),s.addEventListener("squeeze",_e),s.addEventListener("squeezestart",_e),s.addEventListener("squeezeend",_e),s.addEventListener("end",be),s.addEventListener("inputsourceschange",ze),w.xrCompatible!==!0&&await t.makeXRCompatible(),Y=e.getPixelRatio(),e.getSize(re),s.renderState.layers===void 0){let $e={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,$e),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),Z=new Ai(v.framebufferWidth,v.framebufferHeight,{format:Rs,type:yr,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil})}else{let $e=null,bt=null,qe=null;w.depth&&(qe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$e=w.stencil?Ja:Ya,bt=w.stencil?oo:Ca);let kt={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:r};g=new XRWebGLBinding(s,t),_=g.createProjectionLayer(kt),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),Z=new Ai(_.textureWidth,_.textureHeight,{format:Rs,type:yr,depthTexture:new oc(_.textureWidth,_.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,$e),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}Z.isXRRenderTarget=!0,this.setFoveation(u),c=null,a=await s.requestReferenceSpace(o),Ln.setContext(s),Ln.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ze(De){for(let $e=0;$e<De.removed.length;$e++){let bt=De.removed[$e],qe=D.indexOf(bt);qe>=0&&(D[qe]=null,B[qe].disconnect(bt))}for(let $e=0;$e<De.added.length;$e++){let bt=De.added[$e],qe=D.indexOf(bt);if(qe===-1){for(let on=0;on<B.length;on++)if(on>=D.length){D.push(bt),qe=on;break}else if(D[on]===null){D[on]=bt,qe=on;break}if(qe===-1)break}let kt=B[qe];kt&&kt.connect(bt)}}let Me=new ie,Se=new ie;function we(De,$e,bt){Me.setFromMatrixPosition($e.matrixWorld),Se.setFromMatrixPosition(bt.matrixWorld);let qe=Me.distanceTo(Se),kt=$e.projectionMatrix.elements,on=bt.projectionMatrix.elements,nn=kt[14]/(kt[10]-1),Mn=kt[14]/(kt[10]+1),Ve=(kt[9]+1)/kt[5],Qe=(kt[9]-1)/kt[5],k=(kt[8]-1)/kt[0],Gt=(on[8]+1)/on[0],Ze=nn*k,At=nn*Gt,tt=qe/(-k+Gt),Rt=tt*-k;if($e.matrixWorld.decompose(De.position,De.quaternion,De.scale),De.translateX(Rt),De.translateZ(tt),De.matrixWorld.compose(De.position,De.quaternion,De.scale),De.matrixWorldInverse.copy(De.matrixWorld).invert(),kt[10]===-1)De.projectionMatrix.copy($e.projectionMatrix),De.projectionMatrixInverse.copy($e.projectionMatrixInverse);else{let st=nn+tt,U=Mn+tt,C=Ze-Rt,oe=At+(qe-Rt),Le=Ve*Mn/U*st,Be=Qe*Mn/U*st;De.projectionMatrix.makePerspective(C,oe,Le,Be,st,U),De.projectionMatrixInverse.copy(De.projectionMatrix).invert()}}function Xe(De,$e){$e===null?De.matrixWorld.copy(De.matrix):De.matrixWorld.multiplyMatrices($e.matrixWorld,De.matrix),De.matrixWorldInverse.copy(De.matrixWorld).invert()}this.updateCamera=function(De){if(s===null)return;let $e=De.near,bt=De.far;A.texture!==null&&(A.depthNear>0&&($e=A.depthNear),A.depthFar>0&&(bt=A.depthFar)),I.near=ce.near=ee.near=$e,I.far=ce.far=ee.far=bt,(K!==I.near||X!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),K=I.near,X=I.far),ee.layers.mask=De.layers.mask|2,ce.layers.mask=De.layers.mask|4,I.layers.mask=ee.layers.mask|ce.layers.mask;let qe=De.parent,kt=I.cameras;Xe(I,qe);for(let on=0;on<kt.length;on++)Xe(kt[on],qe);kt.length===2?we(I,ee,ce):I.projectionMatrix.copy(ee.projectionMatrix),dt(De,I,qe)};function dt(De,$e,bt){bt===null?De.matrix.copy($e.matrixWorld):(De.matrix.copy(bt.matrixWorld),De.matrix.invert(),De.matrix.multiply($e.matrixWorld)),De.matrix.decompose(De.position,De.quaternion,De.scale),De.updateMatrixWorld(!0),De.projectionMatrix.copy($e.projectionMatrix),De.projectionMatrixInverse.copy($e.projectionMatrixInverse),De.isPerspectiveCamera&&(De.fov=$u*2*Math.atan(1/De.projectionMatrix.elements[5]),De.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(_===null&&v===null))return u},this.setFoveation=function(De){u=De,_!==null&&(_.fixedFoveation=De),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=De)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(I)};let It=null;function zt(De,$e){if(m=$e.getViewerPose(c||a),x=$e,m!==null){let bt=m.views;v!==null&&(e.setRenderTargetFramebuffer(Z,v.framebuffer),e.setRenderTarget(Z));let qe=!1;bt.length!==I.cameras.length&&(I.cameras.length=0,qe=!0);for(let on=0;on<bt.length;on++){let nn=bt[on],Mn=null;if(v!==null)Mn=v.getViewport(nn);else{let Qe=g.getViewSubImage(_,nn);Mn=Qe.viewport,on===0&&(e.setRenderTargetTextures(Z,Qe.colorTexture,_.ignoreDepthValues?void 0:Qe.depthStencilTexture),e.setRenderTarget(Z))}let Ve=O[on];Ve===void 0&&(Ve=new rs,Ve.layers.enable(on),Ve.viewport=new $n,O[on]=Ve),Ve.matrix.fromArray(nn.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(nn.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Mn.x,Mn.y,Mn.width,Mn.height),on===0&&(I.matrix.copy(Ve.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),qe===!0&&I.cameras.push(Ve)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let on=g.getDepthInformation(bt[0]);on&&on.isValid&&on.texture&&A.init(e,on,s.renderState)}}for(let bt=0;bt<B.length;bt++){let qe=D[bt],kt=B[bt];qe!==null&&kt!==void 0&&kt.update(qe,$e,c||a)}It&&It(De,$e),$e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$e}),x=null}let Ln=new Pv;Ln.setAnimationLoop(zt),this.setAnimationLoop=function(De){It=De},this.dispose=function(){}}},ho=new Ys,qb=new li;function Xb(i,e){function t(w,y){w.matrixAutoUpdate===!0&&w.updateMatrix(),y.value.copy(w.matrix)}function n(w,y){y.color.getRGB(w.fogColor.value,$p(i)),y.isFog?(w.fogNear.value=y.near,w.fogFar.value=y.far):y.isFogExp2&&(w.fogDensity.value=y.density)}function s(w,y,Z,B,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?r(w,y):y.isMeshToonMaterial?(r(w,y),g(w,y)):y.isMeshPhongMaterial?(r(w,y),m(w,y)):y.isMeshStandardMaterial?(r(w,y),_(w,y),y.isMeshPhysicalMaterial&&v(w,y,D)):y.isMeshMatcapMaterial?(r(w,y),x(w,y)):y.isMeshDepthMaterial?r(w,y):y.isMeshDistanceMaterial?(r(w,y),A(w,y)):y.isMeshNormalMaterial?r(w,y):y.isLineBasicMaterial?(a(w,y),y.isLineDashedMaterial&&o(w,y)):y.isPointsMaterial?u(w,y,Z,B):y.isSpriteMaterial?c(w,y):y.isShadowMaterial?(w.color.value.copy(y.color),w.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(w,y){w.opacity.value=y.opacity,y.color&&w.diffuse.value.copy(y.color),y.emissive&&w.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(w.map.value=y.map,t(y.map,w.mapTransform)),y.alphaMap&&(w.alphaMap.value=y.alphaMap,t(y.alphaMap,w.alphaMapTransform)),y.bumpMap&&(w.bumpMap.value=y.bumpMap,t(y.bumpMap,w.bumpMapTransform),w.bumpScale.value=y.bumpScale,y.side===Ki&&(w.bumpScale.value*=-1)),y.normalMap&&(w.normalMap.value=y.normalMap,t(y.normalMap,w.normalMapTransform),w.normalScale.value.copy(y.normalScale),y.side===Ki&&w.normalScale.value.negate()),y.displacementMap&&(w.displacementMap.value=y.displacementMap,t(y.displacementMap,w.displacementMapTransform),w.displacementScale.value=y.displacementScale,w.displacementBias.value=y.displacementBias),y.emissiveMap&&(w.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,w.emissiveMapTransform)),y.specularMap&&(w.specularMap.value=y.specularMap,t(y.specularMap,w.specularMapTransform)),y.alphaTest>0&&(w.alphaTest.value=y.alphaTest);let Z=e.get(y),B=Z.envMap,D=Z.envMapRotation;B&&(w.envMap.value=B,ho.copy(D),ho.x*=-1,ho.y*=-1,ho.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(ho.y*=-1,ho.z*=-1),w.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(ho)),w.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,w.reflectivity.value=y.reflectivity,w.ior.value=y.ior,w.refractionRatio.value=y.refractionRatio),y.lightMap&&(w.lightMap.value=y.lightMap,w.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,w.lightMapTransform)),y.aoMap&&(w.aoMap.value=y.aoMap,w.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,w.aoMapTransform))}function a(w,y){w.diffuse.value.copy(y.color),w.opacity.value=y.opacity,y.map&&(w.map.value=y.map,t(y.map,w.mapTransform))}function o(w,y){w.dashSize.value=y.dashSize,w.totalSize.value=y.dashSize+y.gapSize,w.scale.value=y.scale}function u(w,y,Z,B){w.diffuse.value.copy(y.color),w.opacity.value=y.opacity,w.size.value=y.size*Z,w.scale.value=B*.5,y.map&&(w.map.value=y.map,t(y.map,w.uvTransform)),y.alphaMap&&(w.alphaMap.value=y.alphaMap,t(y.alphaMap,w.alphaMapTransform)),y.alphaTest>0&&(w.alphaTest.value=y.alphaTest)}function c(w,y){w.diffuse.value.copy(y.color),w.opacity.value=y.opacity,w.rotation.value=y.rotation,y.map&&(w.map.value=y.map,t(y.map,w.mapTransform)),y.alphaMap&&(w.alphaMap.value=y.alphaMap,t(y.alphaMap,w.alphaMapTransform)),y.alphaTest>0&&(w.alphaTest.value=y.alphaTest)}function m(w,y){w.specular.value.copy(y.specular),w.shininess.value=Math.max(y.shininess,1e-4)}function g(w,y){y.gradientMap&&(w.gradientMap.value=y.gradientMap)}function _(w,y){w.metalness.value=y.metalness,y.metalnessMap&&(w.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,w.metalnessMapTransform)),w.roughness.value=y.roughness,y.roughnessMap&&(w.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,w.roughnessMapTransform)),y.envMap&&(w.envMapIntensity.value=y.envMapIntensity)}function v(w,y,Z){w.ior.value=y.ior,y.sheen>0&&(w.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),w.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(w.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,w.sheenColorMapTransform)),y.sheenRoughnessMap&&(w.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,w.sheenRoughnessMapTransform))),y.clearcoat>0&&(w.clearcoat.value=y.clearcoat,w.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(w.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,w.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(w.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,w.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(w.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,w.clearcoatNormalMapTransform),w.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Ki&&w.clearcoatNormalScale.value.negate())),y.dispersion>0&&(w.dispersion.value=y.dispersion),y.iridescence>0&&(w.iridescence.value=y.iridescence,w.iridescenceIOR.value=y.iridescenceIOR,w.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],w.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(w.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,w.iridescenceMapTransform)),y.iridescenceThicknessMap&&(w.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,w.iridescenceThicknessMapTransform))),y.transmission>0&&(w.transmission.value=y.transmission,w.transmissionSamplerMap.value=Z.texture,w.transmissionSamplerSize.value.set(Z.width,Z.height),y.transmissionMap&&(w.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,w.transmissionMapTransform)),w.thickness.value=y.thickness,y.thicknessMap&&(w.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,w.thicknessMapTransform)),w.attenuationDistance.value=y.attenuationDistance,w.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(w.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(w.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,w.anisotropyMapTransform))),w.specularIntensity.value=y.specularIntensity,w.specularColor.value.copy(y.specularColor),y.specularColorMap&&(w.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,w.specularColorMapTransform)),y.specularIntensityMap&&(w.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,w.specularIntensityMapTransform))}function x(w,y){y.matcap&&(w.matcap.value=y.matcap)}function A(w,y){let Z=e.get(y).light;w.referencePosition.value.setFromMatrixPosition(Z.matrixWorld),w.nearDistance.value=Z.shadow.camera.near,w.farDistance.value=Z.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(Z,B){let D=B.program;n.uniformBlockBinding(Z,D)}function c(Z,B){let D=s[Z.id];D===void 0&&(x(Z),D=m(Z),s[Z.id]=D,Z.addEventListener("dispose",w));let re=B.program;n.updateUBOMapping(Z,re);let Y=e.render.frame;r[Z.id]!==Y&&(_(Z),r[Z.id]=Y)}function m(Z){let B=g();Z.__bindingPointIndex=B;let D=i.createBuffer(),re=Z.__size,Y=Z.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,re,Y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,B,D),D}function g(){for(let Z=0;Z<o;Z++)if(a.indexOf(Z)===-1)return a.push(Z),Z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(Z){let B=s[Z.id],D=Z.uniforms,re=Z.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let Y=0,ee=D.length;Y<ee;Y++){let ce=Array.isArray(D[Y])?D[Y]:[D[Y]];for(let O=0,I=ce.length;O<I;O++){let K=ce[O];if(v(K,Y,O,re)===!0){let X=K.__offset,_e=Array.isArray(K.value)?K.value:[K.value],be=0;for(let ze=0;ze<_e.length;ze++){let Me=_e[ze],Se=A(Me);typeof Me=="number"||typeof Me=="boolean"?(K.__data[0]=Me,i.bufferSubData(i.UNIFORM_BUFFER,X+be,K.__data)):Me.isMatrix3?(K.__data[0]=Me.elements[0],K.__data[1]=Me.elements[1],K.__data[2]=Me.elements[2],K.__data[3]=0,K.__data[4]=Me.elements[3],K.__data[5]=Me.elements[4],K.__data[6]=Me.elements[5],K.__data[7]=0,K.__data[8]=Me.elements[6],K.__data[9]=Me.elements[7],K.__data[10]=Me.elements[8],K.__data[11]=0):(Me.toArray(K.__data,be),be+=Se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,K.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(Z,B,D,re){let Y=Z.value,ee=B+"_"+D;if(re[ee]===void 0)return typeof Y=="number"||typeof Y=="boolean"?re[ee]=Y:re[ee]=Y.clone(),!0;{let ce=re[ee];if(typeof Y=="number"||typeof Y=="boolean"){if(ce!==Y)return re[ee]=Y,!0}else if(ce.equals(Y)===!1)return ce.copy(Y),!0}return!1}function x(Z){let B=Z.uniforms,D=0,re=16;for(let ee=0,ce=B.length;ee<ce;ee++){let O=Array.isArray(B[ee])?B[ee]:[B[ee]];for(let I=0,K=O.length;I<K;I++){let X=O[I],_e=Array.isArray(X.value)?X.value:[X.value];for(let be=0,ze=_e.length;be<ze;be++){let Me=_e[be],Se=A(Me),we=D%re,Xe=we%Se.boundary,dt=we+Xe;D+=Xe,dt!==0&&re-dt<Se.storage&&(D+=re-dt),X.__data=new Float32Array(Se.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=D,D+=Se.storage}}}let Y=D%re;return Y>0&&(D+=re-Y),Z.__size=D,Z.__cache={},this}function A(Z){let B={boundary:0,storage:0};return typeof Z=="number"||typeof Z=="boolean"?(B.boundary=4,B.storage=4):Z.isVector2?(B.boundary=8,B.storage=8):Z.isVector3||Z.isColor?(B.boundary=16,B.storage=12):Z.isVector4?(B.boundary=16,B.storage=16):Z.isMatrix3?(B.boundary=48,B.storage=48):Z.isMatrix4?(B.boundary=64,B.storage=64):Z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Z),B}function w(Z){let B=Z.target;B.removeEventListener("dispose",w);let D=a.indexOf(B.__bindingPointIndex);a.splice(D,1),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function y(){for(let Z in s)i.deleteBuffer(s[Z]);a=[],s={},r={}}return{bind:u,update:c,dispose:y}}var Tf=class{constructor(e={}){let{canvas:t=Qg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let x=new Uint32Array(4),A=new Int32Array(4),w=null,y=null,Z=[],B=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ti,this.toneMapping=qr,this.toneMappingExposure=1;let D=this,re=!1,Y=0,ee=0,ce=null,O=-1,I=null,K=new $n,X=new $n,_e=null,be=new hn(0),ze=0,Me=t.width,Se=t.height,we=1,Xe=null,dt=null,It=new $n(0,0,Me,Se),zt=new $n(0,0,Me,Se),Ln=!1,De=new ac,$e=!1,bt=!1,qe=new li,kt=new li,on=new ie,nn=new $n,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Qe(){return ce===null?we:1}let k=n;function Gt(P,se){return t.getContext(P,se)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",at,!1),k===null){let se="webgl2";if(k=Gt(se,P),k===null)throw Gt(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ze,At,tt,Rt,st,U,C,oe,Le,Be,Fe,Nt,lt,pt,xn,Ke,Ct,Ut,Qt,xt,In,dn,Jn,te;function nt(){Ze=new uM(k),Ze.init(),dn=new Hb(k,Ze),At=new sM(k,Ze,e,dn),tt=new zb(k,Ze),At.reverseDepthBuffer&&_&&tt.buffers.depth.setReversed(!0),Rt=new dM(k),st=new Tb,U=new kb(k,Ze,tt,st,At,dn,Rt),C=new aM(D),oe=new cM(D),Le=new y_(k),Jn=new nM(k,Le),Be=new hM(k,Le,Rt,Jn),Fe=new mM(k,Be,Le,Rt),Qt=new pM(k,At,U),Ke=new rM(st),Nt=new Eb(D,C,oe,Ze,At,Jn,Ke),lt=new Xb(D,st),pt=new Rb,xn=new Ub(Ze),Ut=new tM(D,C,oe,tt,Fe,v,u),Ct=new Bb(D,Fe,At),te=new Zb(k,Rt,At,tt),xt=new iM(k,Ze,Rt),In=new fM(k,Ze,Rt),Rt.programs=Nt.programs,D.capabilities=At,D.extensions=Ze,D.properties=st,D.renderLists=pt,D.shadowMap=Ct,D.state=tt,D.info=Rt}nt();let Ae=new pm(D,k);this.xr=Ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=Ze.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ze.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(P){P!==void 0&&(we=P,this.setSize(Me,Se,!1))},this.getSize=function(P){return P.set(Me,Se)},this.setSize=function(P,se,fe=!0){if(Ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Me=P,Se=se,t.width=Math.floor(P*we),t.height=Math.floor(se*we),fe===!0&&(t.style.width=P+"px",t.style.height=se+"px"),this.setViewport(0,0,P,se)},this.getDrawingBufferSize=function(P){return P.set(Me*we,Se*we).floor()},this.setDrawingBufferSize=function(P,se,fe){Me=P,Se=se,we=fe,t.width=Math.floor(P*fe),t.height=Math.floor(se*fe),this.setViewport(0,0,P,se)},this.getCurrentViewport=function(P){return P.copy(K)},this.getViewport=function(P){return P.copy(It)},this.setViewport=function(P,se,fe,de){P.isVector4?It.set(P.x,P.y,P.z,P.w):It.set(P,se,fe,de),tt.viewport(K.copy(It).multiplyScalar(we).round())},this.getScissor=function(P){return P.copy(zt)},this.setScissor=function(P,se,fe,de){P.isVector4?zt.set(P.x,P.y,P.z,P.w):zt.set(P,se,fe,de),tt.scissor(X.copy(zt).multiplyScalar(we).round())},this.getScissorTest=function(){return Ln},this.setScissorTest=function(P){tt.setScissorTest(Ln=P)},this.setOpaqueSort=function(P){Xe=P},this.setTransparentSort=function(P){dt=P},this.getClearColor=function(P){return P.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(P=!0,se=!0,fe=!0){let de=0;if(P){let J=!1;if(ce!==null){let ye=ce.texture.format;J=ye===Zh||ye===Xh||ye===qh}if(J){let ye=ce.texture.type,xe=ye===yr||ye===Ca||ye===rl||ye===oo||ye===Gh||ye===Wh,_t=Ut.getClearColor(),ct=Ut.getClearAlpha(),Bt=_t.r,rn=_t.g,Xt=_t.b;xe?(x[0]=Bt,x[1]=rn,x[2]=Xt,x[3]=ct,k.clearBufferuiv(k.COLOR,0,x)):(A[0]=Bt,A[1]=rn,A[2]=Xt,A[3]=ct,k.clearBufferiv(k.COLOR,0,A))}else de|=k.COLOR_BUFFER_BIT}se&&(de|=k.DEPTH_BUFFER_BIT),fe&&(de|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",at,!1),Ut.dispose(),pt.dispose(),xn.dispose(),st.dispose(),C.dispose(),oe.dispose(),Fe.dispose(),Jn.dispose(),te.dispose(),Nt.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Hs),Ae.removeEventListener("sessionend",dl),Qs.stop()};function ke(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),re=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),re=!1;let P=Rt.autoReset,se=Ct.enabled,fe=Ct.autoUpdate,de=Ct.needsUpdate,J=Ct.type;nt(),Rt.autoReset=P,Ct.enabled=se,Ct.autoUpdate=fe,Ct.needsUpdate=de,Ct.type=J}function at(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function gt(P){let se=P.target;se.removeEventListener("dispose",gt),Gn(se)}function Gn(P){ci(P),st.remove(P)}function ci(P){let se=st.get(P).programs;se!==void 0&&(se.forEach(function(fe){Nt.releaseProgram(fe)}),P.isShaderMaterial&&Nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,se,fe,de,J,ye){se===null&&(se=Mn);let xe=J.isMesh&&J.matrixWorld.determinant()<0,_t=ml(P,se,fe,de,J);tt.setMaterial(de,xe);let ct=fe.index,Bt=1;if(de.wireframe===!0){if(ct=Be.getWireframeAttribute(fe),ct===void 0)return;Bt=2}let rn=fe.drawRange,Xt=fe.attributes.position,wn=rn.start*Bt,Un=(rn.start+rn.count)*Bt;ye!==null&&(wn=Math.max(wn,ye.start*Bt),Un=Math.min(Un,(ye.start+ye.count)*Bt)),ct!==null?(wn=Math.max(wn,0),Un=Math.min(Un,ct.count)):Xt!=null&&(wn=Math.max(wn,0),Un=Math.min(Un,Xt.count));let Qn=Un-wn;if(Qn<0||Qn===1/0)return;Jn.setup(J,de,_t,fe,ct);let Wn,Fn=xt;if(ct!==null&&(Wn=Le.get(ct),Fn=In,Fn.setIndex(Wn)),J.isMesh)de.wireframe===!0?(tt.setLineWidth(de.wireframeLinewidth*Qe()),Fn.setMode(k.LINES)):Fn.setMode(k.TRIANGLES);else if(J.isLine){let jt=de.linewidth;jt===void 0&&(jt=1),tt.setLineWidth(jt*Qe()),J.isLineSegments?Fn.setMode(k.LINES):J.isLineLoop?Fn.setMode(k.LINE_LOOP):Fn.setMode(k.LINE_STRIP)}else J.isPoints?Fn.setMode(k.POINTS):J.isSprite&&Fn.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Fn.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))Fn.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let jt=J._multiDrawStarts,Oi=J._multiDrawCounts,An=J._multiDrawCount,vs=ct?Le.get(ct).bytesPerElement:1,zi=st.get(de).currentProgram.getUniforms();for(let ui=0;ui<An;ui++)zi.setValue(k,"_gl_DrawID",ui),Fn.render(jt[ui]/vs,Oi[ui])}else if(J.isInstancedMesh)Fn.renderInstances(wn,Qn,J.count);else if(fe.isInstancedBufferGeometry){let jt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Oi=Math.min(fe.instanceCount,jt);Fn.renderInstances(wn,Qn,Oi)}else Fn.render(wn,Qn)};function On(P,se,fe){P.transparent===!0&&P.side===Ui&&P.forceSinglePass===!1?(P.side=Ki,P.needsUpdate=!0,Kr(P,se,fe),P.side=lr,P.needsUpdate=!0,Kr(P,se,fe),P.side=Ui):Kr(P,se,fe)}this.compile=function(P,se,fe=null){fe===null&&(fe=P),y=xn.get(fe),y.init(se),B.push(y),fe.traverseVisible(function(J){J.isLight&&J.layers.test(se.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),P!==fe&&P.traverseVisible(function(J){J.isLight&&J.layers.test(se.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),y.setupLights();let de=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ye=J.material;if(ye)if(Array.isArray(ye))for(let xe=0;xe<ye.length;xe++){let _t=ye[xe];On(_t,fe,J),de.add(_t)}else On(ye,fe,J),de.add(ye)}),B.pop(),y=null,de},this.compileAsync=function(P,se,fe=null){let de=this.compile(P,se,fe);return new Promise(J=>{function ye(){if(de.forEach(function(xe){st.get(xe).currentProgram.isReady()&&de.delete(xe)}),de.size===0){J(P);return}setTimeout(ye,10)}Ze.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let gs=null;function ks(P){gs&&gs(P)}function Hs(){Qs.stop()}function dl(){Qs.start()}let Qs=new Pv;Qs.setAnimationLoop(ks),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(P){gs=P,Ae.setAnimationLoop(P),P===null?Qs.stop():Qs.start()},Ae.addEventListener("sessionstart",Hs),Ae.addEventListener("sessionend",dl),this.render=function(P,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(re===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(se),se=Ae.getCamera()),P.isScene===!0&&P.onBeforeRender(D,P,se,ce),y=xn.get(P,B.length),y.init(se),B.push(y),kt.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),De.setFromProjectionMatrix(kt),bt=this.localClippingEnabled,$e=Ke.init(this.clippingPlanes,bt),w=pt.get(P,Z.length),w.init(),Z.push(w),Ae.enabled===!0&&Ae.isPresenting===!0){let ye=D.xr.getDepthSensingMesh();ye!==null&&br(ye,se,-1/0,D.sortObjects)}br(P,se,0,D.sortObjects),w.finish(),D.sortObjects===!0&&w.sort(Xe,dt),Ve=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,Ve&&Ut.addToRenderList(w,P),this.info.render.frame++,$e===!0&&Ke.beginShadows();let fe=y.state.shadowsArray;Ct.render(fe,P,se),$e===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=w.opaque,J=w.transmissive;if(y.setupLights(),se.isArrayCamera){let ye=se.cameras;if(J.length>0)for(let xe=0,_t=ye.length;xe<_t;xe++){let ct=ye[xe];Ia(de,J,P,ct)}Ve&&Ut.render(P);for(let xe=0,_t=ye.length;xe<_t;xe++){let ct=ye[xe];Yr(w,P,ct,ct.viewport)}}else J.length>0&&Ia(de,J,P,se),Ve&&Ut.render(P),Yr(w,P,se);ce!==null&&(U.updateMultisampleRenderTarget(ce),U.updateRenderTargetMipmap(ce)),P.isScene===!0&&P.onAfterRender(D,P,se),Jn.resetDefaultState(),O=-1,I=null,B.pop(),B.length>0?(y=B[B.length-1],$e===!0&&Ke.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,Z.pop(),Z.length>0?w=Z[Z.length-1]:w=null};function br(P,se,fe,de){if(P.visible===!1)return;if(P.layers.test(se.layers)){if(P.isGroup)fe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(se);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||De.intersectsSprite(P)){de&&nn.setFromMatrixPosition(P.matrixWorld).applyMatrix4(kt);let xe=Fe.update(P),_t=P.material;_t.visible&&w.push(P,xe,_t,fe,nn.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||De.intersectsObject(P))){let xe=Fe.update(P),_t=P.material;if(de&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),nn.copy(P.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),nn.copy(xe.boundingSphere.center)),nn.applyMatrix4(P.matrixWorld).applyMatrix4(kt)),Array.isArray(_t)){let ct=xe.groups;for(let Bt=0,rn=ct.length;Bt<rn;Bt++){let Xt=ct[Bt],wn=_t[Xt.materialIndex];wn&&wn.visible&&w.push(P,xe,wn,fe,nn.z,Xt)}}else _t.visible&&w.push(P,xe,_t,fe,nn.z,null)}}let ye=P.children;for(let xe=0,_t=ye.length;xe<_t;xe++)br(ye[xe],se,fe,de)}function Yr(P,se,fe,de){let J=P.opaque,ye=P.transmissive,xe=P.transparent;y.setupLightsView(fe),$e===!0&&Ke.setGlobalState(D.clippingPlanes,fe),de&&tt.viewport(K.copy(de)),J.length>0&&Sr(J,se,fe),ye.length>0&&Sr(ye,se,fe),xe.length>0&&Sr(xe,se,fe),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Ia(P,se,fe,de){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[de.id]===void 0&&(y.state.transmissionRenderTarget[de.id]=new Ai(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?os:yr,minFilter:Ra,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dn.workingColorSpace}));let ye=y.state.transmissionRenderTarget[de.id],xe=de.viewport||K;ye.setSize(xe.z,xe.w);let _t=D.getRenderTarget();D.setRenderTarget(ye),D.getClearColor(be),ze=D.getClearAlpha(),ze<1&&D.setClearColor(16777215,.5),D.clear(),Ve&&Ut.render(fe);let ct=D.toneMapping;D.toneMapping=qr;let Bt=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),y.setupLightsView(de),$e===!0&&Ke.setGlobalState(D.clippingPlanes,de),Sr(P,fe,de),U.updateMultisampleRenderTarget(ye),U.updateRenderTargetMipmap(ye),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let rn=!1;for(let Xt=0,wn=se.length;Xt<wn;Xt++){let Un=se[Xt],Qn=Un.object,Wn=Un.geometry,Fn=Un.material,jt=Un.group;if(Fn.side===Ui&&Qn.layers.test(de.layers)){let Oi=Fn.side;Fn.side=Ki,Fn.needsUpdate=!0,La(Qn,fe,de,Wn,Fn,jt),Fn.side=Oi,Fn.needsUpdate=!0,rn=!0}}rn===!0&&(U.updateMultisampleRenderTarget(ye),U.updateRenderTargetMipmap(ye))}D.setRenderTarget(_t),D.setClearColor(be,ze),Bt!==void 0&&(de.viewport=Bt),D.toneMapping=ct}function Sr(P,se,fe){let de=se.isScene===!0?se.overrideMaterial:null;for(let J=0,ye=P.length;J<ye;J++){let xe=P[J],_t=xe.object,ct=xe.geometry,Bt=de===null?xe.material:de,rn=xe.group;_t.layers.test(fe.layers)&&La(_t,se,fe,ct,Bt,rn)}}function La(P,se,fe,de,J,ye){P.onBeforeRender(D,se,fe,de,J,ye),P.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(D,se,fe,de,P,ye),J.transparent===!0&&J.side===Ui&&J.forceSinglePass===!1?(J.side=Ki,J.needsUpdate=!0,D.renderBufferDirect(fe,se,de,J,P,ye),J.side=lr,J.needsUpdate=!0,D.renderBufferDirect(fe,se,de,J,P,ye),J.side=Ui):D.renderBufferDirect(fe,se,de,J,P,ye),P.onAfterRender(D,se,fe,de,J,ye)}function Kr(P,se,fe){se.isScene!==!0&&(se=Mn);let de=st.get(P),J=y.state.lights,ye=y.state.shadowsArray,xe=J.state.version,_t=Nt.getParameters(P,J.state,ye,se,fe),ct=Nt.getProgramCacheKey(_t),Bt=de.programs;de.environment=P.isMeshStandardMaterial?se.environment:null,de.fog=se.fog,de.envMap=(P.isMeshStandardMaterial?oe:C).get(P.envMap||de.environment),de.envMapRotation=de.environment!==null&&P.envMap===null?se.environmentRotation:P.envMapRotation,Bt===void 0&&(P.addEventListener("dispose",gt),Bt=new Map,de.programs=Bt);let rn=Bt.get(ct);if(rn!==void 0){if(de.currentProgram===rn&&de.lightsStateVersion===xe)return mo(P,_t),rn}else _t.uniforms=Nt.getUniforms(P),P.onBeforeCompile(_t,D),rn=Nt.acquireProgram(_t,ct),Bt.set(ct,rn),de.uniforms=_t.uniforms;let Xt=de.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xt.clippingPlanes=Ke.uniform),mo(P,_t),de.needsLights=Df(P),de.lightsStateVersion=xe,de.needsLights&&(Xt.ambientLightColor.value=J.state.ambient,Xt.lightProbe.value=J.state.probe,Xt.directionalLights.value=J.state.directional,Xt.directionalLightShadows.value=J.state.directionalShadow,Xt.spotLights.value=J.state.spot,Xt.spotLightShadows.value=J.state.spotShadow,Xt.rectAreaLights.value=J.state.rectArea,Xt.ltc_1.value=J.state.rectAreaLTC1,Xt.ltc_2.value=J.state.rectAreaLTC2,Xt.pointLights.value=J.state.point,Xt.pointLightShadows.value=J.state.pointShadow,Xt.hemisphereLights.value=J.state.hemi,Xt.directionalShadowMap.value=J.state.directionalShadowMap,Xt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xt.spotShadowMap.value=J.state.spotShadowMap,Xt.spotLightMatrix.value=J.state.spotLightMatrix,Xt.spotLightMap.value=J.state.spotLightMap,Xt.pointShadowMap.value=J.state.pointShadowMap,Xt.pointShadowMatrix.value=J.state.pointShadowMatrix),de.currentProgram=rn,de.uniformsList=null,rn}function pl(P){if(P.uniformsList===null){let se=P.currentProgram.getUniforms();P.uniformsList=cl.seqWithValue(se.seq,P.uniforms)}return P.uniformsList}function mo(P,se){let fe=st.get(P);fe.outputColorSpace=se.outputColorSpace,fe.batching=se.batching,fe.batchingColor=se.batchingColor,fe.instancing=se.instancing,fe.instancingColor=se.instancingColor,fe.instancingMorph=se.instancingMorph,fe.skinning=se.skinning,fe.morphTargets=se.morphTargets,fe.morphNormals=se.morphNormals,fe.morphColors=se.morphColors,fe.morphTargetsCount=se.morphTargetsCount,fe.numClippingPlanes=se.numClippingPlanes,fe.numIntersection=se.numClipIntersection,fe.vertexAlphas=se.vertexAlphas,fe.vertexTangents=se.vertexTangents,fe.toneMapping=se.toneMapping}function ml(P,se,fe,de,J){se.isScene!==!0&&(se=Mn),U.resetTextureUnits();let ye=se.fog,xe=de.isMeshStandardMaterial?se.environment:null,_t=ce===null?D.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Qa,ct=(de.isMeshStandardMaterial?oe:C).get(de.envMap||xe),Bt=de.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,rn=!!fe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Xt=!!fe.morphAttributes.position,wn=!!fe.morphAttributes.normal,Un=!!fe.morphAttributes.color,Qn=qr;de.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Qn=D.toneMapping);let Wn=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Fn=Wn!==void 0?Wn.length:0,jt=st.get(de),Oi=y.state.lights;if($e===!0&&(bt===!0||P!==I)){let $i=P===I&&de.id===O;Ke.setState(de,P,$i)}let An=!1;de.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Oi.state.version||jt.outputColorSpace!==_t||J.isBatchedMesh&&jt.batching===!1||!J.isBatchedMesh&&jt.batching===!0||J.isBatchedMesh&&jt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&jt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&jt.instancing===!1||!J.isInstancedMesh&&jt.instancing===!0||J.isSkinnedMesh&&jt.skinning===!1||!J.isSkinnedMesh&&jt.skinning===!0||J.isInstancedMesh&&jt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&jt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&jt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&jt.instancingMorph===!1&&J.morphTexture!==null||jt.envMap!==ct||de.fog===!0&&jt.fog!==ye||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Ke.numPlanes||jt.numIntersection!==Ke.numIntersection)||jt.vertexAlphas!==Bt||jt.vertexTangents!==rn||jt.morphTargets!==Xt||jt.morphNormals!==wn||jt.morphColors!==Un||jt.toneMapping!==Qn||jt.morphTargetsCount!==Fn)&&(An=!0):(An=!0,jt.__version=de.version);let vs=jt.currentProgram;An===!0&&(vs=Kr(de,se,J));let zi=!1,ui=!1,cs=!1,Nn=vs.getUniforms(),xs=jt.uniforms;if(tt.useProgram(vs.program)&&(zi=!0,ui=!0,cs=!0),de.id!==O&&(O=de.id,ui=!0),zi||I!==P){tt.buffers.depth.getReversed()?(qe.copy(P.projectionMatrix),ev(qe),tv(qe),Nn.setValue(k,"projectionMatrix",qe)):Nn.setValue(k,"projectionMatrix",P.projectionMatrix),Nn.setValue(k,"viewMatrix",P.matrixWorldInverse);let yi=Nn.map.cameraPosition;yi!==void 0&&yi.setValue(k,on.setFromMatrixPosition(P.matrixWorld)),At.logarithmicDepthBuffer&&Nn.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Nn.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),I!==P&&(I=P,ui=!0,cs=!0)}if(J.isSkinnedMesh){Nn.setOptional(k,J,"bindMatrix"),Nn.setOptional(k,J,"bindMatrixInverse");let $i=J.skeleton;$i&&($i.boneTexture===null&&$i.computeBoneTexture(),Nn.setValue(k,"boneTexture",$i.boneTexture,U))}J.isBatchedMesh&&(Nn.setOptional(k,J,"batchingTexture"),Nn.setValue(k,"batchingTexture",J._matricesTexture,U),Nn.setOptional(k,J,"batchingIdTexture"),Nn.setValue(k,"batchingIdTexture",J._indirectTexture,U),Nn.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&Nn.setValue(k,"batchingColorTexture",J._colorsTexture,U));let us=fe.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&Qt.update(J,fe,vs),(ui||jt.receiveShadow!==J.receiveShadow)&&(jt.receiveShadow=J.receiveShadow,Nn.setValue(k,"receiveShadow",J.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(xs.envMap.value=ct,xs.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&se.environment!==null&&(xs.envMapIntensity.value=se.environmentIntensity),ui&&(Nn.setValue(k,"toneMappingExposure",D.toneMappingExposure),jt.needsLights&&Lc(xs,cs),ye&&de.fog===!0&&lt.refreshFogUniforms(xs,ye),lt.refreshMaterialUniforms(xs,de,we,Se,y.state.transmissionRenderTarget[P.id]),cl.upload(k,pl(jt),xs,U)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(cl.upload(k,pl(jt),xs,U),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Nn.setValue(k,"center",J.center),Nn.setValue(k,"modelViewMatrix",J.modelViewMatrix),Nn.setValue(k,"normalMatrix",J.normalMatrix),Nn.setValue(k,"modelMatrix",J.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let $i=de.uniformsGroups;for(let yi=0,$r=$i.length;yi<$r;yi++){let Mi=$i[yi];te.update(Mi,vs),te.bind(Mi,vs)}}return vs}function Lc(P,se){P.ambientLightColor.needsUpdate=se,P.lightProbe.needsUpdate=se,P.directionalLights.needsUpdate=se,P.directionalLightShadows.needsUpdate=se,P.pointLights.needsUpdate=se,P.pointLightShadows.needsUpdate=se,P.spotLights.needsUpdate=se,P.spotLightShadows.needsUpdate=se,P.rectAreaLights.needsUpdate=se,P.hemisphereLights.needsUpdate=se}function Df(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(P,se,fe){st.get(P.texture).__webglTexture=se,st.get(P.depthTexture).__webglTexture=fe;let de=st.get(P);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=fe===void 0,de.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,se){let fe=st.get(P);fe.__webglFramebuffer=se,fe.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(P,se=0,fe=0){ce=P,Y=se,ee=fe;let de=!0,J=null,ye=!1,xe=!1;if(P){let ct=st.get(P);if(ct.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(k.FRAMEBUFFER,null),de=!1;else if(ct.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(ct.__hasExternalTextures)U.rebindTextures(P,st.get(P.texture).__webglTexture,st.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Xt=P.depthTexture;if(ct.__boundDepthTexture!==Xt){if(Xt!==null&&st.has(Xt)&&(P.width!==Xt.image.width||P.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}let Bt=P.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xe=!0);let rn=st.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(rn[se])?J=rn[se][fe]:J=rn[se],ye=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?J=st.get(P).__webglMultisampledFramebuffer:Array.isArray(rn)?J=rn[fe]:J=rn,K.copy(P.viewport),X.copy(P.scissor),_e=P.scissorTest}else K.copy(It).multiplyScalar(we).floor(),X.copy(zt).multiplyScalar(we).floor(),_e=Ln;if(tt.bindFramebuffer(k.FRAMEBUFFER,J)&&de&&tt.drawBuffers(P,J),tt.viewport(K),tt.scissor(X),tt.setScissorTest(_e),ye){let ct=st.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+se,ct.__webglTexture,fe)}else if(xe){let ct=st.get(P.texture),Bt=se||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,ct.__webglTexture,fe||0,Bt)}O=-1},this.readRenderTargetPixels=function(P,se,fe,de,J,ye,xe){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=st.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xe!==void 0&&(_t=_t[xe]),_t){tt.bindFramebuffer(k.FRAMEBUFFER,_t);try{let ct=P.texture,Bt=ct.format,rn=ct.type;if(!At.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(rn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=P.width-de&&fe>=0&&fe<=P.height-J&&k.readPixels(se,fe,de,J,dn.convert(Bt),dn.convert(rn),ye)}finally{let ct=ce!==null?st.get(ce).__webglFramebuffer:null;tt.bindFramebuffer(k.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(P,se,fe,de,J,ye,xe){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=st.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xe!==void 0&&(_t=_t[xe]),_t){let ct=P.texture,Bt=ct.format,rn=ct.type;if(!At.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(rn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=P.width-de&&fe>=0&&fe<=P.height-J){tt.bindFramebuffer(k.FRAMEBUFFER,_t);let Xt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Xt),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(se,fe,de,J,dn.convert(Bt),dn.convert(rn),0);let wn=ce!==null?st.get(ce).__webglFramebuffer:null;tt.bindFramebuffer(k.FRAMEBUFFER,wn);let Un=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await jg(k,Un,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Xt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.deleteBuffer(Xt),k.deleteSync(Un),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,se=null,fe=0){P.isTexture!==!0&&(lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,P=arguments[1]);let de=Math.pow(2,-fe),J=Math.floor(P.image.width*de),ye=Math.floor(P.image.height*de),xe=se!==null?se.x:0,_t=se!==null?se.y:0;U.setTexture2D(P,0),k.copyTexSubImage2D(k.TEXTURE_2D,fe,0,0,xe,_t,J,ye),tt.unbindTexture()};let Bi=k.createFramebuffer(),Dc=k.createFramebuffer();this.copyTextureToTexture=function(P,se,fe=null,de=null,J=0,ye=null){P.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture function signature has changed."),de=arguments[0]||null,P=arguments[1],se=arguments[2],ye=arguments[3]||0,fe=null),ye===null&&(J!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=J,J=0):ye=0);let xe,_t,ct,Bt,rn,Xt,wn,Un,Qn,Wn=P.isCompressedTexture?P.mipmaps[ye]:P.image;if(fe!==null)xe=fe.max.x-fe.min.x,_t=fe.max.y-fe.min.y,ct=fe.isBox3?fe.max.z-fe.min.z:1,Bt=fe.min.x,rn=fe.min.y,Xt=fe.isBox3?fe.min.z:0;else{let us=Math.pow(2,-J);xe=Math.floor(Wn.width*us),_t=Math.floor(Wn.height*us),P.isDataArrayTexture?ct=Wn.depth:P.isData3DTexture?ct=Math.floor(Wn.depth*us):ct=1,Bt=0,rn=0,Xt=0}de!==null?(wn=de.x,Un=de.y,Qn=de.z):(wn=0,Un=0,Qn=0);let Fn=dn.convert(se.format),jt=dn.convert(se.type),Oi;se.isData3DTexture?(U.setTexture3D(se,0),Oi=k.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(U.setTexture2DArray(se,0),Oi=k.TEXTURE_2D_ARRAY):(U.setTexture2D(se,0),Oi=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,se.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,se.unpackAlignment);let An=k.getParameter(k.UNPACK_ROW_LENGTH),vs=k.getParameter(k.UNPACK_IMAGE_HEIGHT),zi=k.getParameter(k.UNPACK_SKIP_PIXELS),ui=k.getParameter(k.UNPACK_SKIP_ROWS),cs=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Wn.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Wn.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),k.pixelStorei(k.UNPACK_SKIP_ROWS,rn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xt);let Nn=P.isDataArrayTexture||P.isData3DTexture,xs=se.isDataArrayTexture||se.isData3DTexture;if(P.isDepthTexture){let us=st.get(P),$i=st.get(se),yi=st.get(us.__renderTarget),$r=st.get($i.__renderTarget);tt.bindFramebuffer(k.READ_FRAMEBUFFER,yi.__webglFramebuffer),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let Mi=0;Mi<ct;Mi++)Nn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,st.get(P).__webglTexture,J,Xt+Mi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,st.get(se).__webglTexture,ye,Qn+Mi)),k.blitFramebuffer(Bt,rn,xe,_t,wn,Un,xe,_t,k.DEPTH_BUFFER_BIT,k.NEAREST);tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||st.has(P)){let us=st.get(P),$i=st.get(se);tt.bindFramebuffer(k.READ_FRAMEBUFFER,Bi),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Dc);for(let yi=0;yi<ct;yi++)Nn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,us.__webglTexture,J,Xt+yi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,us.__webglTexture,J),xs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$i.__webglTexture,ye,Qn+yi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$i.__webglTexture,ye),J!==0?k.blitFramebuffer(Bt,rn,xe,_t,wn,Un,xe,_t,k.COLOR_BUFFER_BIT,k.NEAREST):xs?k.copyTexSubImage3D(Oi,ye,wn,Un,Qn+yi,Bt,rn,xe,_t):k.copyTexSubImage2D(Oi,ye,wn,Un,Bt,rn,xe,_t);tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xs?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(Oi,ye,wn,Un,Qn,xe,_t,ct,Fn,jt,Wn.data):se.isCompressedArrayTexture?k.compressedTexSubImage3D(Oi,ye,wn,Un,Qn,xe,_t,ct,Fn,Wn.data):k.texSubImage3D(Oi,ye,wn,Un,Qn,xe,_t,ct,Fn,jt,Wn):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,wn,Un,xe,_t,Fn,jt,Wn.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,wn,Un,Wn.width,Wn.height,Fn,Wn.data):k.texSubImage2D(k.TEXTURE_2D,ye,wn,Un,xe,_t,Fn,jt,Wn);k.pixelStorei(k.UNPACK_ROW_LENGTH,An),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vs),k.pixelStorei(k.UNPACK_SKIP_PIXELS,zi),k.pixelStorei(k.UNPACK_SKIP_ROWS,ui),k.pixelStorei(k.UNPACK_SKIP_IMAGES,cs),ye===0&&se.generateMipmaps&&k.generateMipmap(Oi),tt.unbindTexture()},this.copyTextureToTexture3D=function(P,se,fe=null,de=null,J=0){return P.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),fe=arguments[0]||null,de=arguments[1]||null,P=arguments[2],se=arguments[3],J=arguments[4]||0),lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,se,fe,de,J)},this.initRenderTarget=function(P){st.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),tt.unbindTexture()},this.resetState=function(){Y=0,ee=0,ce=null,tt.reset(),Jn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dn._getUnpackColorSpace()}};var Rf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Kb=new il(-1,1,1,-1,0,1),gm=class extends ni{constructor(){super(),this.setAttribute("position",new ai([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ai([0,2,0,0,2,0],2))}},$b=new gm,Pa=class{constructor(e){this._mesh=new Vn($b,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Kb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hl=class extends zs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zr.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Pa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ic=class extends zs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Cf=class extends zs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Je);this._width=n.width,this._height=n.height,t=new Ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:os}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hl(Rf),this.copyPass.material.blending=cr,this.clock=new so}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ic!==void 0&&(a instanceof Ic?n=!0:a instanceof Cf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Je);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var If=class extends zs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new hn}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Fv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new hn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fl=class i extends zs{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Je(e.x,e.y):new Je(256,256),this.clearColor=new hn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ai(r,a,{type:os}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){let _=new Ai(r,a,{type:os});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let v=new Ai(r,a,{type:os});v.texture.name="UnrealBloomPass.v"+g,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),r=Math.round(r/2),a=Math.round(a/2)}let o=Fv;this.highPassUniforms=Zr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let u=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new Je(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ie(1,1,1),new ie(1,1,1),new ie(1,1,1),new ie(1,1,1),new ie(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let m=Rf;this.copyUniforms=Zr.clone(m.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,blending:Aa,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new hn,this.oldClearAlpha=1,this.basic=new eo,this.fsQuad=new Pa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Je(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Je(.5,.5)},direction:{value:new Je(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new gn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};fl.BlurDirectionX=new Je(1,0);fl.BlurDirectionY=new Je(0,1);var Nv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Lf=class extends zs{constructor(){super();let e=Nv;this.uniforms=Zr.clone(e.uniforms),this.material=new xc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Pa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dn.getTransfer(this._outputColorSpace)===Zn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(r);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let u=null;try{u=document.createElement("canvas").getContext("webgl2")}catch{}if(!u){o("kein-webgl2");return}i.classList.add("lw-3d");let c=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),m=ie,g=(l,M,E)=>new m(l,M,E),_=Math.PI*2,v=(l,M,E)=>Math.min(E,Math.max(M,l)),x=(l,M,E)=>{let d=v((E-l)/(M-l),0,1);return d*d*(3-2*d)},A=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),w=()=>{let l=0;for(let M=0;M<4;M++)l+=A();return(l-2)*.87},y=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new hn().setRGB(l[0],l[1],l[2],Ti));function Z(l,M){l=v(l,0,1)*6;let E=Math.min(5,Math.floor(l));return(M||new hn).copy(y[E]).lerp(y[E+1],l-E)}let B=new hn(1,.97,.92),D=l=>1.47+.15*l,re=1.05,Y={x:0,z:.34};function ee(l){let M=[];for(let E=0;E<3;E++){let d=l+E*_/3;M.push([Y.x+re*Math.cos(d),Y.z+re*Math.sin(d)])}return M}function ce(l,M,E,d,L,G){let q=-(l*E+M*d),V=L/G,le=1-V*V*(1-q*q);if(le<0)return null;let ae=V*q-Math.sqrt(le);return[V*l+ae*E,V*M+ae*d]}function O(l,M){let E=ee(l),d=-50,L=0,G=1,q=0,V=!1,le=[];for(let ae=0;ae<6;ae++){let ue=null;for(let pe=0;pe<3;pe++){let He=E[pe],he=E[(pe+1)%3],ot=he[0]-He[0],ut=he[1]-He[1],me=G*ut-q*ot;if(Math.abs(me)<1e-9)continue;let Mt=((He[0]-d)*ut-(He[1]-L)*ot)/me,an=((He[0]-d)*q-(He[1]-L)*G)/me;if(Mt>1e-6&&an>=0&&an<=1&&(!ue||Mt<ue.t)){let wt=ut,je=-ot,it=Math.hypot(wt,je);wt/=it,je/=it;let Tt=(He[0]+he[0])/2-Y.x,ht=(He[1]+he[1])/2-Y.z;wt*Tt+je*ht<0&&(wt=-wt,je=-je),ue={t:Mt,nx:wt,nz:je,s:an,k:pe}}}if(!ue)return null;if(d+=G*ue.t,L+=q*ue.t,le.push([d,L,ue.s,ue.k]),V){let pe=ce(G,q,-ue.nx,-ue.nz,M,1);if(pe)return{ein:le[0],aus:[d,L],d:pe};let He=G*ue.nx+q*ue.nz;G-=2*He*ue.nx,q-=2*He*ue.nz}else{let pe=ce(G,q,ue.nx,ue.nz,1,M);if(!pe)return null;G=pe[0],q=pe[1],V=!0}}return null}let I=0,K=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=O(l,D(.5));if(!M)continue;let E=Math.atan2(M.d[1],M.d[0]);E>.2&&E<K&&M.ein[2]>.3&&M.ein[2]<.7&&(K=E,I=l)}let X={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},_e=l=>v((l-X.geburt[0])/(X.geburt[1]-X.geburt[0]),0,1),be=X.bruch,ze=X.ideen[1]+8e-4,Me={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},Se=7,we=c?.4:.25,Xe=-22,dt=[28,45],It=60,zt=.875,Ln=.74,De=[3.25,5.4*9/16,3.25],$e=dt[1]+De[1]/2+5-(dt[0]+De[0]/2+4.8),bt=It+$e;dt.push(dt[1]+$e);let qe=0,kt=1,on=0,nn=l=>l>zt?l+qe:l,Mn=l=>l<=zt?l:l<=zt+qe?zt:l-qe,Ve=l=>qe?v((l-zt)/qe,0,1):0,Qe=-18.5,k=-4.6,Gt=-8.6,Ze=3.6,At=1.1,tt=l=>Ze*(1-.93*x(Gt,k,l)),Rt=Xe+.8,st=Qe-.75,U=st+.3,C=2.6,oe=8,Le=1.26,Be=c?1.4:1.9,Fe=.55,Nt=U+C+2.45,lt=l=>Nt+l*Le,pt=8.6,xn=1,Ke=.35,Ct=1.5,Ut=9.4,Qt=1,xt=Ut+(Se-1)*Qt,In=l=>pt+(l-3)*xn,dn=l=>Ct*(l-3)*(l-3)/9,Jn=l=>2*Ct*(l-3)/(9*xn),te=l=>Ut+l*Qt,nt=Math.ceil(bt/we)+1,Ae=Math.ceil((xt+2)/we)+1,ke=l=>l/(Se-1),rt=[];for(let l=0;l<Se;l++)rt.push(O(I,D(ke(l))));let at=rt[0].ein[0],gt=[{s:dt[0],b:5.2,h:De[0],u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:dt[1],b:5.4,h:De[1],u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"},{s:dt[2],b:5.2,h:De[2],u:.42,leit:3,leitText:"den eigenen Carport selbst planen, in 3D",name:"Zimmerei Schophuis",url:"https://schophuis.leonossendorf.de/bausatz/",hell:.64,gamma:1.3}];gt.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=Z(l.u)});let Gn=new Float32Array(Se),ci=c?xt+1.05:xt+.15;function On(l,M,E){let d=gt[l];return M!==d.leit?0:l===gt.length-1?1-x(d.unten_s+.6,d.unten_s+3,E):1}let gs=g(),ks=g(),Hs=[0,0,0,0];function dl(l,M,E){let d=M.d[1]/M.d[0],L=M.aus[1],G=M.aus[0],q=In(l),V=te(l),le=2*(G+(q-L)/d)-V,ae=Math.max(V-le,.5),ue=v((E-le)/ae,0,1);return E<=le?(Hs[0]=L+d*(E-G),Hs[1]=d):E>=V?(Hs[0]=q,Hs[1]=0):(Hs[0]=L+d*(le-G)+d*(E-le-ae*ue*ue*ue*(1-.5*ue)),Hs[1]=d*(1-ue*ue*(3-2*ue))),Hs[2]=ue,Hs[3]=dn(l)*x(le,V+1.5,E),Hs}function Qs(l,M,E,d,L){let G=E[l],q=x(1.5,6,M),V=(G.aus[0]+G.d[0]*M)*(1-q)+M*q,le=dl(l,G,V),ae=le[0],ue=le[1],pe=le[2],He=le[3],he=l===3?0:He/dn(l);d.set(ae,-V,He),L.set(1,ue,Jn(l)*he+.42*Math.sin(Math.PI*pe)).normalize();let ot=l<Se-1?l+1:l-1;le=dl(ot,E[ot],V);let ut=Math.max(.012,Math.hypot(le[0]-ae,le[3]-He)/Math.sqrt(1+ue*ue)*.52),me=Math.min(ut,Ke)*(1+(l===gt[0].leit?.78:.55)*Gn[l]*x(Ut-1.2,Ut-.2,M)),Mt=1-x(.8,1.15,ut/Ke);for(let je=0;je<gt.length;je++){let it=gt[je],Tt=je===gt.length-1;if(M<it.oben_s-7||!Tt&&M>it.unten_s+6.4)continue;let ht=x(it.oben_s-7,it.oben_s-.8,M)*(Tt?1:1-x(it.unten_s+.8,it.unten_s+6.4,M)),ve=0,qt=0;for(let pn=0;pn<Se;pn++){let bn=1+1.4*On(je,pn,M);ve+=bn,pn<l&&(qt+=bn)}let ft=1+1.4*On(je,l,M);gs.set(pt+((qt+ft/2)/ve-.5)*it.b,-M,-.06),d.lerp(gs,ht),ks.set(1,0,0),L.lerp(ks,ht).normalize(),me+=(ft/ve*it.b/2*1.02-me)*ht,Mt=Math.max(Mt,ht)}let an=gt[gt.length-1].unten_s+.8,wt=v((M-an)/(bt-.15-an),0,1);return wt>0&&(d.x+=(pt-d.x)*wt,d.z*=1-wt,me=Math.max(.012,me*(1-wt)*(1+1.8*wt))),[me,Mt]}let br=new Float32Array(nt*Se*4),Yr=new Float32Array(nt*Se*4),Ia=g(),Sr=g(),La=rt;function Kr(l,M){La=l;for(let E=0;E<Se;E++)for(let d=0;d<M;d++){let L=Qs(E,d*we,l,Ia,Sr),G=(E*nt+d)*4;br[G]=Ia.x,br[G+1]=Ia.y,br[G+2]=Ia.z,br[G+3]=L[0],Yr[G]=Sr.x,Yr[G+1]=Sr.y,Yr[G+2]=Sr.z,Yr[G+3]=L[1]}}Kr(rt,nt);function pl(l){let M=new jo(l,nt,Se,Rs,$s);return M.minFilter=M.magFilter=as,M.needsUpdate=!0,M}let mo=pl(br),ml=pl(Yr),Lc=!1;function Df(l,M){let[E,d,L]=gt,G=1-Math.exp(-M*7),q=[x(ci,ci+.6,l)*(1-x(E.unten_s+2,E.unten_s+4,l)),x(E.unten_s+5.15,E.unten_s+5.75,l)*(1-x(d.unten_s+2,d.unten_s+4,l)),x(d.unten_s+5.15,d.unten_s+5.75,l)*(1-x(L.unten_s+2,L.unten_s+4,l))],V=!1;[E.leit,d.leit,L.leit].forEach((le,ae)=>{let ue=Gn[le]+(q[ae]-Gn[le])*G;Math.abs(q[ae]-ue)<.002&&(ue=q[ae]),ue!==Gn[le]&&(Gn[le]=ue,V=!0)}),xe.uLeitA.value=Gn[E.leit],xe.uLeitB.value=Gn[d.leit],xe.uLeitC.value=Gn[L.leit],(V||!Lc)&&(Lc=!0,Kr(La,nt),mo.needsUpdate=!0,ml.needsUpdate=!0)}let Bi=new Tf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Dc=window.devicePixelRatio||1,P=Math.min(Dc,c?1.5:2),se=Math.min(Dc,c?1:1.25),fe=(function(){let l=[P];[1.5,1.25,1].forEach(d=>{d<l[l.length-1]-.01&&d>=se-.01&&l.push(d)});let M=l.map(d=>({pr:d,schein:1,menge:1})),E=l[l.length-1];return M.push({pr:E,schein:.62,menge:1},{pr:E,schein:.62,menge:.55}),M})(),de=1;Bi.setPixelRatio(fe[0].pr),Bi.setClearColor(0,1);let J=new rc,ye=new rs(45,1,.05,300),xe={uFront:{value:Xe},uZeit:{value:0},uMaus:{value:new Je(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:y},tC:{value:mo},tB:{value:ml},uWelle0:{value:new $n(0,0,0,-99)},uWelle1:{value:new $n(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new $n(0,22,0,0)},uStrahlL:{value:new $n(0,0,0,0)},uRingL:{value:new $n(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},_t=(l,M)=>{let E={};return l.forEach(d=>{E[d]=xe[d]}),Object.assign(E,M||{})},ct={blending:Aa,depthWrite:!1,depthTest:!1,transparent:!0},Bt=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,rn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Xt=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,wn=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Un=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${nt}.0; const float NB = ${Se}.0; const float DS = ${we.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${gt[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${gt[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${gt[2].leit}.0))) * uLeitC) * smoothstep(${(Ut-1.2).toFixed(2)}, ${(Ut-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(Ut-1.2).toFixed(2)}, ${(Ut-.2).toFixed(2)}, s); }`;(function(){let l=Se*nt*2,M=new Float32Array(l),E=new Float32Array(l),d=new Float32Array(l),L=[];for(let wt=0,je=0;wt<Se;wt++)for(let it=0;it<nt;it++)for(let Tt=0;Tt<2;Tt++,je++)M[je]=it*we,E[je]=Tt?1:-1,d[je]=wt;for(let wt=0;wt<Se;wt++)for(let je=0;je<nt-1;je++){let it=(wt*nt+je)*2;L.push(it,it+1,it+2,it+1,it+3,it+2)}let G=new ni;G.setAttribute("position",new tn(new Float32Array(l*3),3)),G.setAttribute("aS",new tn(M,1)),G.setAttribute("aU",new tn(E,1)),G.setAttribute("aI",new tn(d,1)),G.setIndex(L);let q=new Vn(G,new gn(Object.assign({side:Ui,uniforms:_t(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Bt+rn+Un+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Bt+`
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
          gl_FragColor = vec4(c, 1.0); }`},ct)));q.frustumCulled=!1,q.renderOrder=3,J.add(q),xe.bandHell=q.material.uniforms.uHell;let V=c?900:2600,le=V*2,ae=new Float32Array(le),ue=new Float32Array(le),pe=new Float32Array(le),He=new Float32Array(le),he=new Float32Array(le),ot=new Float32Array(le);for(let wt=0;wt<V;wt++){let je=Math.floor(A()*Se),it=A()*bt,Tt=(A()*2-1)*.95,ht=1.6+A()*3.4,ve=A()*100;for(let qt=0;qt<2;qt++){let ft=wt*2+qt;ae[ft]=je,ue[ft]=it,pe[ft]=Tt,He[ft]=ht,he[ft]=ve,ot[ft]=qt}}let ut=new ni;ut.setAttribute("position",new tn(new Float32Array(le*3),3)),[["aI",ae],["aS0",ue],["aU",pe],["aV",He],["aK",he],["aEnde",ot]].forEach(wt=>ut.setAttribute(wt[0],new tn(wt[1],1)));let me=wt=>new gn(Object.assign({uniforms:_t(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Bt+rn+Un+Xt+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${bt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${wt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:wt?wn+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},ct)),Mt=new Wr(ut,me(!1)),an=new wa(ut,me(!0));Mt.frustumCulled=an.frustumCulled=!1,Mt.renderOrder=an.renderOrder=4,J.add(Mt,an),xe.flussGroesse=an.material.uniforms.uGroesse})();let Qn=(function(){let l=c?240:420,M=l*2,E=new Float32Array(M),d=new Float32Array(M),L=[],G=U-.3,q=at+.02;for(let ue=0;ue<l;ue++)for(let pe=0;pe<2;pe++)E[ue*2+pe]=G+(q-G)*ue/(l-1),d[ue*2+pe]=pe?1:-1;for(let ue=0;ue<l-1;ue++){let pe=ue*2;L.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let V=new ni;V.setAttribute("position",new tn(new Float32Array(M*3),3)),V.setAttribute("aS",new tn(E,1)),V.setAttribute("aSeite",new tn(d,1)),V.setIndex(L);let le=[];for(let ue=0;ue<oe;ue++)le.push(new $n(99,0,99,0));let ae=new Vn(V,new gn(Object.assign({side:Ui,uniforms:_t(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:le}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Bt+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${oe}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${oe}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(U-.06).toFixed(3)}, ${(U+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},ct)));return ae.frustumCulled=!1,ae.renderOrder=6,ae.visible=!1,J.add(ae),ae})(),Wn=.46,Fn=g(1,0,0),jt=g(0,Math.sin(Wn),-Math.cos(Wn)),Oi=g(0,Math.cos(Wn),Math.sin(Wn)),An=c?.7:1.02,vs=.085,zi=new Vn(new As(2*An+1.8,2*An+1.8),new gn(Object.assign({side:Ui,uniforms:{uZeit:xe.uZeit,uR:{value:An},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:An+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Bt+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},ct)));zi.rotation.x=-Math.PI/2+Wn,zi.renderOrder=5,zi.frustumCulled=!1,zi.visible=!1,J.add(zi);let ui=new Vn(new As(1,1),new gn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ct)));ui.renderOrder=11,ui.frustumCulled=!1,ui.visible=!1,J.add(ui);let cs=new Vn(new As(16,16),new gn(Object.assign({side:Ui,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},ct)));cs.rotation.x=-Math.PI/2+Wn,cs.renderOrder=8,cs.frustumCulled=!1,cs.visible=!1,J.add(cs);let Nn=Me.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[g(),g(),g(),g()],z:new $n,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),xs=(function(){let l=c?56:90,M=oe*l*2,E=new Float32Array(M),d=new Float32Array(M),L=new Float32Array(M),G=[];for(let ae=0,ue=0;ae<oe;ae++)for(let pe=0;pe<l;pe++)for(let He=0;He<2;He++,ue++)E[ue]=ae,d[ue]=pe/(l-1),L[ue]=He?1:-1;for(let ae=0;ae<oe;ae++)for(let ue=0;ue<l-1;ue++){let pe=(ae*l+ue)*2;G.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let q=new ni;q.setAttribute("position",new tn(new Float32Array(M*3),3)),q.setAttribute("aJ",new tn(E,1)),q.setAttribute("aT",new tn(d,1)),q.setAttribute("aSeite",new tn(L,1)),q.setIndex(G);let V=ae=>Nn.map(ue=>ue.p[ae]),le=new Vn(q,new gn(Object.assign({side:Ui,uniforms:_t(["uFront","uZeit"],{uP0:{value:V(0)},uP1:{value:V(1)},uP2:{value:V(2)},uP3:{value:V(3)},uZ:{value:Nn.map(ae=>ae.z)},uBreite:{value:c?.034:.03}}),vertexShader:`uniform vec3 uP0[${oe}]; uniform vec3 uP1[${oe}]; uniform vec3 uP2[${oe}]; uniform vec3 uP3[${oe}]; uniform vec4 uZ[${oe}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Bt+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},ct)));return le.frustumCulled=!1,le.renderOrder=6,le.visible=!1,J.add(le),le})();function us(l,M,E){let d=1-M,[L,G,q,V]=l.p;return E.set(d*d*d*L.x+3*d*d*M*G.x+3*d*M*M*q.x+M*M*M*V.x,d*d*d*L.y+3*d*d*M*G.y+3*d*M*M*q.y+M*M*M*V.y,d*d*d*L.z+3*d*d*M*G.z+3*d*M*M*q.z+M*M*M*V.z)}function $i(l){Nn.forEach(function(M,E){let d=lt(E),L=(l?.98:1.5)+(l?.1:.2)*(E*7%3)/2,G=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][E]*(l?.45:1),q=(l?1.75:2.05)+.14*(E*5%3),[V,le,ae,ue]=M.p;if(ue.set(0,-(d-Fe),0),V.set(M.seite*L,ue.y+q,G),le.set(V.x*.42,V.y-.22,V.z*.42),ae.copy(ue),ae.y+=.95,a){let pe=new ie,He=0,he=1;for(let me=0;me<22;me++){let Mt=(He+he)/2;us(M,Mt,pe),Math.hypot(pe.x,pe.z)>.09?He=Mt:he=Mt}us(M,he,pe),M.pT=(M.pT||new ie).copy(pe);let ot=0,ut=1;for(let me=0;me<22;me++){let Mt=(ot+ut)/2;Mt*Mt*(3-2*Mt)*.55+Mt*.45<he?ot=Mt:ut=Mt}M.vor=(1-ut)*Be}})}let yi=Bf();yi.visible=!1;let $r=c?8:16,Mi=14,Da=(function(){let l=$r*(Mi+1)*2,M=new Float32Array(l*3),E=new Float32Array(l*3),d=new Float32Array(l),L=new Float32Array(l),G=new Float32Array(l),q=new Float32Array(l),V=[];for(let pe=0;pe<$r;pe++)for(let He=0;He<=Mi;He++)for(let he=0;he<2;he++){let ot=(pe*(Mi+1)+He)*2+he;d[ot]=he?1:-1,L[ot]=He/Mi}for(let pe=0;pe<$r;pe++)for(let He=0;He<Mi;He++){let he=(pe*(Mi+1)+He)*2;V.push(he,he+1,he+2,he+1,he+3,he+2)}let le=new ni;le.setAttribute("position",new tn(M,3).setUsage(Js)),le.setAttribute("aTan",new tn(E,3).setUsage(Js)),le.setAttribute("aSeite",new tn(d,1)),le.setAttribute("aK",new tn(L,1)),le.setAttribute("aA",new tn(G,1).setUsage(Js)),le.setAttribute("aB",new tn(q,1).setUsage(Js)),le.setIndex(V);let ae=new Vn(le,new gn(Object.assign({side:Ui,uniforms:_t(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},ct)));ae.frustumCulled=!1,ae.renderOrder=7,ae.visible=!1,J.add(ae);let ue=[];for(let pe=$r-1;pe>=0;pe--)ue.push(pe);return{m:ae,g:le,pos:M,tan:E,aa:G,bb:q,frei:ue}})();function Bv(){return Da.frei.length?Da.frei.pop():-1}function vm(l){l.schweif>=0&&(Da.frei.push(l.schweif),l.schweif=-1)}let Uc=[-1,-.9,1.5,1.6],ki=c?88:156,St=[],Vs=new ni,xm=new Float32Array(ki*6),Uf=new Float32Array(ki*2),Fc=new Float32Array(ki*2),_m=new Float32Array(ki*2),Ff=new Float32Array(ki*2);(function(){let l=Me.ideen,M=c?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],E=[.24,.36,.48,.9],d=0,L=0;for(let q=0;q<ki;q++){let V=(q+A()*.8)/ki,le=!1,ae=V<.55?.26+.58*V/.55:.84+.145*(V-.55)/.45,ue,pe,He;if(le)ue=M[q][0],pe=M[q][1],He=M[q][2];else{let qt=A()*_,ft=(.55+.45*A())*(.85+.75*ae);ue=Math.cos(qt)*ft*(c?1:1.3),pe=Math.sin(qt)*ft*(c?1.5:1),pe<.12&&(pe=.12+(.12-pe)*.7),He=w()*1}let he=ae-.25*A()*A(),ot=A()*_,ut=Math.acos(A()*2-1),me=(c?1.3:1.75)+Math.pow(A(),.8)*(c?1.25:2.15),Mt=g(Math.sin(ut)*Math.cos(ot)*me*(c?.85:1.25),Math.cos(ut)*me,Math.sin(ut)*Math.sin(ot)*me);Mt.y<0?Mt.y*=.4:c&&(Mt.y*=1.4);let an="",wt=ae>.84?.1+.04*A():.14+.04*A(),je=A()*100,it=A(),Tt=Math.pow(A(),2.6),ht=.62+.45*it+1*Tt,ve=.42+1.9*Tt;St.push({g:ae,auf:Math.max(0,ae-he),reise:wt,ab:g(ue,pe,He),heim:g(),weit:Mt,k:je,gr:ht,hell:ve,text:an,versteckt:!le,sicht:0,ort:g(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),_m[q*2+1]=1}St.forEach(function(q){let V=q.k*.6180339%1;q.geb=v(Math.min(.74*V,.06+1.5*(q.g-q.reise)-.1),0,.74)}),Vs.setAttribute("position",new tn(xm,3).setUsage(Js)),Vs.setAttribute("aA",new tn(Uf,1).setUsage(Js)),Vs.setAttribute("aG",new tn(Fc,1)),Vs.setAttribute("aEnde",new tn(_m,1)),Vs.setAttribute("aS",new tn(Ff,1).setUsage(Js));for(let q=0;q<ki;q++)Fc[q*2]=Fc[q*2+1]=St[q].gr;let G=new Float32Array(ki*2);for(let q=0;q<ki;q++)G[q*2]=G[q*2+1]=St[q].k;Vs.setAttribute("aK",new tn(G,1))})();let Nf=(function(){let l=d=>new gn(Object.assign({uniforms:_t(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Bt+rn+Xt+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${d?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${d?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:d?wn+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},ct)),M=new wa(Vs,l(!0)),E=new Wr(Vs,l(!1));return M.frustumCulled=E.frustumCulled=!1,M.renderOrder=E.renderOrder=7,J.add(M,E),xe.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:E}})(),go=(function(){let l=c?3200:8200,M=new Float32Array(l*3),E=new Float32Array(l),d=new Float32Array(l),L=new Float32Array(l);for(let ue=0;ue<l;ue++){let pe=Xe-12+A()*(bt-Xe+26),He=pe<3,he=(He?5.2:5)+Math.pow(A(),.65)*17,ot=A()*_;He&&Math.sin(ot)*he>1.2&&(ot=-ot),M.set([Math.cos(ot)*he+pt*x(1,9,pe),-pe,Math.sin(ot)*he],ue*3),E[ue]=A()*100,d[ue]=(.2+A()*.42)*(1+1.6*x(0,bt,pe)),L[ue]=pe<0?0:x(0,20,pe)*(A()<.55?1:0)}let G=new ni;G.setAttribute("position",new tn(M,3)),G.setAttribute("aK",new tn(E,1)),G.setAttribute("aH",new tn(d,1)),G.setAttribute("aF",new tn(L,1));let q={value:1},V=()=>{let ue=new wa(G,new gn(Object.assign({uniforms:_t(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:q,uDa:{value:1}}),vertexShader:Bt+rn+Xt+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:wn+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ct)));return ue.frustumCulled=!1,ue.renderOrder=1,J.add(ue),ue},le=V(),ae=V();return ae.visible=!1,xe.leereGroesse=q,{a:le,b:ae}})(),gl=(function(){let l=c?1300:3400,M=c?8:20,E=c?260:620,d=l+M+E,L=new Float32Array(d*3),G=new Float32Array(d),q=new Float32Array(d),V=new Float32Array(d);for(let he=0;he<l;he++){let ot=A()<.2,ut=ot?Xe-5+A()*(U+5-Xe+5):Xe-3+A()*(at+.5-Xe+3),me=ot?3.8+A()*5.4:.3+3.3*A(),Mt=A()*_,an=Math.cos(Mt)*me,wt=Math.sin(Mt)*me;wt>.8&&Math.abs(an)<2.4&&(wt=-wt),L.set([an,-ut,wt],he*3),G[he]=A()*100,q[he]=.35+.9*Math.pow(A(),2.2)}{let he=(ut,me)=>{let Mt=Math.sin(ut*12.9898+me*78.233)*43758.5453;return Mt-Math.floor(Mt)},ot=(Rt+st)/2;for(let ut=0;ut<M;ut++){let me=l+ut,Mt=he(ut,1)*2-1,an=he(ut,2)*_,wt=Math.sqrt(1-Mt*Mt),je=4.3+1.2*he(ut,3),it=wt*Math.cos(an),Tt=wt*Math.sin(an)*.8,ht=Mt;ht>.55&&(ht=-ht),L.set([it*je,-ot+Tt*je,ht*je],me*3),G[me]=he(ut,4)*100,q[me]=4+3*he(ut,5)}for(let ut=0;ut<E;ut++){let me=l+M+ut,Mt=he(ut,6)*_,an=(he(ut,7)<.7?.17:.5)*Math.sqrt(he(ut,8)),wt=U+.2+he(ut,9)*(at+.1-U-.2);L.set([Math.cos(Mt)*an,-wt,Math.sin(Mt)*an],me*3),G[me]=he(ut,10)*100,q[me]=1,V[me]=1}}let le=new ni;le.setAttribute("position",new tn(L,3)),le.setAttribute("aK",new tn(G,1)),le.setAttribute("aH",new tn(q,1)),le.setAttribute("aT",new tn(V,1));let ae={value:1},ue=()=>{let he=new wa(le,new gn(Object.assign({uniforms:_t(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ae,uHell:{value:1}}),vertexShader:Bt+rn+Xt+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Wn).toFixed(4)}, ${Math.sin(Wn).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:wn+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ct)));return he.frustumCulled=!1,he.renderOrder=2,J.add(he),he},pe=ue(),He=ue();return He.visible=!1,xe.staubGroesse=ae,{a:pe,b:He}})(),vo=new Vn(new vc(150,40,20),new gn({side:Ki,depthWrite:!1,depthTest:!1,blending:Aa,transparent:!0,uniforms:_t(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Bt+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));vo.renderOrder=0,vo.frustumCulled=!1,J.add(vo);function Bf(){let l=new Vn(new As(1,1),new gn(Object.assign({uniforms:{uZeit:xe.uZeit,uSp:xe.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Je(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Bt+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ct)));return l.frustumCulled=!1,l.renderOrder=9,J.add(l),l}function Of(l,M,E,d,L){let G=l.material.uniforms,q=2*(d*3.2+36);G.uKern.value=E,G.uHof.value=d,G.uPx.value=q,l.position.copy(M),l.scale.setScalar(q*L)}let xo=Bf(),Nc=Bf(),ym=g(pt,-bt,0),Jr=1,_o=new xr;_o.position.set(Y.z,-Y.x,0);let yo=ee(I).map(l=>new Je(l[1]-Y.z,-(l[0]-Y.x))),Mm=(function(){let l=new tl(yo),M=new gc(l,{depth:2*Jr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-Jr+.07),M.computeVertexNormals(),M})(),bm=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,zf=new Ai(4,4,{type:os,depthBuffer:!1}),Ua=new gn({transparent:!0,depthWrite:!1,depthTest:!1,side:lr,uniforms:{tHinter:{value:zf.texture},uAufl:{value:new Je(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new ie},uZeit:xe.uZeit,uSp:xe.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Bt+bm+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Sm=new gn(Object.assign({side:Ki,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:bm+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},ct)),vl=new Vn(Mm,Ua),kf=new Vn(Mm,Sm);vl.renderOrder=12,kf.renderOrder=8;let xl=(function(){let l=[],M=[],E=[];for(let V=0;V<3;V++){let le=yo[V],ae=yo[(V+1)%3];E.push([le.x,le.y,Jr,ae.x,ae.y,Jr])}for(let V=0;V<3;V++){let le=yo[V];E.push([le.x,le.y,Jr,le.x,le.y,-Jr])}for(let V=0;V<3;V++){let le=yo[V],ae=yo[(V+1)%3];E.push([le.x,le.y,-Jr,ae.x,ae.y,-Jr])}let d=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],L=[.18,.36,.54,.7,.7,.7,.82,.91,1];E.forEach((V,le)=>{let ae=le<3?d[le]:le<6?.54:[.7,.8,.9][le-6],ue=le<3?L[le]:le<6?.7:[.8,.9,1][le-6];l.push(...V),M.push(ae,ue)});let G=new ni;G.setAttribute("position",new ai(l,3)),G.setAttribute("aL",new ai(M,1));let q=new Wr(G,new gn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},ct)));return q.renderOrder=13,q})();_o.add(kf,vl,xl),J.add(_o);let Mo=new ni,Hf=new Float32Array((Se+1)*2*3),Vf=new Float32Array((Se+1)*2*3),Gf=new Float32Array((Se+1)*2),Bc=new hn;{let l=[];for(let M=0;M<Se;M++){let E=M*2;l.push(E,E+1,E+2,E+1,E+3,E+2)}Mo.setIndex(l);for(let M=0;M<=Se;M++)Z((M-.5)/(Se-1),Bc).lerp(B,.35),Vf.set([1,.97,.92],M*6),Vf.set([Bc.r,Bc.g,Bc.b],M*6+3),Gf[M*2]=0,Gf[M*2+1]=1}Mo.setAttribute("position",new tn(Hf,3).setUsage(Js)),Mo.setAttribute("color",new tn(Vf,3)),Mo.setAttribute("aD",new tn(Gf,1));let _l=new Vn(Mo,new gn(Object.assign({side:Ui,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:xe.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},ct)));_l.frustumCulled=!1,_l.renderOrder=10,J.add(_l);function wm(l){for(let E=0;E<=Se;E++){let d=l[Math.min(E,Se-1)],L=l[Math.max(E-1,0)],G=(E/Se-.5)*2*.07;Hf.set([d.ein[1]+G,-d.ein[0],0],E*6);let q=(d.aus[1]+L.aus[1])/2,V=-(d.aus[0]+L.aus[0])/2,le=E===0?d.aus[1]-(l[1].aus[1]-d.aus[1])*.5:E===Se?L.aus[1]+(L.aus[1]-l[Se-2].aus[1])*.5:q,ae=E===0?-d.aus[0]+(l[1].aus[0]-d.aus[0])*.5:E===Se?-L.aus[0]-(L.aus[0]-l[Se-2].aus[0])*.5:V;Hf.set([le,ae,0],E*6+3)}Mo.attributes.position.needsUpdate=!0}wm(rt),Ua.uniforms.uEin.value.set(rt[0].ein[1],-rt[0].ein[0],0);let Qr=g((rt[0].aus[1]+rt[Se-1].aus[1])/2,-(rt[0].aus[0]+rt[Se-1].aus[0])/2,0),wr=new Vn(new As(15,15),new gn(Object.assign({uniforms:{uZeit:xe.uZeit,uSp:xe.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Bt+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},ct)));wr.position.copy(Qr),wr.frustumCulled=!1,wr.renderOrder=14,J.add(wr);let ur=new Vn(new As(56,56),new gn(Object.assign({side:Ui,uniforms:{uSp:xe.uSp,uZeit:xe.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Bt+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},ct)));ur.position.copy(Qr),ur.frustumCulled=!1,ur.renderOrder=14,J.add(ur);let Em=[vl,wr,ur];function Ov(l){let M=[];for(let E=0;E<Se;E++)M.push(O(l,D(ke(E)))||rt[E]);Kr(M,Ae),mo.needsUpdate=!0,ml.needsUpdate=!0,wm(M)}let zv=new yc,Oc=null;function kv(){return Oc||(Oc=new Promise(function(l){try{let M=navigator.userAgent,E=/^((?!chrome|android).)*safari/i.test(M),d=E?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||E&&d<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(L){let G=document.createElement("canvas");G.width=1,G.height=2;let q=G.getContext("2d");q.drawImage(L,0,0);let V=q.getImageData(0,0,1,1).data;l(V[2]>200&&V[0]<50)},function(){l(!1)})}catch{l(!1)}}),Oc)}function yl(l,M){let E=new Yi;E.colorSpace=Ti,E.anisotropy=4;let d=function(){let q=function(){try{Bi.initTexture(E)}catch{}};window.requestIdleCallback?requestIdleCallback(q,{timeout:1500}):setTimeout(q,60)},L=function(){zv.load(l,function(q){E.image=q.image,E.flipY=!0,E.needsUpdate=!0,d()})},G=function(){kv().then(function(q){if(!q){L();return}fetch(l).then(function(V){if(!V.ok)throw new Error(V.status);return V.blob()}).then(function(V){return createImageBitmap(V,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(V){E.image=V,E.flipY=!1,E.needsUpdate=!0,d()}).catch(L)})};return M>0?setTimeout(G,M):G(),E}let zc=new jo(new Uint8Array([6,7,10,255]),1,1);zc.needsUpdate=!0,gt.forEach(function(l){let M=new xr;M.position.set(pt,-l.s,0),J.add(M);let E=new Vn(new As(l.b,l.h),new gn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Eh,blendSrc:Th,blendDst:Ko,uniforms:{uBild:{value:zc},uBild2:{value:zc},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:xe.uZeit,uSp:xe.uSp,uHell:{value:l.hell||.8},uGamma:{value:l.gamma||1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Bt+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; uniform float uHell; uniform float uGamma; varying vec2 vUv;
        vec3 seite(vec2 uv) { return mix(texture2D(uBild, uv).rgb, texture2D(uBild2, uv).rgb, uMisch); }
        void main() {
          float y = 1.0 - vUv.y, linie = uAuf * 1.5 - .2;
          float da = smoothstep(linie, linie - .012, y);
          float frisch = 1.0 - smoothstep(0.0, .3, linie - y);
          float sp = frisch * .04;
          vec3 c = pow(vec3(seite(vUv + vec2(sp * .35, sp)).r, seite(vUv).g, seite(vUv - vec2(sp * .35, sp)).b), vec3(uGamma)) * uHell;   /* uHell, uGamma: eine sehr helle Seite (Schophuis) wird etwas zur\xFCckgenommen, sonst \xFCberstrahlt sie */
          vec3 bunt = spektrum(vUv.x);
          c += bunt * frisch * .55 * (.6 + .4 * sin(y * 240.0 - uZeit * 14.0));
          float scan = exp(-abs(y - linie) * 80.0) * step(.002, uAuf) * step(uAuf, .995);
          c += (bunt * 1.8 + vec3(1.0)) * scan;
          c = c * (1.0 + uBlitz * .75) + bunt * uBlitz * .16;                                /* D: die fertige Seite blitzt einmal auf */
          float alpha = max(da, scan);
          gl_FragColor = vec4(c * alpha, alpha); }`}));E.renderOrder=15,E.frustumCulled=!1;let d=new Vn(new As(l.b+5,l.h+5),new gn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new Je(l.b/(l.b+5),l.h/(l.h+5))},uZeit:xe.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},ct)));d.position.z=-.08,d.renderOrder=2,d.frustumCulled=!1,M.add(d,E);let L=new Vn(ur.geometry,ur.material.clone());L.position.z=-.12,L.renderOrder=14,L.frustumCulled=!1,L.visible=!1,M.add(L),l.ring=L,l.moment=-99,l.gruppe=M,l.flaeche=E.material.uniforms,l.schein=d.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Wf=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),jr=[],kc=0,Hc=0,Hv=yl(Wf[0]);gt[0].flaeche.uBild.value=Hv;let Vv=yl("/assets/img/ref-golf-film.webp");gt[1].flaeche.uBild.value=Vv,gt[2].flaeche.uBild.value=yl("/assets/img/ref-schophuis-planer.webp",1500);let zn=null,hr=null,Er=r==="z2"?17.72:-1;function Gv(){zn||(zn=document.createElement("video"),zn.muted=!0,zn.loop=!0,zn.playsInline=!0,zn.setAttribute("playsinline",""),zn.preload="auto",zn.src="/assets/img/ref-golf-film.mp4",zn.addEventListener("playing",function(){hr||(hr=new to(zn),hr.colorSpace=Ti,gt[1].flaeche.uBild2.value=hr)}),Er>=0&&(zn.addEventListener("loadeddata",function(){zn.paused&&(zn.currentTime=Er)},{once:!0}),zn.load(),zn.addEventListener("seeked",function(){hr||(hr=new to(zn),hr.colorSpace=Ti,gt[1].flaeche.uBild2.value=hr),hr.needsUpdate=!0})))}let es=null,Ml=null;function Wv(){es||(es=document.createElement("video"),es.muted=!0,es.loop=!0,es.playsInline=!0,es.setAttribute("playsinline",""),es.preload="auto",es.src="/assets/img/ref-schophuis-film.mp4",es.addEventListener("playing",function(){Ml||(Ml=new to(es),Ml.colorSpace=Ti,gt[2].flaeche.uBild2.value=Ml)}))}let qv=new Ai(4,4,{type:os,samples:c?0:4}),Fa=new Pf(Bi,qv);Fa.addPass(new If(J,ye));let Cs=new fl(new Je(256,256),.5,.6,.78);Fa.addPass(Cs),(function(){let l=[1.36,2.45,3.53,4.6,5.7];Cs.separableBlurMaterials.forEach(M=>M.dispose()),Cs.separableBlurMaterials=l.map(function(M){let E=Math.ceil(M*3)+1,d=Cs.getSeperableBlurMaterial(E),L=[];for(let G=0;G<E;G++)L.push(Math.exp(-.5*G*G/(M*M)));return d.uniforms.gaussianCoefficients.value=L,d}),Cs.threshold=.6,Cs.highPassUniforms.smoothWidth.value=.38})(),(function(){let l=Cs.compositeMaterial;Cs.radius=0,l.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],l.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Je(1,1))};let M=(L,G)=>`bik(blurTexture${L}, vUv, uTexel[${G}])`,E=L=>`texture2D(blurTexture${L}, vUv)`;l.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${E(1)} + bloomFactors[1] * ${c?E(2):M(2,1)} + bloomFactors[2] * ${M(3,2)}
        + bloomFactors[3] * ${M(4,3)} + bloomFactors[4] * ${M(5,4)}); }`,l.needsUpdate=!0;let d=Cs.setSize.bind(Cs);Cs.setSize=function(L,G){d(Math.max(8,Math.round(L*de)),Math.max(8,Math.round(G*de))),Cs.renderTargetsVertical.forEach((q,V)=>{l.uniforms.uTexel.value[V].set(1/q.width,1/q.height)})}})(),Bi.toneMapping=sl,Bi.toneMappingExposure=1,Fa.addPass(new Lf);let qf=new hl({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Fa.addPass(qf);function Xv(l){let M=l==="p",E=M?4:8,d=null,L,G,q,V,le,ae,ue,pe,He,he,ot,ut=[],me=!1,Mt=!1,an=!1,wt=0,je=0;try{me=sessionStorage.getItem("lw-ton")==="aus"}catch{}let it=M?.8:.5,Tt=()=>me||an?0:it*(1-.8*wt)*(1-.85*je),ht=Ne=>440*Math.pow(2,(Ne-69)/12),ve=0,qt=0,ft=0,pn=0,bn=0,oi=0,jn=0,xi=0,Ue=0;function Dt(Ne,Oe){let Ie=Math.floor(d.sampleRate*Ne),We=d.createBuffer(2,Ie,d.sampleRate);for(let vt=0;vt<2;vt++){let Ye=We.getChannelData(vt);for(let j=0;j<Ie;j++)Ye[j]=(Math.random()*2-1)*(Oe?Math.pow(1-j/Ie,Oe):1)}return We}let un={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Yn=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],gi=["F","C","Dm","Bb"],Kn={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Rn=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],vi=60/76/4,hi=0,Ot=0,Qi="Dm",Ls=!0,Ii=0,ir=0,Si=0,gr=[],Ht=[38,45,50,52,57,62,64,69],Zt=[38,45,50,54,57,62,64,69],Yt=[38,45,50,54,57,62,66,69],mn=[33,45,52,57,61,64,69,73],Ft=[Yt,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],mn],Tn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Pe=0,F=0,Ee=0,Ge=2.5,Sn=-1,$t=0,kn=0,Lt=0,ii=0,wi=0,_i=0,_n=M?un.Dm.pad:Ht;function ei(){let Ne=window.AudioContext||window.webkitAudioContext;if(!Ne)return!1;d=(function(){try{return new Ne(c?{latencyHint:"playback"}:{})}catch{return new Ne}})(),L=d.createGain(),L.gain.value=0;let Oe=d.createDynamicsCompressor();Oe.threshold.value=-16,Oe.ratio.value=4,Oe.attack.value=.01,Oe.release.value=.3,q=d.createAnalyser(),q.fftSize=1024,L.connect(Oe),Oe.connect(q),q.connect(d.destination),G=d.createConvolver(),G.buffer=Dt(4.2,2.4);let Ie=d.createGain();Ie.gain.value=.55,G.connect(Ie),Ie.connect(L),le=d.createBiquadFilter(),le.type="lowpass",le.frequency.value=220,le.Q.value=.4,le.connect(L),le.connect(G),V=d.createGain(),V.gain.value=1,V.connect(le),ae=d.createOscillator(),ae.frequency.value=5,ue=d.createGain(),ue.gain.value=0,ae.connect(ue),ue.connect(V.gain),ae.start();for(let Ye=0;Ye<E;Ye++){let j=d.createGain();j.gain.value=0,j.connect(V);let fn=[-6,7].map(function(ji){let fi=d.createOscillator();return fi.type="sawtooth",fi.frequency.value=ht(_n[Ye]),fi.detune.value=ji+(Ye-E/2)*1.3,fi.connect(j),fi.start(),fi}),fs=d.createOscillator(),si=d.createGain();fs.frequency.value=.05+Ye*.021,si.gain.value=.008,fs.connect(si),si.connect(j.gain),fs.start(),ut.push({g:j,os:fn})}ot=Dt(2,0);let We=d.createBufferSource();We.buffer=ot,We.loop=!0,He=d.createBiquadFilter(),He.type="bandpass",He.frequency.value=500,He.Q.value=.7,pe=d.createGain(),pe.gain.value=0,We.connect(He),He.connect(pe),pe.connect(L),pe.connect(G);let vt=d.createBiquadFilter();return vt.type="highpass",vt.frequency.value=4200,he=d.createGain(),he.gain.value=0,We.connect(vt),vt.connect(he),he.connect(L),he.connect(G),We.start(),!0}function Kt(Ne,Oe,Ie){_n=Ne,ut.forEach((We,vt)=>We.os.forEach(Ye=>Ye.frequency.setTargetAtTime(ht(Ne[vt]),Ie,Oe)))}function ge(Ne,Oe,Ie){ut.forEach((We,vt)=>We.g.gain.setTargetAtTime(Ne[vt]||0,Ie,Oe))}function Te(Ne,Oe,Ie,We,vt,Ye,j){if(!Mt||me||!(Oe>0))return;let fn=Math.max(d.currentTime,Ie||0),fs=ht(Ne),si=We||1.6,ji=vt||.006,fi=d.createGain();fi.gain.setValueAtTime(1e-4,fn),fi.gain.exponentialRampToValueAtTime(Oe,fn+ji),fi.gain.exponentialRampToValueAtTime(1e-4,fn+ji+si);let Wi=d.createBiquadFilter();Wi.type="lowpass",Wi.frequency.value=Math.min(9e3,fs*(Ye||4)),Wi.Q.value=.3,Wi.connect(fi);let qn=d.createOscillator();qn.type=j||"triangle",qn.frequency.value=fs,qn.connect(Wi);let Lr=d.createOscillator(),ne=d.createGain();Lr.type="sine",Lr.frequency.value=fs*2,ne.gain.value=.16,Lr.connect(ne),ne.connect(Wi);let mt=fi;if(d.createStereoPanner){let Ds=d.createStereoPanner();Ds.pan.value=Math.random()-.5,fi.connect(Ds),mt=Ds}let Bn=d.createGain();Bn.gain.value=.55,mt.connect(Bn),Bn.connect(L),mt.connect(G),qn.start(fn),Lr.start(fn),qn.stop(fn+ji+si+.1),Lr.stop(fn+ji+si+.1)}function Re(Ne,Oe,Ie,We){if(!Mt||me||!(Oe>0))return;let vt=Math.max(d.currentTime,Ie||0),Ye=d.createOscillator(),j=d.createGain();Ye.type="sine",Ye.frequency.value=ht(Ne),j.gain.setValueAtTime(1e-4,vt),j.gain.exponentialRampToValueAtTime(Oe,vt+.012),j.gain.exponentialRampToValueAtTime(1e-4,vt+We),Ye.connect(j),j.connect(L),Ye.start(vt),Ye.stop(vt+We+.1)}function ln(Ne,Oe,Ie,We,vt,Ye,j){if(!Mt||me||!(Ne>0))return;let fn=Math.max(d.currentTime,Oe||0),fs=j||.01,si=d.createBufferSource(),ji=d.createBiquadFilter(),fi=d.createGain();si.buffer=ot,si.loop=!0,ji.type=We,ji.frequency.value=vt,ji.Q.value=Ye||.7,fi.gain.setValueAtTime(1e-4,fn),fi.gain.exponentialRampToValueAtTime(Ne,fn+fs),fi.gain.exponentialRampToValueAtTime(1e-4,fn+fs+Ie),si.connect(ji),ji.connect(fi),fi.connect(L),fi.connect(G),si.start(fn),si.stop(fn+fs+Ie+.1)}function Hn(){if(me||!d&&!ei())return!1;if(d.state==="suspended"&&d.resume(),!Mt){Mt=!0,L.gain.setTargetAtTime(Tt(),d.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Gi(){return ve<=1?"Dm":ve===2?"As":ve===3?Yn[ft]:ve===4?"Cs":gi[Math.floor(Math.max(0,Si-1)/2)%4]}function sn(Ne){let Oe=Ot%16;Oe===0&&ve===5&&Si++;let Ie=Gi();(Ie!==Qi||Ls)&&(Qi=Ie,Ls=!1,Kt(un[Qi].pad,.012,Ne));let We=un[Qi],vt=1-oi;if(gr.length){let Ye=gr.shift();Te(Ye[0],Ye[1],Ne,Ye[2]),Ye[3]&&Te(Ye[3],Ye[1]*.5,Ne+vi,Ye[2])}else if(Ii>0&&ve<=2){Ii--;let Ye=v(Math.floor(qt*Rn.length)+[0,1,0,2][ir++%4]-1,0,Rn.length-1);Te(Rn[Ye],.05+.04*qt,Ne,1.1)}if(ve===0)Oe%8===0&&Math.random()<.5&&Te(We.toene[Math.floor(Math.random()*4)],.04,Ne,2.6);else if(ve===1)Oe%8===0&&!Ii&&Math.random()<.5&&Te(We.toene[Math.floor(Math.random()*3)]-12,.04,Ne,2.4);else if(ve===2)Oe%4===0&&Te(Oe%8?69:57,.03+.05*bn,Ne,.9),Oe%8===0&&Re(33,.08+.1*bn,Ne,.8);else if(ve===3||ve===4){(Oe===0||Oe===8)&&Re(We.pad[0]<34?We.pad[0]+12:We.pad[0],.12+.012*ft,Ne,1.4);let Ye=ve===4&&pn>.5&&jn>.2;if(jn>.06?Ye||Oe%2===0:Oe%4===0&&Math.random()<.6){let j=ir++;Te(We.toene[[0,1,2,3,2,1][j%6]]+(ve===4&&j%12>5?12:0),(.028+.03*jn)*(1+.5*pn),Ne,1)}ve===4&&Oe%4===0&&Re(36,.05+.12*pn,Ne,.5)}else{(Oe===0||Oe===8||Oe===14)&&Re(We.pad[0]+12,(Oe===14?.1:.16)*(.4+.6*vt),Ne,1.3),(Oe===0||Oe===8)&&jn>.05&&Re(31,.16*Math.min(1,jn*2)*vt,Ne,.22);let Ye=ir++;if((jn>.06?Oe%2===0:Oe%4===0)&&Te(We.toene[[0,2,1,3,2,1,3,2][Ye%8]]+(Ye%16>7?12:0),(.022+.03*jn)*(.3+.7*vt),Ne,1.1),Oe===0||Oe===8){let j=Kn[Qi];j&&Te(j[Math.max(0,Si-1)%2*2+(Oe?1:0)],.05*(.5+.5*vt),Ne,2.6,.03,3)}}Ot++}function Et(Ne,Oe){if(xi+=Ne,xi>.15){xi=0;let Ie=ve===0?240:ve===1?240+420*qt:ve===2?700+500*bn:ve===3?900+150*ft:ve===4?2100+1500*pn:500+2900*(1-.75*oi),We=ve<=1?.6+.3*qt:ve===2?.95:ve===3?.8+.04*ft:ve===4?1.1+.2*pn:1.15-.45*oi;le.frequency.setTargetAtTime(Ie+2400*Ue,Oe,.4),ge([.1,.085,.075,.065].map(vt=>vt*We),.6,Oe)}for(hi<Oe-.5&&(hi=Oe+.02);hi<Oe+.14;)sn(hi),hi+=vi}function Wt(Ne,Oe){let Ie=ve===4?x(.93,1,pn):0;if(_i-=Ne,ve===5){if(Lt+=kn,Lt>1e3&&_i<=0){Lt=0,Pe=(Pe+1)%Ft.length;let vt=1-.7*oi;Re(Ft[Pe][0]+12,.12*vt,Oe,1.8),Te(Ft[Pe][7]+12,.04*vt,Oe,3,.08,3),Ue=Math.max(Ue,.25*vt)}}else Lt=0;ve===5||ve===3?(ii+=kn,ii>130&&(ii=0,Te(_n[2+[0,2,1,3,2,4,3,5][wi++%8]]+12,(.018+.03*jn)*(1-.6*oi)*(ve===3?.7:1),Oe,1.8,.02,3))):ii=0;let We=ve<=2?Ht:ve===3?ft>=5?Yt:ft>=2?Zt:Ht:ve===4?mn:Ft[Pe];if(We!==_n&&Kt(We,.015,Oe),xi+=Ne,xi>.12){xi=0;let vt=ve===2||ve===4?1:.72+.6*jn,Ye=[.085,.075,.07,.06,.055,.05,.045,.04],j=Ye.map(function(fs,si){let ji=ve===0?si<2?.5:0:ve===1?si<2?.5+.3*qt:v(qt*7-(si-2),0,1)*.9:ve===2?1+.15*bn:ve===3?1+.05*ft:ve===4?(1.25+.35*pn)*(1-.75*Ie):(1.2-.6*oi)*(si>5?.8:1);return fs*ji*vt});ge(j,ve===4?.25:.4,Oe);let fn=ve===0?200:ve===1?200+700*qt:ve===2?950+400*bn:ve===3?1100+170*ft:ve===4?(2400+2200*pn)*(1-.6*Ie):600+2200*(1-.7*oi);le.frequency.setTargetAtTime(fn*.6*(.8+.55*jn)+1300*Ue,Oe,ve===4?.2:.35),ue.gain.setTargetAtTime(ve===4?.3*pn*(1-Ie):0,Oe,.2),ae.frequency.setTargetAtTime(5+5*pn,Oe,.3),he.gain.setTargetAtTime(ve===4?.02*pn*(1-Ie):ve===5?.005*(1-oi):0,Oe,.3)}ve===4&&(Ee-=Ne,Ee<=0&&(Ee=.62-.36*pn,Re(33,(.06+.16*pn)*(1-Ie),Oe,.28))),Ge-=Ne,Ge<=0&&ve!==4&&ve!==2&&(Ge=ve===5?2+Math.random()*3:3.5+Math.random()*4,Te(_n[3+Math.floor(Math.random()*5)]+12,(ve===5?.028:.018)*(1-.5*oi),Oe,3.2,.12,3))}return{start:Hn,laeuft:()=>Mt&&!me,aus:()=>me,schalte(){me=!me;try{sessionStorage.setItem("lw-ton",me?"aus":"an")}catch{}return me?(d&&L.gain.setTargetAtTime(0,d.currentTime,.15),Mt=!1):Hn(),!me},takt(Ne,Oe,Ie,We,vt){if(!Mt||me)return;let Ye=d.currentTime;Math.abs((vt||0)-wt)>.02&&(wt=vt||0,an||L.gain.setTargetAtTime(Tt(),Ye,2.2)),ve=We?5:Oe<X.ideen[0]?0:Oe<X.ring[0]?1:Oe<X.zuend?2:Oe<X.linie?3:4,Oe<X.loesungen-.02?ft=0:Oe>=X.linie&&(ft=8),Oe<X.ideen[0]?qt=0:Oe>=X.ring[0]&&(qt=1),pn=x(X.linie,be,Oe),bn=x(X.ring[0],X.zuend,Oe),oi=x(.84,.97,Oe);let j=Math.min(1,Math.abs(Ie)*9);if(jn+=(j-jn)*(1-Math.exp(-Ne*4)),Ue*=Math.exp(-Ne*.55),pe.gain.setTargetAtTime(j*(M?.06:.1),Ye,.12),He.frequency.setTargetAtTime(350+j*1500,Ye,.2),!$t){let fn=document.querySelector(".lw-weg");$t=Math.max(4e3,(fn?fn.offsetHeight:0)-innerHeight)}kn=Sn<0?0:Math.abs(Oe-Sn)*$t,Sn=Oe,M?Et(Ne,Ye):Wt(Ne,Ye)},ereignis(Ne,Oe){if(!Mt||me)return;let Ie=d.currentTime;if(M)if(Ne==="idee")qt=v(Oe,0,1);else if(Ne==="wunsch"){let We=v(Math.floor(qt*Rn.length),0,Rn.length-1);ln(.05,Ie,.035,"bandpass",2600,1,.003),Te(Rn[We],.095,Ie,2.2,.004),Te(Rn[We]+7,.045,Ie+.09,2.2)}else if(Ne==="ring")Ls=!0,Te(69,.07,Ie,3,.05),Te(76,.04,Ie+.1,2.8,.05);else if(Ne==="enger")ln(.035,Ie,1,"bandpass",1400,.8,2.2);else if(Ne==="zuenden2")ve=3,ft=0,Ot=0,hi=Ie+.03,Ls=!0,Re(34,.42,Ie,2.4),Re(46,.2,Ie,2),ln(.1,Ie,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((We,vt)=>Te(We,.07,Ie+.035*vt,3.4)),Ue=.4;else if(Ne==="muendung"){ft=Math.max(ft,Math.min(8,Oe+1)),Ls=!0;let We=un[Yn[ft]];Te(We.toene[3]+12,.055,Ie,2.6,.02),Re(We.pad[0]<34?We.pad[0]+12:We.pad[0],.14,Ie,1.6)}else if(Ne==="bruch")ve=5,Si=0,Ot=0,hi=Ie+.03,Ls=!0,ir=0,Re(29,.5,Ie,3.2),Re(41,.3,Ie,2.8),ln(.12,Ie,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((We,vt)=>Te(We,.075,Ie+.03*vt,4.2)),Ue=1;else if(Ne==="bahn")gr.length<4&&gr.push([[65,67,69,72,74,77,81][Oe%7],.06,2.2]);else if(Ne==="werk"){let We=un[Qi];Re(We.pad[0]+12,.25,Ie,2.2),ln(.05,Ie,2,"highpass",2500,.5,.25),We.toene.concat([We.toene[0]+12,We.toene[2]+12]).forEach((vt,Ye)=>Te(vt+12,.055,Ie+.04*Ye,3.6)),Ue=.5}else Ne==="welle"?gr.length<3&&gr.push([un[Qi].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ne==="zuenden"?(Te(74,.09,Ie,2.6),Te(81,.05,Ie+.12,2.4)):Ne==="funke"?(Te(62,.08,Ie,2.6),Te(69,.06,Ie+.14,2.6),Te(74,.05,Ie+.28,2.8)):Ne==="feld"?(Te(77,.04,Ie,2.4),Te(81,.03,Ie+.12,2.4)):Ne==="tipp"&&Te([72,74,77,79,81,84][Oe%6],.018,Ie,.7);else if(Ne==="idee")qt=v(Oe,0,1);else if(Ne==="wunsch"){let We=Tn[v(Math.floor(qt*Tn.length),0,Tn.length-1)];ln(.05,Ie,.035,"bandpass",2600,1,.003),Te(We,.09,Ie,2.6,.006,3),Te(We+7,.04,Ie+.08,2.4,.01,3),V.gain.setTargetAtTime(1.18,Ie,.03),V.gain.setTargetAtTime(1,Ie+.09,.22)}else Ne==="ring"?(Te(69,.05,Ie,3.6,.45,2.5),Te(76,.03,Ie+.1,3.4,.5,2.5)):Ne==="enger"?ln(.05,Ie,1,"bandpass",1400,.8,2.2):Ne==="zuenden2"?(Re(26,.5,Ie,2.6),Re(38,.3,Ie,2.2),ln(.14,Ie,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((We,vt)=>Te(We,.05,Ie+.02*vt,4,.15,2.5)),Ue=.5):Ne==="muendung"?(ft=Math.max(ft,Math.min(8,Oe+1)),Te([62,64,66,69,71,74,76,78][Oe%8],.055,Ie,3.2,.18,2.5),Re(38,.1,Ie,1.6)):Ne==="bruch"?(ve=5,Pe=0,F=0,Re(26,.6,Ie,3.6),Re(38,.35,Ie,3.2),ln(.07,Ie,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((We,vt)=>Te(We,.05,Ie+.015*vt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(We=>Te(We[0],.075,Ie+We[1],We[2],.07,3.5)),Ue=1):Ne==="bahn"?(Pe=[0,2,1,3,0,2,3][Oe%7],_i=2.5,Lt=0,Re(Ft[Pe][0]+12,.16,Ie,2),ln(.03,Ie,1.2,"highpass",2200,.5,.15),Te([62,66,69,74,78,81,86][Oe%7],.06,Ie,2.8,.05,3),Te(Ft[Pe][5]+12,.035,Ie+.12,2.6,.05,3),Ue=Math.max(Ue,.4)):Ne==="werk"?(Pe=0,_i=4,Lt=0,Re(26,.42,Ie,3),Re(38,.3,Ie,2.6),ln(.05,Ie,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((We,vt)=>Te(We,.045,Ie+.015*vt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(We=>Te(We[0],.06,Ie+We[1],We[2],.07,3.5)),Ue=.8):Ne==="welle"?Te(_n[4+Math.floor(Math.random()*4)]+12,.035,Ie,2.6,.06,2.5):Ne==="zuenden"?(Te(74,.06,Ie,2.8,.02,3),Te(81,.03,Ie+.1,2.6,.02,3)):Ne==="funke"?(Te(62,.05,Ie,3,.05,3),Te(69,.04,Ie+.15,3,.05,3),Te(74,.035,Ie+.3,3,.05,3)):Ne==="feld"?(Te(74,.03,Ie,2.4,.03,3),Te(81,.02,Ie+.12,2.4,.03,3)):Ne==="tipp"&&Te([74,76,78,81,83,86][Oe%6],.014,Ie,.7,.02,2.5)},ducke(Ne){an=Ne,d&&Mt&&L.gain.setTargetAtTime(Tt(),d.currentTime,Ne?.25:.8)},pegel(){if(!q)return 0;let Ne=new Float32Array(q.fftSize);q.getFloatTimeDomainData(Ne);let Oe=0;for(let Ie=0;Ie<Ne.length;Ie++)Oe+=Ne[Ie]*Ne[Ie];return Math.sqrt(Oe/Ne.length)},zustand(){return d?d.state:"keiner"},leiser(){return wt},stille(Ne){Math.abs(Ne-je)<.01||(je=Ne,d&&Mt&&!an&&L.gain.setTargetAtTime(Tt(),d.currentTime,.6))},stilleWert(){return je}}}let en=r==="p"||r==="q"?Xv(r):(function(l){let M=/^s[2-5]$/.test(l)?+l[1]:0,E=M>=2;E&&(l="s");let d=null,L,G,q,V,le=[],ae,ue,pe=!1,He=!1,he=!1,ot=0,ut=0,me=0,Mt=0,an=1.5;try{pe=sessionStorage.getItem("lw-ton")==="aus"}catch{}let wt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],je=l==="x"||l==="y",it=l==="v"||l==="w"||je,Tt=l==="z"||l==="zz",ht=l==="zz",ve=/^z[1-4]$/.test(l),qt=ve?+l[1]:0,ft=l==="x"||Tt?"t":l==="y"?"w":ve?["t","u","w","v"][qt-1]:l,pn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:ft==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:ft==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:ft==="t"?[wt[2],wt[3],wt[0],wt[1]]:ft==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:wt,bn=ft==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:ft==="u"||ft==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],oi=ft==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:ft==="u"||ft==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],jn=ft==="t"?41:ft==="w"?40:38,xi=ft==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:ft==="u"||ft==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Ue=1,Dt=0,un=null,Yn=-1,gi=null,Kn=null,Rn=0,vi=l==="s"||l==="t"||l==="u"||it||Tt||ve,hi=l==="r"||vi,Ot=1,Qi=.55,Ls=0,Ii=()=>pe||he?0:Qi*(1-.8*ot)*(1-.85*Ls)*(1-.75*Rn),ir={};function Si(h,p){let f=h+"/"+(p||0);if(ir[f])return ir[f];let b=Math.floor(d.sampleRate*h),S=ir[f]=d.createBuffer(2,b,d.sampleRate);for(let T=0;T<2;T++){let R=S.getChannelData(T);for(let N=0;N<b;N++)R[N]=(Math.random()*2-1)*(p?Math.pow(1-N/b,p):1)}return S}function gr(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;d=(function(){try{return new h(c?{latencyHint:"playback"}:{})}catch{return new h}})(),L=d.createGain(),L.gain.value=0;let p=d.createDynamicsCompressor();p.threshold.value=-16,p.ratio.value=4,p.attack.value=.01,p.release.value=.3,V=d.createAnalyser(),V.fftSize=1024,L.connect(p),p.connect(V),V.connect(d.destination),q=d.createConvolver(),q.buffer=Si(c?2.4:3.8,2.6);let f=d.createGain();f.gain.value=.6,q.connect(f),f.connect(L),G=d.createBiquadFilter(),G.type="lowpass",G.frequency.value=230,G.Q.value=.5,G.connect(L),G.connect(q),pn[0].forEach(function(S,T){let R=d.createGain();R.gain.value=0,R.connect(G);let N=[-7,6].map(function($){let Q=d.createOscillator();return Q.type="sawtooth",Q.frequency.value=S,Q.detune.value=$+(T-2)*1.5,Q.connect(R),Q.start(),Q}),H=d.createOscillator(),W=d.createGain();H.frequency.value=.05+T*.023,W.gain.value=.012,H.connect(W),W.connect(R.gain),H.start(),le.push({g:R,os:N})});let b=d.createBufferSource();return b.buffer=Si(2,0),b.loop=!0,ue=d.createBiquadFilter(),ue.type="bandpass",ue.frequency.value=500,ue.Q.value=.7,ae=d.createGain(),ae.gain.value=0,b.connect(ue),ue.connect(ae),ae.connect(L),ae.connect(q),b.start(),un=Si(.05,1.5),hi&&(gi=Si(.3,2),Kn=Si(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>Si(S[0],S[1])),!0}function Ht(h,p,f,b,S){if(!He||pe)return;let T=d.currentTime+(f||0),R=b||2.4;h*=Ot;let N=d.createGain();N.gain.setValueAtTime(0,T),N.gain.linearRampToValueAtTime(p,T+.008),N.gain.exponentialRampToValueAtTime(1e-4,T+R);let H=d.createOscillator();H.type="sine",H.frequency.value=h,H.connect(N);let W=d.createOscillator(),$=d.createGain();W.type="sine",W.frequency.value=h*2.76,$.gain.value=.22,W.connect($),$.connect(N);let Q=N;S&&(Q=d.createGain(),N.connect(Q),S.push({g:Q,von:T,bis:T+R}));let z=Q;if(d.createStereoPanner){let et=d.createStereoPanner();et.pan.value=Math.random()*1.4-.7,Q.connect(et),z=et}let Ce=d.createGain();Ce.gain.value=.45,z.connect(Ce),Ce.connect(L),z.connect(q),H.start(T),W.start(T),H.stop(T+R+.1),W.stop(T+R+.1)}function Zt(h,p){if(!He||pe)return;let f=d.currentTime;Ht(h,p,0,1.1),h<900&&Ht(h*2,p*.5,0,.8);let b=d.createBufferSource(),S=d.createBiquadFilter(),T=d.createGain();b.buffer=un,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(p*1.1,f),T.gain.exponentialRampToValueAtTime(1e-4,f+.04),b.connect(S),S.connect(T),T.connect(L),b.start(f)}let Yt=h=>440*Math.pow(2,(h-69)/12)*Ot,mn=h=>Math.max(d.currentTime,h||0),Ft=ve?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][qt-1]:ft==="v"?[43,40,36,38]:ft==="w"?[45,49,50,52]:ft==="t"?[41,36,38,34]:ft==="u"?[38,36,43,45]:[38,34,41,36],Tn=[38,41,43,45],Pe=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],F=60/(ve?[92,100,112,76][qt-1]:ft==="u"?104:ft==="w"?80:92)/2,Ee=0,Ge=0,Sn=0,$t=0,kn=0,Lt=0,ii=0,wi=-1,_i=0,_n=0,ei=0,Kt=0,ge=0,Te=-1,Re=-1,ln=0,Hn=0,Gi=0,sn=0,Et=0,Wt=0,Ne=0,Oe=0,Ie=0,We=[],vt=!1;function Ye(h,p){me=h;let f=mn(p);le.forEach((b,S)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(f),T.frequency.setTargetAtTime(pn[h][S]*Ot,f,.04)}))}function j(h,p,f,b,S,T){if(We.length>40){let et=d?d.currentTime:0;We=We.filter(Vt=>Vt.bis>et)}if(!He||pe||!(p>0))return;p*=2.8;let R=mn(f),N=Yt(h),H=S||.07,W=Math.max(.2,b||1.2),$=d.createGain();$.gain.setValueAtTime(1e-4,R),$.gain.linearRampToValueAtTime(p,R+H),$.gain.setTargetAtTime(p*.7,R+H,.35),$.gain.setTargetAtTime(1e-4,R+W,.18);let Q=d.createBiquadFilter();Q.type="lowpass",Q.Q.value=.4,Q.frequency.value=Math.min(T?3200:2400,N*(T||3.2)),Q.connect($),[[N,"sawtooth",.5],[N,"triangle",.6],[N/2,"triangle",.45]].forEach(function(et){let Vt=d.createOscillator(),cn=d.createGain();Vt.type=et[1],Vt.frequency.value=et[0],cn.gain.value=et[2],Vt.connect(cn),cn.connect(Q),Vt.start(R),Vt.stop(R+W+1.3)});let z=d.createGain();$.connect(z),We.push({g:z,von:R,bis:R+W+1.4});let Ce=d.createGain();Ce.gain.value=.5,z.connect(Ce),Ce.connect(L),z.connect(q)}function fn(h){We.forEach(p=>{p.bis>h&&p.g.gain.setTargetAtTime(0,h,.045)}),We=[]}let fs=c?.45:.25,si=[],ji=0,fi=-9;function Wi(h,p,f){if(!(p<d.currentTime+.03)&&(si.push({g:h,von:p,bis:f}),si.length>120)){let b=d.currentTime;si=si.filter(S=>S.von>b)}}function qn(h){si.forEach(function(p){p.von>h+.012&&(p.g.gain.cancelScheduledValues(h),p.g.gain.setValueAtTime(0,h))}),si=[],We=We.filter(function(p){return p.von>h+.012?(p.g.gain.cancelScheduledValues(h),p.g.gain.setValueAtTime(0,h),!1):!0})}function Lr(h){for(sn<h-.5&&(sn=h+.02);sn<h-.06;)Et%8===0&&(Et>>3)%4===0&&Wt++,Et++,sn+=F;for(;sn<h+fs;)(ve?ix:Tt?K1:je?X1:it?G1:l==="t"?O1:l==="u"?k1:E?ux:F1)(sn),sn+=F}function ne(h,p,f){if(!He||pe||!(p>0))return;p*=1.3;let b=mn(f),S=Yt(h),T=d.createOscillator(),R=d.createOscillator(),N=d.createGain(),H=d.createGain();T.type="sine",T.frequency.value=S,R.type="sine",R.frequency.value=S*2,N.gain.value=.5,R.connect(N),N.connect(H),T.connect(H),H.gain.setValueAtTime(1e-4,b),H.gain.exponentialRampToValueAtTime(p,b+.005),H.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let W=d.createGain();W.gain.value=.4,H.connect(L),H.connect(W),W.connect(q),T.start(b),R.start(b),T.stop(b+1.2),R.stop(b+1.2);let $=d.createBufferSource(),Q=d.createBiquadFilter(),z=d.createGain();$.buffer=gi,Q.type="lowpass",Q.frequency.value=260,Q.Q.value=.7,z.gain.setValueAtTime(p*1.2,b),z.gain.exponentialRampToValueAtTime(1e-4,b+.22),$.connect(Q),Q.connect(z),z.connect(L),$.start(b),Wi(H,b,b+1.2),Wi(z,b,b+.3)}function mt(h,p,f){if(!He||pe||!(p>0))return;p*=2.6;let b=mn(f),S=Yt(h),T=d.createGain(),R=d.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(p,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(T),[[S,.6],[S*2,.3]].forEach(function(H){let W=d.createOscillator(),$=d.createGain();W.type="sawtooth",W.frequency.value=H[0],$.gain.value=H[1],W.connect($),$.connect(R),W.start(b),W.stop(b+.3)});let N=d.createGain();N.gain.value=.6,T.connect(N),N.connect(L),T.connect(q),Wi(T,b,b+.3)}function Bn(h,p){if(!He||pe||!(h>0))return;let f=mn(p),b=d.createBufferSource(),S=d.createBiquadFilter(),T=d.createGain();b.buffer=un,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(h,f),T.gain.exponentialRampToValueAtTime(1e-4,f+.045),b.connect(S),S.connect(T),T.connect(L),T.connect(q),b.start(f),Wi(T,f,f+.1)}function Ds(h,p,f){if(!He||pe)return;let b=mn(p),S=d.createBufferSource(),T=d.createBiquadFilter(),R=d.createGain();S.buffer=Kn,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(h,b+f),R.gain.exponentialRampToValueAtTime(1e-4,b+f+.08),S.connect(T),T.connect(R),R.connect(L),R.connect(q),S.start(b),S.stop(b+f+.2)}function ts(h,p,f,b,S,T,R){(R||Pe)[h].forEach(function(N){j(N[0],b,p+N[1]*f,N[2]*f*.95),T&&j(N[0]-12,b*.55,p+N[1]*f,N[2]*f*.95,.06,4.2),S&&Ht(Yt(N[0]+12)/Ot,b*.5,Math.max(0,p+N[1]*f-d.currentTime),2.2,We)})}function D1(h,p,f,b,S,T){if(!_i){let Q=document.querySelector(".lw-weg");_i=Math.max(4e3,(Q?Q.offsetHeight:0)-innerHeight)}let R=wi<0?0:p-wi,N=Math.abs(R)*_i,H=R>0;wi=p,ii=p,Ee=b?5:p<X.ideen[0]?0:p<X.ring[0]?1:p<X.zuend?2:p<X.linie?3:4,p<X.loesungen-.02?Ge=0:p>=X.linie&&(Ge=8),p<X.ideen[0]?Dt=0:p>=X.ring[0]&&(Dt=1),Sn=Ee===4?v((p-X.linie)/(be-X.linie),0,1):0,$t=x(.84,.97,p),kn+=(T-kn)*(1-Math.exp(-h*4));let W=Math.min(1,kn*1.6);Lt+=(W-Lt)*(1-Math.exp(-h*(W>Lt?5:.7))),vi&&S<Ne&&(Lt=Math.max(Lt,.7));let $=Ee===4&&!vi?x(.93,.985,Sn):0;(Math.abs($-Rn)>.03||$===0!=(Rn===0))&&(Rn=$,he||L.gain.setTargetAtTime(Ii(),S,.08)),E&&lx(h,S,T),l==="r"?U1(N,H,S):Lr(S)}function U1(h,p,f){if(Ee===0||Ee===2)me!==0&&f>Hn&&Ye(0),ln=0;else if(Ee===1){let S=Math.min(3,Math.floor(Dt*4));S!==ln&&(ln=S,Ye(S),p&&(j(Ft[S]+12,.05,0,2.8,.25),ne(Ft[S],.12)))}let b=-1;if(Ee===4&&Sn<.93&&(b=Math.min(31,Math.floor(Sn/.93*32))),b!==Te){if(b>=0&&p&&f-ge>.05){ge=f;let S=b>>3;S!==Re&&(Re=S,Ye([0,2,1,0][S]),j([69,72,74,76][S],.06+.012*S,0,2.4,.12),ne(Tn[S],.22+.06*S)),mt(Tn[S]+(b%2?12:0),(.05+.05*Sn)*(b%4===0?1.3:1)),b%4===2&&ne(Tn[S],.08+.12*Sn),b===26&&Ds(.05,0,1.2)}Te=b}if(Ee!==4&&(Re=-1),(Ee===3||Ee===5)&&f>Hn){_n+=h;let S=Ee===3?115:95*(1+1.5*$t);if(_n>=S&&(_n=0,f-ge>.07)){ge=f;let T=ei%16,R=1-.65*$t;Ee===5&&T===0&&ei>0&&(Kt=(Kt+1)%4,Ye(Kt),ne(Ft[Kt],.2*R),$t<.3&&f-Gi>1.7&&(Gi=f,ts(Kt,f+.02,.36,.06,!1))),mt(Ft[me]+[0,12,7,12][T%4],Ee===3?.03+.03*kn:(.035+.045*kn)*R),ei++}}else _n=0}function F1(h){let p=Et%8,f=(Et>>3)%4;p===0&&f===0&&Wt++;let b=Ee===0||Ee===2||Ee===4&&Sn>.55,S=b?0:f,T=Ft[S],R=Lt,N=1-.7*$t;if(p===0&&S!==me&&Ye(S,h),Ee===0)p===0&&ne(38,.04,h);else if(Ee===1)p===0&&(ne(T,.07+.1*R,h),j(T+12,.023+.016*Dt,h,F*7,.3)),R>.12&&mt(T+(p%2?12:0),.02+.035*R,h);else if(Ee===2){let H=x(X.ring[0],X.zuend,ii);p%2===0&&ne(p%4?45:38,.06+.2*H,h),mt(38+(p%2?12:0),.03+.05*H,h),p===0&&j(57,.04+.03*H,h,F*7,.2)}else if(Ee===3)p===0?ne(T,.16+.1*R,h):p===4&&ne(T,.07+.06*R,h),mt(T+(p%2?12:0),.03+.04*R,h),p===0&&Ge>=[1,3,5,7][f]&&ts(f,h,F*2,.05+.03*R+.004*Ge,Ge>=7);else if(Ee===4){let H=Sn;if(Rn<.5){p===0||p===4||H>.5&&(p===3||p===6)?ne(T,(p===0?.2:.12)+.14*H,h):H>.72&&ne(38,.05+.5*(H-.72),h),H>.84&&ne(38,.04+.45*(H-.72),h+F/2),mt(T+(p%2?12:0),.045+.05*H,h),H>.3&&(Bn(.012+.035*H,h),Bn(.008+.025*H,h+F/2));let W=Math.min(3,Math.floor(H*4));if(W!==Re||p===0&&h-Ie>F*3.5){let $=W!==Re;Re=W,Ie=h,j([69,72,74,76][W],.06+.04*H,h,F*($&&p?5:7.5),.1),W===3&&(j(64,.05,h,F*7.5,.12),j(57,.05,h,F*7.5,.12))}}}else{let H=(.25+.75*R)*N,W=[.4,0,0,.16,.28,0,.2,0][p],$=Wt===1&&vt,Q=Math.abs(h-fi)>.05;W&&Q&&($t<.6||p===0)&&ne(T,W*H,h),$&&p===0&&ne(T-12,.19*H,h),$t<.6&&Q&&mt(T+(p%2?12:0),(.03+.05*R)*N,h),p===0&&(Wt%2===1&&$t<.5?ts(f,h,F*2,(.05+.05*R)*N,!0,$):j(T+24,(.035+.02*R)*N,h,F*7.5,.25)),Wt%2===0&&(p===2||p===5)&&$t<.6&&Ht(bn[4+Et*3%6],.03*H,Math.max(0,h-d.currentTime),2)}Ee!==4&&(Re=-1),Et++}let Dr=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Lo=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],N1=[69,67,74,76],B1=[[66,67,71,74],[69,72,74,76]],mu=[0,7,12,0,7,12,0,7],Fd=[1.4,.8,.85,1.25,.8,.85,1.25,.8],gu=0;function Nd(h){let p=Math.max(h,sn);for(;p-F>h+.01;)p-=F;if(p-Oe>F*.9){Oe=p;let f=Ft[me]||Ft[0];ne(f>46?f-12:f,.14,p),mt(f+12,.07,p)}}function Ms(h,p){let f=d.createBufferSource(),b=d.createBiquadFilter(),S=d.createGain();f.buffer=Si(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(p,h+.03),S.gain.exponentialRampToValueAtTime(1e-4,h+1.25),f.connect(b),b.connect(S),S.connect(L),S.connect(q),f.start(h)}function O1(h){let p=Et%8,f=(Et>>3)%4;p===0&&f===0&&Wt++,Ot!==1&&Ee!==5&&p===0&&(Ot=1,me=-1);let b=Ee===0||Ee===2?0:Ee===4&&Sn>.55?1:f,S=Ft[b],T=Lt,R=1-.7*$t;if(p===0&&b!==me&&Ye(b,h),Ee===0)p===0&&ne(41,.04,h);else if(Ee===1)p===0&&(ne(S,.07+.1*T,h),j(S+12,.023+.016*Dt,h,F*7,.3),j(S+19,.011+.01*Dt,h,F*7,.4)),T>.12&&mt(S+(p%2?12:0),.02+.035*T,h);else if(Ee===2){let N=x(X.ring[0],X.zuend,ii);p%2===0&&ne(p%4?36:41,.06+.2*N,h),mt(41+(p%2?12:0),.03+.05*N,h),p===0&&j(60,.04+.03*N,h,F*7,.2)}else if(Ee===3)p===0?ne(S,.16+.1*T,h):p===4&&ne(S,.07+.06*T,h),mt(S+[0,12,7,12][p%4],.03+.04*T,h),p===0&&Ge>=[1,3,5,7][f]&&ts(f,h,F*2,.05+.03*T+.004*Ge,Ge>=7,!1,Dr);else if(Ee===4){let N=Sn;p===0||p===4||N>.5&&(p===3||p===6)?ne(S,(p===0?.2:.12)+.14*N,h):N>.72&&ne(36,.05+.5*(N-.72),h),N>.84&&ne(36,.04+.45*(N-.72),h+F/2),mt(S+(p%2?12:0),.045+.05*N,h),N>.3&&(Bn(.012+.035*N,h),Bn(.008+.025*N,h+F/2));let H=Math.min(3,Math.floor(N*4));if(H!==Re||p===0&&h-Ie>F*3.5){let W=H!==Re;Re=H,Ie=h,j([67,72,74,76][H],.06+.04*N,h,F*(W&&p?5:7.5),.1),H===3&&(j(72,.042,h,F*7.5,.12),j(67,.042,h,F*7.5,.12),j(60,.036,h,F*7.5,.12))}}else{let N=(.25+.75*T)*R,H=[.42,0,0,.14,.28,0,.2,.1][p],W=Wt===1&&vt,$=Wt%2===1;H&&($t<.6||p===0)&&ne(S,H*N,h),W&&p===0&&ne(S-12,.19*N,h),$t<.6&&mt(S+[0,12,7,12][p%4],(.03+.05*T)*R,h),p===0&&($t<.5?(j(S+12,(.026+.02*T)*R,h,F*7.5,.2,4.5),ts(f,h,F*2,(.05+.05*T)*R,$||W,!$||W,$?Dr:Lo)):j(S+24,(.035+.02*T)*R,h,F*7.5,.25))}Ee!==4&&(Re=-1),Et++}function z1(h,p,f){let b=F*2;if(h==="ring")j(48,.05,0,3.2,.3),j(55,.04,0,3.2,.3),ne(48,.22);else if(h==="muendung")Ge=Math.max(Ge,Math.min(8,p+1)),Nd(f);else if(h==="zuenden2")Ot=1,qn(f),Ge=0,Ee=3,Et=0,sn=f+.03,ne(29,.28),ts(0,f+.04,b,.08,!0,!1,Dr);else if(h==="bruch"){let S=f+2*b;Ot=1,qn(f),fn(f),Ee=5,Et=0,Wt=0,vt=!0,sn=S,Lt=Math.max(Lt,.8),Ne=S+8*b,Re=-1,Rn=0,he||L.gain.setTargetAtTime(Ii(),f,.015),Ye(0,f),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>j(T[0],T[1],f+.015,b*2.3,.045,T[2])),ne(41,.3,f+.015),ne(41,.15,f+b),mt(41,.07,f+b),ne(48,.2,f+1.5*b),mt(48,.08,f+1.5*b),ne(48,.25,f+1.75*b),mt(53,.09,f+1.75*b),Ds(.035,f+.9*b,1.05*b)}else if(h==="werk"){let S=f+2*b;qn(f),fn(f),Ot=p?Math.pow(2,2/12):1,Et=0,Wt=0,vt=!0,sn=S,Lt=Math.max(Lt,.7),Ne=S+8*b,Ye(0,f),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>j(T[0],T[1],f+.012,b*2.2,.04,T[2])),ne(41,.4,f+.012),ne(29,.2,f+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>Ht(Yt(T[0])/Ot,T[1],.015,4.5)),Ms(f,.06),ne(36,.14,f+b),ne(36,.19,f+1.5*b),mt(48,.07,f+1.5*b),ne(36,.25,f+1.75*b),mt(48,.09,f+1.75*b),Ds(.03,f+.9*b,1.05*b)}}function k1(h){let p=Et%8,f=(Et>>3)%4;p===0&&f===0&&Wt++;let b=Ee===0||Ee===2||Ee===4&&Sn>.55,S=b?0:f,T=Ft[S],R=Lt,N=1-.7*$t,H=p===0||p===3||p===6;if(p===0&&S!==me&&Ye(S,h),Ee===0)p===0&&ne(38,.04,h);else if(Ee===1)p===0&&(ne(T,.07+.1*R,h),j(T+12,.022+.015*Dt,h,F*7,.3),j(T+19,.013+.012*Dt,h,F*7,.4)),R>.12&&ha(T,.018+.03*R,h,p);else if(Ee===2){let W=x(X.ring[0],X.zuend,ii);H&&ne(38,.06+.2*W,h),ha(38,.03+.045*W,h,p),p===0&&(j(57,.04+.03*W,h,F*7,.2),j(50,.03+.02*W,h,F*7,.2))}else if(Ee===3){if(p===0?ne(T,.16+.1*R,h):H&&ne(T,.06+.06*R,h),ha(T,.028+.038*R,h,p,Ge>=5),p===0&&Ge>=[1,3,5,7][f]){let W=N1[f];j(W,.045+.03*R+.004*Ge,h,F*7.5,.2,4),j(W-12,.03+.015*R,h,F*7.5,.25,4),Ge>=7&&Ht(Yt(W+12)/Ot,.03,Math.max(0,h-d.currentTime),2.6,We)}}else if(Ee===4){let W=Sn;H?ne(T,(p===0?.2:.11)+.14*W,h):W>.72&&ne(38,.05+.5*(W-.72),h),W>.84&&ne(38,.04+.45*(W-.72),h+F/2),ha(T,.04+.045*W,h,p,W>.4),W>.3&&(Bn(.012+.035*W,h),Bn(.008+.025*W,h+F/2));let $=Math.min(3,Math.floor(W*4));if($!==Re||p===0&&h-Ie>F*3.5){let Q=$!==Re;Re=$,Ie=h,j([69,71,74,76][$],.06+.04*W,h,F*(Q&&p?5:7.5),.1),$===3&&(j(69,.05,h,F*7.5,.12),j(62,.05,h,F*7.5,.12))}}else{let W=(.25+.75*R)*N,$=[.44,0,0,.24,0,0,.3,0][p],Q=Wt===1&&vt,z=Q||gu>0;if($&&($t<.6||p===0)&&ne(T,$*W,h),p===0&&(Q||R>.5)&&ne(T-12,.17*W,h),$t<.6&&(ha(T,(.03+.045*R)*N,h,p,z||R>.35),R>.3&&p%2&&Bn(.008+.02*R,h)),p===0){let Ce=B1[(Wt+1)%2][f],et=(.05+.045*R)*N;$t<.5?(j(Ce,et,h,F*7.6,.16,4),j(Ce-12,et*.6,h,F*7.6,.2,4.2),j(T+12,et*.5,h,F*7.6,.25,4.5),(z||Wt%2===0)&&Ht(Yt(Ce+12)/Ot,et*.5,Math.max(0,h-d.currentTime),3,We)):j(T+24,(.035+.02*R)*N,h,F*7.5,.25)}}Ee!==4&&(Re=-1),Et++}function H1(h,p,f){let b=F*2;if(h==="ring")j(45,.05,0,3.2,.3),j(52,.04,0,3.2,.3),ne(45,.22);else if(h==="muendung")Ge=Math.max(Ge,Math.min(8,p+1)),Nd(f);else if(h==="zuenden2")qn(f),Ge=0,Ee=3,Et=0,sn=f+.03,gu=0,ne(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>j(S[0],S[1],f+.04,b*3.4,.08,4));else if(h==="bruch"){let S=f+2*b;qn(f),fn(f),Ee=5,Et=0,Wt=0,vt=!0,gu=0,sn=S,Lt=Math.max(Lt,.8),Ne=S+8*b,Re=-1,Rn=0,he||L.gain.setTargetAtTime(Ii(),f,.015),Ye(0,f),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>j(T[0],T[1],f+.015,b*2.3,.045,T[2])),ne(38,.3,f+.015),mt(50,.06,f+b),mt(57,.075,f+1.5*b),mt(62,.09,f+1.75*b),Bn(.03,f+1.5*b),Bn(.04,f+1.75*b),Ds(.035,f+.9*b,1.05*b)}else if(h==="werk"){let S=f+2*b;qn(f),fn(f),Et=0,Wt=0,vt=!0,gu=p?1:0,sn=S,Lt=Math.max(Lt,.7),Ne=S+8*b,Ye(0,f),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>j(T[0],T[1],f+.012,b*2.6,.03,T[2])),ne(38,.42,f+.012),ne(26,.24,f+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>Ht(Yt(T[0])/Ot,T[1],.015,5)),Ms(f,.055),Bn(.025,f+1.5*b),Bn(.035,f+1.75*b),Ds(.03,f+.8*b,1.15*b)}}let ti=it?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;ti&&!ti.episch&&(ti.episch=ti.sanft);let Bd=X.werk1[0]+.68*(X.werk1[1]-X.werk1[0]),Od=X.werk2[0]+.68*(X.werk2[1]-X.werk2[0]),Cn=0,Li=h=>h>46?h-12:h,V1=h=>h.map(p=>[p[0]-12,p[1],p[2]]);function zd(){let h=ii;if(h<X.werk1[0]-.01?Cn=0:h>X.werk2[1]+.012?Cn=2:h>X.werk1[1]+.012?Cn=h<X.werk2[0]-.01?1:Math.max(1,Cn):Cn=Math.min(1,Cn),Ee<2)return{m:Ee,e:0};if(Ee<4)return{m:2,e:0};if(Ee===4)return{m:3,e:Sn,halt:Sn>.86};if(Cn===0){let p=v((h-be)/(Bd-be),0,1);return{m:4,e:.4+.6*p,halt:p>.9}}if(Cn===1){let p=v((h-X.werk1[2])/(Od-X.werk1[2]),0,1);return p>.08?{m:4,e:.4+.56*p,halt:p>.82}:{m:5,e:0}}return{m:5,e:0}}function ds(h,p,f,b){if(We.length>60){let Q=d?d.currentTime:0;We=We.filter(z=>z.bis>Q)}if(!He||pe||!(p>0))return;p*=2.2;let S=mn(f),T=Yt(h),R=Math.max(.3,b||1.2),N=d.createGain(),H=d.createBiquadFilter();N.gain.setValueAtTime(1e-4,S),N.gain.linearRampToValueAtTime(p,S+.014),N.gain.setTargetAtTime(p*.28,S+.014,.32),N.gain.setTargetAtTime(1e-4,S+R,.22),H.type="lowpass",H.Q.value=.3,H.frequency.value=Math.min(1900,T*3.6),H.connect(N),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(Q){let z=d.createOscillator(),Ce=d.createGain();z.type=Q[1],z.frequency.value=Q[0],Ce.gain.value=Q[2],z.connect(Ce),Ce.connect(H),z.start(S),z.stop(S+R+1.4)});let W=d.createGain();N.connect(W),We.push({g:W,von:S,bis:S+R+1.4});let $=d.createGain();$.gain.value=.55,W.connect($),$.connect(L),W.connect(q)}function bs(h,p,f,b,S,T,R){let N=F*2;h.forEach(function(H){let W=p+H[1]*N,$=H[2]*N*.95;b===1?ds(H[0],f,W,$+.4):j(H[0],f,W,$,.07,R),S&&j(H[0]-12,f*S,W,$,.06,4.2),T&&Ht(Yt(H[0]+12)/Ot,f*T,Math.max(0,W-d.currentTime),2.2,We)})}function G1(h){let p=Et%8,f=(Et>>3)%8,b=f%4;p===0&&f===0&&Wt++;let S=zd(),T=Lt,R=1-.7*$t,N=l==="v",H=Ee===5?ti.hub:1;Ot!==H&&p===0&&(Ot=H,me=-1);let W=S.m<2?0:S.halt?ti.dom:(S.m===4||S.m===3&&S.e>.6?ti.epischF:ti.sanftF)[b],$=Ft[W],Q=Li($);if(p===0&&W!==me&&Ye(W,h),p===0){let z=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(z-Ue)>.04&&(Ue=z,ms(S.m===5?.5:1.1))}if(S.m===0)p===0&&ne(Q,.04,h);else if(S.m===1)p===0&&(ne(Q,.06+.08*T,h),j($+12,.02+.014*Dt,h,F*7,.3),j($+19,.01+.01*Dt,h,F*7,.4));else if(S.m===2||S.m===5){let z=S.m===2&&Ee===3,Ce=S.m===5?.5*R:Ee===2?1.1:.74+.035*Ge,et=(.5+.5*T)*Ce;p===0&&(j($+12,.022*et,h,F*7.6,.3,3.6),z&&ne(Q,(.05+.07*T)*Ce,h),N?bs(ti.sanft[f],h,(.044+.03*T)*Ce,0,0,z&&Ge>=4?.4:0,3.2):bs(ti.sanft[f],h,(.052+.03*T)*Ce,1,0,0)),N?(T>.1||z)&&mt($+[0,7,12,7,12,7,12,7][p],(.012+.028*T)*Ce,h):(p%2===0&&ti.tasten[W].forEach(Vt=>ds(Vt,(.014+.012*T)*Ce*(p===0?1.2:.85),h,F*1.8)),z&&Ge>=4&&T>.1&&mt($+(p%2?12:0),(.008+.02*T)*Ce,h))}else if(S.m===3){let z=S.e,Ce=(.5+.5*T)*(1.15+.5*z),et=1-x(.15,.55,z);p===0||p===4||z>.6&&(p===3||p===6)?ne(Q,((p===0?.1:.06)+.16*z)*Ce,h):S.halt&&ne(Q,(.05+.5*(z-.72))*Ce,h),z>.93&&ne(Q,(.04+.45*(z-.72))*Ce,h+F/2),mt($+(p%2?12:0),(.028+.06*z)*Ce,h),z>.5&&(Bn((.008+.03*z)*Ce,h),z>.8&&Bn((.006+.02*z)*Ce,h+F/2)),!N&&p%2===0&&!S.halt&&ti.tasten[W].forEach(Vt=>ds(Vt,.02*Ce*(p===0?1.2:.85),h,F*1.8)),p===0&&(j($+12,(.03+.03*z)*Ce,h,F*7.6,.25,4),S.halt?ti.halt.forEach((Vt,cn)=>j(Vt,(.045+.04*z)*Ce*(cn===2?1:.8),h,F*7.6,.1)):N?(et>.05&&bs(ti.sanft[f],h,(.04+.025*T)*et,0,0,0,3.2),z>.6?bs(ti.episch[b],h,(.03+.05*z)*Ce,0,.5,0):z>.3?bs(V1(ti.episch[b%2]),h,(.036+.04*z)*Ce,0,0,0,4):b%2===0&&bs([[50,0,1],[55,1,3]],h,(.034+.03*z)*Ce,0,0,0,4)):(bs(ti.sanft[f],h,.056*Ce,1,0,0),z>.45?bs(ti.sanft[f],h,(.02+.05*z)*Ce,0,z>.7?.5:0,0):z>.12&&bs([[ti.sanft[f][0][0]-12,0,2]],h,(.03+.03*z)*Ce,0,0,0,4)))}else{let z=S.e,Ce=Wt===1&&vt,et=(.3+.7*T)*(.6+z),Vt=[1,0,0,z>.45?.45:0,.6,0,z>.45?.5:0,z>.7?.3:0][p];S.halt?(ne(Q,(p===0?.2:.06+.3*(z-.5))*et,h),z>.93&&ne(Q,(.05+.3*(z-.5))*et,h+F/2)):Vt&&ne(Q,.34*Vt*et,h),p===0&&(Ce||z>.7)&&Q-12>=28&&ne(Q-12,.16*et,h),mt($+(p%2?12:0),(.03+.05*z)*et,h),z>.55&&mt($+12+[0,7,12,7][p%4],(.018+.03*z)*et,h),z>.8&&mt($+(p%2?0:12),(.02+.03*z)*et,h+F/2),z>.6&&(p%2&&Bn((.01+.03*z)*et,h),z>.85&&Bn((.008+.02*z)*et,h+F/2)),!N&&p%2===0&&ti.tasten[W].forEach(cn=>ds(cn,.02*et,h,F*1.8)),p===0&&(j($+12,(.026+.02*z)*et,h,F*7.6,.2,4.5),S.halt?ti.halt.forEach((cn,Di)=>{j(cn,(.045+.035*z)*et,h,F*7.6,.1),Di===2&&j(cn+12,(.03+.03*z)*et,h,F*7.6,.1)}):bs(ti.episch[f],h,(.05+.05*z)*et,0,Ce||z>.5?.55:0,Ce||z>.66?.5:0))}Et++}function W1(h,p,f){let b=F*2,S=ti.klang,T=Li(Ft[0]);h==="ring"?(qn(f),fn(f),Et=0,Wt=0,sn=f+.03,Ye(0,f),ti.tasten&&S.slice(0,6).forEach((R,N)=>ds(R,.034,f+.03+N*.09,3)),S.slice(0,6).forEach((R,N)=>j(R,(.06-.004*N)*(ti.tasten?.6:1),f+.02+N*.06,b*4.5,.35,3.8)),ne(T,.28,f+.02)):h==="muendung"?(Ge=Math.max(Ge,Math.min(8,p+1)),Nd(f)):h==="zuenden2"?(Ot=1,qn(f),fn(f),Ge=0,Ee=3,Et=0,Wt=0,sn=f+.03,Ye(0,f),ne(T,.24,f+.02),j(S[0],.042,f+.02,b*4,.12,4),j(S[1],.03,f+.02,b*4,.12,4)):h==="bruch"?(qn(f),fn(f),Ot=ti.hub,Ee=5,Cn=0,Et=0,Wt=0,vt=!0,sn=f+.02,Lt=Math.max(Lt,.8),Ne=f+8*b,Re=-1,Rn=0,he||L.gain.setTargetAtTime(Ii(),f,.015),Ye(0,f),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(R=>j(R[0],R[1],f+.015,b*3.2,.045,R[2])),T-12>=28&&ne(T-12,.2,f+.015),Ms(f,.04)):h==="werk"&&(qn(f),fn(f),Cn=p+1,Et=0,Wt=0,vt=!1,sn=f+4*b,Ne=0,Ue=.42,ms(.45),Ye(0,f),S.forEach((R,N)=>j(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][N],f+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][N])),ne(T,.46,f+.012),T-12>=28&&ne(T-12,.26,f+.012),ti.glocken.forEach((R,N)=>Ht(Yt(R)/Ot,[.09,.075,.065,.05][N],.015,5)),Ms(f,.065))}let Xn=!je&&!Tt?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Dr.concat(Lo)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},kd=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],ua=-99;function Hd(h,p,f,b,S){let T=Xn.tasten[h],R=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][p],N=f*(p===0?1.25:p===4?1.1:.8);ds(R,N,b,F*2.4),S>0&&ds(R+12,N*S*.7,b,F*2)}function I0(h,p,f,b,S){let T=kd[p%4][f];if(T<0||!(b>0))return;let R=Xn.tasten[h],N=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][T];Ht(Yt(N)/Ot,b,Math.max(0,S-d.currentTime),2.6,We),ds(N-12,b*(f%4===0?.55:.4),S,F*3)}function q1(h,p){let f=Math.max(p,sn);for(;f-F>p+.01;)f-=F;if(f<Oe+F*.9&&(f=Oe+F),f>p+F*6)return;Oe=f;let b=Xn.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,f-d.currentTime);ds(b,.09,f,1.7),ds(b-12,.04,f,1.5),Ht(Yt(b+12)/Ot,.075,S,3.2),Ht(Yt(b+19)/Ot,.028,S+F,2.4),h>=7&&Ht(Yt(b+24)/Ot,.03,S+2*F,3.2),ne(Li(Ft[me]||Ft[0]),.06,f)}function X1(h){let p=Et%8,f=(Et>>3)%8,b=f%4;p===0&&f===0&&Wt++;let S=zd(),T=Lt,R=1-.7*$t,N=Ee===5?Xn.hub:1;Ot!==N&&p===0&&(Ot=N,me=-1);let H=S.m===3&&S.e>.55,W=S.m<2?0:S.halt||H?Xn.dom:Xn.folge[b],$=Ft[W],Q=Li($);if(p===0&&W!==me&&Ye(W,h),p===0){let z=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(z-Ue)>.03&&(Ue=z,ms(S.m===5?.5:1.1))}if(S.m===0)p===0&&ne(Q,.04,h);else if(S.m===1)p===0&&(ne(Q,.05+.07*T,h),j($+12,.018+.012*Dt,h,F*7,.3,3.4)),p%2===0&&Dt>.3&&ds(Xn.tasten[0][(p>>1)%3],.01+.014*Dt,h,F*2.4);else if(S.m===2){let z=Ee===3,Ce=z?.82+.04*Ge:.9,et=(.6+.4*T)*Ce;Hd(W,p,(.02+.012*T)*Ce,h,0),p===0&&(j($+12,.02*et,h,F*7.6,.3,3.4),z&&ne(Q,(.05+.06*T)*Ce,h),bs(Xn.mel[f],h,(.056+.028*T)*Ce,Xn.wie,Xn.wie?z&&Ge>=4?.35:0:z&&Ge>=6?.4:0,Xn.wie||z&&Ge>=3?.4:.22,3.2)),z&&Ge>=2&&mt($+(p%2?12:0),(.006+.004*Ge+.016*T)*Ce,h),z&&Ge>=5&&p===4&&ne(Q,.045*Ce,h)}else if(S.m===3){let z=S.e,Ce=(.55+.45*T)*(1.15+.75*z)*(Xn.wie?1.35:1);if(p===0||p===4||z>.5&&(p===3||p===6)?ne(Q,((p===0?.12:.07)+.16*z)*Ce,h):z>.72&&ne(Q,(.04+.5*(z-.72))*Ce,h),z>.86&&ne(Q,(.04+.45*(z-.72))*Ce,h+F/2),mt($+(p%2?12:0),(.03+.06*z)*Ce,h),z>.4&&mt($+12+[0,7,12,7][p%4],(.012+.035*z)*Ce,h),z>.82&&mt($+(p%2?0:12),(.02+.03*z)*Ce,h+F/2),z>.3&&(Bn((.01+.03*z)*Ce,h),z>.6&&Bn((.006+.022*z)*Ce,h+F/2)),Hd(W,p,(.022+.014*z)*Ce,h,z>.3?z:0),!H)p===0&&(j($+12,(.03+.03*z)*Ce,h,F*7.6,.25,3.8),bs(Xn.mel[f],h,(.06+.04*z)*Ce,Xn.wie,Xn.wie?0:.3+.5*z,.4,3.4),Xn.wie&&z>.15&&bs(Xn.mel[f],h,(.02+.07*z)*Ce,0,z>.35?.5:0,0,3.4));else{let et=Math.min(3,Math.floor((z-.55)/.45*4));if(et!==Re||p===0&&h-Ie>F*3.5){let Vt=et!==Re,cn=F*(Vt&&p?5:7.5),Di=Xn.steig[et];Re=et,Ie=h,j(Di,(.065+.045*z)*Ce,h,cn,.1),j(Di-12,(.04+.03*z)*Ce,h,cn,.1,4.2),Vt&&Ht(Yt(Di+12)/Ot,.04,Math.max(0,h-d.currentTime),2.4,We),et>=2&&j(Xn.halt[0]-12,.04*Ce,h,cn,.12,4),et===3&&Xn.halt.forEach(vx=>j(vx,.044*Ce,h,cn,.12))}}}else if(S.m===4){let z=S.e,Ce=Wt===1&&vt,et=(.3+.7*T)*(.75+1.25*z),Vt=[1,0,0,z>.45?.45:0,.6,0,z>.45?.5:0,z>.7?.3:0][p];S.halt?(ne(Q,(p===0?.2:.06+.3*(z-.5))*et,h),z>.93&&ne(Q,(.05+.3*(z-.5))*et,h+F/2)):Vt&&ne(Q,.34*Vt*et,h),p===0&&(Ce||z>.7)&&Q-12>=28&&ne(Q-12,.16*et,h),mt($+(p%2?12:0),(.03+.05*z)*et,h),z>.55&&mt($+12+[0,7,12,7][p%4],(.018+.03*z)*et,h),z>.8&&mt($+(p%2?0:12),(.02+.03*z)*et,h+F/2),z>.6&&(p%2&&Bn((.01+.03*z)*et,h),z>.85&&Bn((.008+.02*z)*et,h+F/2)),S.halt||Hd(W,p,.026*et,h,.7),p===0&&(j($+12,(.02+.014*z)*et,h,F*7.6,.2,3.6),S.halt?Xn.halt.forEach((cn,Di)=>{j(cn,(.045+.035*z)*et,h,F*7.6,.1),Di===2&&j(cn+12,(.03+.03*z)*et,h,F*7.6,.1)}):bs(Xn.mel[f],h,(.052+.05*z)*et,0,Ce||z>.5?.55:.25,Ce||z>.66?.5:.28))}else{let z=x(0,8*F,h-ua),Ce=(.62+.38*T)*R*(.4+.6*z);I0(W,f,p,.085*Ce,h),p===0&&(j($+12,.019*Ce,h,F*7.6,.4,3.2),ds(Xn.tasten[W][0],.032*Ce,h,F*6),ds(Xn.tasten[W][2],.022*Ce,h,F*6))}H||(Re=-1),Et++}function Z1(h,p,f){let b=F*2,S=Xn.klang,T=Li(Ft[0]);h==="ring"?(qn(f),fn(f),Et=0,Wt=0,sn=f+2*b,Ye(0,f),S.slice(1,8).forEach((R,N)=>ds(R,(Xn.wie?.05:.04)+.003*N,f+.03+N*.085,3.2)),Ht(Yt(S[8])/Ot,.055,.03+7*.085,3.4),S.slice(0,5).forEach((R,N)=>j(R,.034-.003*N,f+.02+N*.06,b*4,.35,3.6)),ne(T,.26,f+.02)):h==="muendung"?(Ge=Math.max(Ge,Math.min(8,p+1)),q1(p,f)):h==="zuenden2"?(Ot=1,qn(f),fn(f),Ge=0,Ee=3,Et=0,Wt=0,sn=f+.03,Ye(0,f),ne(T,.22,f+.02),j(S[0],.036,f+.02,b*4,.12,3.8),j(S[1],.026,f+.02,b*4,.12,3.8)):h==="bruch"?(qn(f),fn(f),Ot=Xn.hub,Ee=5,Cn=0,Et=0,Wt=0,vt=!0,sn=f+.02,Lt=Math.max(Lt,.8),Ne=f+8*b,Re=-1,Rn=0,he||L.gain.setTargetAtTime(Ii(),f,.015),Ye(0,f),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(R=>j(R[0],R[1],f+.015,b*3.2,.045,R[2])),T-12>=28&&ne(T-12,.2,f+.015),Ms(f,.04)):h==="werk"&&(qn(f),fn(f),Cn=p+1,Et=0,Wt=0,vt=!1,sn=f+2*b,Ne=0,ua=f,Ue=.1,ms(.45),Ye(0,f),S.forEach((R,N)=>j(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][N],f+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][N])),ne(T,.46,f+.012),T-12>=28&&ne(T-12,.26,f+.012),Xn.glocken.forEach((R,N)=>Ht(Yt(R)/Ot,[.09,.075,.065,.05][N],.015,5)),Ms(f,.065))}let L0=Math.pow(2,2/12);function Y1(h,p){let f=Math.max(p,sn);for(;f-F>p+.01;)f-=F;if(f<Oe+F*.9&&(f=Oe+F),f>p+F*6)return;Oe=f;let b=Xn.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,f-d.currentTime);j(b,.062,f,.9,.025,5),j(b-12,.03,f,.8,.03,4.4),Ht(Yt(b+12)/Ot,.07,S,2.8),h>=7&&Ht(Yt(b+19)/Ot,.03,S+F,2.6),ne(Li(Ft[me]||Ft[0]),.09,f)}function K1(h){let p=Et%8,f=(Et>>3)%8,b=f%4;p===0&&f===0&&Wt++;let S=zd(),T=Lt,R=1-.7*$t,N=Ee===5&&Cn>=2?L0:1;Ot!==N&&p===0&&(Ot=N,me=-1);let H=Ee===4&&Sn>.55,W=Ee===5&&S.m===4&&S.halt,$=Ee===0||Ee===2?0:H||W?1:b,Q=Ft[$];if(p===0&&$!==me&&Ye($,h),p===0){let z=Ee<4?.45:Ee===4?.4+.22*Sn:S.m===4?.34+(ht?.32:.22)*S.e:.12;Math.abs(z-Ue)>.03&&(Ue=z,ms(S.m===5?.5:1.1))}if(Ee===0)p===0&&ne(41,.04,h);else if(Ee===1)p===0&&(ne(Q,.07+.1*T,h),j(Q+12,.023+.016*Dt,h,F*7,.3),j(Q+19,.011+.01*Dt,h,F*7,.4)),T>.12&&mt(Q+(p%2?12:0),.02+.035*T,h);else if(Ee===2){let z=x(X.ring[0],X.zuend,ii);p%2===0&&ne(p%4?36:41,.06+.2*z,h),mt(41+(p%2?12:0),.03+.05*z,h),p===0&&j(60,.04+.03*z,h,F*7,.2)}else if(Ee===3){let z=.86+.035*Ge;p===0?ne(Q,(.14+.1*T)*z,h):p===4&&ne(Q,(.06+.06*T)*z,h),mt(Q+[0,12,7,12][p%4],(.028+.04*T)*z,h),p===0&&(j(Q+12,.02*z,h,F*7.5,.25,3.6),ts(b,h,F*2,(.056+.03*T)*z,f===0||Ge>=3,ht&&Ge>=6,Dr))}else if(Ee===4){let z=Sn,Ce=ht?1.08+.32*z:1;p===0||p===4||z>.5&&(p===3||p===6)?ne(Q,((p===0?.2:.12)+.14*z)*Ce,h):z>.72&&ne(36,(.05+.5*(z-.72))*Ce,h),z>.84&&ne(36,(.04+.45*(z-.72))*Ce,h+F/2),mt(Q+(p%2?12:0),(.045+.05*z)*Ce,h),z>.3&&(Bn(.012+.035*z,h),Bn(.008+.025*z,h+F/2)),ht&&z>.4&&mt(Q+12+[0,7,12,7][p%4],(.018+.04*z)*Ce,h+F/2);let et=Math.min(3,Math.floor(z*4));if(et!==Re||p===0&&h-Ie>F*3.5){let Vt=et!==Re,cn=F*(Vt&&p?5:7.5),Di=[67,72,74,76][et];Re=et,Ie=h,j(Di,(.06+.04*z)*Ce,h,cn,.1),ht&&(j(Di-12,(.04+.03*z)*Ce,h,cn,.1,4.4),et>=1&&j(48,.04*Ce,h,cn,.12,4.6),Vt&&ne(36,.3*Ce,h)),et===3&&(j(72,.042*Ce,h,cn,.12),j(67,.042*Ce,h,cn,.12),j(60,.036*Ce,h,cn,.12),ht&&j(79,.03*Ce,h,cn,.12))}}else if(S.m===4){let z=S.e,Ce=Wt===1&&vt&&f<4,et=f<4,Vt=(.3+.7*T)*R*(ht?.82+.78*z:.72+.62*z),cn=[.42,0,0,z>.5?.22:.14,.28,0,.2,z>.7?.24:.1][p];W?(ne(36,(p===0?.22:.06+.34*(z-.5))*Vt,h),(z>.93||ht)&&ne(36,(.04+.3*(z-.5))*Vt,h+F/2)):cn&&ne(Q,cn*1.1*Vt,h),p===0&&!W&&(Ce||z>.7||ht)&&ne(Q-12,.17*Vt,h),mt(Q+[0,12,7,12][p%4],(.03+.05*z)*Vt,h),z>(ht?.5:.62)&&mt(Q+12+[0,7,12,7][p%4],(.016+.03*z)*Vt,h+F/2),z>.6&&(p%2&&Bn((.01+.03*z)*Vt,h),z>.85&&Bn((.008+.02*z)*Vt,h+F/2)),p===0&&(j(Q+12,(.026+.02*z)*Vt,h,F*7.5,.2,4.5),ht&&j(Q+19,(.014+.014*z)*Vt,h,F*7.5,.25,4.2),W?([60,64,67].forEach(Di=>j(Di,(.045+.035*z)*Vt,h,F*7.5,.1)),j(76,(.03+.03*z)*Vt,h,F*7.5,.1),ht&&j(79,(.024+.02*z)*Vt,h,F*7.5,.1)):ts(b,h,F*2,(.05+.042*z)*Vt,et||Ce,!et||Ce||ht&&z>.5,et?Dr:Lo))}else{let z=x(0,8*F,h-ua),Ce=(.62+.38*T)*R*(.4+.6*z);I0($,f,p,(ht?.078:.068)*Ce,h),p===0&&(j(Q+12,.021*Ce,h,F*7.6,.4,3.2),j(Q+24,.011*Ce,h,F*7.6,.5,3.2))}Ee!==4&&(Re=-1),Et++}function $1(h,p,f){let b=F*2;if(h==="ring")Xn.klang.slice(0,6).forEach((S,T)=>ds(S,.034,f+.03+T*.09,3)),Xn.klang.slice(0,6).forEach((S,T)=>j(S,(.05-.004*T)*.7,f+.02+T*.06,b*4,.35,3.8)),ne(41,.26,f+.02);else if(h==="muendung")Ge=Math.max(Ge,Math.min(8,p+1)),Y1(p,f);else if(h==="zuenden2")Ot=1,qn(f),fn(f),Ge=0,Ee=3,Et=0,Wt=0,sn=f+.03,Lt=Math.max(Lt,.7),Ne=f+4*b,ne(29,.28,f+.02);else if(h==="bruch"){let S=f+(ht?4:2)*b;if(Ot=1,qn(f),fn(f),Ee=5,Cn=0,Et=0,Wt=0,vt=!0,sn=S,Lt=Math.max(Lt,ht?.85:.8),Ne=S+8*b,Re=-1,Rn=0,he||L.gain.setTargetAtTime(Ii(),f,.015),Ye(0,f),!ht)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>j(T[0],T[1],f+.015,b*2.3,.045,T[2])),ne(41,.3,f+.015),ne(41,.15,f+b),mt(41,.07,f+b),ne(48,.2,f+1.5*b),mt(48,.08,f+1.5*b),ne(48,.25,f+1.75*b),mt(53,.09,f+1.75*b),Ds(.035,f+.9*b,1.05*b);else{Ue=.66,ms(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>j(R[0],R[1],f+.015,b*1.8,.045,R[2])),ne(41,.34,f+.015),ne(29,.22,f+.015),Ms(f,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let N=f+R[1]*b;j(R[0],R[3],N,R[2]*b*.95,.04,4.6),j(R[0]-12,R[3]*.6,N,R[2]*b*.95,.05,4.6),ne(R[0]===60?36:41,.2+.06*R[1],N),mt(R[0]-24,.07,N)}),j(53,.04,f+2*b,b*.95,.05,5),j(41,.04,f+2*b,b*.95,.05,5.5);let T=f+3*b;Ye(1,T),j(72,.09,T,b*.98,.04,4.4),j(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(R=>j(R,.04,T,b*.98,.05,5));for(let R=0;R<4;R++)ne(36,.14+.07*R,T+R*F/2),mt(36+(R%2?12:0),.06+.012*R,T+R*F/2);Ds(.04,T+.05,b*.9)}}else h==="werk"&&(qn(f),fn(f),Cn=p+1,Ot=p?L0:1,Et=0,Wt=0,vt=!1,sn=f+2*b,Ne=0,ua=f,Ue=.12,ms(.45),Ye(0,f),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>j(S[0],S[1]*(ht?1.12:1),f+.012,b*2.6,.04,S[2])),ne(41,.42,f+.012),ne(29,.22,f+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>Ht(Yt(S[0])/Ot,S[1],.015,4.5)),Ms(f,.06))}let qi=ve?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Dr.concat(Lo)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][qt-1]:null;function ns(h,p,f){let b=qi.pc[h],S=[];for(let T=p;T<=f;T++)b.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function D0(h,p,f,b){let S=qi.pc[h];return ns(h,p,f).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,b)}function Ss(h,p,f,b,S){if(We.length>80){let Vt=d?d.currentTime:0;We=We.filter(cn=>cn.bis>Vt)}if(!He||pe||!(p>0))return;p*=1.5;let T=mn(f),R=Yt(h),N=S||.25,H=Math.max(.4,b||2),W=d.createGain();W.gain.setValueAtTime(1e-4,T),W.gain.linearRampToValueAtTime(p,T+N),W.gain.setTargetAtTime(1e-4,T+H,.4);let $=d.createBiquadFilter();$.type="lowpass",$.frequency.value=Math.min(2800,R*5),$.Q.value=.3;let Q=d.createBiquadFilter();Q.type="peaking",Q.frequency.value=780,Q.Q.value=1.4,Q.gain.value=7;let z=d.createBiquadFilter();z.type="peaking",z.frequency.value=1180,z.Q.value=1.8,z.gain.value=5,$.connect(Q),Q.connect(z),z.connect(W),(c?[-7,7]:[-10,0,10]).forEach(function(Vt){let cn=d.createOscillator(),Di=d.createGain();cn.type="sawtooth",cn.frequency.value=R,cn.detune.value=Vt,Di.gain.value=c?.5:.36,cn.connect(Di),Di.connect($),cn.start(T),cn.stop(T+H+1.8)});let Ce=d.createGain();W.connect(Ce),We.push({g:Ce,von:T,bis:T+H+1.8});let et=d.createGain();et.gain.value=.45,Ce.connect(et),et.connect(L),Ce.connect(q)}function Xi(h,p){if(!He||pe||!(h>0))return;h*=1.5;let f=mn(p),b=d.createOscillator(),S=d.createGain();b.type="sine",b.frequency.value=Yt(qi?qi.tr:29),S.gain.setValueAtTime(1e-4,f),S.gain.exponentialRampToValueAtTime(h,f+.006),S.gain.exponentialRampToValueAtTime(1e-4,f+.95);let T=d.createGain();T.gain.value=.3,b.connect(S),S.connect(L),S.connect(T),T.connect(q),b.start(f),b.stop(f+1);let R=d.createBufferSource(),N=d.createBiquadFilter(),H=d.createGain();R.buffer=gi,N.type="lowpass",N.frequency.value=520,N.Q.value=.6,H.gain.setValueAtTime(h*.9,f),H.gain.exponentialRampToValueAtTime(1e-4,f+.28),R.connect(N),N.connect(H),H.connect(L),H.connect(T),R.start(f),Wi(S,f,f+1),Wi(H,f,f+.3)}function ps(h,p,f,b){if(!He||pe||!(h>0))return;let S=mn(p),T=f||2.6,R=d.createBufferSource(),N=d.createBiquadFilter(),H=d.createBiquadFilter(),W=d.createGain();R.buffer=Kn,R.loop=!0,N.type="highpass",N.frequency.value=3e3,H.type="lowpass",H.frequency.value=8e3,W.gain.setValueAtTime(1e-4,S),b?(W.gain.exponentialRampToValueAtTime(h,S+b),W.gain.exponentialRampToValueAtTime(1e-4,S+b+.08)):(W.gain.exponentialRampToValueAtTime(h,S+.012),W.gain.exponentialRampToValueAtTime(1e-4,S+T)),R.connect(N),N.connect(H),H.connect(W),W.connect(L),W.connect(q),R.start(S),R.stop(S+(b?b+.2:T+.1)),Wi(W,S,S+(b||T))}function Ur(h,p,f,b){if(!He||pe||!(p>0))return;p*=2;let S=mn(f),T=Yt(h),R=d.createGain(),N=d.createBiquadFilter();R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(p,S+.006),R.gain.exponentialRampToValueAtTime(p*.25,S+.11),R.gain.exponentialRampToValueAtTime(1e-4,S+F*.9),N.type="lowpass",N.Q.value=2,N.frequency.value=Math.min(3e3,500+2400*(b||.3)),N.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function($){let Q=d.createOscillator(),z=d.createGain();Q.type=$[0],Q.frequency.value=T,Q.detune.value=$[1],z.gain.value=$[2],Q.connect(z),z.connect(N),Q.start(S),Q.stop(S+F+.1)});let H=d.createGain();H.gain.value=.5,R.connect(H),H.connect(L);let W=d.createGain();W.gain.value=.5,R.connect(W),W.connect(q),Wi(R,S,S+F)}function U0(h,p,f){let b=d.createBufferSource(),S=d.createBiquadFilter(),T=d.createGain();b.buffer=Kn,b.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(f,p),T.gain.exponentialRampToValueAtTime(1e-4,p+.06),b.connect(S),S.connect(T),T.connect(L),T.connect(q),b.start(h),b.stop(p+.15)}function J1(h,p){let f=sn;for(;f-F>p+.14;)f-=F;for(;f<p+.14;)f+=F;if(f<Oe+2*F&&(f=Oe+2*F),f>p+6*F)return;Oe=f;let b=Math.max(0,Et+Math.round((f-sn)/F)),S=Ee===3?(b>>3)%4:me>=0&&me<4?me:0,T=ns(S,55,86),R=T[Math.min(T.length-1,h)],N=Ft[S],H=qi.stil;U0(p,f,.028+.004*h),ne(Li(N),.1+.01*h,f),H!=="weite"&&Xi(.08+.012*h,f),Ss(R,.05+.004*h,f,F*6,.03),Ss(R-12,.024,f,F*6,.05),j(R,.03+.003*h,f,F*3,.05,3),H==="trailer"&&j(Li(N)+12,.05,f,F*2.5,.03,3.4),H==="puls"&&(Ur(R,.05,f,.6),Ur(R-12,.035,f+F,.4)),Ms(f,.012+.002*h)}function ha(h,p,f,b,S,T){let R=qi.stil;if(R==="trailer")mt(b+12+mu[p],S*Fd[p],h),T&&mt(b+12+mu[p],S*.5,h+F/2);else if(R==="puls"){let N=ns(f,57,76),H=.25+Math.min(.45,S*8);Ur(N[[0,1,2,1,3,2,1,2][p]%N.length],S*(p%4===0?1.25:1),h,H),T&&Ur(N[[2,3,1,3,4,3,2,0][p]%N.length],S*.7,h+F/2,H)}else R==="weite"?(mt(b+[12,19,24,19][p%4],S*.9,h),T&&p%2===0&&mt(b+24,S*.4,h+F/2)):(mt(b+[0,12,7,12][p%4],S,h),T&&mt(b+12+[0,7,12,7][p%4],S*.55,h+F/2))}function F0(h,p,f,b,S){let T=F*2;qi.mel[h%8].forEach(function(R){let N=p+R[1]*T,H=R[2]*T*.95,W=R[0]+qi.okt;j(W,f,N,H,.06,qi.hf),b&&j(W-12,f*b,N,H,.06,4.2),S&&j(W+12,f*S,N,H,.08,3),qi.stil==="puls"&&S&&Ur(R[0],f*.5,N,.5)})}function Q1(h,p,f,b,S,T){let R=.8+.03*Ge,N=Li(S);if(p===0?ne(N,(.12+.08*T)*R,h):p===4&&Ge>=2&&ne(N,(.05+.05*T)*R,h),Ge>=4&&p===0&&Xi(.08*R,h),Ge>=6&&p===4&&Xi(.05*R,h),ha(h,p,b,S,(.012+.0035*Ge+.014*T)*R,Ge>=5),Ge>=6&&p%2&&Bn(.008+.002*Ge,h),p===0){let H=ns(b,55,86),W=Math.min(Ge,c?3:6);for(let $=Math.max(0,Ge-W);$<Ge;$++)Ss(H[Math.min(H.length-1,$)],.012+.0015*Ge,h,F*7.6,.2);j(S+12,.018*R,h,F*7.5,.25,3.4),F0(f,h,(.042+.022*T)*R,Ge>=7?.4:0,0)}}function j1(h,p,f){let b=qi.dom,S=Ft[b],T=Li(S),R=1+.7*f,N=qi.stil;if((p%2===0||f>.35)&&ne(T,((p===0?.16:p%2?.05:.09)+.14*f)*R,h),f>.62&&ne(T,(.03+.3*(f-.62))*R,h+F/2),f>.86&&(ne(T,(.03+.3*(f-.62))*R,h+F/4),ne(T,(.03+.3*(f-.62))*R,h+3*F/4)),(p===0||f>.3&&p===4||f>.7&&p%2===0)&&Xi((.1+.14*f)*R,h),mt(S+(p%2?12:0),(.03+.05*f)*R,h),f>.3&&mt(S+12+[0,7,12,7][p%4],(.014+.035*f)*R,h+F/2),N==="puls"){let W=ns(b,57,76);Ur(W[p%W.length],(.02+.04*f)*R,h,.3+.6*f),f>.4&&Ur(W[(p+2)%W.length],(.015+.03*f)*R,h+F/2,.3+.6*f)}f>.25&&(Bn((.008+.03*f)*R,h),f>.55&&Bn((.006+.022*f)*R,h+F/2));let H=Math.min(3,Math.floor(f*4));if(H!==Re||p===0&&h-Ie>F*3.5){let W=H!==Re,$=F*(W&&p?5:7.5),Q=qi.steig[H];Re=H,Ie=h,j(Q,(.055+.04*f)*R,h,$,.08,3.6),j(Q-12,(.035+.03*f)*R,h,$,.08,4),W&&(ne(T,.22*R,h),Xi(.16*R,h))}p===0&&(ns(b,55,84).slice(0,c?3:6).forEach((W,$)=>Ss(W,(.014+.03*f)*(1-.06*$),h,F*7.8,.15)),j(S,(.03+.03*f)*R,h,F*7.6,.1,4.2),f>.5&&ps(.008+.045*(f-.5),h,0,F*7.9))}function ex(h,p,f,b,S,T){let R=Ft[b],N=Li(R),H=qi.stil,W=(.6+.4*Lt)*(1.05+.6*S)*(T?1.2:1),$=H==="puls"?[1,0,.75,0,1,0,.75,0]:H==="trailer"?[1,0,0,.6,0,0,.8,0]:H==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];$[p]&&Xi(.16*$[p]*W,h),H==="trailer"&&S>.7&&p===7&&(Xi(.07*W,h),Xi(.1*W,h+F/2));let Q=[.32,0,0,.12,.22,0,.16,.1][p];H==="puls"?p%4===2&&ne(N,.12*W,h):Q&&ne(N,Q*W,h),p===0&&N-12>=28&&ne(N-12,(T?.2:.12)*W,h),ha(h,p,b,R,(.03+.03*S)*W,!0),(H==="puls"||S>.6)&&p%2&&Bn((.01+.02*S)*W,h),p===0&&(ns(b,55,84).slice(0,c?3:6).forEach((z,Ce)=>Ss(z,(.018+.022*S)*W*(1-.06*Ce),h,F*7.8,.12)),j(R,(.035+.02*S)*W,h,F*7.6,.1,4.4),j(R+7,(.02+.012*S)*W,h,F*7.6,.12,4),H==="trailer"&&f%2===0&&j(N,.05*W,h,F*3,.03,3.2),F0(f,h,(.055+.035*S)*W,.55,S>.55||T?.3:0),f%4===0&&ps((T&&f===0?.045:.02)*W,h,2.4)),p===6&&f%4===3&&ps(.012+.02*S,h,0,F*1.9)}function tx(h,p,f,b,S){let T=x(0,8*F,h-ua),R=(.62+.38*Lt)*(1-.7*$t)*(.4+.6*T),N=kd[f%4][p];if(N>=0){let H=ns(b,74,92);Ht(Yt(H[N%H.length])/Ot,.055*R,Math.max(0,h-d.currentTime),2.6,We)}p===0&&(j(S+12,.018*R,h,F*7.6,.4,3.2),ns(b,60,72).slice(0,3).forEach(H=>Ss(H,.011*R,h,F*7.6,.5))),qi.stil==="puls"&&p%2===0&&Ur(ns(b,57,70)[(p>>1)%3],.012*R,h,.2)}function nx(){let h=ii;if(h<X.werk1[0]-.01?Cn=0:h>X.werk2[1]+.012?Cn=2:h>X.werk1[1]+.012?Cn=h<X.werk2[0]-.01?1:Math.max(1,Cn):Cn=Math.min(1,Cn),Ee<4)return{m:Ee,e:0,bau:-1};if(Ee===4)return{m:3,e:Sn,bau:Sn};if(Cn===0){let p=v((h-be)/(Bd-be),0,1);return{m:4,e:.6+.4*Math.min(1,p/.7),bau:p>.7?(p-.7)/.3:-1}}if(Cn===1&&h>X.werk1[2]){let p=v((h-X.werk1[2])/(Od-X.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,p/.45),bau:p>.45?(p-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let Vd=-1;function ix(h){let p=nx();Et%8===0&&p.m===6&&Vd===5&&(Et=0,Wt=0,Xi(.2,h),ne(Li(Ft[0]),.2,h),ps(.03,h,2.4)),Vd=p.m;let f=Et%8,b=(Et>>3)%8,S=b%4,T=Lt;f===0&&b===0&&Wt++,Ot!==1&&f===0&&(Ot=1,me=-1);let R=Ee===0||Ee===2?0:p.bau>=0?qi.dom:S,N=Ft[R];if(f===0){let H=Ee<3?.4:Ee===3?.3:p.m===3?.3+.25*p.e:p.m===4||p.m===6?.3+.2*p.e:.1;Math.abs(H-Ue)>.03&&(Ue=H,ms(p.m===5?.5:1.1))}if(f===0&&R!==me&&Ye(R,h),Ee===0)f===0&&ne(Li(Ft[0]),.04,h);else if(Ee===1)f===0&&(ne(Li(N),.06+.08*T,h),j(N+12,.02+.014*Dt,h,F*7,.3,3.2),Ss(N+24,.008+.01*Dt,h,F*7.6,.5)),T>.12&&f%2===0&&mt(N+12,.015+.025*T,h);else if(Ee===2){let H=x(X.ring[0],X.zuend,ii),W=Ft[qi.dom];f%2===0&&ne(Li(f%4?W:N),.06+.18*H,h),mt(N+(f%2?12:0),.025+.045*H,h),f===0&&(j(N+19,.035+.03*H,h,F*7,.2,3.2),Ss(N+24,.012+.015*H,h,F*7.6,.4))}else Ee===3?Q1(h,f,b,R,N,T):p.bau>=0?j1(h,f,p.bau):p.m===4||p.m===6?ex(h,f,b,R,p.e,Wt===1&&vt&&b<4):tx(h,f,b,R,N);p.bau<0&&(Re=-1),Et++}function sx(h,p,f){let b=F*2,S=qi.stil,T=Ft[0],R=Li(T),N=R-12>=28?R-12:R;if(h==="ring")ns(0,T+12,T+36).slice(0,6).forEach((H,W)=>{j(H,.032-.003*W,f+.02+W*.07,b*3.5,.3,3.4),Ss(H+12,.022,f+.05+W*.09,b*3.5,.4)}),ne(R,.24,f+.02),Ms(f+.02,.02);else if(h==="muendung")Ge=Math.max(Ge,Math.min(8,p+1)),J1(Math.min(7,p),f);else if(h==="zuenden2")Ot=1,qn(f),fn(f),Ge=0,Ee=3,Et=0,Wt=0,sn=f+.03,Lt=Math.max(Lt,.7),Ne=f+4*b,ne(N,.28,f+.02),Xi(.16,f+.02);else if(h==="bruch"){let H=S==="puls"?1:S==="trailer"?2:4,W=f+H*b,$=f+.015;if(Ot=1,qn(f),fn(f),Ee=5,Cn=0,Et=0,Wt=0,vt=!0,sn=W,Lt=Math.max(Lt,.85),Ne=W+8*b,Re=-1,Rn=0,he||L.gain.setTargetAtTime(Ii(),f,.015),Ye(0,f),Ue=.6,ms(.25),D0(0,N,T+40,c?7:10).forEach((Q,z)=>j(Q,z<2?.042:.03,$,b*Math.max(1.6,H*.95),.04,Q<50?5:4)),ns(0,T+12,T+40).slice(0,c?4:7).forEach(Q=>Ss(Q,.03,$,b*Math.max(1.5,H*.95),.04)),Xi(.5,$),ne(R,.36,$),N!==R&&ne(N,.24,$),ps(.07,$,3.4),Ms(f,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(z){let Ce=f+z[1]*b;j(z[0],z[3],Ce,z[2]*b*.95,.04,4.6),j(z[0]-12,z[3]*.6,Ce,z[2]*b*.95,.05,4.6),ne(z[0]===60?36:41,.2+.06*z[1],Ce),Xi(.12+.04*z[1],Ce)});let Q=f+3*b;Ye(1,Q),j(72,.09,Q,b*.98,.04,4.4),j(60,.05,Q,b*.98,.05,4.6),[36,48,55,64].forEach(z=>j(z,.04,Q,b*.98,.05,5)),ns(1,55,79).forEach(z=>Ss(z,.022,Q,b*.98,.06));for(let z=0;z<4;z++)ne(36,.14+.07*z,Q+z*F/2),mt(36+(z%2?12:0),.06+.012*z,Q+z*F/2);ps(.05,Q+.02,0,b*.95)}else if(S==="trailer"){[R,R+7,R+12].forEach(Q=>j(Q,.06,$,b*1.9,.05,3));for(let Q=0;Q<4;Q++)Xi(.1+.05*Q,f+b+Q*F/2),ne(R,.1+.05*Q,f+b+Q*F/2);ps(.05,f+b,0,b*.97)}else if(S==="puls")ns(0,57,76).slice(0,2).forEach((Q,z)=>Ur(Q,.05,f+b/2+z*F/2,.7)),Xi(.14,f+b/2),ps(.035,f+.1,0,b*.85);else{for(let Q=0;Q<18;Q++)ne(R,.05+.016*Q,f+b+Q*F/3);j(T+12,.05,f+b,b*3,.3,4),j(T+19,.04,f+b,b*3,.3,4),ps(.06,f+b,0,b*2.97)}}else if(h==="werk"){qn(f),fn(f),Cn=p+1,Ot=1,Et=0,Wt=0,vt=!1,sn=f+2*b,Ne=0,ua=f,Ue=.12,ms(.45),Re=-1,Vd=5,Ye(0,f);let H=f+.012;D0(0,T,T+40,c?7:10).forEach(W=>j(W,.03,H,b*2.6,.04,W<50?5:3.8)),ns(0,T+12,T+36).slice(0,c?3:5).forEach(W=>Ss(W,.022,H,b*2.2,.04)),Xi(.42,H),ne(R,.36,H),N!==R&&ne(N,.2,H),ps(.05,H,3),ns(0,76,92).slice(0,4).forEach((W,$)=>Ht(Yt(W)/Ot,[.08,.066,.056,.045][$],.015,4.5)),Ms(f,.06)}}let ws=1,Hl=0,sr=null,Gd=0,vu=null,xu=null,Wd=0,qd=0,N0=0,Us=0,fa=0,Ha=-1,Va=0,rx=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],B0=.585,ax=2,O0=.5,_u=.65;function Xd(h,p,f){let b=rx[h],S=[];for(let T=p;T<=f;T++)b.indexOf(T%12)>=0&&S.push(T);return S}function ox(){let h=d.createBufferSource(),p=d.createBiquadFilter(),f=d.createBiquadFilter(),b=d.createGain();sr=d.createGain(),sr.gain.value=0,h.buffer=Kn,h.loop=!0,p.type="lowpass",p.frequency.value=260,p.Q.value=.8,f.type="lowpass",f.frequency.value=420,h.connect(p),p.connect(f),f.connect(sr);let S=d.createBiquadFilter(),T=d.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,h.connect(S),S.connect(T),T.connect(sr),b.gain.value=.3,sr.connect(L),sr.connect(b),b.connect(q),h.start();let R=N=>{let H=d.createGain(),W=d.createBiquadFilter(),$=d.createGain();return H.gain.value=0,W.type="lowpass",W.frequency.value=420,W.Q.value=.4,W.connect(H),N.forEach((Q,z)=>(c?[0]:[-6,6]).forEach(Ce=>{let et=d.createOscillator(),Vt=d.createGain();et.type="sawtooth",et.frequency.value=Q,et.detune.value=Ce,Vt.gain.value=[.5,.42,.3][z]*(c?1.6:1),et.connect(Vt),Vt.connect(W),et.start()})),$.gain.value=.5,H.connect($),$.connect(L),H.connect(q),H.tp=W,H};vu=R([73.42,110,146.83]),xu=R([65.41,98,130.81])}function lx(h,p,f){f>.03?Hl=0:Hl+=h;let b=Hl<.7||p<Ne?1:0;ws+=(b-ws)*(1-Math.exp(-h*(b>ws?14:2.2))),!b&&ws<.02&&(ws=0);let S=ii;S<X.werk1[0]-.01?Cn=0:S>X.werk2[1]+.012?Cn=2:S>X.werk1[1]+.012?Cn=S<X.werk2[0]-.01?1:Math.max(1,Cn):Cn=Math.min(1,Cn);let T=0;if(Us=0,fa=0,Ee===3?T=Ge>=6?.1*(Ge-5):0:Ee===4?T=.3+.7*Sn:Ee===5&&(Cn===0?(fa=v((S-B0)/(Bd-B0),0,1),fa>0&&(Us=1)):Cn===1?S<=X.werk1[2]?Us=2:(Us=1,fa=v((S-X.werk1[2])/(Od-X.werk1[2]),0,1)):Us=2,Us===1&&(T=.8*fa)),N0=T,!sr&&Kn&&ox(),sr){let N=Math.pow(T,1.4)*ws;Math.abs(N-Gd)>.006&&(Gd=N,sr.gain.setTargetAtTime(ax*N*(M>=3?.35:1),p,.1));let H=M>=3?0:1,W=Ee===4?Math.pow(v((Sn-.15)/.85,0,1),1.2)*ws*H:0,$=Us===1?Math.pow(fa,1.3)*ws*H:0;Math.abs(W-Wd)>.006&&(Wd=W,vu.gain.setTargetAtTime(O0*W,p,.09),vu.tp.frequency.setTargetAtTime(420+830*W,p,.09)),Math.abs($-qd)>.006&&(qd=$,xu.gain.setTargetAtTime(O0*.85*$,p,.09),xu.tp.frequency.setTargetAtTime(420+700*$,p,.09))}let R=Us===2?.5:.4+.6*ws;Math.abs(R-Ue)>.04&&(Ue=R,ms(.8))}function cx(h,p,f){let b=F/2;sn<f-.5&&Lr(f);let S=sn+Math.round((f+p-sn)/b)*b;for(;S<f+.004;)S+=b;S<Oe+F&&(S=Oe+F),Oe=S,Ge=Math.max(Ge,Math.min(8,h+1));let T=Math.max(0,Et+Math.round((S-sn)/F)),R=Ee===3?(T>>3)%4:me>=0&&me<4?me:0,N=Xd(R,55,86),H=N[Math.min(N.length-1,h)],W=Ft[R];return S-f>.07&&U0(f,S,.02+.003*h),ne(Li(W),.1+.01*h,S),Xi(.08+.012*h,S),Ss(H,.05+.004*h,S,F*6,.03),Ss(H-12,.024,S,F*6,.05),j(H,.03+.003*h,S,F*3,.05,3),Ms(S,.012+.002*h),S-f}function ux(h){let p=Et%8,f=(Et>>3)%4;p===0&&f===0&&Wt++;let b=h<Ne?1:ws;if(Ee===5&&Us){hx(h,p,b),Et++;return}Ha=-1,Va=0;let S=Sn,T=Ee===0||Ee===2||Ee===4&&S>.2,R=T?0:f,N=Ft[R],H=Lt,W=1-.7*$t;if(b<.03){Ee!==4&&(Re=-1),Et++;return}if(p===0&&R!==me&&Ye(R,h),Ee===0)p===0&&ne(38,.04*b,h);else if(Ee===1)p===0&&(ne(N,(.07+.1*H)*b,h),j(N+12,(.023+.016*Dt)*b,h,F*7,.3)),H>.12&&mt(N+(p%2?12:0),(.02+.035*H)*b,h);else if(Ee===2){let $=x(X.ring[0],X.zuend,ii);p%2===0&&ne(p%4?45:38,(.06+.2*$)*b,h),mt(38+(p%2?12:0),(.03+.05*$)*b,h),p===0&&j(57,(.04+.03*$)*b,h,F*7,.2)}else if(Ee===3)p===0?ne(N,(.16+.1*H)*b,h):p===4?ne(N,(.07+.06*H)*b,h):(Ge>=6&&p===6||Ge>=7&&p===3||Ge>=8&&(p===2||p===7))&&ne(N,(.045+.012*(Ge-5)+.04*H)*b,h),mt(N+(p%2?12:0),(.03+.04*H)*b,h),p===0&&Ge>=3&&j(N+12,(.01+.002*Ge)*b,h,F*7.5,.3),p===0&&Ge>=[1,3,5,7][f]&&ts(f,h,F*2,(.05+.03*H+.004*Ge)*b,Ge>=7);else if(Ee===4){let $=(.9+.7*S)*b;p===0||p===4||S>.15&&(p===3||p===6)?ne(N,((p===0?.2:.12)+.14*S)*$,h):S>.3&&ne(38,_u*(.05+.3*(S-.3))*$,h),S>.55&&ne(38,_u*(.04+.4*(S-.55))*$,h+F/2),mt(N+(p%2?12:0),(.045+.05*S)*$,h),S>.45&&mt(N+12+(p%2?0:7),(.012+.03*S)*$,h+F/2),M>=3&&(k0(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*b,h),M===5&&S>.45&&Fr(50,(.03+.3*(S-.45))*b,h+F/2)),S>.3&&(Bn((.008+.02*S)*b,h),Bn((.005+.015*S)*b,h+F/2));let Q=Math.min(3,Math.floor(S*4));if(Q!==Re||p===0&&h-Ie>F*3.5){let z=Q!==Re;Re=Q,Ie=h,j([69,72,74,76][Q],(.06+.04*S)*$,h,F*(z&&p?5:7.5),.1),j([57,60,62,64][Q],(.03+.025*S)*$,h,F*(z&&p?5:7.5),.1,4),Q===3&&(j(64,.05*$,h,F*7.5,.12),j(57,.05*$,h,F*7.5,.12))}}else if(M>=3)mx(h,p,f,b);else{let $=(.25+.75*H)*W*b,Q=[.4,0,0,.16,.28,0,.2,0][p],z=Wt===1&&vt;Q&&($t<.6||p===0)&&ne(N,Q*$,h),z&&p===0&&ne(N-12,.19*$,h),$t<.6&&mt(N+(p%2?12:0),(.03+.05*H)*W*b,h),p===0&&(Wt%2===1&&$t<.5?ts(f,h,F*2,(.05+.05*H)*W*b,!0,z):j(N+24,(.035+.02*H)*W*b,h,F*7.5,.25)),Wt%2===0&&(p===2||p===5)&&$t<.6&&Ht(bn[4+Et*3%6],.03*$,Math.max(0,h-d.currentTime),2)}Ee!==4&&(Re=-1),Et++}function hx(h,p,f){let b=Et>>3,S=Lt;if(Us===1){if(Va=0,f<.03)return;let Q=fa;f*=.85+.75*Q,Ha<0&&(fn(h),Ye(3,h)),p%4===0?ne(36,((p===0?.15:.09)+.13*Q)*f,h):(p%2===0?Q>.15:Q>.4)&&ne(36,_u*(.035+.15*Q)*f,h),Q>.55&&ne(36,_u*(.035+.4*(Q-.55))*f,h+F/2),mt(36+(p%2?12:0),(.035+.05*Q)*f,h),Q>.35&&mt(48+(p%2?0:7),(.012+.03*Q)*f,h+F/2),M>=3&&(k0(Q>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(Q,1.2))*f,h),M===5&&Q>.45&&Fr(50,(.03+.25*(Q-.45))*f,h+F/2));let z=Cn?[67,69,70,72]:[62,64,65,67],Ce=Math.min(3,Math.floor(Q*4));if(Ce!==Ha||p===0&&h-Ie>F*3.5){let et=Ce!==Ha,Vt=F*(et&&p?5:7.5);Ha=Ce,Ie=h,j(z[Ce],(.05+.035*Q)*f,h,Vt,.1),j(z[Ce]-12,(.03+.02*Q)*f,h,Vt,.1,4),j(48,(.03+.02*Q)*f,h,Vt,.15,4)}return}Ha=-1,p===0&&(ws<.5&&h>=Ne?Va++:Va=0);let T=Math.max(f,1-x(8,16,Va)),R=x(0,8*F,h-ua),N=1.35*(.7+.3*S)*(1-.6*$t)*(.45+.55*R)*T;if(N<.02)return;let H=[2,3,0,1][b%4],W=Ft[H],$=(b>>2)%4;if(p===0&&(H!==me&&Ye(H,h),j(W+12,.02*N,h,F*7.6,.4,3.2),j(W+19,.011*N,h,F*7.6,.5,3),b%2===0&&ne(Li(W),.045*N,h)),$%2===0){let Q=kd[(b+$)%4][p];if(Q>=0){let z=Xd(H,74,92);Ht(Yt(z[Q%z.length])/Ot,.05*N,Math.max(0,h-d.currentTime),2.6,We)}}else p===0&&($===1?Dr:Lo)[b%4].forEach(Q=>Ht(Yt(Q[0]+12)/Ot,.055*N,Math.max(0,h+Q[1]*F*2-d.currentTime),3,We))}function fx(h,p,f){if((h==="bruch"||h==="werk")&&(sr&&([sr,vu,xu].forEach(R=>{R.gain.cancelScheduledValues(f),R.gain.setTargetAtTime(0,f,.025)}),Gd=Wd=qd=0),Ha=-1,Hl=0),h==="muendung")return Ge=Math.max(Ge,Math.min(8,p+1)),!0;if(h==="bruch"&&M>=3){let R=F*2,N=f+2*R,H=f+.015,W=M===4;if(qn(f),fn(f),Ee=5,Et=0,Wt=0,vt=!0,sn=N,Lt=Math.max(Lt,.8),Ne=N+8*R,Re=-1,Rn=0,he||L.gain.setTargetAtTime(Ii(),f,.015),Ye(W?2:0,f),(W?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach(($,Q)=>j($,.052-.003*Q,H,R*1.3,.03,3.6)),ne(W?41:38,.34,H),Xi(.4,H),ps(.05,H,3),M===3)[62,64,65,67,69,70,72,74].forEach(($,Q)=>mt($,.045+.006*Q,f+R+Q*F/4)),ne(45,.2,f+1.5*R),ne(45,.25,f+1.75*R);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach($=>{j($[0],.06,f+$[1]*R,F*.9,.03,3.4),Fr(48,.12+.05*$[1],f+$[1]*R)});else for(let $=0;$<8;$++)Fr($<4?43:50,.07+.025*$,f+R+$*F/4);return Ds(.03,f+.9*R,1.05*R),!0}if(h!=="werk")return!1;let b=F*2,S=f+.012,T=p?.95:.87;return qn(f),fn(f),Cn=p+1,Us=2,Et=0,Wt=0,vt=!1,sn=f+2*b,Lt=Math.max(Lt,.6),Ne=f+6*b,ua=f,Va=0,Ye(2,f),Ue=.5,ms(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(p?[[77,.04,3]]:[]).forEach(R=>j(R[0],R[1]*T,S,b*(M>=3?1.5:2.6),.04,R[2])),ne(41,.4*T,S),M<3&&ne(29,.22*T,S),Xi(.4*T,S),M>=3&&ps(.04*T,S,2.6),[77,81,84,89].forEach((R,N)=>Ht(Yt(R)/Ot,[.085,.07,.06,.045][N]*T,.015,4.5)),Ms(f,.055),!0}function Fr(h,p,f){if(!He||pe||!(p>0))return;p*=1.4;let b=mn(f),S=Yt(h),T=d.createOscillator(),R=d.createGain();T.type="sine",T.frequency.value=S,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(p,b+.004),R.gain.exponentialRampToValueAtTime(1e-4,b+.42);let N=d.createGain();N.gain.value=.35,T.connect(R),R.connect(L),R.connect(N),N.connect(q),T.start(b),T.stop(b+.45);let H=d.createBufferSource(),W=d.createBiquadFilter(),$=d.createGain();H.buffer=gi,W.type="bandpass",W.frequency.value=Math.min(1400,S*4),W.Q.value=.8,$.gain.setValueAtTime(p*.8,b),$.gain.exponentialRampToValueAtTime(1e-4,b+.12),H.connect(W),W.connect($),$.connect(L),$.connect(N),H.start(b),Wi(R,b,b+.45),Wi($,b,b+.15)}function Do(h,p,f){if(!He||pe||!(p>0))return;p*=3;let b=mn(f),S=Yt(h),T=d.createGain(),R=d.createBiquadFilter(),N=d.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(p,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,S*9),R.Q.value=.7,N.type="highpass",N.frequency.value=140,R.connect(N),N.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function($){let Q=d.createOscillator(),z=d.createGain();Q.type="sawtooth",Q.frequency.value=$[0],Q.detune.value=$[2],z.gain.value=$[1],Q.connect(z),z.connect(R),Q.start(b),Q.stop(b+.22)});let H=d.createGain();H.gain.value=.6,T.connect(H),H.connect(L);let W=d.createGain();W.gain.value=.5,T.connect(W),W.connect(q),Wi(T,b,b+.22)}function z0(h,p,f){h.forEach((b,S)=>j(b,p*(1-.08*S),f,F*.9,.02,3.4))}function k0(h,p,f){p>.002&&h.forEach(b=>{Do(b,p,f),Do(b,p*.85,f+F/2)})}let dx=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],px={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function mx(h,p,f,b){let S=Lt,T=1.25*(1-.7*$t),R=1.4*(.4+.6*S)*T*b,N=Wt===1&&vt,H=N?1.2:1;if(R<.02)return;let W=M===4?[2,3,0,1][f]:f,$=Ft[W],Q=Li($),z=Xd(W,$+12,$+26);if(p===0&&W!==me&&Ye(W,h),M===3){let Ce=[$+12,$+12,$+24,$+12,$+19,$+12,$+24,$+19];$t<.7&&(Do(Ce[2*p%8],(.03+.03*S)*T*b*(p%4===0?1.3:1),h),Do(Ce[(2*p+1)%8],(.022+.024*S)*T*b,h+F/2)),(p===0||p===3||p===6)&&Fr(p===0?Q+7:Q+12,(p===0?.2:.13)*R*H,h),p===0?ne(Q,.28*R*H,h):p===4&&ne(Q,.12*R,h),Wt%2===1&&$t<.5?p===0&&ts(f,h,F*2,(.05+.045*S)*T*b*H,!0):((p===0||p===3)&&$t<.6&&z0(z.slice(0,3),(.04+.03*S)*R,h),p===0&&j($+24,(.03+.02*S)*T*b,h,F*7.5,.25)),f===3&&p===4&&$t<.6&&ps(.012+.02*S,h,0,F*3.9)}else if(M===4){if($t<.7&&(mt($+12+(p%2?12:0),(.028+.03*S)*T*b,h),Do($+24+(p%2?7:0),(.014+.022*S)*T*b,h+F/2)),p===0?ne(Q,.26*R*H,h):p===4?ne(Q,.14*R,h):(p===2||p===6)&&Fr(43,.07*R,h),f%2===1&&p>=6&&$t<.6&&(Fr(p===6?43:47,.12*R,h),Fr(p===6?45:50,.14*R,h+F/2)),p===0&&f===0&&ps((N?.035:.02)*R,h,2.4),p===0){let Ce=Wt%2?Dr:Lo,et=(.05+.04*S)*T*b*H;Ce[f].forEach(Vt=>{let cn=h+Vt[1]*F*2,Di=Vt[2]*F*2*.95;j(Vt[0],et,cn,Di,.05,3.4),j(Vt[0]+12,et*.3,cn,Di,.07,2.6),Wt%2&&Ht(Yt(Vt[0]+12)/Ot,et*.4,Math.max(0,cn-d.currentTime),2,We)}),j($+19,(.016+.01*S)*T*b,h,F*7.5,.3,3)}}else{let Ce=dx[f];[Ce[2*p],Ce[2*p+1]].forEach((et,Vt)=>{let cn=px[et];cn&&($t<.6||et==="X")&&Fr(cn[0],cn[1]*R*H,h+Vt*F/2)}),p===0&&ne(Q,.2*R*H,h),$t<.7&&(mt($+12+(p%2?7:0),(.03+.03*S)*T*b,h),Do($+24,(.014+.02*S)*T*b,h+F/2)),Wt%2===1&&$t<.5?p===0&&ts(f,h,F*2,(.05+.04*S)*T*b*H,!0):$t<.6&&f%2===0&&p<2&&z0([$+(p?31:24),$+(p?24:19)],(.05+.03*S)*R,h),p===0&&f===0&&Wt%2===1&&ps(.025*R,h,2.4)}}function gx(h,p,f){if(ve){sx(h,p,f);return}if(Tt){$1(h,p,f);return}if(je){Z1(h,p,f);return}if(it){W1(h,p,f);return}if(l==="t"){z1(h,p,f);return}if(l==="u"){H1(h,p,f);return}if(!(E&&fx(h,p,f))){if(h==="ring"?(j(45,.05,0,3.2,.3),j(52,.04,0,3.2,.3),ne(45,.22)):h==="muendung"&&(Ge=Math.max(Ge,Math.min(8,p+1))),h==="werk"&&l==="r"&&(ne(38,.45),ne(26,.25),p===0?(Ye(3),[48,55,64].forEach(b=>j(b,.06,0,3,.1))):(Ye(0),[50,57,62].forEach(b=>j(b,.06,0,3,.1))),Kt=me,ei=1,Gi=f),l==="r"){if(h==="zuenden2")Ge=0,Ye(0),ne(38,.45),ne(26,.28),ts(0,f+.06,.3,.085,!0),Gi=f;else if(h==="muendung"){let b=p%4;Ye(b),ne(Ft[b],p>=4?.3:.16),ts(b,f+.03,.27,p>=4?.08:.06,p>=4),Gi=f,ei=0}else if(h==="bruch"){Ee=5,ei=0,Kt=0,_n=0;let b=.7,S=4*b,T=f+.3;Hn=T+4*S+2.5;for(let N=0;N<4;N++){let H=T+N*S;Ye(N,H),ts(N,H,b,.1,!0),ne(Ft[N],.42,H),ne(Ft[N],.2,H+2*b),ne(Ft[N],.14,H+3.5*b);for(let W=0;W<8;W++)mt(Ft[N]+(W%2?12:0),.05,H+W*b/2)}let R=T+4*S;Ye(0,R),j(74,.11,R,3.2),j(62,.08,R,3.2),ne(38,.5,R),ne(26,.3,R),Ht(Yt(86),.06,R-d.currentTime,4)}}else if(h==="zuenden2")qn(f),Ge=0,Ee=3,Et=0,sn=f+.03,ne(26,.28),ts(0,f+.04,F*2,.08,!0);else if(h==="muendung"){let b=Math.max(f,sn);for(;b-F>f+.01;)b-=F;b-Oe>F*.9&&(Oe=b,ne(Ft[me],.14,b),mt(Ft[me]+12,.07,b))}else if(h==="bruch"){let b=F*2,S=f+2*b;qn(f),Ee=5,Et=0,Wt=0,vt=!0,sn=S,Lt=Math.max(Lt,.8),Ne=S+8*b,Re=-1,fn(f),Rn=0,he||L.gain.setTargetAtTime(Ii(),f,.015),Ye(0,f),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>j(T[0],T[1],f+.015,b*2.3,.045,T[2])),ne(38,.3,f+.015),ne(38,.15,f+b),mt(38,.07,f+b),ne(45,.2,f+1.5*b),mt(45,.08,f+1.5*b),ne(45,.25,f+1.75*b),mt(50,.09,f+1.75*b),Ds(.035,f+.9*b,1.05*b)}else if(h==="werk"){let b=F*2,S=Ft[me]||38,T=0;for(let R=sn-F;R>f+.012;R-=F)T++;qn(f),fn(f);for(let R=1;R<=T;R++)(Et-R)%32===0&&Wt--;Et=Math.max(0,Et-T),sn=f+.012,fi=sn,vt=!1,Lt=Math.max(Lt,.6),Ne=f+4*b,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(R=>j(R[0],R[1],f+.012,b*2.1,.04,R[2])),ne(S,.4,f+.012),ne(S-12,.2,f+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((R,N)=>Ht(Yt(R[0]),R[1],.015+N*.012,4.2));{let R=d.createBufferSource(),N=d.createBiquadFilter(),H=d.createGain();R.buffer=Si(1.3,1.8),N.type="highpass",N.frequency.value=2600,N.Q.value=.5,H.gain.setValueAtTime(1e-4,f),H.gain.exponentialRampToValueAtTime(.055,f+.03),H.gain.exponentialRampToValueAtTime(1e-4,f+1.2),R.connect(N),N.connect(H),H.connect(L),H.connect(q),R.start(f)}}}}function ms(h){if(!d)return;let p=d.currentTime,f=M>=3?1-.5*v(ut/.5,0,1):1,b=[.17*f,.13*f,.1*ut,.085*ut,.07*ut];le.forEach((S,T)=>{S.g.gain.setTargetAtTime(b[T]*Ue,p,h||1.4)}),G.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(ut,1.4),p,1)}function H0(){if(pe||!d&&!gr())return!1;if(d.state==="suspended"&&d.resume(),!He){He=!0,L.gain.setTargetAtTime(Ii(),d.currentTime,.9),ms();try{sessionStorage.setItem("lw-ton","an")}catch{}}return vi&&!ji&&(ji=setInterval(function(){He&&!pe&&!he&&!document.hidden&&d.state==="running"&&wi>=0&&Lr(d.currentTime)},90)),!0}return{start:H0,laeuft:()=>He&&!pe,aus:()=>pe,voraus:()=>d&&vi?+(sn-d.currentTime).toFixed(3):null,schalte(){pe=!pe;try{sessionStorage.setItem("lw-ton",pe?"aus":"an")}catch{}return pe?(d&&L.gain.setTargetAtTime(0,d.currentTime,.15),He=!1):H0(),!pe},takt(h,p,f,b,S){if(!He||pe)return;let T=d.currentTime;Math.abs((S||0)-ot)>.02&&(ot=S||0,he||L.gain.setTargetAtTime(Ii(),T,2.2));let R=(je?.55:Tt||ve?.62:1)*(b?(.35+.65*x(be+.005,.62,p))*(1-.72*x(.84,.97,p))*((it||Tt||ve)&&Cn?.5:1):it&&p>=X.ring[0]?.2+.12*x(X.linie,be,p):0);Math.abs(R-ut)>.02&&(ut=R,ms());let N=Math.min(1,Math.abs(f)*9);ae.gain.setTargetAtTime(N*.16,T,.12),ue.frequency.setTargetAtTime(350+N*1500,T,.2),hi&&D1(h,p,f,b,T,N);{let H=p>=X.eng[0]&&p<X.zuend?Math.floor((p-X.eng[0])/(X.zuend-X.eng[0])*6):-1;H>Yn&&H>=0&&f>0&&(Ht(oi[H],.03+.006*H,0,1.3),hi&&ne(H%2?jn+7:jn,.1+.035*H)),Yn=H}if(Mt+=h,!hi&&Mt>13&&(Mt=0,me=(me+1)%pn.length,le.forEach((H,W)=>H.os.forEach($=>$.frequency.setTargetAtTime(pn[me][W],T,1.3)))),an-=h*(1+N*2)*(E?.35+.65*ws:1),an<=0){an=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*ot);let H=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((it||Tt||ve)&&p>=X.ring[0])&&!(E&&Us===2)&&Ht(bn[H]*(me===1&&!hi?.943874:1),(b?.05:.035)*(1-.5*ot)*(E?.6+.4*ws:1),0,3)}},ereignis(h,p){if(!He||pe)return;let f=d.currentTime;if(hi&&gx(h,p,f),h==="bruch"){let b=d.createOscillator(),S=d.createGain();b.type="sine",b.frequency.setValueAtTime(96,f),b.frequency.exponentialRampToValueAtTime(30,f+1.5);let T=it||ve?.36:vi?M>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,f),S.gain.exponentialRampToValueAtTime(1e-4,f+2),b.connect(S),S.connect(L),b.start(f),b.stop(f+2.1);let R=d.createBufferSource(),N=d.createBiquadFilter(),H=d.createGain();R.buffer=Si(1.6,1.5),N.type="lowpass",N.frequency.setValueAtTime(8e3,f),N.frequency.exponentialRampToValueAtTime(160,f+1.4),H.gain.value=.4*T,R.connect(N),N.connect(H),H.connect(L),H.connect(q),R.start(f),(ft==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:ft==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((W,$)=>Ht(W,(it?.07:.11)*(T<1?.7:1),.03+$*.07,4.5)),ut=.5,ms()}else if(h==="werk"&&!vi){let b=d.createOscillator(),S=d.createGain();b.type="sine",b.frequency.setValueAtTime(110,f),b.frequency.exponentialRampToValueAtTime(41,f+1.2),S.gain.setValueAtTime(.55,f),S.gain.exponentialRampToValueAtTime(1e-4,f+1.6),b.connect(S),S.connect(L),b.start(f),b.stop(f+1.7);let T=d.createBufferSource(),R=d.createBiquadFilter(),N=d.createGain();T.buffer=Si(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,f),R.frequency.exponentialRampToValueAtTime(5200,f+.5),N.gain.value=.16,T.connect(R),R.connect(N),N.connect(L),N.connect(q),T.start(f),(l==="s"?p?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:p?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((H,W)=>Ht(H,.1-W*.012,.04+W*.09,4.2))}else if(h==="ring"){ft==="w"?(Ht(1318.51,.075,0,3.6),Ht(2637.02,.03,.02,3),Ht(1760,.035,.09,3.2)):(Ht(1174.66,.075,0,3.6),Ht(2349.32,.04,.02,3),Ht(1760,.035,.09,3.2));let b=d.createBufferSource(),S=d.createBiquadFilter(),T=d.createGain();b.buffer=Si(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,f),T.gain.exponentialRampToValueAtTime(.04,f+.12),T.gain.exponentialRampToValueAtTime(1e-4,f+1),b.connect(S),S.connect(T),T.connect(L),T.connect(q),b.start(f)}else if(h==="enger")Ht(ft==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=d.createOscillator(),S=d.createOscillator(),T=d.createGain();b.type="sine",S.type="sine",b.frequency.value=ft==="v"?98:ft==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=b.frequency.value*2;let R=d.createGain();R.gain.value=.3,S.connect(R),R.connect(T),T.gain.setValueAtTime(1e-4,f),T.gain.exponentialRampToValueAtTime(.4,f+.02),T.gain.exponentialRampToValueAtTime(1e-4,f+1.4),b.connect(T),T.connect(L),T.connect(q),b.start(f),S.start(f),b.stop(f+1.5),S.stop(f+1.5);let N=d.createBufferSource(),H=d.createBiquadFilter(),W=d.createGain();N.buffer=Si(.7,3),H.type="lowpass",H.frequency.value=1500,H.Q.value=.5,W.gain.value=.13,N.connect(H),H.connect(W),W.connect(L),W.connect(q),N.start(f),(ft==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach(($,Q)=>Ht($[0],$[1],.02+Q*.045,4.2))}else if(h==="muendung"&&!je&&!Tt&&!ve&&!E){let b=bn[2+p%8];Ht(b,.05,0,3.4),Ht(b*1.5,.018,.06,2.6);let S=d.createOscillator(),T=d.createGain();S.type="sine",S.frequency.value=b/4,T.gain.setValueAtTime(1e-4,f),T.gain.exponentialRampToValueAtTime(.07,f+.12),T.gain.exponentialRampToValueAtTime(1e-4,f+1.6),S.connect(T),T.connect(L),S.start(f),S.stop(f+1.7)}else if(h==="zuenden")Ht(1174.66,.11,0,3.6),Ht(2349.32,.035,.015,2.2),Ht(1760,.045,.11,3.2);else if(h==="welle")Ht(bn[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")Ht(bn[4+p%9],.016,0,.8);else if(h==="funke")Ht(1174.66,.09,0,3),Ht(1760,.06,.12,3.4);else if(h==="feld")Ht(1174.66,.045,0,2.6),Ht(1760,.03,.12,2.8);else if(h==="bahn")Ht(bn[2+p%7],.04,0,2.2);else if(h==="idee")Dt=v(p,0,1);else if(h==="wunsch"){let b=xi[Math.min(xi.length-1,Math.floor(Dt*xi.length))];Zt(b,.13),Ht(b*1.5,.04,.07,2.2)}},ducke(h){he=h,d&&He&&L.gain.setTargetAtTime(Ii(),d.currentTime,h?vi?.7:.25:.8)},pegel(){if(!V)return 0;let h=new Float32Array(V.fftSize);V.getFloatTimeDomainData(h);let p=0;for(let f=0;f<h.length;f++)p+=h[f]*h[f];return Math.sqrt(p/h.length)},muendung(h,p){return E&&He&&!pe&&d?cx(h,p,d.currentTime):null},s2(){return E?{wach:+ws.toFixed(2),mod:Us,bau:+fa.toFixed(2),spann:+N0.toFixed(2),zu:Ge,teil:Ee,nachWerk:Cn,steh:+Hl.toFixed(1),ruhTakte:Va}:null},zustand(){return d?d.state:"keiner"},messer(){return V},leiser(){return ot},stille(h){Math.abs(h-Ls)<.01||(Ls=h,d&&He&&!he&&L.gain.setTargetAtTime(Ii(),d.currentTime,.6))},stilleWert(){return Ls}}})(r);function Tr(l){let M=l.length,E=[];for(let d=0;d<M;d++){let L=l[Math.max(0,d-1)],G=l[Math.min(M-1,d+1)],q=(G[1]-L[1])/(G[0]-L[0]);if(d>0&&d<M-1){let V=(l[d][1]-L[1])/(l[d][0]-L[0]),le=(G[1]-l[d][1])/(G[0]-l[d][0]);q=V*le<=0?0:Math.sign(V)*Math.min(Math.abs(q),3*Math.abs(V),3*Math.abs(le))}E.push(q)}return function(d){let L=0;for(;L<M-2&&d>l[L+1][0];)L++;let G=l[L],q=l[L+1],V=q[0]-G[0],le=v((d-G[0])/V,0,1),ae=le*le,ue=ae*le;return(2*ue-3*ae+1)*G[1]+(ue-2*ae+le)*V*E[L]+(-2*ue+3*ae)*q[1]+(ue-ae)*V*E[L+1]}}let Zv=1.35,Tm=.25,Xf=[5,5],Zf=null,bl=null,Am=null,Rm=null,Cm=null,Pm=null,Im=null,Lm=null,Dm=null,bo=45,Yv=112;function Kv(){let l=ye.aspect,M=Math.tan(bo*Math.PI/360),E=l<.8;Xf=gt.map(me=>Math.max(me.b/((E?.94:.7)*2*M*l),me.h/(.62*2*M)));let[d,L,G]=gt,q=Xf,V=bt,le=It,ae=X,ue=E?1.25:1;bl=Tr([[0,Xe],[ae.auftakt,Xe+.1],[ae.ideen[0],Rt],[.106,Rt+(st-Rt)*.205],[.13,Rt+(st-Rt)*.494],[.152,Rt+(st-Rt)*.759],[ae.ideen[1],st],[ae.zuend,U],[ae.schuss,U+C],[ae.loesungen,U+C+.55],[ae.linie,lt(oe-1)+.35],[.32,-2.3],[.347,-1.15],[ae.eintritt,at-.05],[ae.bruch,0],[.378,3.4],[.392,5.2],[ae.faecher,7.6],[ae.lenken[0],Ut],[ae.lenken[1],xt],[ae.bahnen,xt+2.2],[.62,d.oben_s-2.8],[ae.werk1[0],d.oben_s],[ae.werk1[1],d.unten_s+.4],[ae.werk1[2],d.unten_s+1.3],[ae.andere,d.unten_s+4.8],[.762,L.oben_s-3.85],[ae.werk2[0],L.oben_s],[ae.werk2[1],L.unten_s+.4],[ae.werk2[2],L.unten_s+1.3],[zt,L.unten_s+5],[.915,le-2.5],[ae.schluss,le],[.945,le+1.5],[1,le+3]]);let pe=E?.74:1,He=[[0,.05,4.4],[ae.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[ae.ideen[1],.03,6.4],[.1815,-.02,5.95],[ae.zuend,-.06,5],[ae.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(me=>[me[0],bl(me[0])-me[1]*2*me[2]*pe*M,me[2]*pe]),he=me=>[me,bl(me)-Zv];Zf=Tr(He.map(me=>[me[0],me[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],he(.408),he(ae.faecher),he(ae.lenken[0]),he(ae.lenken[1]),he(ae.bahnen),he(.62),[.638,d.s-2.9],[ae.werk1[1],d.s-.12],[ae.werk1[2],d.s+.45],he(ae.andere),he(.762),[.779,L.s-3],[ae.werk2[1],L.s-.12],[ae.werk2[2],L.s+.45],he(zt),[.915,le-3.2],[.935,le-.1],[1,le]]));let ot=E?(6*xn+1.6)/(2*M*l):Math.max(v(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),ut=6.2;Yv=E?0:112,Am=Tr(He.map(me=>[me[1],me[2]]).concat([[-3.3,6.3*pe],[-1.6,(E?5.3:6)*ue],[-.4,(E?5.35:5.45)*ue],[1.5,5.6*ue],[4.2,ot*.94],[6.5,ot],[d.s-6.2,ot],[d.s-1.6,q[0]],[d.s+.8,q[0]],[d.s+5.5,ot],[L.s-6.5,ot],[L.s-1.6,q[1]],[L.s+.8,q[1]],[L.s+5.5,ot],[G.s-6.5,ot],[G.s-1.6,q[2]],[G.s+.8,q[2]],[V-2,ut],[V,ut]])),Rm=Tr([[Xe-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[V,0]]),Cm=Tr([[Xe-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[d.s-5.5,.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,.5],[L.s-5.5,.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,.5],[G.s-5.5,.5],[G.s-1.2,0],[G.s+.8,0],[G.s+4.5,.5],[V-6,.5],[V-1,0],[V,0]]),Pm=Tr([[Xe-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[d.s-5.5,1.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,1.5],[L.s-5.5,1.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,1.5],[G.s-5.5,1.5],[G.s-1.2,0],[G.s+.8,0],[G.s+4.5,1.5],[V-6,1.5],[V-1,0],[V,0]]),cu=C0(),Im=Tr([[Xe-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,pt],[V,pt]]),Lm=Tr([[Xe-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,pt],[V,pt]]),Dm=Tr([[Xe-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[d.s-4,.42],[d.s-1.2,.24],[d.s+.8,.24],[d.s+5,.42],[L.s-4,.42],[L.s-1.2,.24],[L.s+.8,.24],[L.s+5,.42],[G.s-4,.42],[G.s-1.2,.24],[G.s+.8,.24],[G.s+5,.42],[V-3,.4],[V-.5,.17],[V,.17]]),Tm=.04*2*4.5*pe*M*l,xe.uRadK.value=E?.85:1,$i(E),u1()}let Ji=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let M=l.hasAttribute("data-lw-st3"),E=l.getAttribute(M?"data-lw-st3":"data-lw-st").split(",");return{el:l,k3:M,von:+E[0],bis:+E[1],vonP:+E[0],bisP:+E[1],ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(d=>({el:d,ab:+d.getAttribute("data-lw-ab"),abP:+d.getAttribute("data-lw-ab")})),bleibt:l.querySelector(".lw-bleibt")}}),Um=Ji.find(l=>l.ort==="anfrage"),Vc=Um?Um.vonP:.935;function Fm(l){let M=Ji.length?Ji[0].ort:"";return Ji.forEach(E=>{E.ort&&l>=E.von-.004&&(M=E.ort)}),M}c&&Ji.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let Nm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Gc=e.querySelector(".lw-weg"),So=0;function Bm(){return So||(So=Math.max(1,(Gc?Gc.offsetHeight:i.scrollHeight)-innerHeight)),So}window.addEventListener("resize",function(){So=0}),window.addEventListener("load",function(){So=0});let Sl=1,$v=0;function Jv(){if(Sl>Ji.length||$v++%3)return;let l=Sl>1?Ji[Sl-1]:null,M=Ji[Sl]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",c&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),Sl++}let Om=-9,zm=-9,km=0;function Qv(l,M){let E=innerHeight;Math.abs(l-Om)<1e-6&&Math.abs(M-zm)<.004&&E===km||(Om=l,zm=M,km=E,Ji.forEach((d,L)=>{let G=d.dv||(d.dv=1/Tl(d.von)),q=d.db||(d.db=1/Tl(d.bis)),V=d.von<=0?1:x(d.von-.004*G,d.von+.012*G,l),le=d.bis>=kt-1e-6?1:1-x(d.bis-.012*q,d.bis+.004*q,l),ae=Math.min(V,le);if(ae<=0&&d.sicht===0&&!(d.bleibt&&l>d.bis&&l<d.bis+.06))return;let ue=ae;if(d.bleibt){let He=1-x(d.bis+.03*q,d.bis+.044*q,l),he=Math.min(V,He);ue=Math.max(ae,he);let ot=ue>.001?ae/ue:0;d.el.style.setProperty("--lw-rest",ot.toFixed(3)),d.el.style.setProperty("--lw-glanz",v((he-ae)*1.4,0,1).toFixed(3))}if(d.sicht=ue,d.el.style.opacity=ue.toFixed(3),c){let He=ue>.001;He!==d.daV&&(d.daV=He,d.el.style.visibility=He?"":"hidden")}let pe=L===0?-x(0,X.auftakt*1.12,l)*.12*E:(le-V)*.07*E+((d.von+d.bis)/2-l)*60;d.el.style.transform="translate3d("+(d.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+pe.toFixed(1)+"px,0)",d.el.classList.toggle("lw-da",ae>.6),d.spaet.forEach(He=>{He.el.style.opacity=(x(He.ab,He.ab+.014/(d.k3?1:Tl(He.abP)),l)*(d.bleibt&&ue>.001?ae/ue:1)).toFixed(3)})}),Nm.forEach(d=>{let L=+d.getAttribute("data-lw-sprung");d.setAttribute("aria-current",Math.abs(l-L)<.06?"true":"false")}))}function Wc(l,M){window.scrollTo({top:id(l)*Bm(),behavior:M?"auto":"smooth"})}Ji.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||Wc(M===0?0:(l.von+l.bis)/2,!0)})}),Nm.forEach(l=>{l.addEventListener("click",function(){Wc(+l.getAttribute("data-lw-sprung"))})});let Hm=document.querySelector("#menue [data-kontakt]");Hm&&Hm.addEventListener("click",function(l){l.preventDefault(),Wc(kt)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=Fm(Math.max(0,En));M==="loesungen"&&!/\/lichtwerk\/([o-z]{1,2}\d?\/)?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let wl=e.querySelector(".lw-weiter"),Yf=wl?wl.querySelector("span"):null,Vm=performance.now(),Kf=!1,$f=0,Jb=e.querySelector(".lw-start"),fr=null;function Ar(){let l=en.laeuft();i.classList.toggle("lw-ton-an",l),fr&&(fr.setAttribute("aria-pressed",l?"true":"false"),fr.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),fr.title=l?"Musik aus":"Musik an")}function qc(){i.classList.add("lw-gewaehlt"),$f=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(fr=document.createElement("button"),fr.type="button",fr.className="rund lw-ton",fr.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(fr,l.firstChild),fr.addEventListener("click",function(){en.laeuft()||en.aus()?en.schalte():en.start(),Ar(),qc()}));let M=e.querySelector("[data-lw-los]"),E=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){en.aus()?en.schalte():en.start(),Ar(),qc(),en.ereignis("funke"),xe.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),E&&E.addEventListener("click",function(){en.aus()||en.schalte(),Ar(),qc()});let d="";try{d=sessionStorage.getItem("lw-ton")||""}catch{}if(d&&i.classList.add("lw-gewaehlt"),d==="an"){en.start();let q=function(){en.start(),Ar(),window.removeEventListener("pointerdown",q,!0),window.removeEventListener("keydown",q,!0)};window.addEventListener("pointerdown",q,!0),window.addEventListener("keydown",q,!0)}let L=["pointerdown","pointerup","touchend","keydown","click"],G=function(){if(en.aus())return;let q=en.laeuft();en.start(),Ar(),!q&&en.laeuft()&&qc(),en.zustand()==="running"&&L.forEach(V=>window.removeEventListener(V,G,!0))};L.forEach(q=>window.addEventListener(q,G,!0)),Ar()})();let Jf=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Ci=e.querySelector(".lw-live"),Qf=Ci?Ci.querySelector("iframe"):null,jv=Ci?Ci.querySelector("[data-lw-live-name]"):null,e1=Ci?Ci.querySelector("[data-lw-live-neu]"):null,Ps=!1;function Gm(l){let M=gt[l],E=Jf[l];if(!Ci||Ps)return;let d=E.getBoundingClientRect();Ci.style.setProperty("--x",d.left+"px"),Ci.style.setProperty("--y",d.top+"px"),Ci.style.setProperty("--w",d.width+"px"),Ci.style.setProperty("--h",d.height+"px"),jv.textContent=M.name,e1.href=M.url.split("?")[0],Qf.title="Website "+M.name,Qf.src=M.url,Ci.hidden=!1,Ci.offsetWidth,Ci.classList.add("lw-auf"),i.classList.add("lw-fest"),Ps=!0,en.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let L=Ci.querySelector("[data-lw-live-zu]");L&&L.focus()}function Xc(l){if(Ps){if(Ps=!1,Ci.classList.remove("lw-auf"),i.classList.remove("lw-fest"),en.ducke(!1),setTimeout(function(){Ps||(Ci.hidden=!0,Qf.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}Ed.getDelta(),$f=performance.now()+7e3}}if(Jf.forEach((l,M)=>{l.addEventListener("click",function(){en.start(),Ar(),Gm(M)})}),Ci){let l=Ci.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){Xc(!1)})}window.addEventListener("popstate",function(){Xc(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Ps&&Xc(!1)});let ea=e.querySelector("form"),wo=0,t1=0;function n1(){if(!ea)return;let l=E=>{let d=ea.querySelector('[name="'+E+'"]');return d&&d.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>wo&&en.ereignis("feld"),wo=M,ea.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}ea&&(ea.addEventListener("input",function(){xe.uPuls.value=Math.min(1,xe.uPuls.value+.5),en.ereignis("tipp",t1++),n1()}),ea.addEventListener("focusin",function(){xe.uPuls.value=Math.max(xe.uPuls.value,.6),en.start(),Ar()}));let jf=!1,ta=0,Gs=0,Zc=0,ed=0,Yc=0,En=-1,Wm=0,bi=0,na=0,ia=0,Rr=0,sa=0,ra=!1,js=null,qm=0,Na=0,aa=0,El=0;window.addEventListener("wheel",function(l){!Ps&&l.deltaX&&(aa=v(aa+l.deltaX*.0018,-1,1)),!Ps&&En>.985&&l.deltaY&&(dr=v(dr+l.deltaY*.0011,0,1))},{passive:!0});let dr=0,Kc=null;window.addEventListener("touchstart",function(l){Kc=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(Kc===null||!l.touches[0]||En<.985)return;let M=l.touches[0].clientY;dr=v(dr+(Kc-M)*.0025,0,1),Kc=M},{passive:!0}),document.addEventListener("keydown",function(l){En<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?dr=v(dr+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(dr=v(dr-.15,0,1)))}),document.addEventListener("keydown",function(l){Ps||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?aa=v(aa-.55,-1,1):l.key==="ArrowRight"&&(aa=v(aa+.55,-1,1)))});let Xm=1960,Zm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],i1=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Ym=l=>M=>{let E=0;for(;E<l.length-2&&M>l[E+1][0];)E++;let d=l[E],L=l[E+1];return d[1]+(L[1]-d[1])*x(d[0],L[0],M)},Km=[[.546,0],[.556,.75],[.616,.75],[.626,0]],td=Ym((l=>{let M=l.findIndex(E=>E[0]>=Km[0][0]);return l.slice(0,M).concat(Km,l.slice(M)).map(E=>a&&(E[0]===.736||E[0]===.766)?[E[0],.9]:E)})(c?i1:Zm)),Ws={r:Xm/1400},er=4e3,qs=new Float64Array(er+1);{let l=1/er,M=L=>{let G=0,q=L(0);for(let V=1;V<=er;V++){let le=L(V*l);G+=(q+le)*l/2,q=le}return G};Ws.f=1+(Ws.r-1)/M(Ym(Zm));let E=0,d=td(0);for(let L=1;L<=er;L++){let G=td(L*l);E+=(d+G)*l/2,d=G,qs[L]=E}qe=zt-Ln+(Ws.f-1)*(qs[Math.round(zt*er)]-qs[Math.round(Ln*er)]),kt=1+qe;{Ws.r=1+(Ws.f-1)*E;let L=(Ws.r+qe)*1400-Xm;if(Gc&&L>.5){let G=document.createElement("div");G.style.height=L.toFixed(1)+"vh",Gc.appendChild(G),So=0}}for(let L=0;L<=er;L++)qs[L]=L*l+(Ws.f-1)*qs[L]}function Tl(l){return 1+(Ws.f-1)*td(l)}function $c(l){let M=v(l,0,1)*er,E=Math.min(er-1,Math.floor(M));return qs[E]+(qs[E+1]-qs[E])*(M-E)}function nd(l){l=v(l,0,Ws.r);let M=0,E=er;for(;E-M>1;){let d=M+E>>1;qs[d]<=l?M=d:E=d}return v((M+(l-qs[M])/Math.max(1e-12,qs[E]-qs[M]))/er,0,1)}on=$c(Ln);function id(l){return l=v(l,0,kt),v(($c(Mn(l))+(l>zt?Math.min(l-zt,qe):0))/(Ws.r+qe),0,1)}function s1(l){let M=v(l,0,1)*(Ws.r+qe),E=$c(zt);return M<=E?nd(M):M<=E+qe?zt+(M-E):nd(M-qe)+qe}function $m(l){return id(nn(l))}let r1=l=>nd(on+v(l,0,1)*qe);Ji.forEach(l=>{let M=l.k3?(E=>zt+$c(E)-on):nn;l.von=M(l.vonP),l.bis=M(l.bisP),l.dv=l.k3?1:1/Tl(l.vonP),l.db=l.k3?1:1/Tl(l.bisP),l.spaet.forEach(E=>{E.ab=M(E.abP)})});function Jc(){ta=js!==null?js:s1(v((window.scrollY||i.scrollTop)/Bm(),0,1)),Yc=Mn(ta)}window.addEventListener("scroll",function(){Jc(),Vm=performance.now(),(window.scrollY||0)>30&&(Kf=!0,Yc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Cr=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,E=l.clientY/innerHeight*2-1;if(qm+=Math.hypot(M-na,E-ia),na=M,ia=E,ra=!0,jf=l.pointerType==="mouse",Cr&&l.pointerType==="mouse"){Cr.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",Cr.classList.add("lw-an");let d=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Cr.classList.toggle("lw-tauchen",!!(d&&d.hasAttribute("data-lw-tauch"))),Cr.classList.toggle("lw-klick",!!(d&&!d.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){ra=!1,Cr&&Cr.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(ra=!1)});let Qc=new Mc,jb=g(),tr=g(),Jm=new Zs,Eo=g();function a1(l,M,E){return Qc.setFromCamera({x:l,y:-M},ye),ye.getWorldDirection(tr),Jm.setFromNormalAndCoplanarPoint(tr,Eo),Qc.ray.intersectPlane(Jm,E)}window.addEventListener("pointerdown",function(l){if(Ps)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let E=a1(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,g());E&&(xe.uWelle1.value.set(E.x,E.y,E.z,xe.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!en.aus()&&(en.start(),Ar()),en.ereignis("welle"))});let Qm=e.querySelector(".lw-buehne"),_s={w:0,h:0,pr:0,sch:0};function sd(){let l=Qm.clientWidth||innerWidth,M=Qm.clientHeight||innerHeight,E=l/M,d=Bi.getPixelRatio(),L=M;c&&_s.w===l&&_s.pr===d&&_s.sch===de&&Math.abs(M-_s.h)<_s.h*.22&&(L=_s.h),(_s.w!==l||_s.h!==L||_s.pr!==d||_s.sch!==de)&&(_s.w=l,_s.h=L,_s.pr=d,_s.sch=de,Bi.setSize(l,L,!1),Fa.setPixelRatio(d),Fa.setSize(l,L),zf.setSize(Math.max(2,Math.round(l*d*(c?.5:.75))),Math.max(2,Math.round(L*d*(c?.5:.75))))),Ua.uniforms.uAufl.value.set(l*d,L*d),ye.aspect=E,bo=E>=1.25?45:v(2*Math.atan(Math.tan(27*Math.PI/180)/E)*180/Math.PI,45,92),ye.fov=bo,ye.updateProjectionMatrix();let G=L*d;xe.uSeit.value=E,xe.uTanH.value=Math.tan(bo*Math.PI/360),xe.uBildPx.value=G,xe.leereGroesse.value=G*.012,xe.staubGroesse.value=G*.014,xe.ideenGroesse.value=G*.028,xe.flussGroesse.value=G*.01,Kv(),En=-1,To.forEach(q=>{q.breit=0})}let jm=e.querySelector(".lw-schilder"),To=[],Al=g();function jc(l,M){let E=document.createElement("span");E.className="lw-schild"+(M?" "+M:""),E.innerHTML=l,jm&&jm.appendChild(E);let d={el:E,ort:g(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(L,G,q){let V=v(L||0,0,1),le=1;if(d.k=1,V>.004){Al.copy(d.ort).applyMatrix4(ye.matrixWorldInverse);let ae=-Al.z;if(ae<.3)V=0;else{V*=x(d.nah*.5,d.nah,ae)*(1-x(d.fern*.7,d.fern,ae)),le=d.fest?1:v(5.5/ae,d.kMin||.55,d.kMax||1.3),d.zug&&(le*=1-.3*d.zug),d.k=le,Al.applyMatrix4(ye.projectionMatrix),d.breit||(d.breit=Math.max(E.offsetWidth,d.platz?d.platz.offsetWidth:0)||1);let ue=d.breit*le/2;d.x=d.randX?d.randX>0?innerWidth-16-ue:16+ue:v((Al.x*.5+.5)*innerWidth+(G||0)+d.seite*(ue+d.luft),ue+10,innerWidth-ue-10),d.y=(-Al.y*.5+.5)*innerHeight+(q||0)+d.hoch,V*=x(c?112:64,c?150:104,d.y)}}if(V<=.004){d.da&&(d.da=!1,E.style.opacity="0",E.style.visibility="hidden");return}d.da||(d.da=!0,E.style.visibility="visible"),E.style.opacity=V.toFixed(3),E.style.transform="translate3d("+d.x.toFixed(1)+"px,"+d.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+le.toFixed(3)+")"}};return To.push(d),d}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){To.forEach(l=>{l.breit=0})});let eu=e.querySelector(".lw-satzpunkt"),Ao=Ji.length?Ji[0].el:null,pi=g(),Rl=g(),eS=g(),Hi=g(),Ba=0,tS=0,nS=0,iS=0,o1=-1,Oa=0,sS=0,e0=0,t0=0,n0=0,oa=g(),i0=g(),rS=g(),ys=g(),s0=g(),Ro=new Ri,r0=new Ri;function aS(l,M){if(Ba<.3)return-1;let E=-1,d=c?38:26;for(let L=0;L<ki;L++){let G=St[L];if(G.sx<-900)continue;let q=Math.hypot(G.sx-l,G.sy-M);q<d&&(d=q,E=L)}return E}let l1=null,oS=6,tu=-9,rd=.5,ad=2.2,nu=-1,a0=0,od=!1,o0=0,l0=0,lS=null,Co=-9,ld=-99,cd=0,c0=.8,c1=.02,u0=.095,Vi=0,nr=0,za=0,iu=An,ka=null,pr=-99,ud=-99,la=null,hd=0,h0=new Ri,f0=new Ri,fd=g(),d0=new Ri,Cl=0,Po=0,dd=-9,p0=!1,Pl=g(0,-U,0),Il=0,Ll=0;function m0(l,M){let E=x(Xe+.05,Xe+.7,l)*(1-x(Rt+.9,st-.45,l));return M.set(Math.sin((l-Xe)*1.9)*Tm*E,-l,0)}function cS(l,M,E){Qc.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},ye);let d=Qc.ray;return Math.abs(d.direction.z)<1e-5?null:E.copy(d.direction).multiplyScalar(-d.origin.z/d.direction.z).add(d.origin)}function u1(){St.forEach(function(l){m0(Rt+(st-Rt)*l.g,l.heim).add(l.ab)})}let Dl=jc(Me.funke,c?"lw-marke lw-mittig":"lw-marke");c?Dl.hoch=30:(Dl.seite=1,Dl.luft=20),Dl.wo=function(){return Dl.ort.copy(pi),x(X.funke[0]+.001,X.funke[0]+.012,En)*(1-x(X.funke[1]-.01,X.funke[1]+.001,En))};function su(l,M){let E=jc(l,"lw-wunsch");return E.kMin=.98,c?(E.seite=M?1:-1,E.luft=-22,E.hoch=-19,E.kMax=1):(E.seite=M?1:-1,E.luft=13,E.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),E}let g0=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',h1=Me.fest.slice(),ru=[];function f1(){let l=h1.shift();if(!l){let M=Me.versteckt.filter(E=>ru.indexOf(E)<0);l=M[Math.floor(Math.random()*M.length)]||Me.versteckt[0]}return ru.push(l),ru.length>10&&ru.shift(),l}let d1=[];for(let l=0;l<6;l++){let M=su("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let E=St[M.pt];M.ort.copy(E.ort);let d=E.sx>=innerWidth/2;return d!==M.rechts&&(M.rechts=d,M.seite=d?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",d),M.el.classList.toggle("lw-nach-links",!d))),M.a},d1.push(M)}let Pi=St.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),pd=(function(){let l=Me.versteckt.slice();for(let M=l.length-1;M>0;M--){let E=Math.floor(A()*(M+1)),d=l[M];l[M]=l[E],l[E]=d}return Me.fest.concat(l).map(function(M){let E=su(g0(M),!0);E.el.classList.add("lw-versteckt"),E.text=M,E.id=null,E.hoch0=E.hoch;let d=null;return E.wo=function(){let L=E.id;return!L||L.lbl<.004?(d=null,E.zug=0,0):(E.ort.copy(L.ort),d===null&&(d=L.sx>=hs||L.sx<-900,E.seite=c?0:d?1:-1,E.breit=0,c||(E.el.classList.toggle("lw-nach-rechts",d),E.el.classList.toggle("lw-nach-links",!d)),E.el.classList.remove("lw-plopp"),E.el.offsetWidth,E.el.classList.add("lw-plopp")),E.hoch=E.hoch0+(L.schieb||0),E.zug=L.zug||0,L.lbl*(L.dimm===void 0?1:L.dimm)*x(Is-8,Is-34,L.sy+E.hoch+12))},E})})(),au=()=>pd.find(l=>!l.id)||pd.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||pd.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function p1(l){if(l.schild)return!0;let M=au();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}St.forEach(function(l){if(!l.text)return;let M=su(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let E=null,d=!1;M.wo=function(){if(l.sicht<.004)return d=!1,0;d||(d=!0,M.el.innerHTML=g0(f1()),M.breit=0),M.ort.copy(l.ort);let L=l.sx>=innerWidth/2;return L!==E&&(E=L,M.seite=L?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",L),M.el.classList.toggle("lw-nach-links",!L))),l.sicht}});let hs=0,Pr=0,md=Ji.find(l=>l.ort==="ideen")||null,v0=md?md.el.querySelector("h2"):null,Is=600,m1=["funke","linie","loesungen"].map(l=>Ji.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function g1(){let l=v0?v0.getBoundingClientRect().top-(md.sicht<.5?innerHeight*.075:0):innerHeight*.74;m1.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),Is=l}function gd(l,M){let E=innerWidth,d=innerHeight;if(l.sx<-900)return!1;let L=l.schild||au(),G=(L&&(L.breit||L.el.offsetWidth)||230)*v(5.5/Math.max(.5,xe.uFokus.value-l.nah),.98,1.3);if(c)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>Is-60:l.vz<.1||l.sy<120||l.sy>Is-26)?!1:!(Math.abs(l.sy-19-Pr)<32&&Math.abs(v(l.sx,G/2+10,E-G/2-10)-hs)<G/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(d*.69,Is-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>Is-30||l.sx<8||l.sx>E-8)return!1;let q=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=hs;if((q?E-l.sx:l.sx)<13+G+(M?18:0))return!1;let V=q?l.sx:l.sx-13-G,le=q?l.sx+13+G:l.sx;return!(Math.abs(l.sy-Pr)<34&&hs>V-26&&hs<le+26)}function v1(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(c)return l.sy>=110&&l.sy<=Is-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>Is-30||l.sx<8||l.sx>M-8)return!1;let E=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+E*.9}let x0=new Ri,vd=g(),_0=g(),Ul=g();function x1(l){let M=Oa;if(M<.05)return 1.5;_0.set(ys.x/M,ys.y/M,0),vd.copy(l.weit).applyQuaternion(Ro);let E=innerHeight/(2*Math.tan(ye.fov*Math.PI/360)),d=xe.uFokus.value,L=Math.max(.01,vd.length()),G=0;for(let q=1;q<=6;q++){let V=q*.25;x0.setFromAxisAngle(_0,M*V),Ul.copy(vd).applyQuaternion(x0);let le=E/Math.max(1,d-Ul.z),ae=hs+Ul.x*le,ue=Pr-Ul.y*le;if(Ul.z/L<.06||ue<96||ue>Is-36||ae<40||ae>innerWidth-40)break;G=V}return G}function _1(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>Is-56)return!1;if(c)return!0;let E=l.schild||au(),d=(E&&(E.breit||E.el.offsetWidth)||230)*1.06,L=l.sx>=hs;if((L?M-l.sx:l.sx)<13+d+10)return!1;let G=L?l.sx:l.sx-13-d,q=L?l.sx+13+d:l.sx;return!(Math.abs(l.sy-Pr)<34&&hs>G-26&&hs<q+26)}function y1(l){let M=l.schild||au(),E=(M&&M.breit||230)*1.1,d=l.sx>=hs,L=c?v(l.sx,E/2+10,innerWidth-E/2-10)-E/2:d?l.sx:l.sx-15-E,G=L+E+(c?0:15),q=l.sy+(c?-19:0);for(let V=0;V<Pi.length;V++){let le=St[Pi[V]];if(le===l||!(le.zeigen&&le.t===0||le.lbl>.02)||le.sx<-900)continue;if(Math.abs(le.sy-l.sy)<26&&Math.abs(le.sx-l.sx)<70)return!1;let ae=le.schild;if(!ae)continue;let ue=(ae.breit||230)*(ae.k||1)/2,pe=ae.da?ae.x:le.sx+(ae.seite||0)*(ue+13),He=ae.da?ae.y:le.sy;if(Math.abs(He-q)<42&&L<pe+ue+16&&G>pe-ue-16)return!1}return!0}function y0(l){let M=l.schild;if(!M||l.sx<-900)return 0;let E=(M.breit||230)*(M.k||1)/2,d=(M.seite||0)*(E+(M.luft||13));for(let L=0;L<Pi.length;L++){let G=St[Pi[L]];if(G===l||!(G.lbl>.03)||!G.schild||!G.schild.da)continue;let q=G.schild,V=q.breit*(q.k||1)/2;for(let le=1;le<=5;le++){let ae=le/6,ue=l.sx+(hs-l.sx)*ae+d,pe=l.sy+(Pr-l.sy)*ae+(M.hoch||0);if(Math.abs(ue-q.x)<E+V+10&&Math.abs(pe-q.y)<30)return 0}}return 1}Nn.forEach(function(l,M){let E=su(l.text,l.seite>0),d=lt(M),L=M===0,G=M===oe-1;E.el.classList.add("lw-antwort","lw-zufluss"),l.schild=E,c?(E.randX=l.seite,E.hoch=-34,E.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(E.luft=6,E.hoch=2),E.wo=function(){let q=xe.uFront.value,V=q-d;return!(En>X.zuend)||V<-Be-Le||V>1.6?0:(E.ort.copy(l.p[0]),c?(L?x(-Be+.05,-Be+.3,V):x(-Le-.02,-Le+.08,V))*(1-(G?x(.25,.5,V):x(-.08,.02,V))):x(-Be,-Be+.28,V)*(1-x(.9,1.3,V)))}});let M1=1.9,M0=.14,b1=.96,S1=2.2,b0=.995,xd=l=>b0-u0-l*c1,S0=-9,w0=0;function w1(l,M,E){let d=Math.tan(ye.fov*Math.PI/360),L=v(E,Xe,at);m0(L,Rl),ye.getWorldDirection(tr);let G=2*Math.max(.5,Hi.copy(Rl).sub(ye.position).dot(tr))*d/innerHeight,q=1-x(Rt+.9,st-.45,L);Rl.x+=Rr*20*G*q*Na,Rl.y-=sa*12*G*q*Na,pi.copy(Rl),mi.copy(pi).project(ye),hs=(mi.x*.5+.5)*innerWidth,Pr=(-mi.y*.5+.5)*innerHeight;let V=xo.material.uniforms,le=1,ae=0,ue=2.4,pe=M*.045/X.auftakt,He=Math.exp(-Math.pow((pe-.036)/.0055,2));l0<.034&&pe>=.034&&pe<.05&&bi>0&&(en.ereignis("zuenden"),tu=Pt,rd=Pt*7.31%1),l0=pe,pe<.05?(le=x(.031,.037,pe),ae=0,ue=2.4,eu&&(eu.style.opacity=(1-x(.016,.025,pe)).toFixed(3)),Ao&&(Ao.style.setProperty("--lw-weg",x(.004,.026,pe).toFixed(3)),Ao.style.setProperty("--lw-fort",x(.002,.012,pe).toFixed(3))),od=!1):od||(od=!0,eu&&(eu.style.opacity="0"),Ao&&(Ao.style.setProperty("--lw-weg","1"),Ao.style.setProperty("--lw-fort","1")));let he=(E-Rt)/(st-Rt),ot=_e(M),ut=ot>0&&M<ze;cd=he;let me=!ut&&M>=ze?ki:0,Mt=0,an=0,wt=0,je=!1;{let Zt=v((M-X.ring[0])/(X.ring[1]-X.ring[0]),0,1);za=1-(1-Zt)*(1-Zt)*(1-Zt)}{let Zt=v((M-X.eng[0])/(X.zuend-X.eng[0]),0,1);Vi=Zt*Zt*(.55+.45*Zt)}if(nr=x(X.zuend-.003,X.zuend+.0015,M),iu=(vs+(An-vs)*Math.pow(1-Vi,1.25))*(.1+.9*za),ut){let Zt=xe.uZug.value*.18/(st-Rt),Yt=x(.03,.4,Math.abs(xe.uZug.value)),mn=x(.3,1,ot)*(1-x(ze-.0035,ze-4e-4,M));Ba=x(Uc[0],Uc[1],he)*(1-x(Uc[2],Uc[3],he));{let Tn=ra?na-e0:0,Pe=ra?ia-t0:0;e0=na,t0=ia;let F=Math.abs(Tn)<.4&&Math.abs(Pe)<.4?1:0,Ee=1-Math.exp(-l*5),Ge=Math.max(l,.008),Sn=1-Math.exp(-l*9);Il+=(na-Il)*Sn,Ll+=(ia-Ll)*Sn;let $t=Math.max(Math.abs(Il),Math.abs(Ll)),kn=Math.hypot(Il,Ll)||1,Lt=M1*Math.pow(v(($t-M0)/(b1-M0),0,1),S1)*Na*(jf?1:0),ii=(-(Tn/Ge)*1.35*F-Il/kn*Lt-El*1+(c?.3:.03))*mn,wi=(-(Pe/Ge)*1.35*F-Ll/kn*Lt-v(bi*22,-.5,.5)*mn*(1-x(.45,.62,he)))*mn;ys.x+=(wi-ys.x)*Ee,ys.y+=(ii-ys.y)*Ee;{let _n=Math.hypot(ys.x,ys.y);_n>3.4&&ys.multiplyScalar(3.4/_n)}let _i=Math.hypot(ys.x,ys.y);_i>1e-5&&(s0.set(ys.x/_i,ys.y/_i,0),r0.setFromAxisAngle(s0,_i*l),Ro.premultiply(r0).normalize(),n0+=_i*l),Oa=_i}ye.getWorldDirection(tr),i0.copy(ye.position).sub(pi).normalize(),fd.set(0,-E,0),h0.copy(d0).invert().premultiply(ca),d0.copy(ca);let Ft=Da;for(let Tn=0;Tn<ki;Tn++){let Pe=St[Tn],F=v((he-(Pe.g-Pe.reise))/Pe.reise,0,1);F>0&&!Pe.los&&(Pe.flugMit=!!(Pe.zeigen&&Pe.schild));let Ee=F>0&&Pe.flugMit,Ge=Ee?F*(.55+.45*F):F*F*(.3+.7*F);if(Pe.eFlug=Ge,F>0&&F<1){(Pe.eAlt===null||Pe.eAlt===void 0)&&(Pe.eAlt=Ge,Pe.ev=0,Pe.bew=0);let _n=(Ge-Pe.eAlt)/Math.max(l,.001),ei=Math.sign(Pe.ev)*x(.05,.25,Math.abs(Pe.ev));Pe.eAlt=Ge,Pe.ev+=(_n-Pe.ev)*(1-Math.exp(-l*6)),Pe.bew+=(ei-Pe.bew)*(1-Math.exp(-l*(ei*Pe.bew>=0&&Math.abs(ei)>Math.abs(Pe.bew)?7:4.5)))}else Pe.eAlt=null,Pe.ev=0,Pe.bew=0;let Sn=x(Pe.geb,Pe.geb+.26,ot);Pe.eb=Sn;let $t=.8+.2*Math.sin(Pt*(.45+Pe.k%.9)+Pe.k)+.55*Math.pow(Math.max(0,Math.sin(Pt*(.11+Pe.k*7.7%.09)+Pe.k*3.1)),60),kn=Sn*(1-x(.88,1,F)),Lt=.024*(1-Ge);if(oa.copy(Pe.heim),!Pe.text||Pe.versteckt){mi.copy(pi).addScaledVector(Pe.weit,1+.6*(1-Sn)*(1-Sn)),oa.lerp(mi,Ba);let _n=Pe.weit.dot(i0),ei=_n/Math.max(.01,Pe.weit.length());Pe.dvz=(Pe.dvz||0)+((ei-(Pe.vz||0))/Math.max(l,.001)-(Pe.dvz||0))*(1-Math.exp(-l*4)),Pe.vz=ei,Pe.nah=_n}if(F>0){if(Pe.los||(Pe.los=g().copy(oa),Pe.tVor=F,Pe.tBew=Pt,F<.7&&(Pe.flugMit||Pe.hell>1.2)&&(Pe.schweif=Bv())),F>Pe.tVor+1e-6&&(Pe.tBew=Pt),Ee){let _n=x(0,.4,F)*v((F-Pe.tVor)/Math.max(l,.001)/.25,0,1);_n>.001&&(f0.identity().slerp(h0,_n),Pe.los.sub(fd).applyQuaternion(f0).add(fd))}Pe.tVor=F,oa.copy(Pe.los)}else Pe.los=null,Pe.flugMit=!1;if((F<=0||F>=1)&&Pe.schweif>=0){let _n=Pe.schweif*(Mi+1)*2;for(let ei=0;ei<(Mi+1)*2;ei++)Ft.aa[_n+ei]=0;vm(Pe)}Pe.t=F;let ii=Math.exp(-Math.max(0,Pt-Pe.klick)*1.6),wi=v(F-Zt/Pe.reise,0,1);Pe.ort.set(oa.x+Math.sin(Pt*.33+Pe.k)*Lt,oa.y+Math.sin(Pt*.29+Pe.k*1.7)*Lt,oa.z).lerp(pi,Ge);{let _n=Ee?wi*(.55+.45*wi):wi*wi*(.3+.7*wi);Hi.copy(oa).lerp(pi,_n)}if(Pe.schweif>=0&&Pe.los){let _n=Math.abs(Pe.bew||0),ei=(Pe.bew||0)<0,Kt=(Ee?.24:.17)*x(0,.7,_n),ge=kn*x(0,.09,F)*(1-x(.8,.97,F))*(Ee?.62:.2*Math.min(1.5,Pe.hell))*x(0,.45,_n),Te=(Ee?7.5:4.2)*(c?.8:1);Ir.copy(pi).sub(Pe.los).normalize();for(let Re=0;Re<=Mi;Re++){let ln=(Pe.schweif*(Mi+1)+Re)*2,Hn=Re*Kt/Mi,Gi=ei?Math.min(1,Ge+Hn):Math.max(0,Ge-Hn);mi.copy(Pe.los).lerp(pi,Gi),Ft.pos.set([mi.x,mi.y,mi.z,mi.x,mi.y,mi.z],ln*3),Ft.tan.set([Ir.x,Ir.y,Ir.z,Ir.x,Ir.y,Ir.z],ln*3),Ft.aa[ln]=Ft.aa[ln+1]=(ei?Ge+Hn<1:Ge>Hn)?ge:0,Ft.bb[ln]=Ft.bb[ln+1]=Te*(1-.82*Re/Mi)}je=!0}kn>.05?(mi.copy(Pe.ort).project(ye),Pe.sx=(mi.x*.5+.5)*innerWidth,Pe.sy=(-mi.y*.5+.5)*innerHeight):Pe.sx=-999,Pe.hov=Pe.lbl,xm.set([Pe.ort.x,Pe.ort.y,Pe.ort.z,Hi.x,Hi.y,Hi.z],Tn*6);let _i=Pe.schweif>=0&&F>0?x(0,.12,F)*x(0,.5,Math.abs(Pe.bew||0)):0;Uf[Tn*2]=kn*Pe.hell*($t+1.3*Ge)*(1+1.4*Pe.hov+2.2*ii+(Ee?.9:.5)*_i),Uf[Tn*2+1]=kn*Pe.hell*(F>0&&F<1?1:0)*Yt*(Pe.schweif>=0?.35:1),Fc[Tn*2]=Pe.gr*(1+.6*Pe.hov+.9*ii+(Ee?.35:.15)*_i),Ff[Tn*2]=Ff[Tn*2+1]=Math.min(1,Pe.hov*1.6+(Ee?1:0)),Pe.sicht=Pe.versteckt?Pe.hov*kn:x(Pe.auf,Pe.auf+.07,he)*(1-x(.55,.92,F)),me+=x(0,.028,he-Pe.g);{let _n=(he-Pe.g)/.06;_n>0&&_n<1&&(Mt+=Math.sin(_n*Math.PI)*(1-_n))}he>=Pe.g&&an++,F>=.94&&wt++}Mt=Math.min(Mt,1.1),Po+=(Mt-Po)*(1-Math.exp(-l*5)),Mt=Po;{let Tn=c?2:6,Pe=1-Math.exp(-l*7),F=he>c0,Ee=innerWidth,Ge=Oa<.5,Sn=Ge?1.5:.7;g1(),he<c0-.02&&St.forEach(Kt=>{Kt.fin=!1}),Pi.forEach(Kt=>{let ge=St[Kt];ge.t>=.985?ge.zeigen&&(ge.zeigen=!1,ge.sperre=Pt+2):ge.t>0&&ge.t<.9&&bi<0&&ge.flugMit&&!ge.zeigen&&ge.schild&&ge.schild.id===ge?(ge.zeigen=!0,ge.seit=Pt,ge.dimm=1):ge.zeigen&&ge.t===0&&!(F&&ge.fin?ge.sx>0&&ge.sx<Ee&&ge.sy>60&&ge.sy<Is-24&&ge.vz>-.3:Pt-ge.seit<Sn?v1(ge):gd(ge,!1))&&(ge.zeigen=!1,ge.fin=!1,ge.sperre=Pt+1.2)}),he<Co-.02&&(Co=-9);let $t=-1,kn=9;for(let Kt=0;Kt<ki;Kt++){let ge=St[Kt],Te=ge.g-ge.reise;ge.t===0&&Te>he&&Te<kn&&(kn=Te,$t=Kt)}let Lt=(Kt,ge)=>y0(St[ge])-y0(St[Kt])||St[Kt].seit-St[ge].seit,ii=Kt=>!Pi.some(ge=>St[ge].fin&&St[ge].finPlatz===Kt&&(St[ge].zeigen||St[ge].t>0&&St[ge].t<1));if(F){let Kt=Pi.filter(ge=>{let Te=St[ge];return Te.zeigen&&Te.t===0&&!Te.fin}).sort(Lt);for(let ge=Kt.length-1;ge>=0;ge--){let Te=St[Kt[ge]],Re=0;for(;Re<Tn&&!(ii(Re)&&xd(Re)>=he+.003);)Re++;let ln=Re<Tn?xd(Re):he+.003,Hn=Math.min(u0,b0-ln);if(Hn<.03){Te.zeigen=!1;continue}Te.g=ln+Hn,Te.reise=Hn,Te.fin=!0,Te.finPlatz=Re<Tn?Re:-1}}else if($t>=0&&!St[$t].zeigen&&kn-he<.03&&bi>0&&kn-Co>.055){let Kt=Pi.filter(Te=>St[Te].t>0&&St[Te].t<.985&&St[Te].flugMit&&St[Te].schild).map(Te=>St[Te].schild.seite),ge=Pi.filter(Te=>{let Re=St[Te];return Re.zeigen&&Re.t===0&&Re.lbl>.5&&Pt-Re.seit>.9&&(c?!Kt.length:Kt.indexOf(Re.schild.seite)<0)}).sort(Lt)[0];if(ge!==void 0){let Te=St[$t],Re=St[ge];[Te.g,Re.g]=[Re.g,Te.g],[Te.reise,Re.reise]=[Re.reise,Te.reise],Re.reise=.17,Re.g=kn+.17,Co=kn}}let wi=Pi.filter(Kt=>{let ge=St[Kt];return ge.zeigen&&ge.t===0||ge.lbl>.02&&(!c||ge.t===0)}).length,_i=Ge?ot<.95?.4:.22:.14,_n=!F;if(F)for(let Kt=0;Kt<Tn;Kt++)ii(Kt)&&xd(Kt)>=he+.03&&(_n=!0);let ei=F&&!_n&&wi<2;if(ei&&(_n=!0),wi<Tn&&_n&&ot>.2&&Pt-dd>_i){let Kt=Pi.filter(ge=>{let Te=St[ge];return!Te.zeigen&&Te.t===0&&Te.eb>.55&&!(Te.sperre>Pt)&&(F&&!ei||Te.g-Te.reise-he>(ei?.015:.035))&&(Ge?gd(Te,!0):_1(Te)&&(Te.dauer=x1(Te))>=(wi<2?.5:.75))}).sort((ge,Te)=>Ge?St[Te].nah-St[ge].nah:St[Te].dauer-St[ge].dauer||St[Te].nah-St[ge].nah);for(let ge=0;ge<Kt.length&&wi<Tn&&Pt-dd>_i;ge++){let Te=St[Kt[ge]];if(y1(Te)&&p1(Te)&&(Te.zeigen=!0,Te.seit=Pt,Te.schieb=0,Te.dimm=1,Te.fin=ei,Te.finPlatz=-1,Te.vzMin=Ge?.1:-.02,wi++,dd=Pt,Oa>.2&&Pt-S0>.28&&(S0=Pt,en.ereignis("tipp",Kt[ge])),!F)){let Re=null;for(let ln=0;ln<ki;ln++){let Hn=St[ln];!Hn.zeigen&&Hn.t===0&&(!Re||Hn.g-Hn.reise>Re.g-Re.reise)&&(Re=Hn)}Re&&Re.g-Re.reise>Te.g-Te.reise&&([Te.g,Re.g]=[Re.g,Te.g],[Te.reise,Re.reise]=[Re.reise,Te.reise])}}}St.forEach(Kt=>{Kt.vorn=0}),Pi.forEach(Kt=>{let ge=St[Kt];ge.dimmZ=1,ge.schiebZ=0});{let Kt=Pi.filter(ge=>St[ge].lbl>.03&&St[ge].schild&&St[ge].schild.da);Kt.forEach(ge=>{let Te=St[ge],Re=Te.schild,ln=Re.breit*(Re.k||1)/2+14,Hn=11*(Re.k||1)+14;Math.abs(hs-Re.x)<ln&&Math.abs(Pr-Re.y)<Hn&&(Te.dimmZ=0,Te.t>0&&(Te.wegF=!0))});for(let ge=0;ge<Kt.length;ge++)for(let Te=ge+1;Te<Kt.length;Te++){let Re=St[Kt[ge]],ln=St[Kt[Te]],Hn=Re.schild,Gi=ln.schild,sn=Hn.y-(Re.schieb||0),Et=Gi.y-(ln.schieb||0),Wt=Re.t>0&&Pt-(Re.tBew||-9)<.4,Ne=ln.t>0&&Pt-(ln.tBew||-9)<.4,Oe=Wt||Ne;if(Math.abs(Hn.x-Gi.x)>(Hn.breit*(Hn.k||1)+Gi.breit*(Gi.k||1))/2+(Oe?34:12)||Math.abs(sn-Et)>=(Oe?62:44))continue;if(Oe){(Wt&&Ne?Re.t>ln.t?Re:ln:Wt?ln:Re).dimmZ=0;continue}let Ie=(44-Math.abs(sn-Et))/2,We=sn<=Et?Re:ln,vt=We===Re?ln:Re;if(We.schiebZ-=Ie,vt.schiebZ+=Ie,Math.abs(Hn.y-Gi.y)<(Ge?21:34)&&Math.abs(Hn.x-Gi.x)<(Hn.breit*(Hn.k||1)+Gi.breit*(Gi.k||1))/2+(Ge?-4:10)){let Ye=Re.seit>ln.seit?Re:ln;Ye.dimmZ=0,Ge||(Ye.dimm=Math.min(Ye.dimm===void 0?1:Ye.dimm,.5))}}Pi.forEach(ge=>{let Te=St[ge];Te.t>0&&Te.wegF?Te.dimmZ=0:Te.t===0&&(Te.wegF=!1)})}Cl=0,Pi.forEach(Kt=>{let ge=St[Kt];ge.dimm=(ge.dimm===void 0?1:ge.dimm)+(ge.dimmZ-(ge.dimm===void 0?1:ge.dimm))*(1-Math.exp(-l*(ge.dimmZ<ge.dimm?15:9))),ge.schieb=(ge.schieb||0)+(ge.schiebZ-(ge.schieb||0))*(1-Math.exp(-l*5));let Te=ge.zeigen?(ge.t>0?1:ge.fin?x(-.35,-.05,ge.vz):x(ge.vzMin===void 0?.1:ge.vzMin,(ge.vzMin===void 0?.1:ge.vzMin)+.2,ge.vz))*x(.3,.7,Ba):0;if(ge.lbl+=(Te-ge.lbl)*Pe,ge.t>0){let Re=ge.sx>-900?Math.hypot(ge.sx-hs,ge.sy-Pr):0;(ge.d0===null||ge.d0===void 0)&&(ge.d0=Math.max(Re,40));let ln=Math.min(x(.08,.26,Re/ge.d0),x(22,58,Re))*(1-x(.9,.975,ge.t));ln*=1-x(.15,.5,Hi.copy(ge.ort).distanceTo(ye.position)-pi.distanceTo(ye.position)),ge.lbl=Math.min(ge.lbl,ln),ge.zug=1-ln}else ge.d0=null,ge.zug=0;ge.vorn=ge.lbl,ge.zeigen&&ge.t>0&&(ge.mit=!0),ge.mit&&ge.t<.985&&(Cl=Math.max(Cl,x(.8,.985,ge.t))),ge.mit&&ge.t>=.95?(ge.mit=!1,bi>0&&!ge.wTon&&(ge.wTon=!0,ld=Pt,en.ereignis("wunsch",Kt))):ge.t===0&&(ge.mit=!1,ge.wTon=!1)})}Vs.attributes.position.needsUpdate=!0,Vs.attributes.aA.needsUpdate=!0,Vs.attributes.aG.needsUpdate=!0,Vs.attributes.aS.needsUpdate=!0,Nf.striche.material.uniforms.uStrich.value=Yt,(je||Ft.m.visible)&&["position","aTan","aA","aB"].forEach(Tn=>{Ft.g.attributes[Tn].needsUpdate=!0}),Ft.m.visible=je,wt>nu&&nu>=0&&bi>0&&Pt-a0>.075&&(a0=Pt,en.ereignis("idee",wt/ki)),nu=wt}else nu=he<=-.02?0:ki,Ba=0,o1=-1,Co=-9,Cl=0,Oa=0,ys.set(0,0,0),Po*=Math.exp(-l*1.6),M<ze&&(Po=0),Mt=Po,Da.m.visible&&(Da.m.visible=!1,Da.aa.fill(0),St.forEach(vm)),Pi.forEach(Zt=>{let Yt=St[Zt];Yt.zeigen=!1,Yt.lbl=0,Yt.mit=!1,Yt.zug=0});Nf.punkte.visible=Nf.striche.visible=ut;{let Zt=ut&&Ba>.5&&!c;Zt!==p0&&(p0=Zt,i.classList.toggle("lw-o-wolke",Zt))}ka!==null&&ka<X.ring[0]&&M>=X.ring[0]&&M<X.eng[0]&&bi>0&&(ud=Pt,en.ereignis("ring")),ka!==null&&ka<X.eng[0]+.003&&M>=X.eng[0]+.003&&bi>0&&en.ereignis("enger"),ka!==null&&ka<X.zuend&&M>=X.zuend&&bi>0&&(pr=Pt,xe.uWelle0.value.set(Pl.x,Pl.y,Pl.z,Pt),en.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),ka=M;let it=Pt-pr,Tt=pr>0&&it>=0&&it<4,ht=Tt?(1-Math.exp(-it*30))*Math.exp(-it*3):0,ve=Pt-ud,qt=ud>0&&ve>=0&&ve<3&&M<X.zuend?(1-Math.exp(-ve*20))*Math.exp(-ve*2.4):0,ft=zi.material.uniforms;zi.visible=za>.002&&nr<1&&M<X.zuend+.004,zi.visible&&(zi.position.copy(pi),ft.uR.value=iu,ft.uB.value=(c?.019:.0165)*(1-.4*Vi)+.005,ft.uA.value=x(0,.22,za)*(.8+2*Vi*Vi+.55*qt)*(1-nr),ft.uEng.value=Vi,ft.uInnen.value=.1*za+1.25*Math.pow(Vi,1.5));let pn=ui.material.uniforms;if(ui.visible=Tt||Vi>.02&&nr<1,ui.visible){let Zt=Tt?Pl:pi,Yt=2*Math.max(.5,Hi.copy(Zt).sub(ye.position).dot(tr))*d/innerHeight;ui.position.copy(Zt),pn.uPx.value=c?620:900,ui.scale.setScalar(pn.uPx.value*Yt),pn.uA.value=Tt?it:-1,pn.uEng.value=Vi*Vi*(1-nr)}if(cs.visible=Tt&&it<1,cs.visible){let Zt=cs.material.uniforms;cs.position.copy(Pl),Zt.uR.value=.1+(c?2.4:3.2)*(1-Math.exp(-it*4.5)),Zt.uB.value=.012+.03*it,Zt.uA.value=Math.exp(-it*5.5)*.55*(1-Math.exp(-it*40))}let bn=Qn.material.uniforms,oi=M>X.zuend,jn=0,xi=-1,Ue=0,Dt=0;if(a&&(hd+=((la===null?0:(E-la)/Math.max(l,.004))-hd)*(1-Math.exp(-l*9))),Nn.forEach(function(Zt,Yt){let mn=lt(Yt),Ft=oi?v((E-(mn-Be))/Be,0,1):0;Zt.z.set(Ft*Ft*(3-2*Ft)*.55+Ft*.45,x(mn+.05,mn+1.05,E),x(mn-Be+.3,mn-.2,E)*(1-x(mn+.9,mn+2.7,E)),oi?x(mn-Be,mn-Be+.32,E):0);let Tn=a?mn-(Zt.vor||0):mn,Pe=oi?x(Tn,Tn+.32,E):0;if(jn+=Pe,a){if(E<Tn-.3||!oi)Zt.tonDa=!1,Zt.blitzZeit=-99,Zt.tAn=-99;else if(!Zt.tonDa)if(la!==null&&la<Tn&&bi>0){let kn=Math.min(hd,(E-la)/Math.max(l,.004)*1.5),Lt=E>=Tn?0:kn>1e-4?(Tn-E)/kn:9;if(Lt<.11){let ii=en.muendung?en.muendung(Yt,Lt):null;(ii!==null||Lt===0)&&(Zt.tonDa=!0,Zt.blitzZeit=Pt+(ii||0),Zt.tAn=-99)}}else E>=Tn&&(Zt.tonDa=!0)}else la!==null&&la<mn&&E>=mn&&bi>0&&oi?(Zt.blitzZeit=Pt,Zt.tAn=-99,en.ereignis("muendung",Yt)):E<mn-.05&&(Zt.blitzZeit=-99,Zt.tAn=-99);let F=Pt-Zt.blitzZeit,Ee=Zt.blitzZeit>0&&F>=0&&F<4,Ge=Ee?Math.exp(-F*2.1)*(1-Math.exp(-F*16)):0,Sn=a&&Zt.pT?-Zt.pT.y:mn-Fe,$t=Ee?Sn+F*2.6:99;if(Zt.blitz=oi?.45*Math.exp(-Math.pow((E-Tn)/.38,2))+.9*Ge:0,Ee&&$t>=E-.05&&Zt.tAn<0&&(Zt.tAn=Pt),bn.uKom.value[Yt].set(Sn,Pe,$t,Ee?Math.exp(-F*.9)*(1-Math.exp(-F*25))*(1-x(E-.1,E+.3,$t))*1.1:0),Zt.tAn>0){let kn=Pt-Zt.tAn;kn<2.5&&(Dt=Math.max(Dt,(1-Math.exp(-kn*14))*Math.exp(-kn*2.4)))}Zt.blitz>Ue&&(Ue=Zt.blitz,xi=Yt)}),la=E,xs.visible=oi&&E>lt(0)-Be-.05&&E<lt(oe-1)+2.8,yi.visible=Ue>.01,yi.visible){let Zt=Nn[xi],Yt=a&&Zt.pT?Zt.pT:Zt.p[3],mn=yi.material.uniforms,Ft=2*Math.max(.5,Hi.copy(Yt).sub(ye.position).dot(tr))*d/innerHeight;mn.uStark.value=Math.min(.9,.75*Ue),mn.uUnruhe.value=.15,mn.uGlimm.value=0,mn.uSplit.value.set(9,0),mn.uBunt.value=0,mn.uWeich.value=1,Of(yi,Yt,1.4+1.4*Ue,(15+26*Ue)*(c?.7:1),Ft)}let un=2*Math.max(.5,Math.hypot(ye.position.x,ye.position.z))*d/innerHeight;Qn.visible=M>=X.zuend-.001&&E>U+.005&&E<30,Qn.visible&&(bn.uKern.value=(c?1.3:1.55)*un,bn.uEnde.value=E,bn.uAn.value=1,bn.uZuend.value=Tt?Math.exp(-it*5)*.6:0,bn.uBreit.value=Math.min(1.8,((bn.uKern.value*(1+oe*bn.uSchritt.value)*2.7+2*un)*2+4*un)*2.8*3.4));let Yn=me/ki,gi=x(U,k,E),Kn=1-x(.5,.9,Yn),Rn=Math.abs(bi);ad-=l,(ad<=0||Rn>.02&&o0<=.02&&Pt-tu>.7)&&Kn>0&&le>.9&&(tu=Pt,rd=Pt*7.31%1,ad=3+Pt*3.7%1*1.4),o0=Rn;let vi=Pt-tu;V.uSplit.value.set(Kn>0?vi:9,rd);let hi=Pt-ld,Ot=Math.max(Cl,hi>=0&&hi<3.5?Math.exp(-hi*2.3):0)*1.45;V.uGlimm.value=(Math.exp(-vi*5)*.55+Math.min(.6,Rn*7))*(.35+.65*Kn)+Mt*.7+xe.uPuls.value*.5+He*1.4+Ot*1.05+qt*.9+Vi*Vi*(1-nr)*.8+ht*1.2+Dt*.9,V.uGlimm.value+=.7*x(.92,1,Yn)*(1-nr),V.uUnruhe.value=(1-.62*Yn)*(1-.5*gi)+Vi*(1-nr)*.5,V.uFlach.value=ae,V.uStark.value=le*(1-x(-.2,4,E)*.85);let Qi=x(X.zuend-.0015,X.zuend+.0025,M),Ls=1-.5*Math.pow(Vi,1.4),Ii=x(.92,1,Yn)*(1-Qi),ir=(pe<.05?ue:2.4+4.6*Yn+.6*gi+Mt*.9)*(1+.9*He+.36*Ot+.3*qt+.25*Dt),Si=(13+37*Yn+14*gi)*(1+Mt*.12+1.5*He+.42*Ot+.3*qt+.18*Dt)*(c?.65:1)*Ls*(1+.3*Ii),gr=(2.2+.22*jn)*(1+.35*Dt)*(c?.85:1),Ht=(13+1.6*jn)*(1+.45*Dt+.35*ht)*(c?.75:1);Of(xo,pi,ir+(gr-ir)*Qi,Si+(Ht-Si)*Qi,G),xo.visible=V.uStark.value>.002,V.uWarm.value=x(0,.3,Yn)*(1-Qi)*(1-.6*Vi),xe.uFunkeL.value.set(pi.x,pi.y,pi.z,V.uStark.value*(.6+.9*Yn+.5*qt+.5*Vi*(1-nr)+1.6*ht+.6*Dt)),xe.uRingL.value.set(pi.x,pi.y,pi.z,iu),xe.uRingHell.value=zi.visible?x(0,.5,za)*(.35+2*Vi)*(1-nr):0,xe.uStrahlL.value.set(U,E,Qn.visible?(.42+.085*jn)*(1+1.5*ht):0,bn.uKern.value*(1+bn.uSchritt.value*jn)*2.7+2*un),w0=jn}gt.forEach(function(l){let M=l.b/2+.04,E=l.h/2+.04,d=[],L=[];[[0,E,M,E,0,.25],[M,E,M,-E,.25,.7],[M,-E,0,-E,.7,1]].forEach(V=>{[1,-1].forEach(le=>{d.push(V[0]*le,V[1],0,V[2]*le,V[3],0),L.push(V[4],V[5])})});let G=new ni;G.setAttribute("position",new ai(d,3)),G.setAttribute("aL",new ai(L,1));let q=new Wr(G,xl.material.clone());q.renderOrder=16,q.frustumCulled=!1,l.gruppe.add(q),l.rahmen=q.material.uniforms});let E0=Me.farben.map(function(l,M){let E=jc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");E.fest=!0,E.platz=E.el.querySelector("i"),E.platzA=-1,E.sicht=0;let d={};return Z(ke(M)).getRGB(d,Ti),E.el.style.setProperty("--lw-f","rgb("+[d.r,d.g,d.b].map(L=>Math.round((L*.42+.58)*255)).join(",")+")"),E.wo=function(){return E.sicht},E}),Io=[],_d=[],T0=new Float32Array(Se),yd=new Float32Array(Se),Md=g(),ou=g(),mi=g(),Ir=g();for(let l=0;l<Se;l++)Io.push(g()),_d.push({x:0,y:0,w:0});let Fl=new ni,A0=new Float32Array(Se*6),bd=new Float32Array(Se*2);Fl.setAttribute("position",new tn(A0,3).setUsage(Js)),Fl.setAttribute("aA",new tn(bd,1).setUsage(Js));let lu=new Wr(Fl,new gn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},ct)));lu.frustumCulled=!1,lu.renderOrder=5,J.add(lu);let Sd=-1,R0=0,cu=1.4,uu=null;function C0(){let l=Math.tan(bo*Math.PI/360),M=ye.aspect<.8;!uu&&ea&&(uu=ea.closest(".lw-text"));let E=uu?uu.offsetTop:0;return(E>20?1-2*Math.max(M?120:96,E-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function E1(l,M){let E=Math.tan(ye.fov*Math.PI/360),[d,L,G]=gt;if(M>4.7&&M<L.oben_s-3||M>L.unten_s+4.6&&M<G.oben_s-2.4){ye.getWorldDirection(tr),Md.setFromMatrixColumn(ye.matrixWorld,0),ou.setFromMatrixColumn(ye.matrixWorld,1);let ue=0;for(let he=0;he<Se;he++){let ot=_d[he];Qs(he,M,La,Io[he],Ir),ot.w=2*Math.max(.5,Hi.copy(Io[he]).sub(ye.position).dot(tr))*E/innerHeight,Hi.copy(Io[he]).project(ye),ot.x=(Hi.x*.5+.5)*innerWidth,ot.y=(-Hi.y*.5+.5)*innerHeight,ue=Math.max(ue,ot.y),Qs(he,M+.85,La,mi,Ir),mi.project(ye),T0[he]=(mi.x*.5+.5)*innerWidth}let pe=ue+(c?46:70);for(let he=0;he<Se;he++)yd[he]=v(T0[he],70,innerWidth-70);let He=1-x(xt+2.6,xt+4.2,M);for(let he=0;he<Se;he++){let ot=E0[he],ut=_d[he],me=te(he),Mt=c?4.9+.5*he:5+.29*he,an,wt;if(c)an=x(me-.83,me-.63,M)*(he<Se-1?1-x(me-.05,me+.13,M):1-x(me+.35,me+.7,M)),wt=x(me-.83,me-.63,M);else{an=x(me-.95,me-.45,M)*He,wt=x(me-.4,me-.15,M)*(he<Se-1?1-x(me+Qt-.65,me+Qt-.42,M):1)*(1-x(xt+1.6,xt+2.6,M));let Tt=v(Math.round((M-Ut)/Qt),0,Se-1),ht=x(Ut-1.2,Ut-.7,M)*(1-x(xt+.4,xt+1.2,M));he!==Tt&&(an*=1-.55*ht)}let je=he===d.leit?x(ci+.05,ci+1.05,M)*(1-x(d.oben_s-3.9,d.oben_s-2.7,M)):he===L.leit?x(d.unten_s+5.2,d.unten_s+6.2,M)*(1-x(L.oben_s-3.9,L.oben_s-2.7,M)):he===G.leit?x(L.unten_s+5.2,L.unten_s+6.2,M)*(1-x(G.oben_s-3.9,G.oben_s-2.7,M)):0;an=Math.max(an,je),wt=Math.max(wt,x(.5,1,je));{let Tt=je>.02?he===d.leit?d.leitText:he===L.leit?L.leitText:G.leitText:Me.farben[he][1];ot.platz.textContent!==Tt&&(ot.el.classList.toggle("lw-leit",je>.02),ot.platz.textContent=Tt,ot.breit=Math.max(ot.el.offsetWidth,ot.platz.offsetWidth)+8||0)}ot.sicht=an,ot.ort.copy(Io[he]).addScaledVector(Md,(yd[he]-ut.x)*ut.w).addScaledVector(ou,(ut.y-pe)*ut.w),Math.abs(wt-ot.platzA)>.004&&(ot.platzA=wt,ot.platz.style.opacity=wt.toFixed(3));let it=(pe-15-ut.y-10)/Math.max(1,pe-ut.y);Hi.copy(Io[he]).addScaledVector(ou,-10*ut.w),mi.copy(Hi).addScaledVector(Md,(yd[he]-ut.x)*ut.w*it).addScaledVector(ou,-(pe-15-ut.y-10)*ut.w),A0.set([Hi.x,Hi.y,Hi.z,mi.x,mi.y,mi.z],he*6),bd[he*2]=an*.22,bd[he*2+1]=an*.8}Fl.attributes.position.needsUpdate=!0,Fl.attributes.aA.needsUpdate=!0}else for(let ue=0;ue<Se;ue++)E0[ue].sicht=0;lu.visible=!1;let V=v(Math.floor((M-Ut)/Qt)+1,0,Se);V>Sd&&Sd>=0&&bi>0&&Pt-R0>.09&&(R0=Pt,en.ereignis("bahn",V-1)),Sd=V;let le=x(bt-1.5,bt+1.2,M),ae=Nc.material.uniforms;if(Nc.visible=le>.001,Nc.visible){ye.getWorldDirection(tr);let ue=2*Math.max(.5,Hi.copy(ym).sub(ye.position).dot(tr))*E/innerHeight;cu+=(C0()-cu)*(1-Math.exp(-l*5)),ae.uStark.value=le,ae.uGlimm.value=xe.uPuls.value*.7,ae.uUnruhe.value=.8-.1*wo,ae.uBunt.value=.6+.1*wo,Of(Nc,ym,3.2+wo*1.5+xe.uPuls.value*1.2,(24+wo*13)*(c?.7:1),ue)}}window.addEventListener("resize",sd),sd(),Jc();let Nl=r==="z"||r==="z1"||r==="z3"?1:r==="zz"||r==="z2"||r==="z4"||a?2:0,Bl=null,hu=-1,wd=Nl?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let E=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(E==="auto"?"":"z-index:"+E),t.insertAdjacentElement("afterend",l);let d=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],L=d.map(function(je){let it=document.createElement("canvas"),Tt=96,ht=Tt/2,ve=it.getContext("2d");it.width=it.height=Tt;let qt=function(ft,pn,bn,oi,jn){let xi=ve.createRadialGradient(0,0,0,0,0,bn);xi.addColorStop(0,oi),xi.addColorStop(.3,jn),xi.addColorStop(1,"rgba(0,0,0,0)"),ve.save(),ve.translate(ht,ht),ve.scale(ft,pn),ve.fillStyle=xi,ve.beginPath(),ve.arc(0,0,bn,0,6.2832),ve.fill(),ve.restore()};return ve.globalCompositeOperation="lighter",qt(1,1,ht*.5,"#ffffff",je),qt(1,.085,ht,"#ffffff",je),qt(.085,1,ht,"#ffffff",je),it}),G=[],q=1,V=0,le=0,ae=!0,ue=0,pe=Math.random(),He=0,he=0,ot=0,ut=function(){q=Math.min(c?1.25:1.5,window.devicePixelRatio||1),V=innerWidth,le=innerHeight,l.width=Math.round(V*q),l.height=Math.round(le*q),ae=!0};ut(),window.addEventListener("resize",ut);let me=(je,it)=>je+(it-je)*Math.random(),Mt=(Nl===2?120:64)*(c?.6:1),an=Nl===2?1.3:1;function wt(je,it){let Tt=je[2]-je[0],ht=je[3]-je[1],ve=it%1*2*(Tt+ht);return ve<Tt?[ve-Tt/2,-ht/2]:ve<Tt+ht?[Tt/2,ve-Tt-ht/2]:ve<2*Tt+ht?[Tt/2-(ve-Tt-ht),ht/2]:[-Tt/2,ht/2-(ve-2*Tt-ht)]}return{stoss(je){let it=je[2]-je[0],Tt=je[3]-je[1],ht=Math.hypot(it,Tt)/2;he=(je[0]+je[2])/2,ot=(je[1]+je[3])/2;for(let ve=0;ve<Mt;ve++){let qt=Math.random()*6.2832,ft=me(.42,1.12)*ht*(Math.random()<.2?1.2:1),pn=me(1.7,2.6);G.push({x:Math.cos(qt)*it*.04,y:Math.sin(qt)*Tt*.04,vx:Math.cos(qt)*ft*pn,vy:Math.sin(qt)*ft*pn*.8-me(0,30),zug:pn,fall:me(18,46)*an,r:me(8,17)*(Math.random()<.14?1.6:1)*an*(c?.8:1),alt:-me(0,.12),leben:me(1.3,2.5),f:ve%d.length,ph:Math.random()*6.28,fl:me(7,15),a:me(.65,1)})}},bild(je,it,Tt){if(it&&(he=(it[0]+it[2])/2,ot=(it[1]+it[3])/2),it&&Tt){if(ue-=je,ue<=0){ue=(Nl===2?.1:.2)*me(.5,1.5);let ht;if(Math.random()<.45){let ve=Math.random()*6.2832,qt=c?12.5:14.4,ft=Math.min(it[2]-it[0],qt*22)/2+me(6,22),pn=qt*1.25+me(6,16);ht=[Math.cos(ve)*ft,(it[3]-it[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-qt*1.25+Math.sin(ve)*pn]}else ht=wt(it,Math.random());G.push({x:ht[0],y:ht[1],vx:ht[0]*.012,vy:ht[1]*.012-4,zug:1,fall:0,r:me(8,15)*an*(c?.8:1),alt:0,leben:me(1,1.7),f:Math.floor(Math.random()*d.length),ph:Math.random()*6.28,fl:me(5,9),a:me(.6,.95)})}if(Nl===2&&(pe=(pe+je/4.4)%1,He-=je,He<=0)){He=.014;let ht=wt(it,pe);G.push({x:ht[0],y:ht[1],vx:0,vy:0,zug:1,fall:0,r:me(9,15),alt:0,leben:me(.4,.7),f:Math.random()<.5?7:Math.floor(pe*7),ph:0,fl:0,a:.85})}}if(!G.length){ae||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),ae=!0);return}ae=!1,M.setTransform(q,0,0,q,0,0),M.clearRect(0,0,V,le),M.globalCompositeOperation="lighter",G.length>320&&G.splice(0,G.length-320);for(let ht=G.length-1;ht>=0;ht--){let ve=G[ht];if(ve.alt+=je,ve.alt>=ve.leben){G.splice(ht,1);continue}if(ve.alt<0)continue;let qt=Math.exp(-je*ve.zug);ve.vx*=qt,ve.vy=ve.vy*qt+ve.fall*je,ve.x+=ve.vx*je,ve.y+=ve.vy*je;let ft=ve.alt/ve.leben,pn=ve.a*Math.min(1,ve.alt*14)*(ft>.55?1-(ft-.55)/.45:1)*(ve.fl?.62+.38*Math.sin(ve.ph+ve.alt*ve.fl):1),bn=ve.r*(1-.35*ft);pn<=.01||(M.globalAlpha=pn,M.drawImage(L[ve.f],he+ve.x-bn,ot+ve.y-bn,bn*2,bn*2))}M.globalAlpha=1}}})():null,Ed=new so,Ol=I,Td=!0,Ad=!document.hidden,Pt=0,zl=null,fu=-99,Rd=null,du=0,P0=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Ad=!document.hidden,Ad&&(Ed.getDelta(),pu(1500),Jt.letzt=0,requestAnimationFrame(Ld))}),window.addEventListener("resize",function(){pu(1500)});let Cd=g(),mr=g(),kl=g(),Pd=g(),ca=new Ri,T1=new Ri,A1=new Ri,R1=new Ys,Id=g(),C1=new Ri;function P1(l,M){let E=1-x(-1.5,1.5,l),d=M&&En<X.zuend?1-x(ze+.0015,X.zuend-.005,En):0,L=M?1-d:1;go.a.material.uniforms.uDa.value=L,go.b.visible=d>.002,go.b.material.uniforms.uDa.value=d,gl.a.visible=E*L>.001,gl.a.material.uniforms.uHell.value=E*L,gl.b.visible=E*d>.002,gl.b.material.uniforms.uHell.value=E*d,d>.002&&(Id.set(0,-l,0),[go.b,gl.b].forEach(function(G){G.quaternion.copy(Ro),G.position.copy(Id).applyQuaternion(Ro).negate().add(Id)})),vo.quaternion.copy(M?Ro:C1)}function Ld(){if(!Ad)return;requestAnimationFrame(Ld);let l=Math.min(Ed.getDelta(),.05);if(Ps)return;Pt+=l;let M=En<0;M?Gs=ta:Gs+=(ta-Gs)*(1-Math.exp(-l*6.5)),Math.abs(ta-Gs)<2e-5&&(Gs=ta),En=Mn(Gs),Zc=Ve(Gs);let E=Gs>zt,d=E&&Zc<1?r1(Zc):En,L=E?$e:0,G=E?d+(zt-Ln):En;M&&(ed=G),bi+=((G-ed)/Math.max(l,.001)-bi)*(1-Math.exp(-l*8)),ed=G,Wm=En;let q=Zf(d)+L,V=bl(d)+L;Df(V,Td?9:l),du+=((V-(Rd===null?V:Rd))/Math.max(l,.001)-du)*(1-Math.exp(-l*10)),Rd=V,xe.uZug.value=v(du*.11,-1.3,1.3),xe.uFront.value=V,xe.uZeit.value=Pt,qf.uniforms.uZeit.value=Pt%10,xe.uPuls.value*=Math.exp(-l*2.2),xe.uFluss.value+=l*(.85+1.25*Math.max(0,du)),xe.uNebel.value=1-x(-3,2,V),vo.visible=xe.uNebel.value>.001,Rr+=(na-Rr)*(1-Math.exp(-l*3.5)),sa+=(ia-sa)*(1-Math.exp(-l*3.5)),Na+=((ra?1:0)-Na)*(1-Math.exp(-l*5)),xe.uMausAn.value=Na,ra&&xe.uMaus.value.set(na,-ia),aa*=Math.exp(-l*1.4),El+=(aa-El)*(1-Math.exp(-l*5));let le=v(Rr+El,-1.4,1.4);Qv(Gs,le),Jv(),zl===null?V>=0&&i.classList.add("lw-gebrochen"):zl<0&&V>=0?(fu=Pt,i.classList.add("lw-gebrochen"),xe.uWelle0.value.set(Qr.x,Qr.y,Qr.z,Pt),en.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):V<-.3&&zl>=-.3&&i.classList.remove("lw-gebrochen"),zl=V,P0!==null&&(fu=Pt-P0,xe.uWelle0.value.set(Qr.x,Qr.y,Qr.z,fu));let ae=Pt-fu,ue=ae<6?Math.exp(-ae*1.7):0,pe=ae<2?Math.exp(-ae*11):0,He=ae<3?Math.exp(-ae*2.4)*(1-Math.exp(-ae*22)):0,he=x(-2,-1.3,V),ot=x(-1.5,-1,V)*(1-x(14,22,V)),ut=.44*(1-x(-1.6,-.9,V)),me=Math.exp(-Math.pow((V+.86)/.1,2));xl.material.uniforms.uZeichne.value=he,xl.material.uniforms.uAn.value=1-x(12,20,V)*.9+me*1.5,xl.visible=he>0&&V<24,Ua.uniforms.uLicht.value=ot,Sm.uniforms.uLicht.value=ot,Ua.uniforms.uBruch.value=ue,Ua.uniforms.uGlut.value=x(at-2.5,at+.1,V)*(1-x(10,20,V)*.7)+ue*1.2,Ua.uniforms.uFarbig.value=x(-.1,.3,V),vl.visible=kf.visible=ot>.002,_l.material.uniforms.uInnen.value=v((V-at)/-at,0,1)*1.15,_l.visible=V>at&&V<26;let Mt=x(-2,-1.3,V)*(1-x(.6,3.5,V)),an=I+(Math.sin(Pt*.5)*.012+Rr*.13)*Mt;Math.abs(an-Ol)>1e-5&&(Ol+=(an-Ol)*(1-Math.exp(-l*7)),Ov(Ol)),_o.rotation.z=Ol-I+ut,_o.rotation.x=sa*.1*Mt,_o.rotation.y=Math.sin(Pt*.3)*.03+Rr*.06*Mt,wr.material.uniforms.uBruch.value=ue,wr.material.uniforms.uGrell.value=pe,wr.material.uniforms.uRest.value=x(-.05,.4,V)*(1-x(3,7,V)),wr.visible=V>-.1&&V<8,ur.material.uniforms.uR.value=ae*.16,ur.material.uniforms.uA.value=ae<5?Math.exp(-ae*1.1)*1.4:0,ur.visible=ae<5,xe.bandHell.value=1+ue*.9;let wt=-1,je=-1,it=0,Tt=0;if(gt.forEach((Ue,Dt)=>{let un=v((V-Ue.oben_s)/(Ue.unten_s+.4-Ue.oben_s),0,1),Yn=x(Ue.s+1,Ue.s+2.6,q),gi=x(Ue.oben_s-2.2,Ue.oben_s-.3,V);Ue.auf=un,Ue.fern=Yn,Ue.flaeche.uAuf.value=un,Ue.schein.uAn.value=x(.1,1,un),Ue.rahmen.uZeichne.value=gi,Ue.rahmen.uAn.value=1-.8*x(.05,.9,un),Ue.gruppe.visible=gi>0&&q<Ue.s+9,un>.985&&Yn<.03&&(wt=Dt),un>.3&&Yn<.6&&(je=Dt),un>.805&&!Ue.fertig?(Ue.fertig=!0,zl!==null&&bi>1e-5&&(Ue.moment=Pt,xe.uWelle0.value.set(pt,-Ue.s,0,Pt),xe.uWelle1.value.set(pt,-Ue.s,0,Pt),en.ereignis("werk",Dt),hu=Dt)):un<.5&&(Ue.fertig=!1);let Kn=Pt-Ue.moment,Rn=Kn<3?Math.exp(-Kn*3.2)*(1-Math.exp(-Kn*30)):0;Ue.flaeche.uBlitz.value=Rn,Ue.schein.uAn.value*=1+2.6*Rn,Ue.ring.visible=Kn<4.5,Ue.ring.visible&&(Ue.ring.material.uniforms.uR.value=Kn*.2+.12,Ue.ring.material.uniforms.uA.value=Math.exp(-Kn*1.2)*1.1),it=Math.max(it,Rn),Tt=Math.max(Tt,Kn<3?Math.exp(-Kn*2.6)*(1-Math.exp(-Kn*22)):0);let vi=wt===Dt?1:0;Ue.gruppe.rotation.y+=(Rr*.09*vi-Ue.gruppe.rotation.y)*(1-Math.exp(-l*4)),Ue.gruppe.rotation.x+=(sa*.06*vi-Ue.gruppe.rotation.x)*(1-Math.exp(-l*4))}),V>dt[0]-9&&!jr.length&&(jr=Wf.map(Ue=>yl(Ue,0))),wt===0&&jr.length){Hc+=l;let Ue=gt[0].flaeche;Hc>4.2?(Ue.uBild.value=jr[kc],kc=(kc+1)%jr.length,Ue.uBild2.value=jr[kc],Ue.uMisch.value=0,Hc=0):Ue.uBild2.value!==zc&&(Ue.uMisch.value=x(3,4.2,Hc))}if(V>dt[1]-12&&Gv(),zn){let Ue=gt[1].auf>.5&&gt[1].fern<.6,Dt=Er<0||gt[1].fertig;if(Ue&&Dt&&zn.paused){Er>=0&&zn.currentTime<Er-.3&&(zn.currentTime=Er);let Yn=zn.play();Yn&&Yn.catch&&Yn.catch(function(){})}else(!Ue||!Dt)&&!zn.paused&&zn.pause();Er>=0&&!gt[1].fertig&&zn.paused&&zn.readyState>=1&&!zn.seeking&&Math.abs(zn.currentTime-Er)>.05&&(zn.currentTime=Er);let un=gt[1].flaeche;un.uMisch.value+=((hr&&Ue?1:0)-un.uMisch.value)*(1-Math.exp(-l*3))}if(V>dt[2]-12&&Wv(),es){let Ue=gt[2],Dt=Ue.fertig&&Ue.fern<.6;if(Dt&&es.paused){let un=es.play();un&&un.catch&&un.catch(function(){})}else!Dt&&!es.paused&&(es.pause(),Ue.fertig||(es.currentTime=0));Ue.flaeche.uMisch.value+=((Ml&&Dt?1:0)-Ue.flaeche.uMisch.value)*(1-Math.exp(-l*3))}let ht=pr>0&&Pt-pr>=0&&Pt-pr<2?Math.exp(-(Pt-pr)*9)*.6:0;Cs.strength=.5+.22*x(.3,1,En)+pe*.9+ue*.2+it*.45+ht*.5,qf.uniforms.uSaum.value=7e-4*x(-.5,.5,V)+ue*.012+Math.min(.004,Math.abs(bi)*.02)*x(-.6,.4,V);let ve=Dm(q),qt=Pt-pr,ft=pr>0&&qt>=0&&qt<3?Math.exp(-qt*2.6)*(1-Math.exp(-qt*22)):0,pn=Am(q)+He*1.3+Tt*.55+ft*.45,bn=Rm(q)+le*.3*ve+Math.sin(Pt*.17)*.015*ve,oi=Cm(q)-sa*.5*ve+Math.sin(Pt*.23)*.03*ve;if(mr.set(Lm(q)+Math.sin(bn)*pn,-q+oi,Math.cos(bn)*pn),Eo.set(Im(q)+le*.42*ve,-q-Pm(q)-x(bt-6,bt-1,q)*cu-sa*.2*ve,0),He>.001&&(mr.x+=Math.sin(ae*41)*.05*He,mr.y+=Math.cos(ae*53)*.05*He),ft>.001&&(mr.x+=Math.sin(qt*37)*.025*ft,mr.y+=Math.cos(qt*47)*.03*ft),c){let Ue=gt[0],Dt=x(ci-.2,ci+1.3,V)*(1-x(Ue.oben_s-7,Ue.oben_s-3.2,V))*1.05;mr.x-=Dt,Eo.x-=Dt}{let Ue=x(.15,.85,_e(En)),Dt=En>=ze,un=Ue*Na*(1-x(X.eng[0],X.zuend-.002,En));ca.identity(),Pd.set(0,1,0),Ue>.001&&En<X.zuend&&(kl.set(0,-V,0),Dt||ca.slerp(T1.copy(Ro).invert(),Ue),ca.multiply(A1.setFromEuler(R1.set(sa*.05*un,Rr*.07*un,0))),mr.sub(kl).applyQuaternion(ca).add(kl),Eo.sub(kl).applyQuaternion(ca).add(kl),Pd.applyQuaternion(ca)),P1(V,Dt)}ye.position.copy(mr),ye.up.copy(Pd),ye.lookAt(Eo),vo.position.copy(mr),xe.uFokus.value=mr.distanceTo(Eo);let jn=x(X.zuend-.004,X.zuend+.004,En)*(1-x(be-.01,be+.02,En));ye.rotateZ(v(bi*1.4,-.07,.07)*(1-.7*x(1,6,q))*(1-jn)-le*.055*ve*(1-.6*jn));let xi=bo+v(Math.abs(bi)*70,0,7)+He*6+Tt*3.5+ft*2.5;Math.abs(ye.fov-xi)>.01&&(ye.fov+=(xi-ye.fov)*(1-Math.exp(-l*6)),ye.updateProjectionMatrix()),ye.updateMatrixWorld(),w1(l,En,V),E1(l,V);for(let Ue=0;Ue<To.length;Ue++){let Dt=To[Ue];Dt.wo&&Dt.zeige(Dt.wo())}if(Bl=null,Jf.forEach((Ue,Dt)=>{let un=gt[Dt],Yn=je===Dt;if(Yn){un.gruppe.updateMatrixWorld();let gi=1e9,Kn=1e9,Rn=-1e9,vi=-1e9;for(let hi=0;hi<4;hi++){Cd.set((hi%2?.5:-.5)*un.b,(hi<2?.5:-.5)*un.h,0).applyMatrix4(un.gruppe.matrixWorld).project(ye);let Ot=(Cd.x*.5+.5)*innerWidth,Qi=(-Cd.y*.5+.5)*innerHeight;gi=Math.min(gi,Ot),Kn=Math.min(Kn,Qi),Rn=Math.max(Rn,Ot),vi=Math.max(vi,Qi)}Ue.style.left=gi+"px",Ue.style.top=Kn+"px",Ue.style.width=Rn-gi+"px",Ue.style.height=vi-Kn+"px",Bl=[gi,Kn,Rn,vi]}Ue.hidden===Yn&&(Ue.hidden=!Yn,!Yn&&Cr&&Cr.classList.remove("lw-tauchen"))}),wd&&(hu>=0&&(Bl&&je===hu&&wd.stoss(Bl),hu=-1),wd.bild(l,Bl,je>=0&&gt[je].fertig&&!Ps)),wl){let Ue=performance.now(),Dt=Ue-Vm,un=!Kf&&En<.02,Yn=Ue<$f&&Dt>250,gi=Ba>.5&&En<ze,Kn=(un||Yn||Dt>(gi?900:1800)&&En<Vc-.04)&&!Ps&&En<Vc-.005;if(wl.classList.toggle("lw-an",Kn),wl.classList.toggle("lw-gross",un||Yn||gi&&Dt>2600),Yf){let Rn=un?"Nach unten scrollen":je>=0?c?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Yf.textContent!==Rn&&(Yf.textContent=Rn)}}En<Vc-.01&&(dr*=Math.exp(-l*.8)),en.stille(dr),en.takt(l,d,bi,V>=0,x(.86,Vc+.02,En)),vl.visible&&(Em.forEach(Ue=>{Ue.userData.s=Ue.visible,Ue.visible=!1}),Bi.setRenderTarget(zf),Bi.clear(),Bi.render(J,ye),Bi.setRenderTarget(null),Em.forEach(Ue=>{Ue.visible=Ue.userData.s})),Fa.render(l),Td&&(Td=!1,i.classList.add("lw-bereit"),pu(c?5e3:3500),setTimeout(function(){jr.length||(jr=Wf.map((Dt,un)=>yl(Dt,un*450)))},3200)),I1()}let Jt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function pu(l){Jt.ruhBis=Math.max(Jt.ruhBis,performance.now()+l),Jt.t=0,Jt.n=0}function Dd(l){let M=Jt.stufe,E=fe[M],d=fe[l],L=performance.now();if(l>M&&L-Jt.hochZeit<2e4&&(Jt.gesperrt[M]=!0),l<M&&(Jt.hochZeit=L),Jt.stufe=l,Jt.gut=0,Jt.schlecht=0,Jt.wechsel++,i.setAttribute("data-lw-stufe",l),xe.uMenge.value=d.menge,d.pr!==E.pr||d.schein!==E.schein){de=d.schein,Bi.setPixelRatio(d.pr);let G=En;sd(),En=G,Wm=G}pu(1500)}function I1(){let l=performance.now(),M=Jt.letzt?(l-Jt.letzt)/1e3:0;if(Jt.letzt=l,!M||l<Jt.ruhBis){Jt.t=0,Jt.n=0;return}if(M>.2){Jt.t=0,Jt.n=0;return}if(Jt.t+=M,Jt.n++,Jt.t<2)return;let E=Jt.n/Jt.t;Jt.bps=E,Jt.t=0,Jt.n=0,Jt.pruef&&(E<Jt.pruef*1.1&&(Jt.fest=!0),Jt.pruef=0),E<(c?42:30)?(Jt.gut=0,++Jt.schlecht>=(c?2:3)&&Jt.stufe<fe.length-1&&!Jt.fest&&(Dd(Jt.stufe+1),Jt.pruef=E)):E>50?(Jt.schlecht=0,++Jt.gut>=(c?8:5)&&Jt.stufe>0&&!Jt.gesperrt[Jt.stufe-1]&&(Jt.fest=!1,Dd(Jt.stufe-1))):(Jt.schlecht=0,Jt.gut=0)}n.has("p")&&(js=v(parseFloat(n.get("p"))||0,0,kt),ta=js,Yc=Mn(js));let Ud=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),L1={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Ud&&js===null){let l=Ji.find(M=>M.ort===Ud[1])||Ji.find(M=>M.ort===L1[Ud[1]]);l&&l.von>0&&(Wc((l.von+l.bis)/2,!0),Jc(),Kf=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:En,pp:Gs,t3:Zc,ppMax:kt,pS:zt,w3:qe,ort:Fm(Math.max(0,Gs)),tau:Zf(Math.max(0,En)),front:xe.uFront.value,leicht:c,abstand:Xf,ton:en.zustand(),pegel:en.pegel(),voraus:en.voraus?en.voraus():null,tonAn:en.laeuft(),leiser:en.leiser(),neigung:Rr+El,sEin:at,funke:[pi.x,pi.y,pi.z],punktOk:l1,film:zn?+zn.currentTime.toFixed(2):null,filmLaeuft:zn?!zn.paused:null,s2:en.s2?en.s2():null,zuTon:Nn.map(l=>[+(l.vor||0).toFixed(3),l.tonDa?1:0,+l.blitzZeit.toFixed(2)]),zeit:+Pt.toFixed(3)}},wolke:function(){return St.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Pi.map(l=>[+St[l].vz.toFixed(2),+(St[l].g-St[l].reise).toFixed(3),+St[l].t.toFixed(2),Math.round(St[l].sx),Math.round(St[l].sy),St[l].zeigen?1:0,+St[l].lbl.toFixed(2),+(St[l].nah||0).toFixed(2),(St[l].spruch||"").replace(/<[^>]+>/g,""),+(St[l].bew||0).toFixed(2),St[l].schweif])},wolkeStand:function(){return{g:(bl(Math.max(0,En))-Rt)/(st-Rt),geburt:_e(Math.max(0,En)),wunschLetzt:Co,wunschAb:ld,zeit:Pt,roh:$m(Math.max(0,En)),dehnF:Ws.f}},roh:function(l){return $m(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Oa.toFixed(2)};return Pi.forEach(M=>{let E=St[M];if(E.zeigen){l.zeigen++;return}if(E.t>0){l.fliegt++;return}if(E.sperre>Pt){l.sperre++;return}if(!(E.g-E.reise-cd>.035)){l.baldLos++;return}if(!gd(E,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return Pi.forEach(M=>{let E=St[M],d=E.schild;if(!d||!d.da)return;let L=+d.el.style.opacity;if(!(L>.05))return;let G=d.el.getBoundingClientRect();l.push({text:(E.spruch||"").replace(/<[^>]+>/g,""),a:+L.toFixed(2),x0:Math.round(G.left),y0:Math.round(G.top),x1:Math.round(G.right),y1:Math.round(G.bottom),t:+E.t.toFixed(2),vz:+E.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(Is),funke:[Math.round(hs),Math.round(Pr)],tempo:+Oa.toFixed(3),g:+cd.toFixed(3),winkel:+n0.toFixed(3),punkte:St.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+za.toFixed(3),kEng:+Vi.toFixed(3),koll:+nr.toFixed(3),rRing:+iu.toFixed(3),ring:zi.visible,front:+xe.uFront.value.toFixed(3),sZuend:U,zuendZeit:pr,strahl:Qn.visible,eingemuendet:+w0.toFixed(2),funke:[xo.visible,+xo.material.uniforms.uStark.value.toFixed(3),+xo.scale.x.toFixed(4)],zufluesse:Nn.map(l=>[+lt(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:Qn.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:En>=ze,umweltGedreht:go.b.visible?+go.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=fe[Jt.stufe];return{stufe:Jt.stufe,von:fe.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(Jt.bps),wechsel:Jt.wechsel,gesperrt:Object.keys(Jt.gesperrt).join(",")}},stufe:function(l){return Dd(v(l|0,0,fe.length-1)),fe[Jt.stufe]},szene:J,oeffne:Gm,zu:Xc,klang:en,schild:jc,schilder:To,kamera:ye,zeiger:function(l,M){na=l,ia=M,ra=!0,jf=!0,qm+=.05},setze:function(l,M){if(l===null){js=null,Jc();return}js=v(+l||0,0,kt),ta=js,Yc=Mn(js),M&&(Gs=js,En=-1)},ppVon:nn,roh:function(l){return id(l)}},(function(){let M=[],E=[],d=null;try{J.traverse(function(L){L.visible||(M.push(L),L.visible=!0),L.frustumCulled&&(E.push(L),L.frustumCulled=!1)}),d=new Ai(32,32,{type:os}),Bi.setRenderTarget(d),Bi.render(J,ye)}catch(L){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",L)}finally{try{Bi.setRenderTarget(null),d&&d.dispose()}catch{}M.forEach(function(L){L.visible=!1}),E.forEach(function(L){L.frustumCulled=!0})}})(),requestAnimationFrame(Ld)})();
