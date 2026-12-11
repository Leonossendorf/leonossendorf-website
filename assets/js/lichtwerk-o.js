/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var Z0=0,fp=1,Y0=2;var dp=1,K0=2,pr=3,Js=0,Yi=1,Ni=2,Qs=0,Ga=1,ba=2,pp=3,mp=4,ch=5,ga=100,$0=101,J0=102,Q0=103,j0=104,eg=200,uh=201,tg=202,ng=203,Pu=204,Ho=205,ig=206,sg=207,rg=208,ag=209,og=210,lg=211,cg=212,ug=213,hg=214,hh=0,fh=1,dh=2,Wa=3,ph=4,mh=5,gh=6,vh=7,gp=0,fg=1,dg=2,zr=0,xh=1,_h=2,yh=3,Mh=4,pg=5,bh=6,Jo=7;var vp=300,Qa=301,ja=302,Sh=303,wh=304,dc=306,Iu=1e3,ma=1001,Lu=1002,as=1003,mg=1004;var pc=1005;var Is=1006,Eh=1007;var Sa=1008;var mr=1009,xp=1010,_p=1011,Qo=1012,Th=1013,wa=1014,ks=1015,os=1016,Ah=1017,Rh=1018,eo=1020,yp=35902,Mp=1021,bp=1022,Ss=1023,Sp=1024,wp=1025,Va=1026,qa=1027,Ep=1028,Ch=1029,Tp=1030,Ph=1031;var Ih=1033,mc=33776,gc=33777,vc=33778,xc=33779,Lh=35840,Dh=35841,Uh=35842,Fh=35843,Nh=36196,Bh=37492,Oh=37496,zh=37808,kh=37809,Hh=37810,Vh=37811,Gh=37812,Wh=37813,qh=37814,Xh=37815,Zh=37816,Yh=37817,Kh=37818,$h=37819,Jh=37820,Qh=37821,_c=36492,jh=36494,ef=36495,Ap=36283,tf=36284,nf=36285,sf=36286;var Hl=2300,Du=2301,Cu=2302,ep=2400,tp=2401,np=2402;var gg=3200,vg=3201;var xg=0,_g=1,kr="",Fi="srgb",Xa="srgb-linear",Vl="linear",Gn="srgb";var Ha=7680;var ip=519,yg=512,Mg=513,bg=514,Rp=515,Sg=516,wg=517,Eg=518,Tg=519,sp=35044,Hs=35048;var Cp="300 es",fr=2e3,Gl=2001,Nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},is=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rd=Math.PI/180,Uu=180/Math.PI;function jo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(is[i&255]+is[i>>8&255]+is[i>>16&255]+is[i>>24&255]+"-"+is[e&255]+is[e>>8&255]+"-"+is[e>>16&15|64]+is[e>>24&255]+"-"+is[t&63|128]+is[t>>8&255]+"-"+is[t>>16&255]+is[t>>24&255]+is[n&255]+is[n>>8&255]+is[n>>16&255]+is[n>>24&255]).toLowerCase()}function Pn(i,e,t){return Math.max(e,Math.min(t,i))}function H1(i,e){return(i%e+e)%e}function Cd(i,e,t){return(1-t)*i+t*e}function Dl(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ys(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class i{constructor(e,t,n,s,r,a,o,u,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,c)}set(e,t,n,s,r,a,o,u,c){let p=this.elements;return p[0]=e,p[1]=s,p[2]=o,p[3]=t,p[4]=r,p[5]=u,p[6]=n,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],u=n[6],c=n[1],p=n[4],m=n[7],_=n[2],v=n[5],g=n[8],R=s[0],S=s[3],y=s[6],W=s[1],B=s[4],D=s[7],ne=s[2],X=s[5],J=s[8];return r[0]=a*R+o*W+u*ne,r[3]=a*S+o*B+u*X,r[6]=a*y+o*D+u*J,r[1]=c*R+p*W+m*ne,r[4]=c*S+p*B+m*X,r[7]=c*y+p*D+m*J,r[2]=_*R+v*W+g*ne,r[5]=_*S+v*B+g*X,r[8]=_*y+v*D+g*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8];return t*a*p-t*o*c-n*r*p+n*o*u+s*r*c-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8],m=p*a-o*c,_=o*u-p*r,v=c*r-a*u,g=t*m+n*_+s*v;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/g;return e[0]=m*R,e[1]=(s*c-p*n)*R,e[2]=(o*n-s*a)*R,e[3]=_*R,e[4]=(p*t-s*u)*R,e[5]=(s*r-o*t)*R,e[6]=v*R,e[7]=(n*u-c*t)*R,e[8]=(a*t-n*r)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let u=Math.cos(r),c=Math.sin(r);return this.set(n*u,n*c,-n*(u*a+c*o)+a+e,-s*c,s*u,-s*(-c*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pd.makeScale(e,t)),this}rotate(e){return this.premultiply(Pd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pd=new yn;function Pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ag(){let i=Vo("canvas");return i.style.display="block",i}var v0={};function to(i){i in v0||(v0[i]=!0,console.warn(i))}function Rg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Cg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var x0=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_0=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V1(){let i={enabled:!0,workingColorSpace:Xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gn&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gn&&(s.r=zo(s.r),s.g=zo(s.g),s.b=zo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kr?Vl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xa]:{primaries:e,whitePoint:n,transfer:Vl,toXYZ:x0,fromXYZ:_0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fi},outputColorSpaceConfig:{drawingBufferColorSpace:Fi}},[Fi]:{primaries:e,whitePoint:n,transfer:Gn,toXYZ:x0,fromXYZ:_0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fi}}}),i}var Ln=V1();function Fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var To,Fu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{To===void 0&&(To=Vo("canvas")),To.width=e.width,To.height=e.height;let n=To.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=To}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fr(t[n]/255)*255):t[n]=Fr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},G1=0,Wl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=jo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Id(s[a].image)):r.push(Id(s[a]))}else r=Id(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Id(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var W1=0,Zi=class i extends Nr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ma,s=ma,r=Is,a=Sa,o=Ss,u=mr,c=i.DEFAULT_ANISOTROPY,p=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=jo(),this.name="",this.source=new Wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Iu:e.x=e.x-Math.floor(e.x);break;case ma:e.x=e.x<0?0:1;break;case Lu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Iu:e.y=e.y-Math.floor(e.y);break;case ma:e.y=e.y<0?0:1;break;case Lu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zi.DEFAULT_IMAGE=null;Zi.DEFAULT_MAPPING=vp;Zi.DEFAULT_ANISOTROPY=1;var qn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,c=u[0],p=u[4],m=u[8],_=u[1],v=u[5],g=u[9],R=u[2],S=u[6],y=u[10];if(Math.abs(p-_)<.01&&Math.abs(m-R)<.01&&Math.abs(g-S)<.01){if(Math.abs(p+_)<.1&&Math.abs(m+R)<.1&&Math.abs(g+S)<.1&&Math.abs(c+v+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(c+1)/2,D=(v+1)/2,ne=(y+1)/2,X=(p+_)/4,J=(m+R)/4,oe=(g+S)/4;return B>D&&B>ne?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=X/n,r=J/n):D>ne?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=X/s,r=oe/s):ne<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(ne),n=J/r,s=oe/r),this.set(n,s,r,t),this}let W=Math.sqrt((S-g)*(S-g)+(m-R)*(m-R)+(_-p)*(_-p));return Math.abs(W)<.001&&(W=1),this.x=(S-g)/W,this.y=(m-R)/W,this.z=(_-p)/W,this.w=Math.acos((c+v+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this.z=Pn(this.z,e.z,t.z),this.w=Pn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this.z=Pn(this.z,e,t),this.w=Pn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nu=class extends Nr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qn(0,0,e,t),this.scissorTest=!1,this.viewport=new qn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Is,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Zi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Nu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ql=class extends Zi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=as,this.minFilter=as,this.wrapR=ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bu=class extends Zi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=as,this.minFilter=as,this.wrapR=ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let u=n[s+0],c=n[s+1],p=n[s+2],m=n[s+3],_=r[a+0],v=r[a+1],g=r[a+2],R=r[a+3];if(o===0){e[t+0]=u,e[t+1]=c,e[t+2]=p,e[t+3]=m;return}if(o===1){e[t+0]=_,e[t+1]=v,e[t+2]=g,e[t+3]=R;return}if(m!==R||u!==_||c!==v||p!==g){let S=1-o,y=u*_+c*v+p*g+m*R,W=y>=0?1:-1,B=1-y*y;if(B>Number.EPSILON){let ne=Math.sqrt(B),X=Math.atan2(ne,y*W);S=Math.sin(S*X)/ne,o=Math.sin(o*X)/ne}let D=o*W;if(u=u*S+_*D,c=c*S+v*D,p=p*S+g*D,m=m*S+R*D,S===1-o){let ne=1/Math.sqrt(u*u+c*c+p*p+m*m);u*=ne,c*=ne,p*=ne,m*=ne}}e[t]=u,e[t+1]=c,e[t+2]=p,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],u=n[s+1],c=n[s+2],p=n[s+3],m=r[a],_=r[a+1],v=r[a+2],g=r[a+3];return e[t]=o*g+p*m+u*v-c*_,e[t+1]=u*g+p*_+c*m-o*v,e[t+2]=c*g+p*v+o*_-u*m,e[t+3]=p*g-o*m-u*_-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,u=Math.sin,c=o(n/2),p=o(s/2),m=o(r/2),_=u(n/2),v=u(s/2),g=u(r/2);switch(a){case"XYZ":this._x=_*p*m+c*v*g,this._y=c*v*m-_*p*g,this._z=c*p*g+_*v*m,this._w=c*p*m-_*v*g;break;case"YXZ":this._x=_*p*m+c*v*g,this._y=c*v*m-_*p*g,this._z=c*p*g-_*v*m,this._w=c*p*m+_*v*g;break;case"ZXY":this._x=_*p*m-c*v*g,this._y=c*v*m+_*p*g,this._z=c*p*g+_*v*m,this._w=c*p*m-_*v*g;break;case"ZYX":this._x=_*p*m-c*v*g,this._y=c*v*m+_*p*g,this._z=c*p*g-_*v*m,this._w=c*p*m+_*v*g;break;case"YZX":this._x=_*p*m+c*v*g,this._y=c*v*m+_*p*g,this._z=c*p*g-_*v*m,this._w=c*p*m-_*v*g;break;case"XZY":this._x=_*p*m-c*v*g,this._y=c*v*m-_*p*g,this._z=c*p*g+_*v*m,this._w=c*p*m+_*v*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],u=t[9],c=t[2],p=t[6],m=t[10],_=n+o+m;if(_>0){let v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(p-u)*v,this._y=(r-c)*v,this._z=(a-s)*v}else if(n>o&&n>m){let v=2*Math.sqrt(1+n-o-m);this._w=(p-u)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+c)/v}else if(o>m){let v=2*Math.sqrt(1+o-n-m);this._w=(r-c)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(u+p)/v}else{let v=2*Math.sqrt(1+m-n-o);this._w=(a-s)/v,this._x=(r+c)/v,this._y=(u+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,u=t._y,c=t._z,p=t._w;return this._x=n*p+a*o+s*c-r*u,this._y=s*p+a*u+r*o-n*c,this._z=r*p+a*c+n*u-s*o,this._w=a*p-n*o-s*u-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let u=1-o*o;if(u<=Number.EPSILON){let v=1-t;return this._w=v*a+t*this._w,this._x=v*n+t*this._x,this._y=v*s+t*this._y,this._z=v*r+t*this._z,this.normalize(),this}let c=Math.sqrt(u),p=Math.atan2(c,o),m=Math.sin((1-t)*p)/c,_=Math.sin(t*p)/c;return this._w=a*m+this._w*_,this._x=n*m+this._x*_,this._y=s*m+this._y*_,this._z=r*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(y0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(y0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,u=e.w,c=2*(a*s-o*n),p=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+u*c+a*m-o*p,this.y=n+u*p+o*c-r*m,this.z=s+u*m+r*p-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this.z=Pn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this.z=Pn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,u=t.z;return this.x=s*u-r*o,this.y=r*a-n*u,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ld.copy(this).projectOnVector(e),this.sub(Ld)}reflect(e){return this.sub(Ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ld=new j,y0=new Pi,va=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ys.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ys.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ys.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ys):Ys.fromBufferAttribute(r,a),Ys.applyMatrix4(e.matrixWorld),this.expandByPoint(Ys);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),su.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),su.copy(n.boundingBox)),su.applyMatrix4(e.matrixWorld),this.union(su)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ys),Ys.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ul),ru.subVectors(this.max,Ul),Ao.subVectors(e.a,Ul),Ro.subVectors(e.b,Ul),Co.subVectors(e.c,Ul),la.subVectors(Ro,Ao),ca.subVectors(Co,Ro),Ba.subVectors(Ao,Co);let t=[0,-la.z,la.y,0,-ca.z,ca.y,0,-Ba.z,Ba.y,la.z,0,-la.x,ca.z,0,-ca.x,Ba.z,0,-Ba.x,-la.y,la.x,0,-ca.y,ca.x,0,-Ba.y,Ba.x,0];return!Dd(t,Ao,Ro,Co,ru)||(t=[1,0,0,0,1,0,0,0,1],!Dd(t,Ao,Ro,Co,ru))?!1:(au.crossVectors(la,ca),t=[au.x,au.y,au.z],Dd(t,Ao,Ro,Co,ru))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ys).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ys).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pr=[new j,new j,new j,new j,new j,new j,new j,new j],Ys=new j,su=new va,Ao=new j,Ro=new j,Co=new j,la=new j,ca=new j,Ba=new j,Ul=new j,ru=new j,au=new j,Oa=new j;function Dd(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oa.fromArray(i,r);let o=s.x*Math.abs(Oa.x)+s.y*Math.abs(Oa.y)+s.z*Math.abs(Oa.z),u=e.dot(Oa),c=t.dot(Oa),p=n.dot(Oa);if(Math.max(-Math.max(u,c,p),Math.min(u,c,p))>o)return!1}return!0}var q1=new va,Fl=new j,Ud=new j,xa=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fl.subVectors(e,this.center);let t=Fl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fl.copy(e.center).add(Ud)),this.expandByPoint(Fl.copy(e.center).sub(Ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ir=new j,Fd=new j,ou=new j,ua=new j,Nd=new j,lu=new j,Bd=new j,Za=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ir.copy(this.origin).addScaledVector(this.direction,t),Ir.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fd.copy(e).add(t).multiplyScalar(.5),ou.copy(t).sub(e).normalize(),ua.copy(this.origin).sub(Fd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ou),o=ua.dot(this.direction),u=-ua.dot(ou),c=ua.lengthSq(),p=Math.abs(1-a*a),m,_,v,g;if(p>0)if(m=a*u-o,_=a*o-u,g=r*p,m>=0)if(_>=-g)if(_<=g){let R=1/p;m*=R,_*=R,v=m*(m+a*_+2*o)+_*(a*m+_+2*u)+c}else _=r,m=Math.max(0,-(a*_+o)),v=-m*m+_*(_+2*u)+c;else _=-r,m=Math.max(0,-(a*_+o)),v=-m*m+_*(_+2*u)+c;else _<=-g?(m=Math.max(0,-(-a*r+o)),_=m>0?-r:Math.min(Math.max(-r,-u),r),v=-m*m+_*(_+2*u)+c):_<=g?(m=0,_=Math.min(Math.max(-r,-u),r),v=_*(_+2*u)+c):(m=Math.max(0,-(a*r+o)),_=m>0?r:Math.min(Math.max(-r,-u),r),v=-m*m+_*(_+2*u)+c);else _=a>0?-r:r,m=Math.max(0,-(a*_+o)),v=-m*m+_*(_+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Fd).addScaledVector(ou,_),v}intersectSphere(e,t){Ir.subVectors(e.center,this.origin);let n=Ir.dot(this.direction),s=Ir.dot(Ir)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,u,c=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,_=this.origin;return c>=0?(n=(e.min.x-_.x)*c,s=(e.max.x-_.x)*c):(n=(e.max.x-_.x)*c,s=(e.min.x-_.x)*c),p>=0?(r=(e.min.y-_.y)*p,a=(e.max.y-_.y)*p):(r=(e.max.y-_.y)*p,a=(e.min.y-_.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-_.z)*m,u=(e.max.z-_.z)*m):(o=(e.max.z-_.z)*m,u=(e.min.z-_.z)*m),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ir)!==null}intersectTriangle(e,t,n,s,r){Nd.subVectors(t,e),lu.subVectors(n,e),Bd.crossVectors(Nd,lu);let a=this.direction.dot(Bd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ua.subVectors(this.origin,e);let u=o*this.direction.dot(lu.crossVectors(ua,lu));if(u<0)return null;let c=o*this.direction.dot(Nd.cross(ua));if(c<0||u+c>a)return null;let p=-o*ua.dot(Bd);return p<0?null:this.at(p/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class i{constructor(e,t,n,s,r,a,o,u,c,p,m,_,v,g,R,S){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,c,p,m,_,v,g,R,S)}set(e,t,n,s,r,a,o,u,c,p,m,_,v,g,R,S){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=u,y[2]=c,y[6]=p,y[10]=m,y[14]=_,y[3]=v,y[7]=g,y[11]=R,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Po.setFromMatrixColumn(e,0).length(),r=1/Po.setFromMatrixColumn(e,1).length(),a=1/Po.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(s),c=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let _=a*p,v=a*m,g=o*p,R=o*m;t[0]=u*p,t[4]=-u*m,t[8]=c,t[1]=v+g*c,t[5]=_-R*c,t[9]=-o*u,t[2]=R-_*c,t[6]=g+v*c,t[10]=a*u}else if(e.order==="YXZ"){let _=u*p,v=u*m,g=c*p,R=c*m;t[0]=_+R*o,t[4]=g*o-v,t[8]=a*c,t[1]=a*m,t[5]=a*p,t[9]=-o,t[2]=v*o-g,t[6]=R+_*o,t[10]=a*u}else if(e.order==="ZXY"){let _=u*p,v=u*m,g=c*p,R=c*m;t[0]=_-R*o,t[4]=-a*m,t[8]=g+v*o,t[1]=v+g*o,t[5]=a*p,t[9]=R-_*o,t[2]=-a*c,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let _=a*p,v=a*m,g=o*p,R=o*m;t[0]=u*p,t[4]=g*c-v,t[8]=_*c+R,t[1]=u*m,t[5]=R*c+_,t[9]=v*c-g,t[2]=-c,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let _=a*u,v=a*c,g=o*u,R=o*c;t[0]=u*p,t[4]=R-_*m,t[8]=g*m+v,t[1]=m,t[5]=a*p,t[9]=-o*p,t[2]=-c*p,t[6]=v*m+g,t[10]=_-R*m}else if(e.order==="XZY"){let _=a*u,v=a*c,g=o*u,R=o*c;t[0]=u*p,t[4]=-m,t[8]=c*p,t[1]=_*m+R,t[5]=a*p,t[9]=v*m-g,t[2]=g*m-v,t[6]=o*p,t[10]=R*m+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X1,e,Z1)}lookAt(e,t,n){let s=this.elements;return Cs.subVectors(e,t),Cs.lengthSq()===0&&(Cs.z=1),Cs.normalize(),ha.crossVectors(n,Cs),ha.lengthSq()===0&&(Math.abs(n.z)===1?Cs.x+=1e-4:Cs.z+=1e-4,Cs.normalize(),ha.crossVectors(n,Cs)),ha.normalize(),cu.crossVectors(Cs,ha),s[0]=ha.x,s[4]=cu.x,s[8]=Cs.x,s[1]=ha.y,s[5]=cu.y,s[9]=Cs.y,s[2]=ha.z,s[6]=cu.z,s[10]=Cs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],u=n[8],c=n[12],p=n[1],m=n[5],_=n[9],v=n[13],g=n[2],R=n[6],S=n[10],y=n[14],W=n[3],B=n[7],D=n[11],ne=n[15],X=s[0],J=s[4],oe=s[8],O=s[12],I=s[1],K=s[5],G=s[9],ve=s[13],ye=s[2],Ne=s[6],xe=s[10],Me=s[14],be=s[3],ke=s[7],_t=s[11],pt=s[15];return r[0]=a*X+o*I+u*ye+c*be,r[4]=a*J+o*K+u*Ne+c*ke,r[8]=a*oe+o*G+u*xe+c*_t,r[12]=a*O+o*ve+u*Me+c*pt,r[1]=p*X+m*I+_*ye+v*be,r[5]=p*J+m*K+_*Ne+v*ke,r[9]=p*oe+m*G+_*xe+v*_t,r[13]=p*O+m*ve+_*Me+v*pt,r[2]=g*X+R*I+S*ye+y*be,r[6]=g*J+R*K+S*Ne+y*ke,r[10]=g*oe+R*G+S*xe+y*_t,r[14]=g*O+R*ve+S*Me+y*pt,r[3]=W*X+B*I+D*ye+ne*be,r[7]=W*J+B*K+D*Ne+ne*ke,r[11]=W*oe+B*G+D*xe+ne*_t,r[15]=W*O+B*ve+D*Me+ne*pt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],u=e[9],c=e[13],p=e[2],m=e[6],_=e[10],v=e[14],g=e[3],R=e[7],S=e[11],y=e[15];return g*(+r*u*m-s*c*m-r*o*_+n*c*_+s*o*v-n*u*v)+R*(+t*u*v-t*c*_+r*a*_-s*a*v+s*c*p-r*u*p)+S*(+t*c*m-t*o*v-r*a*m+n*a*v+r*o*p-n*c*p)+y*(-s*o*p-t*u*m+t*o*_+s*a*m-n*a*_+n*u*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8],m=e[9],_=e[10],v=e[11],g=e[12],R=e[13],S=e[14],y=e[15],W=m*S*c-R*_*c+R*u*v-o*S*v-m*u*y+o*_*y,B=g*_*c-p*S*c-g*u*v+a*S*v+p*u*y-a*_*y,D=p*R*c-g*m*c+g*o*v-a*R*v-p*o*y+a*m*y,ne=g*m*u-p*R*u-g*o*_+a*R*_+p*o*S-a*m*S,X=t*W+n*B+s*D+r*ne;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/X;return e[0]=W*J,e[1]=(R*_*r-m*S*r-R*s*v+n*S*v+m*s*y-n*_*y)*J,e[2]=(o*S*r-R*u*r+R*s*c-n*S*c-o*s*y+n*u*y)*J,e[3]=(m*u*r-o*_*r-m*s*c+n*_*c+o*s*v-n*u*v)*J,e[4]=B*J,e[5]=(p*S*r-g*_*r+g*s*v-t*S*v-p*s*y+t*_*y)*J,e[6]=(g*u*r-a*S*r-g*s*c+t*S*c+a*s*y-t*u*y)*J,e[7]=(a*_*r-p*u*r+p*s*c-t*_*c-a*s*v+t*u*v)*J,e[8]=D*J,e[9]=(g*m*r-p*R*r-g*n*v+t*R*v+p*n*y-t*m*y)*J,e[10]=(a*R*r-g*o*r+g*n*c-t*R*c-a*n*y+t*o*y)*J,e[11]=(p*o*r-a*m*r-p*n*c+t*m*c+a*n*v-t*o*v)*J,e[12]=ne*J,e[13]=(p*R*s-g*m*s+g*n*_-t*R*_-p*n*S+t*m*S)*J,e[14]=(g*o*s-a*R*s-g*n*u+t*R*u+a*n*S-t*o*S)*J,e[15]=(a*m*s-p*o*s+p*n*u-t*m*u-a*n*_+t*o*_)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,u=e.z,c=r*a,p=r*o;return this.set(c*a+n,c*o-s*u,c*u+s*o,0,c*o+s*u,p*o+n,p*u-s*a,0,c*u-s*o,p*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,u=t._w,c=r+r,p=a+a,m=o+o,_=r*c,v=r*p,g=r*m,R=a*p,S=a*m,y=o*m,W=u*c,B=u*p,D=u*m,ne=n.x,X=n.y,J=n.z;return s[0]=(1-(R+y))*ne,s[1]=(v+D)*ne,s[2]=(g-B)*ne,s[3]=0,s[4]=(v-D)*X,s[5]=(1-(_+y))*X,s[6]=(S+W)*X,s[7]=0,s[8]=(g+B)*J,s[9]=(S-W)*J,s[10]=(1-(_+R))*J,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Po.set(s[0],s[1],s[2]).length(),a=Po.set(s[4],s[5],s[6]).length(),o=Po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ks.copy(this);let c=1/r,p=1/a,m=1/o;return Ks.elements[0]*=c,Ks.elements[1]*=c,Ks.elements[2]*=c,Ks.elements[4]*=p,Ks.elements[5]*=p,Ks.elements[6]*=p,Ks.elements[8]*=m,Ks.elements[9]*=m,Ks.elements[10]*=m,t.setFromRotationMatrix(Ks),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=fr){let u=this.elements,c=2*r/(t-e),p=2*r/(n-s),m=(t+e)/(t-e),_=(n+s)/(n-s),v,g;if(o===fr)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gl)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fr){let u=this.elements,c=1/(t-e),p=1/(n-s),m=1/(a-r),_=(t+e)*c,v=(n+s)*p,g,R;if(o===fr)g=(a+r)*m,R=-2*m;else if(o===Gl)g=r*m,R=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=2*c,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*p,u[9]=0,u[13]=-v,u[2]=0,u[6]=0,u[10]=R,u[14]=-g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Po=new j,Ks=new ai,X1=new j(0,0,0),Z1=new j(1,1,1),ha=new j,cu=new j,Cs=new j,M0=new ai,b0=new Pi,Os=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],u=s[1],c=s[5],p=s[9],m=s[2],_=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(_,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Pn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return M0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(M0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return b0.setFromEuler(this),this.setFromQuaternion(b0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Os.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y1=0,S0=new j,Io=new Pi,Lr=new ai,uu=new j,Nl=new j,K1=new j,$1=new Pi,w0=new j(1,0,0),E0=new j(0,1,0),T0=new j(0,0,1),A0={type:"added"},J1={type:"removed"},Lo={type:"childadded",child:null},Od={type:"childremoved",child:null},Ms=class i extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new Os,n=new Pi,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ai},normalMatrix:{value:new yn}}),this.matrix=new ai,this.matrixWorld=new ai,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.multiply(Io),this}rotateOnWorldAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.premultiply(Io),this}rotateX(e){return this.rotateOnAxis(w0,e)}rotateY(e){return this.rotateOnAxis(E0,e)}rotateZ(e){return this.rotateOnAxis(T0,e)}translateOnAxis(e,t){return S0.copy(e).applyQuaternion(this.quaternion),this.position.add(S0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(w0,e)}translateY(e){return this.translateOnAxis(E0,e)}translateZ(e){return this.translateOnAxis(T0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Lr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uu.copy(e):uu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lr.lookAt(Nl,uu,this.up):Lr.lookAt(uu,Nl,this.up),this.quaternion.setFromRotationMatrix(Lr),s&&(Lr.extractRotation(s.matrixWorld),Io.setFromRotationMatrix(Lr),this.quaternion.premultiply(Io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(A0),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J1),Od.child=e,this.dispatchEvent(Od),Od.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(A0),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,e,K1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,$1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let c=0,p=u.length;c<p;c++){let m=u[c];r(e.shapes,m)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(r(e.materials,this.material[u]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];s.animations.push(r(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),c=a(e.textures),p=a(e.images),m=a(e.shapes),_=a(e.skeletons),v=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),_.length>0&&(n.skeletons=_),v.length>0&&(n.animations=v),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let u=[];for(let c in o){let p=o[c];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ms.DEFAULT_UP=new j(0,1,0);Ms.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ms.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $s=new j,Dr=new j,zd=new j,Ur=new j,Do=new j,Uo=new j,R0=new j,kd=new j,Hd=new j,Vd=new j,Gd=new qn,Wd=new qn,qd=new qn,pa=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$s.subVectors(e,t),s.cross($s);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$s.subVectors(s,t),Dr.subVectors(n,t),zd.subVectors(e,t);let a=$s.dot($s),o=$s.dot(Dr),u=$s.dot(zd),c=Dr.dot(Dr),p=Dr.dot(zd),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let _=1/m,v=(c*u-o*p)*_,g=(a*p-o*u)*_;return r.set(1-v-g,g,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ur)===null?!1:Ur.x>=0&&Ur.y>=0&&Ur.x+Ur.y<=1}static getInterpolation(e,t,n,s,r,a,o,u){return this.getBarycoord(e,t,n,s,Ur)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Ur.x),u.addScaledVector(a,Ur.y),u.addScaledVector(o,Ur.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return Gd.setScalar(0),Wd.setScalar(0),qd.setScalar(0),Gd.fromBufferAttribute(e,t),Wd.fromBufferAttribute(e,n),qd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gd,r.x),a.addScaledVector(Wd,r.y),a.addScaledVector(qd,r.z),a}static isFrontFacing(e,t,n,s){return $s.subVectors(n,t),Dr.subVectors(e,t),$s.cross(Dr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $s.subVectors(this.c,this.b),Dr.subVectors(this.a,this.b),$s.cross(Dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Do.subVectors(s,n),Uo.subVectors(r,n),kd.subVectors(e,n);let u=Do.dot(kd),c=Uo.dot(kd);if(u<=0&&c<=0)return t.copy(n);Hd.subVectors(e,s);let p=Do.dot(Hd),m=Uo.dot(Hd);if(p>=0&&m<=p)return t.copy(s);let _=u*m-p*c;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(Do,a);Vd.subVectors(e,r);let v=Do.dot(Vd),g=Uo.dot(Vd);if(g>=0&&v<=g)return t.copy(r);let R=v*c-u*g;if(R<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Uo,o);let S=p*g-v*m;if(S<=0&&m-p>=0&&v-g>=0)return R0.subVectors(r,s),o=(m-p)/(m-p+(v-g)),t.copy(s).addScaledVector(R0,o);let y=1/(S+R+_);return a=R*y,o=_*y,t.copy(n).addScaledVector(Do,a).addScaledVector(Uo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fa={h:0,s:0,l:0},hu={h:0,s:0,l:0};function Xd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var fn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ln.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ln.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ln.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ln.workingColorSpace){if(e=H1(e,1),t=Pn(t,0,1),n=Pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xd(a,r,e+1/3),this.g=Xd(a,r,e),this.b=Xd(a,r,e-1/3)}return Ln.toWorkingColorSpace(this,s),this}setStyle(e,t=Fi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fi){let n=Ig[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}copyLinearToSRGB(e){return this.r=zo(e.r),this.g=zo(e.g),this.b=zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fi){return Ln.fromWorkingColorSpace(ss.copy(this),e),Math.round(Pn(ss.r*255,0,255))*65536+Math.round(Pn(ss.g*255,0,255))*256+Math.round(Pn(ss.b*255,0,255))}getHexString(e=Fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ln.workingColorSpace){Ln.fromWorkingColorSpace(ss.copy(this),t);let n=ss.r,s=ss.g,r=ss.b,a=Math.max(n,s,r),o=Math.min(n,s,r),u,c,p=(o+a)/2;if(o===a)u=0,c=0;else{let m=a-o;switch(c=p<=.5?m/(a+o):m/(2-a-o),a){case n:u=(s-r)/m+(s<r?6:0);break;case s:u=(r-n)/m+2;break;case r:u=(n-s)/m+4;break}u/=6}return e.h=u,e.s=c,e.l=p,e}getRGB(e,t=Ln.workingColorSpace){return Ln.fromWorkingColorSpace(ss.copy(this),t),e.r=ss.r,e.g=ss.g,e.b=ss.b,e}getStyle(e=Fi){Ln.fromWorkingColorSpace(ss.copy(this),e);let t=ss.r,n=ss.g,s=ss.b;return e!==Fi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fa),this.setHSL(fa.h+e,fa.s+t,fa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fa),e.getHSL(hu);let n=Cd(fa.h,hu.h,t),s=Cd(fa.s,hu.s,t),r=Cd(fa.l,hu.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ss=new fn;fn.NAMES=Ig;var Q1=0,Br=class extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=jo(),this.name="",this.type="Material",this.blending=Ga,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Ho,this.blendEquation=ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fn(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ga&&(n.blending=this.blending),this.side!==Js&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pu&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==ga&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ip&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ha&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ha&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ha&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let u=r[o];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ya=class extends Br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Os,this.combine=gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ri=new j,fu=new Ke,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sp,this.updateRanges=[],this.gpuType=ks,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fu.fromBufferAttribute(this,t),fu.applyMatrix3(e),this.setXY(t,fu.x,fu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ri.fromBufferAttribute(this,t),Ri.applyMatrix3(e),this.setXYZ(t,Ri.x,Ri.y,Ri.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ri.fromBufferAttribute(this,t),Ri.applyMatrix4(e),this.setXYZ(t,Ri.x,Ri.y,Ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ri.fromBufferAttribute(this,t),Ri.applyNormalMatrix(e),this.setXYZ(t,Ri.x,Ri.y,Ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ri.fromBufferAttribute(this,t),Ri.transformDirection(e),this.setXYZ(t,Ri.x,Ri.y,Ri.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dl(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ys(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dl(t,this.array)),t}setX(e,t){return this.normalized&&(t=ys(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dl(t,this.array)),t}setY(e,t){return this.normalized&&(t=ys(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dl(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ys(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dl(t,this.array)),t}setW(e,t){return this.normalized&&(t=ys(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ys(t,this.array),n=ys(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ys(t,this.array),n=ys(n,this.array),s=ys(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ys(t,this.array),n=ys(n,this.array),s=ys(s,this.array),r=ys(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sp&&(e.usage=this.usage),e}};var Xl=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zl=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ri=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},j1=0,Ns=new ai,Zd=new Ms,Fo=new j,Ps=new va,Bl=new va,Xi=new j,ti=class i extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?Zl:Xl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ns.makeRotationFromQuaternion(e),this.applyMatrix4(Ns),this}rotateX(e){return Ns.makeRotationX(e),this.applyMatrix4(Ns),this}rotateY(e){return Ns.makeRotationY(e),this.applyMatrix4(Ns),this}rotateZ(e){return Ns.makeRotationZ(e),this.applyMatrix4(Ns),this}translate(e,t,n){return Ns.makeTranslation(e,t,n),this.applyMatrix4(Ns),this}scale(e,t,n){return Ns.makeScale(e,t,n),this.applyMatrix4(Ns),this}lookAt(e){return Zd.lookAt(e),Zd.updateMatrix(),this.applyMatrix4(Zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ri(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ps.setFromBufferAttribute(r),this.morphTargetsRelative?(Xi.addVectors(this.boundingBox.min,Ps.min),this.boundingBox.expandByPoint(Xi),Xi.addVectors(this.boundingBox.max,Ps.max),this.boundingBox.expandByPoint(Xi)):(this.boundingBox.expandByPoint(Ps.min),this.boundingBox.expandByPoint(Ps.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(Ps.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Bl.setFromBufferAttribute(o),this.morphTargetsRelative?(Xi.addVectors(Ps.min,Bl.min),Ps.expandByPoint(Xi),Xi.addVectors(Ps.max,Bl.max),Ps.expandByPoint(Xi)):(Ps.expandByPoint(Bl.min),Ps.expandByPoint(Bl.max))}Ps.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],u=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)Xi.fromBufferAttribute(o,c),u&&(Fo.fromBufferAttribute(e,c),Xi.add(Fo)),s=Math.max(s,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let oe=0;oe<n.count;oe++)o[oe]=new j,u[oe]=new j;let c=new j,p=new j,m=new j,_=new Ke,v=new Ke,g=new Ke,R=new j,S=new j;function y(oe,O,I){c.fromBufferAttribute(n,oe),p.fromBufferAttribute(n,O),m.fromBufferAttribute(n,I),_.fromBufferAttribute(r,oe),v.fromBufferAttribute(r,O),g.fromBufferAttribute(r,I),p.sub(c),m.sub(c),v.sub(_),g.sub(_);let K=1/(v.x*g.y-g.x*v.y);isFinite(K)&&(R.copy(p).multiplyScalar(g.y).addScaledVector(m,-v.y).multiplyScalar(K),S.copy(m).multiplyScalar(v.x).addScaledVector(p,-g.x).multiplyScalar(K),o[oe].add(R),o[O].add(R),o[I].add(R),u[oe].add(S),u[O].add(S),u[I].add(S))}let W=this.groups;W.length===0&&(W=[{start:0,count:e.count}]);for(let oe=0,O=W.length;oe<O;++oe){let I=W[oe],K=I.start,G=I.count;for(let ve=K,ye=K+G;ve<ye;ve+=3)y(e.getX(ve+0),e.getX(ve+1),e.getX(ve+2))}let B=new j,D=new j,ne=new j,X=new j;function J(oe){ne.fromBufferAttribute(s,oe),X.copy(ne);let O=o[oe];B.copy(O),B.sub(ne.multiplyScalar(ne.dot(O))).normalize(),D.crossVectors(X,O);let K=D.dot(u[oe])<0?-1:1;a.setXYZW(oe,B.x,B.y,B.z,K)}for(let oe=0,O=W.length;oe<O;++oe){let I=W[oe],K=I.start,G=I.count;for(let ve=K,ye=K+G;ve<ye;ve+=3)J(e.getX(ve+0)),J(e.getX(ve+1)),J(e.getX(ve+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,v=n.count;_<v;_++)n.setXYZ(_,0,0,0);let s=new j,r=new j,a=new j,o=new j,u=new j,c=new j,p=new j,m=new j;if(e)for(let _=0,v=e.count;_<v;_+=3){let g=e.getX(_+0),R=e.getX(_+1),S=e.getX(_+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,R),a.fromBufferAttribute(t,S),p.subVectors(a,r),m.subVectors(s,r),p.cross(m),o.fromBufferAttribute(n,g),u.fromBufferAttribute(n,R),c.fromBufferAttribute(n,S),o.add(p),u.add(p),c.add(p),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(R,u.x,u.y,u.z),n.setXYZ(S,c.x,c.y,c.z)}else for(let _=0,v=t.count;_<v;_+=3)s.fromBufferAttribute(t,_+0),r.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),p.subVectors(a,r),m.subVectors(s,r),p.cross(m),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xi.fromBufferAttribute(e,t),Xi.normalize(),e.setXYZ(t,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function e(o,u){let c=o.array,p=o.itemSize,m=o.normalized,_=new c.constructor(u.length*p),v=0,g=0;for(let R=0,S=u.length;R<S;R++){o.isInterleavedBufferAttribute?v=u[R]*o.data.stride+o.offset:v=u[R]*p;for(let y=0;y<p;y++)_[g++]=c[v++]}return new tn(_,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let u=s[o],c=e(u,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let u=[],c=r[o];for(let p=0,m=c.length;p<m;p++){let _=c[p],v=e(_,n);u.push(v)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let c=n[u];e.data.attributes[u]=c.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let c=this.morphAttributes[u],p=[];for(let m=0,_=c.length;m<_;m++){let v=c[m];p.push(v.toJSON(e.data))}p.length>0&&(s[u]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(t))}let r=e.morphAttributes;for(let c in r){let p=[],m=r[c];for(let _=0,v=m.length;_<v;_++)p.push(m[_].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,p=a.length;c<p;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},C0=new ai,za=new Za,du=new xa,P0=new j,pu=new j,mu=new j,gu=new j,Yd=new j,vu=new j,I0=new j,xu=new j,kn=class extends Ms{constructor(e=new ti,t=new Ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vu.set(0,0,0);for(let u=0,c=r.length;u<c;u++){let p=o[u],m=r[u];p!==0&&(Yd.fromBufferAttribute(m,e),a?vu.addScaledVector(Yd,p):vu.addScaledVector(Yd.sub(t),p))}t.add(vu)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(r),za.copy(e.ray).recast(e.near),!(du.containsPoint(za.origin)===!1&&(za.intersectSphere(du,P0)===null||za.origin.distanceToSquared(P0)>(e.far-e.near)**2))&&(C0.copy(r).invert(),za.copy(e.ray).applyMatrix4(C0),!(n.boundingBox!==null&&za.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,za)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,_=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,R=_.length;g<R;g++){let S=_[g],y=a[S.materialIndex],W=Math.max(S.start,v.start),B=Math.min(o.count,Math.min(S.start+S.count,v.start+v.count));for(let D=W,ne=B;D<ne;D+=3){let X=o.getX(D),J=o.getX(D+1),oe=o.getX(D+2);s=_u(this,y,e,n,c,p,m,X,J,oe),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let g=Math.max(0,v.start),R=Math.min(o.count,v.start+v.count);for(let S=g,y=R;S<y;S+=3){let W=o.getX(S),B=o.getX(S+1),D=o.getX(S+2);s=_u(this,a,e,n,c,p,m,W,B,D),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let g=0,R=_.length;g<R;g++){let S=_[g],y=a[S.materialIndex],W=Math.max(S.start,v.start),B=Math.min(u.count,Math.min(S.start+S.count,v.start+v.count));for(let D=W,ne=B;D<ne;D+=3){let X=D,J=D+1,oe=D+2;s=_u(this,y,e,n,c,p,m,X,J,oe),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let g=Math.max(0,v.start),R=Math.min(u.count,v.start+v.count);for(let S=g,y=R;S<y;S+=3){let W=S,B=S+1,D=S+2;s=_u(this,a,e,n,c,p,m,W,B,D),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}};function ex(i,e,t,n,s,r,a,o){let u;if(e.side===Yi?u=n.intersectTriangle(a,r,s,!0,o):u=n.intersectTriangle(s,r,a,e.side===Js,o),u===null)return null;xu.copy(o),xu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xu);return c<t.near||c>t.far?null:{distance:c,point:xu.clone(),object:i}}function _u(i,e,t,n,s,r,a,o,u,c){i.getVertexPosition(o,pu),i.getVertexPosition(u,mu),i.getVertexPosition(c,gu);let p=ex(i,e,t,n,pu,mu,gu,I0);if(p){let m=new j;pa.getBarycoord(I0,pu,mu,gu,m),s&&(p.uv=pa.getInterpolatedAttribute(s,o,u,c,m,new Ke)),r&&(p.uv1=pa.getInterpolatedAttribute(r,o,u,c,m,new Ke)),a&&(p.normal=pa.getInterpolatedAttribute(a,o,u,c,m,new j),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let _={a:o,b:u,c,normal:new j,materialIndex:0};pa.getNormal(pu,mu,gu,_.normal),p.face=_,p.barycoord=m}return p}var Wo=class i extends ti{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],c=[],p=[],m=[],_=0,v=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new ri(c,3)),this.setAttribute("normal",new ri(p,3)),this.setAttribute("uv",new ri(m,2));function g(R,S,y,W,B,D,ne,X,J,oe,O){let I=D/J,K=ne/oe,G=D/2,ve=ne/2,ye=X/2,Ne=J+1,xe=oe+1,Me=0,be=0,ke=new j;for(let _t=0;_t<xe;_t++){let pt=_t*K-ve;for(let dn=0;dn<Ne;dn++){let Fn=dn*I-G;ke[R]=Fn*W,ke[S]=pt*B,ke[y]=ye,c.push(ke.x,ke.y,ke.z),ke[R]=0,ke[S]=0,ke[y]=X>0?1:-1,p.push(ke.x,ke.y,ke.z),m.push(dn/J),m.push(1-_t/oe),Me+=1}}for(let _t=0;_t<oe;_t++)for(let pt=0;pt<J;pt++){let dn=_+pt+Ne*_t,Fn=_+pt+Ne*(_t+1),Le=_+(pt+1)+Ne*(_t+1),je=_+(pt+1)+Ne*_t;u.push(dn,Fn,je),u.push(Fn,Le,je),be+=6}o.addGroup(v,be,O),v+=be,_+=Me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function no(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ls(i){let e={};for(let t=0;t<i.length;t++){let n=no(i[t]);for(let s in n)e[s]=n[s]}return e}function tx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ip(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ln.workingColorSpace}var Hr={clone:no,merge:ls},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=tx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yl=class extends Ms{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ai,this.projectionMatrix=new ai,this.projectionMatrixInverse=new ai,this.coordinateSystem=fr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},da=new j,L0=new Ke,D0=new Ke,rs=class extends Yl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Uu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uu*2*Math.atan(Math.tan(Rd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){da.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(da.x,da.y).multiplyScalar(-e/da.z),da.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(da.x,da.y).multiplyScalar(-e/da.z)}getViewSize(e,t){return this.getViewBounds(e,L0,D0),t.subVectors(D0,L0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/c,s*=a.width/u,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},No=-90,Bo=1,Ou=class extends Ms{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rs(No,Bo,e,t);s.layers=this.layers,this.add(s);let r=new rs(No,Bo,e,t);r.layers=this.layers,this.add(r);let a=new rs(No,Bo,e,t);a.layers=this.layers,this.add(a);let o=new rs(No,Bo,e,t);o.layers=this.layers,this.add(o);let u=new rs(No,Bo,e,t);u.layers=this.layers,this.add(u);let c=new rs(No,Bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,u]=t;for(let c of t)this.remove(c);if(e===fr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Gl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,u,c,p]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=R,e.setRenderTarget(n,5,s),e.render(t,p),e.setRenderTarget(m,_,v),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kl=class extends Zi{constructor(e,t,n,s,r,a,o,u,c,p){e=e!==void 0?e:[],t=t!==void 0?t:Qa,super(e,t,n,s,r,a,o,u,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zu=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Is}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wo(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yi,blending:Qs});r.uniforms.tEquirect.value=t;let a=new kn(s,r),o=t.minFilter;return t.minFilter===Sa&&(t.minFilter=Is),new Ou(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var $l=class extends Ms{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Os,this.environmentIntensity=1,this.environmentRotation=new Os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var qo=class extends Zi{constructor(e=null,t=1,n=1,s,r,a,o,u,c=as,p=as,m,_){super(null,a,o,u,c,p,s,r,m,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kd=new j,sx=new j,rx=new yn,Bs=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kd.subVectors(n,t).cross(sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Kd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rx.getNormalMatrix(e),s=this.coplanarPoint(Kd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ka=new xa,yu=new j,Jl=class{constructor(e=new Bs,t=new Bs,n=new Bs,s=new Bs,r=new Bs,a=new Bs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fr){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],u=s[3],c=s[4],p=s[5],m=s[6],_=s[7],v=s[8],g=s[9],R=s[10],S=s[11],y=s[12],W=s[13],B=s[14],D=s[15];if(n[0].setComponents(u-r,_-c,S-v,D-y).normalize(),n[1].setComponents(u+r,_+c,S+v,D+y).normalize(),n[2].setComponents(u+a,_+p,S+g,D+W).normalize(),n[3].setComponents(u-a,_-p,S-g,D-W).normalize(),n[4].setComponents(u-o,_-m,S-R,D-B).normalize(),t===fr)n[5].setComponents(u+o,_+m,S+R,D+B).normalize();else if(t===Gl)n[5].setComponents(o,m,R,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ka.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ka.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ka)}intersectsSprite(e){return ka.center.set(0,0,0),ka.radius=.7071067811865476,ka.applyMatrix4(e.matrixWorld),this.intersectsSphere(ka)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yu.x=s.normal.x>0?e.max.x:e.min.x,yu.y=s.normal.y>0?e.max.y:e.min.y,yu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ku=class extends Br{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hu=new j,Vu=new j,U0=new ai,Ol=new Za,Mu=new xa,$d=new j,F0=new j,Gu=class extends Ms{constructor(e=new ti,t=new ku){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hu.fromBufferAttribute(t,s-1),Vu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hu.distanceTo(Vu);e.setAttribute("lineDistance",new ri(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mu.copy(n.boundingSphere),Mu.applyMatrix4(s),Mu.radius+=r,e.ray.intersectsSphere(Mu)===!1)return;U0.copy(s).invert(),Ol.copy(e.ray).applyMatrix4(U0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,p=n.index,_=n.attributes.position;if(p!==null){let v=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let R=v,S=g-1;R<S;R+=c){let y=p.getX(R),W=p.getX(R+1),B=bu(this,e,Ol,u,y,W);B&&t.push(B)}if(this.isLineLoop){let R=p.getX(g-1),S=p.getX(v),y=bu(this,e,Ol,u,R,S);y&&t.push(y)}}else{let v=Math.max(0,a.start),g=Math.min(_.count,a.start+a.count);for(let R=v,S=g-1;R<S;R+=c){let y=bu(this,e,Ol,u,R,R+1);y&&t.push(y)}if(this.isLineLoop){let R=bu(this,e,Ol,u,g-1,v);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bu(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Hu.fromBufferAttribute(a,s),Vu.fromBufferAttribute(a,r),t.distanceSqToSegment(Hu,Vu,$d,F0)>n)return;$d.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo($d);if(!(u<e.near||u>e.far))return{distance:u,point:F0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var N0=new j,B0=new j,Or=class extends Gu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)N0.fromBufferAttribute(t,s),B0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+N0.distanceTo(B0);e.setAttribute("lineDistance",new ri(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wu=class extends Br{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},O0=new ai,rp=new Za,Su=new xa,wu=new j,_a=class extends Ms{constructor(e=new ti,t=new Wu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Su.copy(n.boundingSphere),Su.applyMatrix4(s),Su.radius+=r,e.ray.intersectsSphere(Su)===!1)return;O0.copy(s).invert(),rp.copy(e.ray).applyMatrix4(O0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=n.index,m=n.attributes.position;if(c!==null){let _=Math.max(0,a.start),v=Math.min(c.count,a.start+a.count);for(let g=_,R=v;g<R;g++){let S=c.getX(g);wu.fromBufferAttribute(m,S),z0(wu,S,u,s,e,t,this)}}else{let _=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let g=_,R=v;g<R;g++)wu.fromBufferAttribute(m,g),z0(wu,g,u,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function z0(i,e,t,n,s,r,a){let o=rp.distanceSqToPoint(i);if(o<t){let u=new j;rp.closestPointToPoint(i,u),u.applyMatrix4(n);let c=s.ray.origin.distanceTo(u);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var dr=class extends Ms{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xo=class extends Zi{constructor(e,t,n,s,r,a,o,u,c){super(e,t,n,s,r,a,o,u,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Is,this.magFilter=r!==void 0?r:Is,this.generateMipmaps=!1;let p=this;function m(){p.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Ql=class extends Zi{constructor(e,t,n,s,r,a,o,u,c,p=Va){if(p!==Va&&p!==qa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===Va&&(n=wa),n===void 0&&p===qa&&(n=eo),super(null,s,r,a,o,u,p,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:as,this.minFilter=u!==void 0?u:as,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ls=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,u=r-1,c;for(;o<=u;)if(s=Math.floor(o+(u-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)u=s-1;else{u=s;break}if(s=u,n[s]===a)return s/(r-1);let p=n[s],_=n[s+1]-p,v=(a-p)/_;return(s+v)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),u=t||(a.isVector2?new Ke:new j);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new j,s=[],r=[],a=[],o=new j,u=new ai;for(let v=0;v<=e;v++){let g=v/e;s[v]=this.getTangentAt(g,new j)}r[0]=new j,a[0]=new j;let c=Number.MAX_VALUE,p=Math.abs(s[0].x),m=Math.abs(s[0].y),_=Math.abs(s[0].z);p<=c&&(c=p,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),_<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let v=1;v<=e;v++){if(r[v]=r[v-1].clone(),a[v]=a[v-1].clone(),o.crossVectors(s[v-1],s[v]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pn(s[v-1].dot(s[v]),-1,1));r[v].applyMatrix4(u.makeRotationAxis(o,g))}a[v].crossVectors(s[v],r[v])}if(t===!0){let v=Math.acos(Pn(r[0].dot(r[e]),-1,1));v/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(v=-v);for(let g=1;g<=e;g++)r[g].applyMatrix4(u.makeRotationAxis(s[g],v*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zo=class extends Ls{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new Ke){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,u=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),m=Math.sin(this.aRotation),_=u-this.aX,v=c-this.aY;u=_*p-v*m+this.aX,c=_*m+v*p+this.aY}return n.set(u,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qu=class extends Zo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lp(){let i=0,e=0,t=0,n=0;function s(r,a,o,u){i=r,e=o,t=-3*r+3*a-2*o-u,n=2*r-2*a+o+u}return{initCatmullRom:function(r,a,o,u,c){s(a,o,c*(o-r),c*(u-a))},initNonuniformCatmullRom:function(r,a,o,u,c,p,m){let _=(a-r)/c-(o-r)/(c+p)+(o-a)/p,v=(o-a)/p-(u-a)/(p+m)+(u-o)/m;_*=p,v*=p,s(a,o,_,v)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Eu=new j,Jd=new Lp,Qd=new Lp,jd=new Lp,Xu=class extends Ls{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new j){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:u===0&&o===r-1&&(o=r-2,u=1);let c,p;this.closed||o>0?c=s[(o-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),c=Eu);let m=s[o%r],_=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(Eu.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),v),R=Math.pow(m.distanceToSquared(_),v),S=Math.pow(_.distanceToSquared(p),v);R<1e-4&&(R=1),g<1e-4&&(g=R),S<1e-4&&(S=R),Jd.initNonuniformCatmullRom(c.x,m.x,_.x,p.x,g,R,S),Qd.initNonuniformCatmullRom(c.y,m.y,_.y,p.y,g,R,S),jd.initNonuniformCatmullRom(c.z,m.z,_.z,p.z,g,R,S)}else this.curveType==="catmullrom"&&(Jd.initCatmullRom(c.x,m.x,_.x,p.x,this.tension),Qd.initCatmullRom(c.y,m.y,_.y,p.y,this.tension),jd.initCatmullRom(c.z,m.z,_.z,p.z,this.tension));return n.set(Jd.calc(u),Qd.calc(u),jd.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function k0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,u=i*o;return(2*t-2*n+r+a)*u+(-3*t+3*n-2*r-a)*o+r*i+t}function ax(i,e){let t=1-i;return t*t*e}function ox(i,e){return 2*(1-i)*i*e}function lx(i,e){return i*i*e}function zl(i,e,t,n){return ax(i,e)+ox(i,t)+lx(i,n)}function cx(i,e){let t=1-i;return t*t*t*e}function ux(i,e){let t=1-i;return 3*t*t*i*e}function hx(i,e){return 3*(1-i)*i*i*e}function fx(i,e){return i*i*i*e}function kl(i,e,t,n,s){return cx(i,e)+ux(i,t)+hx(i,n)+fx(i,s)}var jl=class extends Ls{constructor(e=new Ke,t=new Ke,n=new Ke,s=new Ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ke){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kl(e,s.x,r.x,a.x,o.x),kl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zu=class extends Ls{constructor(e=new j,t=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kl(e,s.x,r.x,a.x,o.x),kl(e,s.y,r.y,a.y,o.y),kl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ec=class extends Ls{constructor(e=new Ke,t=new Ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ke){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yu=class extends Ls{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends Ls{constructor(e=new Ke,t=new Ke,n=new Ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ke){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zl(e,s.x,r.x,a.x),zl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ku=class extends Ls{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zl(e,s.x,r.x,a.x),zl(e,s.y,r.y,a.y),zl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends Ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ke){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,u=s[a===0?a:a-1],c=s[a],p=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(k0(o,u.x,c.x,p.x,m.x),k0(o,u.y,c.y,p.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ke().fromArray(s))}return this}},ap=Object.freeze({__proto__:null,ArcCurve:qu,CatmullRomCurve3:Xu,CubicBezierCurve:jl,CubicBezierCurve3:Zu,EllipseCurve:Zo,LineCurve:ec,LineCurve3:Yu,QuadraticBezierCurve:tc,QuadraticBezierCurve3:Ku,SplineCurve:nc}),$u=class extends Ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ap[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],u=o.getLength(),c=u===0?0:1-a/u;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let c=0;c<u.length;c++){let p=u[c];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ap[s.type]().fromJSON(s))}return this}},ic=class extends $u{constructor(e){super(),this.type="Path",this.currentPoint=new Ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ec(this.currentPoint.clone(),new Ke(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new tc(this.currentPoint.clone(),new Ke(e,t),new Ke(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new jl(this.currentPoint.clone(),new Ke(e,t),new Ke(n,s),new Ke(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new nc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,u){let c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+c,t+p,n,s,r,a,o,u),this}absellipse(e,t,n,s,r,a,o,u){let c=new Zo(e,t,n,s,r,a,o,u);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Yo=class extends ic{constructor(e){super(e),this.uuid=jo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ic().fromJSON(s))}return this}},dx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Lg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,u,c,p,m,_,v;if(n&&(r=xx(i,e,r,t)),i.length>80*t){o=c=i[0],u=p=i[1];for(let g=t;g<s;g+=t)m=i[g],_=i[g+1],m<o&&(o=m),_<u&&(u=_),m>c&&(c=m),_>p&&(p=_);v=Math.max(c-o,p-u),v=v!==0?32767/v:0}return sc(r,a,t,o,u,v,0),a}};function Lg(i,e,t,n,s){let r,a;if(s===Cx(i,e,t,n)>0)for(r=e;r<t;r+=n)a=H0(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=H0(r,i[r],i[r+1],a);return a&&rf(a,a.next)&&(ac(a),a=a.next),a}function Ka(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rf(t,t.next)||li(t.prev,t,t.next)===0)){if(ac(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Sx(i,n,s,r);let o=i,u,c;for(;i.prev!==i.next;){if(u=i.prev,c=i.next,r?mx(i,n,s,r):px(i)){e.push(u.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ac(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=gx(Ka(i),e,t),sc(i,e,t,n,s,r,2)):a===2&&vx(i,e,t,n,s,r):sc(Ka(i),e,t,n,s,r,1);break}}}function px(i){let e=i.prev,t=i,n=i.next;if(li(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,u=t.y,c=n.y,p=s<r?s<a?s:a:r<a?r:a,m=o<u?o<c?o:c:u<c?u:c,_=s>r?s>a?s:a:r>a?r:a,v=o>u?o>c?o:c:u>c?u:c,g=n.next;for(;g!==e;){if(g.x>=p&&g.x<=_&&g.y>=m&&g.y<=v&&Oo(s,o,r,u,a,c,g.x,g.y)&&li(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(li(s,r,a)>=0)return!1;let o=s.x,u=r.x,c=a.x,p=s.y,m=r.y,_=a.y,v=o<u?o<c?o:c:u<c?u:c,g=p<m?p<_?p:_:m<_?m:_,R=o>u?o>c?o:c:u>c?u:c,S=p>m?p>_?p:_:m>_?m:_,y=op(v,g,e,t,n),W=op(R,S,e,t,n),B=i.prevZ,D=i.nextZ;for(;B&&B.z>=y&&D&&D.z<=W;){if(B.x>=v&&B.x<=R&&B.y>=g&&B.y<=S&&B!==s&&B!==a&&Oo(o,p,u,m,c,_,B.x,B.y)&&li(B.prev,B,B.next)>=0||(B=B.prevZ,D.x>=v&&D.x<=R&&D.y>=g&&D.y<=S&&D!==s&&D!==a&&Oo(o,p,u,m,c,_,D.x,D.y)&&li(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;B&&B.z>=y;){if(B.x>=v&&B.x<=R&&B.y>=g&&B.y<=S&&B!==s&&B!==a&&Oo(o,p,u,m,c,_,B.x,B.y)&&li(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;D&&D.z<=W;){if(D.x>=v&&D.x<=R&&D.y>=g&&D.y<=S&&D!==s&&D!==a&&Oo(o,p,u,m,c,_,D.x,D.y)&&li(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function gx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!rf(s,r)&&Dg(s,n,n.next,r)&&rc(s,r)&&rc(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ac(n),ac(n.next),n=i=r),n=n.next}while(n!==i);return Ka(n)}function vx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tx(a,o)){let u=Ug(a,o);a=Ka(a,a.next),u=Ka(u,u.next),sc(a,e,t,n,s,r,0),sc(u,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function xx(i,e,t,n){let s=[],r,a,o,u,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,u=r<a-1?e[r+1]*n:i.length,c=Lg(i,o,u,n,!1),c===c.next&&(c.steiner=!0),s.push(Ex(c));for(s.sort(_x),r=0;r<s.length;r++)t=yx(s[r],t);return t}function _x(i,e){return i.x-e.x}function yx(i,e){let t=Mx(i,e);if(!t)return e;let n=Ug(t,i);return Ka(n,n.next),Ka(t,t.next)}function Mx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>n&&(n=_,s=t.x<t.next.x?t:t.next,_===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,u=s.x,c=s.y,p=1/0,m;t=s;do r>=t.x&&t.x>=u&&r!==t.x&&Oo(a<c?r:n,a,u,c,a<c?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),rc(t,i)&&(m<p||m===p&&(t.x>s.x||t.x===s.x&&bx(s,t)))&&(s=t,p=m)),t=t.next;while(t!==o);return s}function bx(i,e){return li(i.prev,i,e.prev)<0&&li(e.next,i,i.next)<0}function Sx(i,e,t,n){let s=i;do s.z===0&&(s.z=op(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wx(s)}function wx(i){let e,t,n,s,r,a,o,u,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(u=c;o>0||u>0&&n;)o!==0&&(u===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function op(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ex(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Oo(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Tx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ax(i,e)&&(rc(i,e)&&rc(e,i)&&Rx(i,e)&&(li(i.prev,i,e.prev)||li(i,e.prev,e))||rf(i,e)&&li(i.prev,i,i.next)>0&&li(e.prev,e,e.next)>0)}function li(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rf(i,e){return i.x===e.x&&i.y===e.y}function Dg(i,e,t,n){let s=Au(li(i,e,t)),r=Au(li(i,e,n)),a=Au(li(t,n,i)),o=Au(li(t,n,e));return!!(s!==r&&a!==o||s===0&&Tu(i,t,e)||r===0&&Tu(i,n,e)||a===0&&Tu(t,i,n)||o===0&&Tu(t,e,n))}function Tu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Au(i){return i>0?1:i<0?-1:0}function Ax(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Dg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function rc(i,e){return li(i.prev,i,i.next)<0?li(i,e,i.next)>=0&&li(i,i.prev,e)>=0:li(i,e,i.prev)<0||li(i,i.next,e)<0}function Rx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ug(i,e){let t=new lp(i.i,i.x,i.y),n=new lp(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function H0(i,e,t,n){let s=new lp(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ac(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lp(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ko=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];V0(e),G0(n,e);let a=e.length;t.forEach(V0);for(let u=0;u<t.length;u++)s.push(a),a+=t[u].length,G0(n,t[u]);let o=dx.triangulate(n,s);for(let u=0;u<o.length;u+=3)r.push(o.slice(u,u+3));return r}};function V0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function G0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var oc=class i extends ti{constructor(e=new Yo([new Ke(.5,.5),new Ke(-.5,.5),new Ke(-.5,-.5),new Ke(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,u=e.length;o<u;o++){let c=e[o];a(c)}this.setAttribute("position",new ri(s,3)),this.setAttribute("uv",new ri(r,2)),this.computeVertexNormals();function a(o){let u=[],c=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,v=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:v-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,W=t.UVGenerator!==void 0?t.UVGenerator:Px,B,D=!1,ne,X,J,oe;y&&(B=y.getSpacedPoints(p),D=!0,_=!1,ne=y.computeFrenetFrames(p,!1),X=new j,J=new j,oe=new j),_||(S=0,v=0,g=0,R=0);let O=o.extractPoints(c),I=O.shape,K=O.holes;if(!ko.isClockWise(I)){I=I.reverse();for(let Ae=0,Ze=K.length;Ae<Ze;Ae++){let N=K[Ae];ko.isClockWise(N)&&(K[Ae]=N.reverse())}}let ve=ko.triangulateShape(I,K),ye=I;for(let Ae=0,Ze=K.length;Ae<Ze;Ae++){let N=K[Ae];I=I.concat(N)}function Ne(Ae,Ze,N){return Ze||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ae.clone().addScaledVector(Ze,N)}let xe=I.length,Me=ve.length;function be(Ae,Ze,N){let zt,Ge,yt,He=Ae.x-Ze.x,Jt=Ae.y-Ze.y,bt=N.x-Ae.x,F=N.y-Ae.y,A=He*He+Jt*Jt,ce=He*F-Jt*bt;if(Math.abs(ce)>Number.EPSILON){let Te=Math.sqrt(A),Oe=Math.sqrt(bt*bt+F*F),Ce=Ze.x-Jt/Te,Bt=Ze.y+He/Te,ut=N.x-F/Oe,ot=N.y+bt/Oe,Tn=((ut-Ce)*F-(ot-Bt)*bt)/(He*F-Jt*bt);zt=Ce+He*Tn-Ae.x,Ge=Bt+Jt*Tn-Ae.y;let We=zt*zt+Ge*Ge;if(We<=2)return new Ke(zt,Ge);yt=Math.sqrt(We/2)}else{let Te=!1;He>Number.EPSILON?bt>Number.EPSILON&&(Te=!0):He<-Number.EPSILON?bt<-Number.EPSILON&&(Te=!0):Math.sign(Jt)===Math.sign(F)&&(Te=!0),Te?(zt=-Jt,Ge=He,yt=Math.sqrt(A)):(zt=He,Ge=Jt,yt=Math.sqrt(A/2))}return new Ke(zt/yt,Ge/yt)}let ke=[];for(let Ae=0,Ze=ye.length,N=Ze-1,zt=Ae+1;Ae<Ze;Ae++,N++,zt++)N===Ze&&(N=0),zt===Ze&&(zt=0),ke[Ae]=be(ye[Ae],ye[N],ye[zt]);let _t=[],pt,dn=ke.concat();for(let Ae=0,Ze=K.length;Ae<Ze;Ae++){let N=K[Ae];pt=[];for(let zt=0,Ge=N.length,yt=Ge-1,He=zt+1;zt<Ge;zt++,yt++,He++)yt===Ge&&(yt=0),He===Ge&&(He=0),pt[zt]=be(N[zt],N[yt],N[He]);_t.push(pt),dn=dn.concat(pt)}for(let Ae=0;Ae<S;Ae++){let Ze=Ae/S,N=v*Math.cos(Ze*Math.PI/2),zt=g*Math.sin(Ze*Math.PI/2)+R;for(let Ge=0,yt=ye.length;Ge<yt;Ge++){let He=Ne(ye[Ge],ke[Ge],zt);it(He.x,He.y,-N)}for(let Ge=0,yt=K.length;Ge<yt;Ge++){let He=K[Ge];pt=_t[Ge];for(let Jt=0,bt=He.length;Jt<bt;Jt++){let F=Ne(He[Jt],pt[Jt],zt);it(F.x,F.y,-N)}}}let Fn=g+R;for(let Ae=0;Ae<xe;Ae++){let Ze=_?Ne(I[Ae],dn[Ae],Fn):I[Ae];D?(J.copy(ne.normals[0]).multiplyScalar(Ze.x),X.copy(ne.binormals[0]).multiplyScalar(Ze.y),oe.copy(B[0]).add(J).add(X),it(oe.x,oe.y,oe.z)):it(Ze.x,Ze.y,0)}for(let Ae=1;Ae<=p;Ae++)for(let Ze=0;Ze<xe;Ze++){let N=_?Ne(I[Ze],dn[Ze],Fn):I[Ze];D?(J.copy(ne.normals[Ae]).multiplyScalar(N.x),X.copy(ne.binormals[Ae]).multiplyScalar(N.y),oe.copy(B[Ae]).add(J).add(X),it(oe.x,oe.y,oe.z)):it(N.x,N.y,m/p*Ae)}for(let Ae=S-1;Ae>=0;Ae--){let Ze=Ae/S,N=v*Math.cos(Ze*Math.PI/2),zt=g*Math.sin(Ze*Math.PI/2)+R;for(let Ge=0,yt=ye.length;Ge<yt;Ge++){let He=Ne(ye[Ge],ke[Ge],zt);it(He.x,He.y,m+N)}for(let Ge=0,yt=K.length;Ge<yt;Ge++){let He=K[Ge];pt=_t[Ge];for(let Jt=0,bt=He.length;Jt<bt;Jt++){let F=Ne(He[Jt],pt[Jt],zt);D?it(F.x,F.y+B[p-1].y,B[p-1].x+N):it(F.x,F.y,m+N)}}}Le(),je();function Le(){let Ae=s.length/3;if(_){let Ze=0,N=xe*Ze;for(let zt=0;zt<Me;zt++){let Ge=ve[zt];Et(Ge[2]+N,Ge[1]+N,Ge[0]+N)}Ze=p+S*2,N=xe*Ze;for(let zt=0;zt<Me;zt++){let Ge=ve[zt];Et(Ge[0]+N,Ge[1]+N,Ge[2]+N)}}else{for(let Ze=0;Ze<Me;Ze++){let N=ve[Ze];Et(N[2],N[1],N[0])}for(let Ze=0;Ze<Me;Ze++){let N=ve[Ze];Et(N[0]+xe*p,N[1]+xe*p,N[2]+xe*p)}}n.addGroup(Ae,s.length/3-Ae,0)}function je(){let Ae=s.length/3,Ze=0;Nt(ye,Ze),Ze+=ye.length;for(let N=0,zt=K.length;N<zt;N++){let Ge=K[N];Nt(Ge,Ze),Ze+=Ge.length}n.addGroup(Ae,s.length/3-Ae,1)}function Nt(Ae,Ze){let N=Ae.length;for(;--N>=0;){let zt=N,Ge=N-1;Ge<0&&(Ge=Ae.length-1);for(let yt=0,He=p+S*2;yt<He;yt++){let Jt=xe*yt,bt=xe*(yt+1),F=Ze+zt+Jt,A=Ze+Ge+Jt,ce=Ze+Ge+bt,Te=Ze+zt+bt;Gt(F,A,ce,Te)}}}function it(Ae,Ze,N){u.push(Ae),u.push(Ze),u.push(N)}function Et(Ae,Ze,N){Dt(Ae),Dt(Ze),Dt(N);let zt=s.length/3,Ge=W.generateTopUV(n,s,zt-3,zt-2,zt-1);Rn(Ge[0]),Rn(Ge[1]),Rn(Ge[2])}function Gt(Ae,Ze,N,zt){Dt(Ae),Dt(Ze),Dt(zt),Dt(Ze),Dt(N),Dt(zt);let Ge=s.length/3,yt=W.generateSideWallUV(n,s,Ge-6,Ge-3,Ge-2,Ge-1);Rn(yt[0]),Rn(yt[1]),Rn(yt[3]),Rn(yt[1]),Rn(yt[2]),Rn(yt[3])}function Dt(Ae){s.push(u[Ae*3+0]),s.push(u[Ae*3+1]),s.push(u[Ae*3+2])}function Rn(Ae){r.push(Ae.x),r.push(Ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ix(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ap[s.type]().fromJSON(s)),new i(n,e.options)}},Px={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],c=e[s*3],p=e[s*3+1];return[new Ke(r,a),new Ke(o,u),new Ke(c,p)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],u=e[t*3+2],c=e[n*3],p=e[n*3+1],m=e[n*3+2],_=e[s*3],v=e[s*3+1],g=e[s*3+2],R=e[r*3],S=e[r*3+1],y=e[r*3+2];return Math.abs(o-p)<Math.abs(a-c)?[new Ke(a,1-u),new Ke(c,1-m),new Ke(_,1-g),new Ke(R,1-y)]:[new Ke(o,1-u),new Ke(p,1-m),new Ke(v,1-g),new Ke(S,1-y)]}};function Ix(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bs=class i extends ti{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),u=Math.floor(s),c=o+1,p=u+1,m=e/o,_=t/u,v=[],g=[],R=[],S=[];for(let y=0;y<p;y++){let W=y*_-a;for(let B=0;B<c;B++){let D=B*m-r;g.push(D,-W,0),R.push(0,0,1),S.push(B/o),S.push(1-y/u)}}for(let y=0;y<u;y++)for(let W=0;W<o;W++){let B=W+c*y,D=W+c*(y+1),ne=W+1+c*(y+1),X=W+1+c*y;v.push(B,D,X),v.push(D,ne,X)}this.setIndex(v),this.setAttribute("position",new ri(g,3)),this.setAttribute("normal",new ri(R,3)),this.setAttribute("uv",new ri(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var lc=class i extends ti{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),c=0,p=[],m=new j,_=new j,v=[],g=[],R=[],S=[];for(let y=0;y<=n;y++){let W=[],B=y/n,D=0;y===0&&a===0?D=.5/t:y===n&&u===Math.PI&&(D=-.5/t);for(let ne=0;ne<=t;ne++){let X=ne/t;m.x=-e*Math.cos(s+X*r)*Math.sin(a+B*o),m.y=e*Math.cos(a+B*o),m.z=e*Math.sin(s+X*r)*Math.sin(a+B*o),g.push(m.x,m.y,m.z),_.copy(m).normalize(),R.push(_.x,_.y,_.z),S.push(X+D,1-B),W.push(c++)}p.push(W)}for(let y=0;y<n;y++)for(let W=0;W<t;W++){let B=p[y][W+1],D=p[y][W],ne=p[y+1][W],X=p[y+1][W+1];(y!==0||a>0)&&v.push(B,D,X),(y!==n-1||u<Math.PI)&&v.push(D,ne,X)}this.setIndex(v),this.setAttribute("position",new ri(g,3)),this.setAttribute("normal",new ri(R,3)),this.setAttribute("uv",new ri(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cc=class extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ju=class extends Br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qu=class extends Br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ru(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $a=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ju=class extends $a{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ep,endingEnd:ep}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],u=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tp:r=e,o=2*t-n;break;case np:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case tp:a=e,u=2*n-t;break;case np:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let c=(n-t)*.5,p=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(u-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,p=this._offsetPrev,m=this._offsetNext,_=this._weightPrev,v=this._weightNext,g=(n-t)/(s-t),R=g*g,S=R*g,y=-_*S+2*_*R-_*g,W=(1+_)*S+(-1.5-2*_)*R+(-.5+_)*g+1,B=(-1-v)*S+(1.5+v)*R+.5*g,D=v*S-v*R;for(let ne=0;ne!==o;++ne)r[ne]=y*a[p+ne]+W*a[c+ne]+B*a[u+ne]+D*a[m+ne];return r}},eh=class extends $a{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,p=(n-t)/(s-t),m=1-p;for(let _=0;_!==o;++_)r[_]=a[c+_]*m+a[u+_]*p;return r}},th=class extends $a{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zs=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ru(t,this.TimeBufferType),this.values=Ru(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ru(e.times,Array),values:Ru(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ju(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hl:t=this.InterpolantFactoryMethodDiscrete;break;case Du:t=this.InterpolantFactoryMethodLinear;break;case Cu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hl;case this.InterpolantFactoryMethodLinear:return Du;case this.InterpolantFactoryMethodSmooth:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(s!==void 0&&Lx(s))for(let o=0,u=s.length;o!==u;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cu,r=e.length-1,a=1;for(let o=1;o<r;++o){let u=!1,c=e[o],p=e[o+1];if(c!==p&&(o!==1||c!==e[0]))if(s)u=!0;else{let m=o*n,_=m-n,v=m+n;for(let g=0;g!==n;++g){let R=t[m+g];if(R!==t[_+g]||R!==t[v+g]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let m=o*n,_=a*n;for(let v=0;v!==n;++v)t[_+v]=t[m+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,u=a*n,c=0;c!==n;++c)t[u+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zs.prototype.TimeBufferType=Float32Array;zs.prototype.ValueBufferType=Float32Array;zs.prototype.DefaultInterpolation=Du;var ya=class extends zs{constructor(e,t,n){super(e,t,n)}};ya.prototype.ValueTypeName="bool";ya.prototype.ValueBufferType=Array;ya.prototype.DefaultInterpolation=Hl;ya.prototype.InterpolantFactoryMethodLinear=void 0;ya.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends zs{};nh.prototype.ValueTypeName="color";var ih=class extends zs{};ih.prototype.ValueTypeName="number";var sh=class extends $a{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(s-t),c=e*o;for(let p=c+o;c!==p;c+=4)Pi.slerpFlat(r,0,a,c-o,a,c,u);return r}},uc=class extends zs{InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};uc.prototype.ValueTypeName="quaternion";uc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends zs{constructor(e,t,n){super(e,t,n)}};Ma.prototype.ValueTypeName="string";Ma.prototype.ValueBufferType=Array;Ma.prototype.DefaultInterpolation=Hl;Ma.prototype.InterpolantFactoryMethodLinear=void 0;Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends zs{};rh.prototype.ValueTypeName="vector";var cp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ah=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,u,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,m){return c.push(p,m),this},this.removeHandler=function(p){let m=c.indexOf(p);return m!==-1&&c.splice(m,2),this},this.getHandler=function(p){for(let m=0,_=c.length;m<_;m+=2){let v=c[m],g=c[m+1];if(v.global&&(v.lastIndex=0),v.test(p))return g}return null}}},Fg=new ah,Ko=class{constructor(e){this.manager=e!==void 0?e:Fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var oh=class extends Ko{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=cp.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Vo("img");function u(){p(),cp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(m){p(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function p(){o.removeEventListener("load",u,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var hc=class extends Ko{constructor(e){super(e)}load(e,t,n,s){let r=new Zi,a=new oh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var $o=class extends Yl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var lh=class extends rs{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ja=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=W0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=W0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function W0(){return performance.now()}var Dp="\\[\\]\\.:\\/",Dx=new RegExp("["+Dp+"]","g"),Up="[^"+Dp+"]",Ux="[^"+Dp.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",Up),Nx=/(WCOD+)?/.source.replace("WCOD",Ux),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Up),Ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Up),zx=new RegExp("^"+Fx+Nx+Bx+Ox+"$"),kx=["material","materials","bones","map"],up=class{constructor(e,t,n){let s=n||si.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},si=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dx,"")}static parseTrackName(e){let t=zx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};si.Composite=up;si.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};si.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};si.prototype.GetterByBindingType=[si.prototype._getValue_direct,si.prototype._getValue_array,si.prototype._getValue_arrayElement,si.prototype._getValue_toArray];si.prototype.SetterByBindingTypeAndVersioning=[[si.prototype._setValue_direct,si.prototype._setValue_direct_setNeedsUpdate,si.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[si.prototype._setValue_array,si.prototype._setValue_array_setNeedsUpdate,si.prototype._setValue_array_setMatrixWorldNeedsUpdate],[si.prototype._setValue_arrayElement,si.prototype._setValue_arrayElement_setNeedsUpdate,si.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[si.prototype._setValue_fromArray,si.prototype._setValue_fromArray_setNeedsUpdate,si.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Db=new Float32Array(1);var q0=new ai,fc=class{constructor(e,t,n=0,s=1/0){this.ray=new Za(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return q0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(q0),this}intersectObject(e,t=!0,n=[]){return hp(e,this,n,t),n.sort(X0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)hp(e[s],this,n,t);return n.sort(X0),n}};function X0(i,e){return i.distance-e.distance}function hp(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)hp(r[a],e,t,!0)}}function Fp(i,e,t,n){let s=Hx(n);switch(t){case Mp:return i*e;case Sp:return i*e;case wp:return i*e*2;case Ep:return i*e/s.components*s.byteLength;case Ch:return i*e/s.components*s.byteLength;case Tp:return i*e*2/s.components*s.byteLength;case Ph:return i*e*2/s.components*s.byteLength;case bp:return i*e*3/s.components*s.byteLength;case Ss:return i*e*4/s.components*s.byteLength;case Ih:return i*e*4/s.components*s.byteLength;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vc:case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dh:case Fh:return Math.max(i,16)*Math.max(e,8)/4;case Lh:case Uh:return Math.max(i,8)*Math.max(e,8)/2;case Nh:case Bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $h:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _c:case jh:case ef:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ap:case tf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nf:case sf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hx(i){switch(i){case mr:case xp:return{byteLength:1,components:1};case Qo:case _p:case os:return{byteLength:2,components:1};case Ah:case Rh:return{byteLength:2,components:4};case wa:case Th:case ks:return{byteLength:4,components:1};case yp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function rv(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gx(i){let e=new WeakMap;function t(o,u){let c=o.array,p=o.usage,m=c.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,c,p),o.onUploadCallback();let v;if(c instanceof Float32Array)v=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=i.SHORT;else if(c instanceof Uint32Array)v=i.UNSIGNED_INT;else if(c instanceof Int32Array)v=i.INT;else if(c instanceof Int8Array)v=i.BYTE;else if(c instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:_,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,u,c){let p=u.array,m=u.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,p);else{m.sort((v,g)=>v.start-g.start);let _=0;for(let v=1;v<m.length;v++){let g=m[_],R=m[v];R.start<=g.start+g.count+1?g.count=Math.max(g.count,R.start+R.count-g.start):(++_,m[_]=R)}m.length=_+1;for(let v=0,g=m.length;v<g;v++){let R=m[v];i.bufferSubData(c,R.start*p.BYTES_PER_ELEMENT,p,R.start,R.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,u),c.version=o.version}}return{get:s,remove:r,update:a}}var Wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qx=`#ifdef USE_ALPHAHASH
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
#endif`,Xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$x=`#ifdef USE_AOMAP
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
#endif`,Jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i_=`#ifdef USE_IRIDESCENCE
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
#endif`,s_=`#ifdef USE_BUMPMAP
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d_=`#define PI 3.141592653589793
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
} // validated`,p_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,__=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",M_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F_=`uniform bool receiveShadow;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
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
#endif`,V_=`struct PhysicalMaterial {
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
}`,G_=`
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j_=`#if defined( USE_POINTS_UV )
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
#endif`,ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`#ifdef USE_MORPHTARGETS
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
#endif`,ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fy=`#ifdef USE_NORMALMAP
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
#endif`,dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,my=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ry=`float getShadowMask() {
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
}`,Cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,By=`#ifdef USE_TRANSMISSION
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
#endif`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wy=`uniform sampler2D t2D;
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`#include <common>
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
}`,$y=`#if DEPTH_PACKING == 3200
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
}`,Jy=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`uniform float scale;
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#include <common>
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
}`,sM=`uniform vec3 diffuse;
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
}`,rM=`#define LAMBERT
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
}`,aM=`#define LAMBERT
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
}`,oM=`#define MATCAP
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
}`,lM=`#define MATCAP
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
}`,cM=`#define NORMAL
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
}`,uM=`#define NORMAL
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
}`,hM=`#define PHONG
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
}`,fM=`#define PHONG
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
}`,dM=`#define STANDARD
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
}`,pM=`#define STANDARD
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
}`,mM=`#define TOON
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
}`,gM=`#define TOON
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
}`,vM=`uniform float size;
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
}`,xM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,yM=`uniform vec3 color;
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
}`,MM=`uniform float rotation;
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
}`,bM=`uniform vec3 diffuse;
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
}`,wn={alphahash_fragment:Wx,alphahash_pars_fragment:qx,alphamap_fragment:Xx,alphamap_pars_fragment:Zx,alphatest_fragment:Yx,alphatest_pars_fragment:Kx,aomap_fragment:$x,aomap_pars_fragment:Jx,batching_pars_vertex:Qx,batching_vertex:jx,begin_vertex:e_,beginnormal_vertex:t_,bsdfs:n_,iridescence_fragment:i_,bumpmap_pars_fragment:s_,clipping_planes_fragment:r_,clipping_planes_pars_fragment:a_,clipping_planes_pars_vertex:o_,clipping_planes_vertex:l_,color_fragment:c_,color_pars_fragment:u_,color_pars_vertex:h_,color_vertex:f_,common:d_,cube_uv_reflection_fragment:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:v_,emissivemap_fragment:x_,emissivemap_pars_fragment:__,colorspace_fragment:y_,colorspace_pars_fragment:M_,envmap_fragment:b_,envmap_common_pars_fragment:S_,envmap_pars_fragment:w_,envmap_pars_vertex:E_,envmap_physical_pars_fragment:N_,envmap_vertex:T_,fog_vertex:A_,fog_pars_vertex:R_,fog_fragment:C_,fog_pars_fragment:P_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:L_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:U_,lights_pars_begin:F_,lights_toon_fragment:B_,lights_toon_pars_fragment:O_,lights_phong_fragment:z_,lights_phong_pars_fragment:k_,lights_physical_fragment:H_,lights_physical_pars_fragment:V_,lights_fragment_begin:G_,lights_fragment_maps:W_,lights_fragment_end:q_,logdepthbuf_fragment:X_,logdepthbuf_pars_fragment:Z_,logdepthbuf_pars_vertex:Y_,logdepthbuf_vertex:K_,map_fragment:$_,map_pars_fragment:J_,map_particle_fragment:Q_,map_particle_pars_fragment:j_,metalnessmap_fragment:ey,metalnessmap_pars_fragment:ty,morphinstance_vertex:ny,morphcolor_vertex:iy,morphnormal_vertex:sy,morphtarget_pars_vertex:ry,morphtarget_vertex:ay,normal_fragment_begin:oy,normal_fragment_maps:ly,normal_pars_fragment:cy,normal_pars_vertex:uy,normal_vertex:hy,normalmap_pars_fragment:fy,clearcoat_normal_fragment_begin:dy,clearcoat_normal_fragment_maps:py,clearcoat_pars_fragment:my,iridescence_pars_fragment:gy,opaque_fragment:vy,packing:xy,premultiplied_alpha_fragment:_y,project_vertex:yy,dithering_fragment:My,dithering_pars_fragment:by,roughnessmap_fragment:Sy,roughnessmap_pars_fragment:wy,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:Ty,shadowmap_vertex:Ay,shadowmask_pars_fragment:Ry,skinbase_vertex:Cy,skinning_pars_vertex:Py,skinning_vertex:Iy,skinnormal_vertex:Ly,specularmap_fragment:Dy,specularmap_pars_fragment:Uy,tonemapping_fragment:Fy,tonemapping_pars_fragment:Ny,transmission_fragment:By,transmission_pars_fragment:Oy,uv_pars_fragment:zy,uv_pars_vertex:ky,uv_vertex:Hy,worldpos_vertex:Vy,background_vert:Gy,background_frag:Wy,backgroundCube_vert:qy,backgroundCube_frag:Xy,cube_vert:Zy,cube_frag:Yy,depth_vert:Ky,depth_frag:$y,distanceRGBA_vert:Jy,distanceRGBA_frag:Qy,equirect_vert:jy,equirect_frag:eM,linedashed_vert:tM,linedashed_frag:nM,meshbasic_vert:iM,meshbasic_frag:sM,meshlambert_vert:rM,meshlambert_frag:aM,meshmatcap_vert:oM,meshmatcap_frag:lM,meshnormal_vert:cM,meshnormal_frag:uM,meshphong_vert:hM,meshphong_frag:fM,meshphysical_vert:dM,meshphysical_frag:pM,meshtoon_vert:mM,meshtoon_frag:gM,points_vert:vM,points_frag:xM,shadow_vert:_M,shadow_frag:yM,sprite_vert:MM,sprite_frag:bM},xt={common:{diffuse:{value:new fn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new fn(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},gr={basic:{uniforms:ls([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:wn.meshbasic_vert,fragmentShader:wn.meshbasic_frag},lambert:{uniforms:ls([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new fn(0)}}]),vertexShader:wn.meshlambert_vert,fragmentShader:wn.meshlambert_frag},phong:{uniforms:ls([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new fn(0)},specular:{value:new fn(1118481)},shininess:{value:30}}]),vertexShader:wn.meshphong_vert,fragmentShader:wn.meshphong_frag},standard:{uniforms:ls([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new fn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag},toon:{uniforms:ls([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new fn(0)}}]),vertexShader:wn.meshtoon_vert,fragmentShader:wn.meshtoon_frag},matcap:{uniforms:ls([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:wn.meshmatcap_vert,fragmentShader:wn.meshmatcap_frag},points:{uniforms:ls([xt.points,xt.fog]),vertexShader:wn.points_vert,fragmentShader:wn.points_frag},dashed:{uniforms:ls([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wn.linedashed_vert,fragmentShader:wn.linedashed_frag},depth:{uniforms:ls([xt.common,xt.displacementmap]),vertexShader:wn.depth_vert,fragmentShader:wn.depth_frag},normal:{uniforms:ls([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:wn.meshnormal_vert,fragmentShader:wn.meshnormal_frag},sprite:{uniforms:ls([xt.sprite,xt.fog]),vertexShader:wn.sprite_vert,fragmentShader:wn.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wn.background_vert,fragmentShader:wn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:wn.backgroundCube_vert,fragmentShader:wn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wn.cube_vert,fragmentShader:wn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wn.equirect_vert,fragmentShader:wn.equirect_frag},distanceRGBA:{uniforms:ls([xt.common,xt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wn.distanceRGBA_vert,fragmentShader:wn.distanceRGBA_frag},shadow:{uniforms:ls([xt.lights,xt.fog,{color:{value:new fn(0)},opacity:{value:1}}]),vertexShader:wn.shadow_vert,fragmentShader:wn.shadow_frag}};gr.physical={uniforms:ls([gr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new fn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new fn(0)},specularColor:{value:new fn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag};var af={r:0,b:0,g:0},io=new Os,SM=new ai;function wM(i,e,t,n,s,r,a){let o=new fn(0),u=r===!0?0:1,c,p,m=null,_=0,v=null;function g(B){let D=B.isScene===!0?B.background:null;return D&&D.isTexture&&(D=(B.backgroundBlurriness>0?t:e).get(D)),D}function R(B){let D=!1,ne=g(B);ne===null?y(o,u):ne&&ne.isColor&&(y(ne,1),D=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?n.buffers.color.setClear(0,0,0,1,a):X==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(B,D){let ne=g(D);ne&&(ne.isCubeTexture||ne.mapping===dc)?(p===void 0&&(p=new kn(new Wo(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:no(gr.backgroundCube.uniforms),vertexShader:gr.backgroundCube.vertexShader,fragmentShader:gr.backgroundCube.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(X,J,oe){this.matrixWorld.copyPosition(oe.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),io.copy(D.backgroundRotation),io.x*=-1,io.y*=-1,io.z*=-1,ne.isCubeTexture&&ne.isRenderTargetTexture===!1&&(io.y*=-1,io.z*=-1),p.material.uniforms.envMap.value=ne,p.material.uniforms.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(SM.makeRotationFromEuler(io)),p.material.toneMapped=Ln.getTransfer(ne.colorSpace)!==Gn,(m!==ne||_!==ne.version||v!==i.toneMapping)&&(p.material.needsUpdate=!0,m=ne,_=ne.version,v=i.toneMapping),p.layers.enableAll(),B.unshift(p,p.geometry,p.material,0,0,null)):ne&&ne.isTexture&&(c===void 0&&(c=new kn(new bs(2,2),new _n({name:"BackgroundMaterial",uniforms:no(gr.background.uniforms),vertexShader:gr.background.vertexShader,fragmentShader:gr.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=ne,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.toneMapped=Ln.getTransfer(ne.colorSpace)!==Gn,ne.matrixAutoUpdate===!0&&ne.updateMatrix(),c.material.uniforms.uvTransform.value.copy(ne.matrix),(m!==ne||_!==ne.version||v!==i.toneMapping)&&(c.material.needsUpdate=!0,m=ne,_=ne.version,v=i.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null))}function y(B,D){B.getRGB(af,Ip(i)),n.buffers.color.setClear(af.r,af.g,af.b,D,a)}function W(){p!==void 0&&(p.geometry.dispose(),p.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(B,D=1){o.set(B),u=D,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(B){u=B,y(o,u)},render:R,addToRenderList:S,dispose:W}}function EM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=_(null),r=s,a=!1;function o(I,K,G,ve,ye){let Ne=!1,xe=m(ve,G,K);r!==xe&&(r=xe,c(r.object)),Ne=v(I,ve,G,ye),Ne&&g(I,ve,G,ye),ye!==null&&e.update(ye,i.ELEMENT_ARRAY_BUFFER),(Ne||a)&&(a=!1,D(I,K,G,ve),ye!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ye).buffer))}function u(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function p(I){return i.deleteVertexArray(I)}function m(I,K,G){let ve=G.wireframe===!0,ye=n[I.id];ye===void 0&&(ye={},n[I.id]=ye);let Ne=ye[K.id];Ne===void 0&&(Ne={},ye[K.id]=Ne);let xe=Ne[ve];return xe===void 0&&(xe=_(u()),Ne[ve]=xe),xe}function _(I){let K=[],G=[],ve=[];for(let ye=0;ye<t;ye++)K[ye]=0,G[ye]=0,ve[ye]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:G,attributeDivisors:ve,object:I,attributes:{},index:null}}function v(I,K,G,ve){let ye=r.attributes,Ne=K.attributes,xe=0,Me=G.getAttributes();for(let be in Me)if(Me[be].location>=0){let _t=ye[be],pt=Ne[be];if(pt===void 0&&(be==="instanceMatrix"&&I.instanceMatrix&&(pt=I.instanceMatrix),be==="instanceColor"&&I.instanceColor&&(pt=I.instanceColor)),_t===void 0||_t.attribute!==pt||pt&&_t.data!==pt.data)return!0;xe++}return r.attributesNum!==xe||r.index!==ve}function g(I,K,G,ve){let ye={},Ne=K.attributes,xe=0,Me=G.getAttributes();for(let be in Me)if(Me[be].location>=0){let _t=Ne[be];_t===void 0&&(be==="instanceMatrix"&&I.instanceMatrix&&(_t=I.instanceMatrix),be==="instanceColor"&&I.instanceColor&&(_t=I.instanceColor));let pt={};pt.attribute=_t,_t&&_t.data&&(pt.data=_t.data),ye[be]=pt,xe++}r.attributes=ye,r.attributesNum=xe,r.index=ve}function R(){let I=r.newAttributes;for(let K=0,G=I.length;K<G;K++)I[K]=0}function S(I){y(I,0)}function y(I,K){let G=r.newAttributes,ve=r.enabledAttributes,ye=r.attributeDivisors;G[I]=1,ve[I]===0&&(i.enableVertexAttribArray(I),ve[I]=1),ye[I]!==K&&(i.vertexAttribDivisor(I,K),ye[I]=K)}function W(){let I=r.newAttributes,K=r.enabledAttributes;for(let G=0,ve=K.length;G<ve;G++)K[G]!==I[G]&&(i.disableVertexAttribArray(G),K[G]=0)}function B(I,K,G,ve,ye,Ne,xe){xe===!0?i.vertexAttribIPointer(I,K,G,ye,Ne):i.vertexAttribPointer(I,K,G,ve,ye,Ne)}function D(I,K,G,ve){R();let ye=ve.attributes,Ne=G.getAttributes(),xe=K.defaultAttributeValues;for(let Me in Ne){let be=Ne[Me];if(be.location>=0){let ke=ye[Me];if(ke===void 0&&(Me==="instanceMatrix"&&I.instanceMatrix&&(ke=I.instanceMatrix),Me==="instanceColor"&&I.instanceColor&&(ke=I.instanceColor)),ke!==void 0){let _t=ke.normalized,pt=ke.itemSize,dn=e.get(ke);if(dn===void 0)continue;let Fn=dn.buffer,Le=dn.type,je=dn.bytesPerElement,Nt=Le===i.INT||Le===i.UNSIGNED_INT||ke.gpuType===Th;if(ke.isInterleavedBufferAttribute){let it=ke.data,Et=it.stride,Gt=ke.offset;if(it.isInstancedInterleavedBuffer){for(let Dt=0;Dt<be.locationSize;Dt++)y(be.location+Dt,it.meshPerAttribute);I.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Dt=0;Dt<be.locationSize;Dt++)S(be.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Fn);for(let Dt=0;Dt<be.locationSize;Dt++)B(be.location+Dt,pt/be.locationSize,Le,_t,Et*je,(Gt+pt/be.locationSize*Dt)*je,Nt)}else{if(ke.isInstancedBufferAttribute){for(let it=0;it<be.locationSize;it++)y(be.location+it,ke.meshPerAttribute);I.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let it=0;it<be.locationSize;it++)S(be.location+it);i.bindBuffer(i.ARRAY_BUFFER,Fn);for(let it=0;it<be.locationSize;it++)B(be.location+it,pt/be.locationSize,Le,_t,pt*je,pt/be.locationSize*it*je,Nt)}}else if(xe!==void 0){let _t=xe[Me];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(be.location,_t);break;case 3:i.vertexAttrib3fv(be.location,_t);break;case 4:i.vertexAttrib4fv(be.location,_t);break;default:i.vertexAttrib1fv(be.location,_t)}}}}W()}function ne(){oe();for(let I in n){let K=n[I];for(let G in K){let ve=K[G];for(let ye in ve)p(ve[ye].object),delete ve[ye];delete K[G]}delete n[I]}}function X(I){if(n[I.id]===void 0)return;let K=n[I.id];for(let G in K){let ve=K[G];for(let ye in ve)p(ve[ye].object),delete ve[ye];delete K[G]}delete n[I.id]}function J(I){for(let K in n){let G=n[K];if(G[I.id]===void 0)continue;let ve=G[I.id];for(let ye in ve)p(ve[ye].object),delete ve[ye];delete G[I.id]}}function oe(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:oe,resetDefaultState:O,dispose:ne,releaseStatesOfGeometry:X,releaseStatesOfProgram:J,initAttributes:R,enableAttribute:S,disableUnusedAttributes:W}}function TM(i,e,t){let n;function s(c){n=c}function r(c,p){i.drawArrays(n,c,p),t.update(p,n,1)}function a(c,p,m){m!==0&&(i.drawArraysInstanced(n,c,p,m),t.update(p,n,m))}function o(c,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,m);let v=0;for(let g=0;g<m;g++)v+=p[g];t.update(v,n,1)}function u(c,p,m,_){if(m===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<c.length;g++)a(c[g],p[g],_[g]);else{v.multiDrawArraysInstancedWEBGL(n,c,0,p,0,_,0,m);let g=0;for(let R=0;R<m;R++)g+=p[R]*_[R];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function AM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(J.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(J){return!(J!==Ss&&n.convert(J)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(J){let oe=J===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(J!==mr&&n.convert(J)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&J!==ks&&!oe)}function u(J){if(J==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";J="mediump"}return J==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=u(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let m=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),W=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),ne=g>0,X=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reverseDepthBuffer:_,maxTextures:v,maxVertexTextures:g,maxTextureSize:R,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:W,maxVaryings:B,maxFragmentUniforms:D,vertexTextures:ne,maxSamples:X}}function RM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Bs,o=new yn,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){let v=m.length!==0||_||n!==0||s;return s=_,n=m.length,v},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,_){t=p(m,_,0)},this.setState=function(m,_,v){let g=m.clippingPlanes,R=m.clipIntersection,S=m.clipShadows,y=i.get(m);if(!s||g===null||g.length===0||r&&!S)r?p(null):c();else{let W=r?0:n,B=W*4,D=y.clippingState||null;u.value=D,D=p(g,_,B,v);for(let ne=0;ne!==B;++ne)D[ne]=t[ne];y.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=W}};function c(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(m,_,v,g){let R=m!==null?m.length:0,S=null;if(R!==0){if(S=u.value,g!==!0||S===null){let y=v+R*4,W=_.matrixWorldInverse;o.getNormalMatrix(W),(S===null||S.length<y)&&(S=new Float32Array(y));for(let B=0,D=v;B!==R;++B,D+=4)a.copy(m[B]).applyMatrix4(W,o),a.normal.toArray(S,D),S[D+3]=a.constant}u.value=S,u.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}function CM(i){let e=new WeakMap;function t(a,o){return o===Sh?a.mapping=Qa:o===wh&&(a.mapping=ja),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sh||o===wh)if(e.has(a)){let u=e.get(a).texture;return t(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let c=new zu(u.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var tl=4,Ng=[.125,.215,.35,.446,.526,.582],ao=20,Np=new $o,Bg=new fn,Bp=null,Op=0,zp=0,kp=!1,ro=(1+Math.sqrt(5))/2,el=1/ro,Og=[new j(-ro,el,0),new j(ro,el,0),new j(-el,0,ro),new j(el,0,ro),new j(0,ro,-el),new j(0,ro,el),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],cf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Bp=this._renderer.getRenderTarget(),Op=this._renderer.getActiveCubeFace(),zp=this._renderer.getActiveMipmapLevel(),kp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bp,Op,zp),this._renderer.xr.enabled=kp,e.scissorTest=!1,of(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qa||e.mapping===ja?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bp=this._renderer.getRenderTarget(),Op=this._renderer.getActiveCubeFace(),zp=this._renderer.getActiveMipmapLevel(),kp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Is,minFilter:Is,generateMipmaps:!1,type:os,format:Ss,colorSpace:Xa,depthBuffer:!1},s=zg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=PM(r)),this._blurMaterial=IM(r,e,t)}return s}_compileMaterial(e){let t=new kn(this._lodPlanes[0],e);this._renderer.compile(t,Np)}_sceneToCubeUV(e,t,n,s){let o=new rs(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,m=p.autoClear,_=p.toneMapping;p.getClearColor(Bg),p.toneMapping=zr,p.autoClear=!1;let v=new Ya({name:"PMREM.Background",side:Yi,depthWrite:!1,depthTest:!1}),g=new kn(new Wo,v),R=!1,S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,R=!0):(v.color.copy(Bg),R=!0);for(let y=0;y<6;y++){let W=y%3;W===0?(o.up.set(0,u[y],0),o.lookAt(c[y],0,0)):W===1?(o.up.set(0,0,u[y]),o.lookAt(0,c[y],0)):(o.up.set(0,u[y],0),o.lookAt(0,0,c[y]));let B=this._cubeSize;of(s,W*B,y>2?B:0,B,B),p.setRenderTarget(s),R&&p.render(g,o),p.render(e,o)}g.geometry.dispose(),g.material.dispose(),p.toneMapping=_,p.autoClear=m,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qa||e.mapping===ja;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new kn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let u=this._cubeSize;of(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,Np)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Og[(s-r-1)%Og.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let u=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new kn(this._lodPlanes[s],c),_=c.uniforms,v=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*v):2*Math.PI/(2*ao-1),R=r/g,S=isFinite(r)?1+Math.floor(p*R):ao;S>ao&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${ao}`);let y=[],W=0;for(let J=0;J<ao;++J){let oe=J/R,O=Math.exp(-oe*oe/2);y.push(O),J===0?W+=O:J<S&&(W+=2*O)}for(let J=0;J<y.length;J++)y[J]=y[J]/W;_.envMap.value=e.texture,_.samples.value=S,_.weights.value=y,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:B}=this;_.dTheta.value=g,_.mipInt.value=B-n;let D=this._sizeLods[s],ne=3*D*(s>B-tl?s-B+tl:0),X=4*(this._cubeSize-D);of(t,ne,X,3*D,2*D),u.setRenderTarget(t),u.render(m,Np)}};function PM(i){let e=[],t=[],n=[],s=i,r=i-tl+1+Ng.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let u=1/o;a>i-tl?u=Ng[a-i+tl-1]:a===0&&(u=0),n.push(u);let c=1/(o-2),p=-c,m=1+c,_=[p,p,m,p,m,m,p,p,m,m,p,m],v=6,g=6,R=3,S=2,y=1,W=new Float32Array(R*g*v),B=new Float32Array(S*g*v),D=new Float32Array(y*g*v);for(let X=0;X<v;X++){let J=X%3*2/3-1,oe=X>2?0:-1,O=[J,oe,0,J+2/3,oe,0,J+2/3,oe+1,0,J,oe,0,J+2/3,oe+1,0,J,oe+1,0];W.set(O,R*g*X),B.set(_,S*g*X);let I=[X,X,X,X,X,X];D.set(I,y*g*X)}let ne=new ti;ne.setAttribute("position",new tn(W,R)),ne.setAttribute("uv",new tn(B,S)),ne.setAttribute("faceIndex",new tn(D,y)),e.push(ne),s>tl&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zg(i,e,t){let n=new Ci(i,e,t);return n.texture.mapping=dc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function of(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function IM(i,e,t){let n=new Float32Array(ao),s=new j(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:ao,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$p(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function kg(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$p(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function Hg(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$p(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function $p(){return`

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
	`}function LM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let u=o.mapping,c=u===Sh||u===wh,p=u===Qa||u===ja;if(c||p){let m=e.get(o),_=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new cf(i)),m=c?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let v=o.image;return c&&v&&v.height>0||p&&v&&s(v)?(t===null&&(t=new cf(i)),m=c?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let u=0,c=6;for(let p=0;p<c;p++)o[p]!==void 0&&u++;return u===c}function r(o){let u=o.target;u.removeEventListener("dispose",r);let c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function DM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&to("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function UM(i,e,t,n){let s={},r=new WeakMap;function a(m){let _=m.target;_.index!==null&&e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",a),delete s[_.id];let v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(m,_){return s[_.id]===!0||(_.addEventListener("dispose",a),s[_.id]=!0,t.memory.geometries++),_}function u(m){let _=m.attributes;for(let v in _)e.update(_[v],i.ARRAY_BUFFER)}function c(m){let _=[],v=m.index,g=m.attributes.position,R=0;if(v!==null){let W=v.array;R=v.version;for(let B=0,D=W.length;B<D;B+=3){let ne=W[B+0],X=W[B+1],J=W[B+2];_.push(ne,X,X,J,J,ne)}}else if(g!==void 0){let W=g.array;R=g.version;for(let B=0,D=W.length/3-1;B<D;B+=3){let ne=B+0,X=B+1,J=B+2;_.push(ne,X,X,J,J,ne)}}else return;let S=new(Pp(_)?Zl:Xl)(_,1);S.version=R;let y=r.get(m);y&&e.remove(y),r.set(m,S)}function p(m){let _=r.get(m);if(_){let v=m.index;v!==null&&_.version<v.version&&c(m)}else c(m);return r.get(m)}return{get:o,update:u,getWireframeAttribute:p}}function FM(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function u(_,v){i.drawElements(n,v,r,_*a),t.update(v,n,1)}function c(_,v,g){g!==0&&(i.drawElementsInstanced(n,v,r,_*a,g),t.update(v,n,g))}function p(_,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,r,_,0,g);let S=0;for(let y=0;y<g;y++)S+=v[y];t.update(S,n,1)}function m(_,v,g,R){if(g===0)return;let S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<_.length;y++)c(_[y]/a,v[y],R[y]);else{S.multiDrawElementsInstancedWEBGL(n,v,0,r,_,0,R,0,g);let y=0;for(let W=0;W<g;W++)y+=v[W]*R[W];t.update(y,n,1)}}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function NM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function BM(i,e,t){let n=new WeakMap,s=new qn;function r(a,o,u){let c=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=p!==void 0?p.length:0,_=n.get(o);if(_===void 0||_.count!==m){let O=function(){J.dispose(),n.delete(o),o.removeEventListener("dispose",O)};_!==void 0&&_.texture.dispose();let v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,S=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],W=o.morphAttributes.color||[],B=0;v===!0&&(B=1),g===!0&&(B=2),R===!0&&(B=3);let D=o.attributes.position.count*B,ne=1;D>e.maxTextureSize&&(ne=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let X=new Float32Array(D*ne*4*m),J=new ql(X,D,ne,m);J.type=ks,J.needsUpdate=!0;let oe=B*4;for(let I=0;I<m;I++){let K=S[I],G=y[I],ve=W[I],ye=D*ne*4*I;for(let Ne=0;Ne<K.count;Ne++){let xe=Ne*oe;v===!0&&(s.fromBufferAttribute(K,Ne),X[ye+xe+0]=s.x,X[ye+xe+1]=s.y,X[ye+xe+2]=s.z,X[ye+xe+3]=0),g===!0&&(s.fromBufferAttribute(G,Ne),X[ye+xe+4]=s.x,X[ye+xe+5]=s.y,X[ye+xe+6]=s.z,X[ye+xe+7]=0),R===!0&&(s.fromBufferAttribute(ve,Ne),X[ye+xe+8]=s.x,X[ye+xe+9]=s.y,X[ye+xe+10]=s.z,X[ye+xe+11]=ve.itemSize===4?s.w:1)}}_={count:m,texture:J,size:new Ke(D,ne)},n.set(o,_),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let R=0;R<c.length;R++)v+=c[R];let g=o.morphTargetsRelative?1:1-v;u.getUniforms().setValue(i,"morphTargetBaseInfluence",g),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:r}}function OM(i,e,t,n){let s=new WeakMap;function r(u){let c=n.render.frame,p=u.geometry,m=e.get(u,p);if(s.get(m)!==c&&(e.update(m),s.set(m,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),s.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){let _=u.skeleton;s.get(_)!==c&&(_.update(),s.set(_,c))}return m}function a(){s=new WeakMap}function o(u){let c=u.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var av=new Zi,Vg=new Ql(1,1),ov=new ql,lv=new Bu,cv=new Kl,Gg=[],Wg=[],qg=new Float32Array(16),Xg=new Float32Array(9),Zg=new Float32Array(4);function il(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gg[s];if(r===void 0&&(r=new Float32Array(s),Gg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Oi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hf(i,e){let t=Wg[e];t===void 0&&(t=new Int32Array(e),Wg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bi(t,e))return;i.uniform2fv(this.addr,e),Oi(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bi(t,e))return;i.uniform3fv(this.addr,e),Oi(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bi(t,e))return;i.uniform4fv(this.addr,e),Oi(t,e)}}function GM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Oi(t,e)}else{if(Bi(t,n))return;Zg.set(n),i.uniformMatrix2fv(this.addr,!1,Zg),Oi(t,n)}}function WM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Oi(t,e)}else{if(Bi(t,n))return;Xg.set(n),i.uniformMatrix3fv(this.addr,!1,Xg),Oi(t,n)}}function qM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Oi(t,e)}else{if(Bi(t,n))return;qg.set(n),i.uniformMatrix4fv(this.addr,!1,qg),Oi(t,n)}}function XM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ZM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bi(t,e))return;i.uniform2iv(this.addr,e),Oi(t,e)}}function YM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bi(t,e))return;i.uniform3iv(this.addr,e),Oi(t,e)}}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bi(t,e))return;i.uniform4iv(this.addr,e),Oi(t,e)}}function $M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bi(t,e))return;i.uniform2uiv(this.addr,e),Oi(t,e)}}function QM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bi(t,e))return;i.uniform3uiv(this.addr,e),Oi(t,e)}}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bi(t,e))return;i.uniform4uiv(this.addr,e),Oi(t,e)}}function e2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vg.compareFunction=Rp,r=Vg):r=av,t.setTexture2D(e||r,s)}function t2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lv,s)}function n2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cv,s)}function i2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ov,s)}function s2(i){switch(i){case 5126:return zM;case 35664:return kM;case 35665:return HM;case 35666:return VM;case 35674:return GM;case 35675:return WM;case 35676:return qM;case 5124:case 35670:return XM;case 35667:case 35671:return ZM;case 35668:case 35672:return YM;case 35669:case 35673:return KM;case 5125:return $M;case 36294:return JM;case 36295:return QM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}function r2(i,e){i.uniform1fv(this.addr,e)}function a2(i,e){let t=il(e,this.size,2);i.uniform2fv(this.addr,t)}function o2(i,e){let t=il(e,this.size,3);i.uniform3fv(this.addr,t)}function l2(i,e){let t=il(e,this.size,4);i.uniform4fv(this.addr,t)}function c2(i,e){let t=il(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u2(i,e){let t=il(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function h2(i,e){let t=il(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f2(i,e){i.uniform1iv(this.addr,e)}function d2(i,e){i.uniform2iv(this.addr,e)}function p2(i,e){i.uniform3iv(this.addr,e)}function m2(i,e){i.uniform4iv(this.addr,e)}function g2(i,e){i.uniform1uiv(this.addr,e)}function v2(i,e){i.uniform2uiv(this.addr,e)}function x2(i,e){i.uniform3uiv(this.addr,e)}function _2(i,e){i.uniform4uiv(this.addr,e)}function y2(i,e,t){let n=this.cache,s=e.length,r=hf(t,s);Bi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||av,r[a])}function M2(i,e,t){let n=this.cache,s=e.length,r=hf(t,s);Bi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||lv,r[a])}function b2(i,e,t){let n=this.cache,s=e.length,r=hf(t,s);Bi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||cv,r[a])}function S2(i,e,t){let n=this.cache,s=e.length,r=hf(t,s);Bi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ov,r[a])}function w2(i){switch(i){case 5126:return r2;case 35664:return a2;case 35665:return o2;case 35666:return l2;case 35674:return c2;case 35675:return u2;case 35676:return h2;case 5124:case 35670:return f2;case 35667:case 35671:return d2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return v2;case 36295:return x2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return S2}}var Vp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s2(t.type)}},Gp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w2(t.type)}},Wp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hp=/(\w+)(\])?(\[|\.)?/g;function Yg(i,e){i.seq.push(e),i.map[e.id]=e}function E2(i,e,t){let n=i.name,s=n.length;for(Hp.lastIndex=0;;){let r=Hp.exec(n),a=Hp.lastIndex,o=r[1],u=r[2]==="]",c=r[3];if(u&&(o=o|0),c===void 0||c==="["&&a+2===s){Yg(t,c===void 0?new Vp(o,i,e):new Gp(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Wp(o),Yg(t,m)),t=m}}}var nl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);E2(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Kg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var T2=37297,A2=0;function R2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $g=new yn;function C2(i){Ln._getMatrix($g,Ln.workingColorSpace,i);let e=`mat3( ${$g.elements.map(t=>t.toFixed(4))} )`;switch(Ln.getTransfer(i)){case Vl:return[e,"LinearTransferOETF"];case Gn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+R2(i.getShaderSource(e),a)}else return s}function P2(i,e){let t=C2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I2(i,e){let t;switch(e){case xh:t="Linear";break;case _h:t="Reinhard";break;case yh:t="Cineon";break;case Mh:t="ACESFilmic";break;case bh:t="AgX";break;case Jo:t="Neutral";break;case pg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lf=new j;function L2(){Ln.getLuminanceCoefficients(lf);let i=lf.x.toFixed(4),e=lf.y.toFixed(4),t=lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yc).join(`
`)}function U2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yc(i){return i!==""}function Qg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(i){return i.replace(N2,O2)}var B2=new Map;function O2(i,e){let t=wn[e];if(t===void 0){let n=B2.get(e);if(n!==void 0)t=wn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qp(t)}var z2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ev(i){return i.replace(z2,k2)}function k2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function H2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===K0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pr&&(e="SHADOWMAP_TYPE_VSM"),e}function V2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qa:case ja:e="ENVMAP_TYPE_CUBE";break;case dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function G2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ja&&(e="ENVMAP_MODE_REFRACTION"),e}function W2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gp:e="ENVMAP_BLENDING_MULTIPLY";break;case fg:e="ENVMAP_BLENDING_MIX";break;case dg:e="ENVMAP_BLENDING_ADD";break}return e}function q2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function X2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,u=H2(t),c=V2(t),p=G2(t),m=W2(t),_=q2(t),v=D2(t),g=U2(r),R=s.createProgram(),S,y,W=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yc).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yc).join(`
`),y.length>0&&(y+=`
`)):(S=[tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yc).join(`
`),y=[tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zr?"#define TONE_MAPPING":"",t.toneMapping!==zr?wn.tonemapping_pars_fragment:"",t.toneMapping!==zr?I2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wn.colorspace_pars_fragment,P2("linearToOutputTexel",t.outputColorSpace),L2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yc).join(`
`)),a=qp(a),a=Qg(a,t),a=jg(a,t),o=qp(o),o=Qg(o,t),o=jg(o,t),a=ev(a),o=ev(o),t.isRawShaderMaterial!==!0&&(W=`#version 300 es
`,S=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",t.glslVersion===Cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let B=W+S+a,D=W+y+o,ne=Kg(s,s.VERTEX_SHADER,B),X=Kg(s,s.FRAGMENT_SHADER,D);s.attachShader(R,ne),s.attachShader(R,X),t.index0AttributeName!==void 0?s.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(R,0,"position"),s.linkProgram(R);function J(K){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(R).trim(),ve=s.getShaderInfoLog(ne).trim(),ye=s.getShaderInfoLog(X).trim(),Ne=!0,xe=!0;if(s.getProgramParameter(R,s.LINK_STATUS)===!1)if(Ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,R,ne,X);else{let Me=Jg(s,ne,"vertex"),be=Jg(s,X,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(R,s.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+G+`
`+Me+`
`+be)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(ve===""||ye==="")&&(xe=!1);xe&&(K.diagnostics={runnable:Ne,programLog:G,vertexShader:{log:ve,prefix:S},fragmentShader:{log:ye,prefix:y}})}s.deleteShader(ne),s.deleteShader(X),oe=new nl(s,R),O=F2(s,R)}let oe;this.getUniforms=function(){return oe===void 0&&J(this),oe};let O;this.getAttributes=function(){return O===void 0&&J(this),O};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(R,T2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A2++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=ne,this.fragmentShader=X,this}var Z2=0,Xp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zp(e),t.set(e,n)),n}},Zp=class{constructor(e){this.id=Z2++,this.code=e,this.usedTimes=0}};function Y2(i,e,t,n,s,r,a){let o=new Go,u=new Xp,c=new Set,p=[],m=s.logarithmicDepthBuffer,_=s.vertexTextures,v=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(O){return c.add(O),O===0?"uv":`uv${O}`}function S(O,I,K,G,ve){let ye=G.fog,Ne=ve.geometry,xe=O.isMeshStandardMaterial?G.environment:null,Me=(O.isMeshStandardMaterial?t:e).get(O.envMap||xe),be=Me&&Me.mapping===dc?Me.image.height:null,ke=g[O.type];O.precision!==null&&(v=s.getMaxPrecision(O.precision),v!==O.precision&&console.warn("THREE.WebGLProgram.getParameters:",O.precision,"not supported, using",v,"instead."));let _t=Ne.morphAttributes.position||Ne.morphAttributes.normal||Ne.morphAttributes.color,pt=_t!==void 0?_t.length:0,dn=0;Ne.morphAttributes.position!==void 0&&(dn=1),Ne.morphAttributes.normal!==void 0&&(dn=2),Ne.morphAttributes.color!==void 0&&(dn=3);let Fn,Le,je,Nt;if(ke){let Nn=gr[ke];Fn=Nn.vertexShader,Le=Nn.fragmentShader}else Fn=O.vertexShader,Le=O.fragmentShader,u.update(O),je=u.getVertexShaderID(O),Nt=u.getFragmentShaderID(O);let it=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Gt=ve.isInstancedMesh===!0,Dt=ve.isBatchedMesh===!0,Rn=!!O.map,Ae=!!O.matcap,Ze=!!Me,N=!!O.aoMap,zt=!!O.lightMap,Ge=!!O.bumpMap,yt=!!O.normalMap,He=!!O.displacementMap,Jt=!!O.emissiveMap,bt=!!O.metalnessMap,F=!!O.roughnessMap,A=O.anisotropy>0,ce=O.clearcoat>0,Te=O.dispersion>0,Oe=O.iridescence>0,Ce=O.sheen>0,Bt=O.transmission>0,ut=A&&!!O.anisotropyMap,ot=ce&&!!O.clearcoatMap,Tn=ce&&!!O.clearcoatNormalMap,We=ce&&!!O.clearcoatRoughnessMap,ht=Oe&&!!O.iridescenceMap,Ot=Oe&&!!O.iridescenceThicknessMap,ct=Ce&&!!O.sheenColorMap,St=Ce&&!!O.sheenRoughnessMap,Mn=!!O.specularMap,mn=!!O.specularColorMap,Xn=!!O.specularIntensityMap,Q=Bt&&!!O.transmissionMap,st=Bt&&!!O.thicknessMap,we=!!O.gradientMap,Be=!!O.alphaMap,mt=O.alphaTest>0,ft=!!O.alphaHash,un=!!O.extensions,$n=zr;O.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&($n=i.toneMapping);let gi={shaderID:ke,shaderType:O.type,shaderName:O.name,vertexShader:Fn,fragmentShader:Le,defines:O.defines,customVertexShaderID:je,customFragmentShaderID:Nt,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:v,batching:Dt,batchingColor:Dt&&ve._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&ve.instanceColor!==null,instancingMorph:Gt&&ve.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Xa,alphaToCoverage:!!O.alphaToCoverage,map:Rn,matcap:Ae,envMap:Ze,envMapMode:Ze&&Me.mapping,envMapCubeUVHeight:be,aoMap:N,lightMap:zt,bumpMap:Ge,normalMap:yt,displacementMap:_&&He,emissiveMap:Jt,normalMapObjectSpace:yt&&O.normalMapType===_g,normalMapTangentSpace:yt&&O.normalMapType===xg,metalnessMap:bt,roughnessMap:F,anisotropy:A,anisotropyMap:ut,clearcoat:ce,clearcoatMap:ot,clearcoatNormalMap:Tn,clearcoatRoughnessMap:We,dispersion:Te,iridescence:Oe,iridescenceMap:ht,iridescenceThicknessMap:Ot,sheen:Ce,sheenColorMap:ct,sheenRoughnessMap:St,specularMap:Mn,specularColorMap:mn,specularIntensityMap:Xn,transmission:Bt,transmissionMap:Q,thicknessMap:st,gradientMap:we,opaque:O.transparent===!1&&O.blending===Ga&&O.alphaToCoverage===!1,alphaMap:Be,alphaTest:mt,alphaHash:ft,combine:O.combine,mapUv:Rn&&R(O.map.channel),aoMapUv:N&&R(O.aoMap.channel),lightMapUv:zt&&R(O.lightMap.channel),bumpMapUv:Ge&&R(O.bumpMap.channel),normalMapUv:yt&&R(O.normalMap.channel),displacementMapUv:He&&R(O.displacementMap.channel),emissiveMapUv:Jt&&R(O.emissiveMap.channel),metalnessMapUv:bt&&R(O.metalnessMap.channel),roughnessMapUv:F&&R(O.roughnessMap.channel),anisotropyMapUv:ut&&R(O.anisotropyMap.channel),clearcoatMapUv:ot&&R(O.clearcoatMap.channel),clearcoatNormalMapUv:Tn&&R(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&R(O.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&R(O.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&R(O.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&R(O.sheenColorMap.channel),sheenRoughnessMapUv:St&&R(O.sheenRoughnessMap.channel),specularMapUv:Mn&&R(O.specularMap.channel),specularColorMapUv:mn&&R(O.specularColorMap.channel),specularIntensityMapUv:Xn&&R(O.specularIntensityMap.channel),transmissionMapUv:Q&&R(O.transmissionMap.channel),thicknessMapUv:st&&R(O.thicknessMap.channel),alphaMapUv:Be&&R(O.alphaMap.channel),vertexTangents:!!Ne.attributes.tangent&&(yt||A),vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!Ne.attributes.color&&Ne.attributes.color.itemSize===4,pointsUvs:ve.isPoints===!0&&!!Ne.attributes.uv&&(Rn||Be),fog:!!ye,useFog:O.fog===!0,fogExp2:!!ye&&ye.isFogExp2,flatShading:O.flatShading===!0,sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Et,skinning:ve.isSkinnedMesh===!0,morphTargets:Ne.morphAttributes.position!==void 0,morphNormals:Ne.morphAttributes.normal!==void 0,morphColors:Ne.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:dn,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:O.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:$n,decodeVideoTexture:Rn&&O.map.isVideoTexture===!0&&Ln.getTransfer(O.map.colorSpace)===Gn,decodeVideoTextureEmissive:Jt&&O.emissiveMap.isVideoTexture===!0&&Ln.getTransfer(O.emissiveMap.colorSpace)===Gn,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===Ni,flipSided:O.side===Yi,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:un&&O.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(un&&O.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return gi.vertexUv1s=c.has(1),gi.vertexUv2s=c.has(2),gi.vertexUv3s=c.has(3),c.clear(),gi}function y(O){let I=[];if(O.shaderID?I.push(O.shaderID):(I.push(O.customVertexShaderID),I.push(O.customFragmentShaderID)),O.defines!==void 0)for(let K in O.defines)I.push(K),I.push(O.defines[K]);return O.isRawShaderMaterial===!1&&(W(I,O),B(I,O),I.push(i.outputColorSpace)),I.push(O.customProgramCacheKey),I.join()}function W(O,I){O.push(I.precision),O.push(I.outputColorSpace),O.push(I.envMapMode),O.push(I.envMapCubeUVHeight),O.push(I.mapUv),O.push(I.alphaMapUv),O.push(I.lightMapUv),O.push(I.aoMapUv),O.push(I.bumpMapUv),O.push(I.normalMapUv),O.push(I.displacementMapUv),O.push(I.emissiveMapUv),O.push(I.metalnessMapUv),O.push(I.roughnessMapUv),O.push(I.anisotropyMapUv),O.push(I.clearcoatMapUv),O.push(I.clearcoatNormalMapUv),O.push(I.clearcoatRoughnessMapUv),O.push(I.iridescenceMapUv),O.push(I.iridescenceThicknessMapUv),O.push(I.sheenColorMapUv),O.push(I.sheenRoughnessMapUv),O.push(I.specularMapUv),O.push(I.specularColorMapUv),O.push(I.specularIntensityMapUv),O.push(I.transmissionMapUv),O.push(I.thicknessMapUv),O.push(I.combine),O.push(I.fogExp2),O.push(I.sizeAttenuation),O.push(I.morphTargetsCount),O.push(I.morphAttributeCount),O.push(I.numDirLights),O.push(I.numPointLights),O.push(I.numSpotLights),O.push(I.numSpotLightMaps),O.push(I.numHemiLights),O.push(I.numRectAreaLights),O.push(I.numDirLightShadows),O.push(I.numPointLightShadows),O.push(I.numSpotLightShadows),O.push(I.numSpotLightShadowsWithMaps),O.push(I.numLightProbes),O.push(I.shadowMapType),O.push(I.toneMapping),O.push(I.numClippingPlanes),O.push(I.numClipIntersection),O.push(I.depthPacking)}function B(O,I){o.disableAll(),I.supportsVertexTextures&&o.enable(0),I.instancing&&o.enable(1),I.instancingColor&&o.enable(2),I.instancingMorph&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),I.dispersion&&o.enable(20),I.batchingColor&&o.enable(21),O.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reverseDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),O.push(o.mask)}function D(O){let I=g[O.type],K;if(I){let G=gr[I];K=Hr.clone(G.uniforms)}else K=O.uniforms;return K}function ne(O,I){let K;for(let G=0,ve=p.length;G<ve;G++){let ye=p[G];if(ye.cacheKey===I){K=ye,++K.usedTimes;break}}return K===void 0&&(K=new X2(i,I,O,r),p.push(K)),K}function X(O){if(--O.usedTimes===0){let I=p.indexOf(O);p[I]=p[p.length-1],p.pop(),O.destroy()}}function J(O){u.remove(O)}function oe(){u.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:D,acquireProgram:ne,releaseProgram:X,releaseShaderCache:J,programs:p,dispose:oe}}function K2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,u){i.get(a)[o]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function iv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,_,v,g,R,S){let y=i[e];return y===void 0?(y={id:m.id,object:m,geometry:_,material:v,groupOrder:g,renderOrder:m.renderOrder,z:R,group:S},i[e]=y):(y.id=m.id,y.object=m,y.geometry=_,y.material=v,y.groupOrder=g,y.renderOrder=m.renderOrder,y.z=R,y.group=S),e++,y}function o(m,_,v,g,R,S){let y=a(m,_,v,g,R,S);v.transmission>0?n.push(y):v.transparent===!0?s.push(y):t.push(y)}function u(m,_,v,g,R,S){let y=a(m,_,v,g,R,S);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function c(m,_){t.length>1&&t.sort(m||$2),n.length>1&&n.sort(_||nv),s.length>1&&s.sort(_||nv)}function p(){for(let m=e,_=i.length;m<_;m++){let v=i[m];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:u,finish:p,sort:c}}function J2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new iv,i.set(n,[a])):s>=r.length?(a=new iv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new fn};break;case"SpotLight":t={position:new j,direction:new j,color:new fn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new fn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new fn,groundColor:new fn};break;case"RectAreaLight":t={color:new fn,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function j2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var eb=0;function tb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nb(i){let e=new Q2,t=j2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);let s=new j,r=new ai,a=new ai;function o(c){let p=0,m=0,_=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let v=0,g=0,R=0,S=0,y=0,W=0,B=0,D=0,ne=0,X=0,J=0;c.sort(tb);for(let O=0,I=c.length;O<I;O++){let K=c[O],G=K.color,ve=K.intensity,ye=K.distance,Ne=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)p+=G.r*ve,m+=G.g*ve,_+=G.b*ve;else if(K.isLightProbe){for(let xe=0;xe<9;xe++)n.probe[xe].addScaledVector(K.sh.coefficients[xe],ve);J++}else if(K.isDirectionalLight){let xe=e.get(K);if(xe.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let Me=K.shadow,be=t.get(K);be.shadowIntensity=Me.intensity,be.shadowBias=Me.bias,be.shadowNormalBias=Me.normalBias,be.shadowRadius=Me.radius,be.shadowMapSize=Me.mapSize,n.directionalShadow[v]=be,n.directionalShadowMap[v]=Ne,n.directionalShadowMatrix[v]=K.shadow.matrix,W++}n.directional[v]=xe,v++}else if(K.isSpotLight){let xe=e.get(K);xe.position.setFromMatrixPosition(K.matrixWorld),xe.color.copy(G).multiplyScalar(ve),xe.distance=ye,xe.coneCos=Math.cos(K.angle),xe.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),xe.decay=K.decay,n.spot[R]=xe;let Me=K.shadow;if(K.map&&(n.spotLightMap[ne]=K.map,ne++,Me.updateMatrices(K),K.castShadow&&X++),n.spotLightMatrix[R]=Me.matrix,K.castShadow){let be=t.get(K);be.shadowIntensity=Me.intensity,be.shadowBias=Me.bias,be.shadowNormalBias=Me.normalBias,be.shadowRadius=Me.radius,be.shadowMapSize=Me.mapSize,n.spotShadow[R]=be,n.spotShadowMap[R]=Ne,D++}R++}else if(K.isRectAreaLight){let xe=e.get(K);xe.color.copy(G).multiplyScalar(ve),xe.halfWidth.set(K.width*.5,0,0),xe.halfHeight.set(0,K.height*.5,0),n.rectArea[S]=xe,S++}else if(K.isPointLight){let xe=e.get(K);if(xe.color.copy(K.color).multiplyScalar(K.intensity),xe.distance=K.distance,xe.decay=K.decay,K.castShadow){let Me=K.shadow,be=t.get(K);be.shadowIntensity=Me.intensity,be.shadowBias=Me.bias,be.shadowNormalBias=Me.normalBias,be.shadowRadius=Me.radius,be.shadowMapSize=Me.mapSize,be.shadowCameraNear=Me.camera.near,be.shadowCameraFar=Me.camera.far,n.pointShadow[g]=be,n.pointShadowMap[g]=Ne,n.pointShadowMatrix[g]=K.shadow.matrix,B++}n.point[g]=xe,g++}else if(K.isHemisphereLight){let xe=e.get(K);xe.skyColor.copy(K.color).multiplyScalar(ve),xe.groundColor.copy(K.groundColor).multiplyScalar(ve),n.hemi[y]=xe,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=_;let oe=n.hash;(oe.directionalLength!==v||oe.pointLength!==g||oe.spotLength!==R||oe.rectAreaLength!==S||oe.hemiLength!==y||oe.numDirectionalShadows!==W||oe.numPointShadows!==B||oe.numSpotShadows!==D||oe.numSpotMaps!==ne||oe.numLightProbes!==J)&&(n.directional.length=v,n.spot.length=R,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.directionalShadow.length=W,n.directionalShadowMap.length=W,n.pointShadow.length=B,n.pointShadowMap.length=B,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=W,n.pointShadowMatrix.length=B,n.spotLightMatrix.length=D+ne-X,n.spotLightMap.length=ne,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=J,oe.directionalLength=v,oe.pointLength=g,oe.spotLength=R,oe.rectAreaLength=S,oe.hemiLength=y,oe.numDirectionalShadows=W,oe.numPointShadows=B,oe.numSpotShadows=D,oe.numSpotMaps=ne,oe.numLightProbes=J,n.version=eb++)}function u(c,p){let m=0,_=0,v=0,g=0,R=0,S=p.matrixWorldInverse;for(let y=0,W=c.length;y<W;y++){let B=c[y];if(B.isDirectionalLight){let D=n.directional[m];D.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(S),m++}else if(B.isSpotLight){let D=n.spot[v];D.position.setFromMatrixPosition(B.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(S),v++}else if(B.isRectAreaLight){let D=n.rectArea[g];D.position.setFromMatrixPosition(B.matrixWorld),D.position.applyMatrix4(S),a.identity(),r.copy(B.matrixWorld),r.premultiply(S),a.extractRotation(r),D.halfWidth.set(B.width*.5,0,0),D.halfHeight.set(0,B.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),g++}else if(B.isPointLight){let D=n.point[_];D.position.setFromMatrixPosition(B.matrixWorld),D.position.applyMatrix4(S),_++}else if(B.isHemisphereLight){let D=n.hemi[R];D.direction.setFromMatrixPosition(B.matrixWorld),D.direction.transformDirection(S),R++}}}return{setup:o,setupView:u,state:n}}function sv(i){let e=new nb(i),t=[],n=[];function s(p){c.camera=p,t.length=0,n.length=0}function r(p){t.push(p)}function a(p){n.push(p)}function o(){e.setup(t)}function u(p){e.setupView(t,p)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:u,pushLight:r,pushShadow:a}}function ib(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sv(i),e.set(s,[o])):r>=a.length?(o=new sv(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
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
}`;function ab(i,e,t){let n=new Jl,s=new Ke,r=new Ke,a=new qn,o=new Ju({depthPacking:vg}),u=new Qu,c={},p=t.maxTextureSize,m={[Js]:Yi,[Yi]:Js,[Ni]:Ni},_=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:sb,fragmentShader:rb}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let g=new ti;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new kn(g,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dp;let y=this.type;this.render=function(X,J,oe){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||X.length===0)return;let O=i.getRenderTarget(),I=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Qs),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let ve=y!==pr&&this.type===pr,ye=y===pr&&this.type!==pr;for(let Ne=0,xe=X.length;Ne<xe;Ne++){let Me=X[Ne],be=Me.shadow;if(be===void 0){console.warn("THREE.WebGLShadowMap:",Me,"has no shadow.");continue}if(be.autoUpdate===!1&&be.needsUpdate===!1)continue;s.copy(be.mapSize);let ke=be.getFrameExtents();if(s.multiply(ke),r.copy(be.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ke.x),s.x=r.x*ke.x,be.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ke.y),s.y=r.y*ke.y,be.mapSize.y=r.y)),be.map===null||ve===!0||ye===!0){let pt=this.type!==pr?{minFilter:as,magFilter:as}:{};be.map!==null&&be.map.dispose(),be.map=new Ci(s.x,s.y,pt),be.map.texture.name=Me.name+".shadowMap",be.camera.updateProjectionMatrix()}i.setRenderTarget(be.map),i.clear();let _t=be.getViewportCount();for(let pt=0;pt<_t;pt++){let dn=be.getViewport(pt);a.set(r.x*dn.x,r.y*dn.y,r.x*dn.z,r.y*dn.w),G.viewport(a),be.updateMatrices(Me,pt),n=be.getFrustum(),D(J,oe,be.camera,Me,this.type)}be.isPointLightShadow!==!0&&this.type===pr&&W(be,oe),be.needsUpdate=!1}y=this.type,S.needsUpdate=!1,i.setRenderTarget(O,I,K)};function W(X,J){let oe=e.update(R);_.defines.VSM_SAMPLES!==X.blurSamples&&(_.defines.VSM_SAMPLES=X.blurSamples,v.defines.VSM_SAMPLES=X.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),X.mapPass===null&&(X.mapPass=new Ci(s.x,s.y)),_.uniforms.shadow_pass.value=X.map.texture,_.uniforms.resolution.value=X.mapSize,_.uniforms.radius.value=X.radius,i.setRenderTarget(X.mapPass),i.clear(),i.renderBufferDirect(J,null,oe,_,R,null),v.uniforms.shadow_pass.value=X.mapPass.texture,v.uniforms.resolution.value=X.mapSize,v.uniforms.radius.value=X.radius,i.setRenderTarget(X.map),i.clear(),i.renderBufferDirect(J,null,oe,v,R,null)}function B(X,J,oe,O){let I=null,K=oe.isPointLight===!0?X.customDistanceMaterial:X.customDepthMaterial;if(K!==void 0)I=K;else if(I=oe.isPointLight===!0?u:o,i.localClippingEnabled&&J.clipShadows===!0&&Array.isArray(J.clippingPlanes)&&J.clippingPlanes.length!==0||J.displacementMap&&J.displacementScale!==0||J.alphaMap&&J.alphaTest>0||J.map&&J.alphaTest>0){let G=I.uuid,ve=J.uuid,ye=c[G];ye===void 0&&(ye={},c[G]=ye);let Ne=ye[ve];Ne===void 0&&(Ne=I.clone(),ye[ve]=Ne,J.addEventListener("dispose",ne)),I=Ne}if(I.visible=J.visible,I.wireframe=J.wireframe,O===pr?I.side=J.shadowSide!==null?J.shadowSide:J.side:I.side=J.shadowSide!==null?J.shadowSide:m[J.side],I.alphaMap=J.alphaMap,I.alphaTest=J.alphaTest,I.map=J.map,I.clipShadows=J.clipShadows,I.clippingPlanes=J.clippingPlanes,I.clipIntersection=J.clipIntersection,I.displacementMap=J.displacementMap,I.displacementScale=J.displacementScale,I.displacementBias=J.displacementBias,I.wireframeLinewidth=J.wireframeLinewidth,I.linewidth=J.linewidth,oe.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let G=i.properties.get(I);G.light=oe}return I}function D(X,J,oe,O,I){if(X.visible===!1)return;if(X.layers.test(J.layers)&&(X.isMesh||X.isLine||X.isPoints)&&(X.castShadow||X.receiveShadow&&I===pr)&&(!X.frustumCulled||n.intersectsObject(X))){X.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,X.matrixWorld);let ve=e.update(X),ye=X.material;if(Array.isArray(ye)){let Ne=ve.groups;for(let xe=0,Me=Ne.length;xe<Me;xe++){let be=Ne[xe],ke=ye[be.materialIndex];if(ke&&ke.visible){let _t=B(X,ke,O,I);X.onBeforeShadow(i,X,J,oe,ve,_t,be),i.renderBufferDirect(oe,null,ve,_t,X,be),X.onAfterShadow(i,X,J,oe,ve,_t,be)}}}else if(ye.visible){let Ne=B(X,ye,O,I);X.onBeforeShadow(i,X,J,oe,ve,Ne,null),i.renderBufferDirect(oe,null,ve,Ne,X,null),X.onAfterShadow(i,X,J,oe,ve,Ne,null)}}let G=X.children;for(let ve=0,ye=G.length;ve<ye;ve++)D(G[ve],J,oe,O,I)}function ne(X){X.target.removeEventListener("dispose",ne);for(let oe in c){let O=c[oe],I=X.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}var ob={[hh]:fh,[dh]:gh,[ph]:vh,[Wa]:mh,[fh]:hh,[gh]:dh,[vh]:ph,[mh]:Wa};function lb(i,e){function t(){let Q=!1,st=new qn,we=null,Be=new qn(0,0,0,0);return{setMask:function(mt){we!==mt&&!Q&&(i.colorMask(mt,mt,mt,mt),we=mt)},setLocked:function(mt){Q=mt},setClear:function(mt,ft,un,$n,gi){gi===!0&&(mt*=$n,ft*=$n,un*=$n),st.set(mt,ft,un,$n),Be.equals(st)===!1&&(i.clearColor(mt,ft,un,$n),Be.copy(st))},reset:function(){Q=!1,we=null,Be.set(-1,0,0,0)}}}function n(){let Q=!1,st=!1,we=null,Be=null,mt=null;return{setReversed:function(ft){if(st!==ft){let un=e.get("EXT_clip_control");st?un.clipControlEXT(un.LOWER_LEFT_EXT,un.ZERO_TO_ONE_EXT):un.clipControlEXT(un.LOWER_LEFT_EXT,un.NEGATIVE_ONE_TO_ONE_EXT);let $n=mt;mt=null,this.setClear($n)}st=ft},getReversed:function(){return st},setTest:function(ft){ft?it(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(ft){we!==ft&&!Q&&(i.depthMask(ft),we=ft)},setFunc:function(ft){if(st&&(ft=ob[ft]),Be!==ft){switch(ft){case hh:i.depthFunc(i.NEVER);break;case fh:i.depthFunc(i.ALWAYS);break;case dh:i.depthFunc(i.LESS);break;case Wa:i.depthFunc(i.LEQUAL);break;case ph:i.depthFunc(i.EQUAL);break;case mh:i.depthFunc(i.GEQUAL);break;case gh:i.depthFunc(i.GREATER);break;case vh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=ft}},setLocked:function(ft){Q=ft},setClear:function(ft){mt!==ft&&(st&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){Q=!1,we=null,Be=null,mt=null,st=!1}}}function s(){let Q=!1,st=null,we=null,Be=null,mt=null,ft=null,un=null,$n=null,gi=null;return{setTest:function(Nn){Q||(Nn?it(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Nn){st!==Nn&&!Q&&(i.stencilMask(Nn),st=Nn)},setFunc:function(Nn,ds,ws){(we!==Nn||Be!==ds||mt!==ws)&&(i.stencilFunc(Nn,ds,ws),we=Nn,Be=ds,mt=ws)},setOp:function(Nn,ds,ws){(ft!==Nn||un!==ds||$n!==ws)&&(i.stencilOp(Nn,ds,ws),ft=Nn,un=ds,$n=ws)},setLocked:function(Nn){Q=Nn},setClear:function(Nn){gi!==Nn&&(i.clearStencil(Nn),gi=Nn)},reset:function(){Q=!1,st=null,we=null,Be=null,mt=null,ft=null,un=null,$n=null,gi=null}}}let r=new t,a=new n,o=new s,u=new WeakMap,c=new WeakMap,p={},m={},_=new WeakMap,v=[],g=null,R=!1,S=null,y=null,W=null,B=null,D=null,ne=null,X=null,J=new fn(0,0,0),oe=0,O=!1,I=null,K=null,G=null,ve=null,ye=null,Ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xe=!1,Me=0,be=i.getParameter(i.VERSION);be.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(be)[1]),xe=Me>=1):be.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(be)[1]),xe=Me>=2);let ke=null,_t={},pt=i.getParameter(i.SCISSOR_BOX),dn=i.getParameter(i.VIEWPORT),Fn=new qn().fromArray(pt),Le=new qn().fromArray(dn);function je(Q,st,we,Be){let mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(Q,ft),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let un=0;un<we;un++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(st+un,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}let Nt={};Nt[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Wa),Ge(!1),yt(fp),it(i.CULL_FACE),N(Qs);function it(Q){p[Q]!==!0&&(i.enable(Q),p[Q]=!0)}function Et(Q){p[Q]!==!1&&(i.disable(Q),p[Q]=!1)}function Gt(Q,st){return m[Q]!==st?(i.bindFramebuffer(Q,st),m[Q]=st,Q===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=st),Q===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Dt(Q,st){let we=v,Be=!1;if(Q){we=_.get(st),we===void 0&&(we=[],_.set(st,we));let mt=Q.textures;if(we.length!==mt.length||we[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,un=mt.length;ft<un;ft++)we[ft]=i.COLOR_ATTACHMENT0+ft;we.length=mt.length,Be=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Be=!0);Be&&i.drawBuffers(we)}function Rn(Q){return g!==Q?(i.useProgram(Q),g=Q,!0):!1}let Ae={[ga]:i.FUNC_ADD,[$0]:i.FUNC_SUBTRACT,[J0]:i.FUNC_REVERSE_SUBTRACT};Ae[Q0]=i.MIN,Ae[j0]=i.MAX;let Ze={[eg]:i.ZERO,[uh]:i.ONE,[tg]:i.SRC_COLOR,[Pu]:i.SRC_ALPHA,[og]:i.SRC_ALPHA_SATURATE,[rg]:i.DST_COLOR,[ig]:i.DST_ALPHA,[ng]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[ag]:i.ONE_MINUS_DST_COLOR,[sg]:i.ONE_MINUS_DST_ALPHA,[lg]:i.CONSTANT_COLOR,[cg]:i.ONE_MINUS_CONSTANT_COLOR,[ug]:i.CONSTANT_ALPHA,[hg]:i.ONE_MINUS_CONSTANT_ALPHA};function N(Q,st,we,Be,mt,ft,un,$n,gi,Nn){if(Q===Qs){R===!0&&(Et(i.BLEND),R=!1);return}if(R===!1&&(it(i.BLEND),R=!0),Q!==ch){if(Q!==S||Nn!==O){if((y!==ga||D!==ga)&&(i.blendEquation(i.FUNC_ADD),y=ga,D=ga),Nn)switch(Q){case Ga:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFunc(i.ONE,i.ONE);break;case pp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}W=null,B=null,ne=null,X=null,J.set(0,0,0),oe=0,S=Q,O=Nn}return}mt=mt||st,ft=ft||we,un=un||Be,(st!==y||mt!==D)&&(i.blendEquationSeparate(Ae[st],Ae[mt]),y=st,D=mt),(we!==W||Be!==B||ft!==ne||un!==X)&&(i.blendFuncSeparate(Ze[we],Ze[Be],Ze[ft],Ze[un]),W=we,B=Be,ne=ft,X=un),($n.equals(J)===!1||gi!==oe)&&(i.blendColor($n.r,$n.g,$n.b,gi),J.copy($n),oe=gi),S=Q,O=!1}function zt(Q,st){Q.side===Ni?Et(i.CULL_FACE):it(i.CULL_FACE);let we=Q.side===Yi;st&&(we=!we),Ge(we),Q.blending===Ga&&Q.transparent===!1?N(Qs):N(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),a.setFunc(Q.depthFunc),a.setTest(Q.depthTest),a.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Be=Q.stencilWrite;o.setTest(Be),Be&&(o.setMask(Q.stencilWriteMask),o.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),o.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Jt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(Q){I!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),I=Q)}function yt(Q){Q!==Z0?(it(i.CULL_FACE),Q!==K&&(Q===fp?i.cullFace(i.BACK):Q===Y0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),K=Q}function He(Q){Q!==G&&(xe&&i.lineWidth(Q),G=Q)}function Jt(Q,st,we){Q?(it(i.POLYGON_OFFSET_FILL),(ve!==st||ye!==we)&&(i.polygonOffset(st,we),ve=st,ye=we)):Et(i.POLYGON_OFFSET_FILL)}function bt(Q){Q?it(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function F(Q){Q===void 0&&(Q=i.TEXTURE0+Ne-1),ke!==Q&&(i.activeTexture(Q),ke=Q)}function A(Q,st,we){we===void 0&&(ke===null?we=i.TEXTURE0+Ne-1:we=ke);let Be=_t[we];Be===void 0&&(Be={type:void 0,texture:void 0},_t[we]=Be),(Be.type!==Q||Be.texture!==st)&&(ke!==we&&(i.activeTexture(we),ke=we),i.bindTexture(Q,st||Nt[Q]),Be.type=Q,Be.texture=st)}function ce(){let Q=_t[ke];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function Te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ce(){try{i.texSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Tn(){try{i.texStorage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function We(){try{i.texStorage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ht(){try{i.texImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ct(Q){Fn.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),Fn.copy(Q))}function St(Q){Le.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),Le.copy(Q))}function Mn(Q,st){let we=c.get(st);we===void 0&&(we=new WeakMap,c.set(st,we));let Be=we.get(Q);Be===void 0&&(Be=i.getUniformBlockIndex(st,Q.name),we.set(Q,Be))}function mn(Q,st){let Be=c.get(st).get(Q);u.get(st)!==Be&&(i.uniformBlockBinding(st,Be,Q.__bindingPointIndex),u.set(st,Be))}function Xn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},ke=null,_t={},m={},_=new WeakMap,v=[],g=null,R=!1,S=null,y=null,W=null,B=null,D=null,ne=null,X=null,J=new fn(0,0,0),oe=0,O=!1,I=null,K=null,G=null,ve=null,ye=null,Fn.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Et,bindFramebuffer:Gt,drawBuffers:Dt,useProgram:Rn,setBlending:N,setMaterial:zt,setFlipSided:Ge,setCullFace:yt,setLineWidth:He,setPolygonOffset:Jt,setScissorTest:bt,activeTexture:F,bindTexture:A,unbindTexture:ce,compressedTexImage2D:Te,compressedTexImage3D:Oe,texImage2D:ht,texImage3D:Ot,updateUBOMapping:Mn,uniformBlockBinding:mn,texStorage2D:Tn,texStorage3D:We,texSubImage2D:Ce,texSubImage3D:Bt,compressedTexSubImage2D:ut,compressedTexSubImage3D:ot,scissor:ct,viewport:St,reset:Xn}}function cb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,p=new WeakMap,m,_=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,A){return v?new OffscreenCanvas(F,A):Vo("canvas")}function R(F,A,ce){let Te=1,Oe=bt(F);if((Oe.width>ce||Oe.height>ce)&&(Te=ce/Math.max(Oe.width,Oe.height)),Te<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ce=Math.floor(Te*Oe.width),Bt=Math.floor(Te*Oe.height);m===void 0&&(m=g(Ce,Bt));let ut=A?g(Ce,Bt):m;return ut.width=Ce,ut.height=Bt,ut.getContext("2d").drawImage(F,0,0,Ce,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Oe.width+"x"+Oe.height+") to ("+Ce+"x"+Bt+")."),ut}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Oe.width+"x"+Oe.height+")."),F;return F}function S(F){return F.generateMipmaps}function y(F){i.generateMipmap(F)}function W(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(F,A,ce,Te,Oe=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ce=A;if(A===i.RED&&(ce===i.FLOAT&&(Ce=i.R32F),ce===i.HALF_FLOAT&&(Ce=i.R16F),ce===i.UNSIGNED_BYTE&&(Ce=i.R8)),A===i.RED_INTEGER&&(ce===i.UNSIGNED_BYTE&&(Ce=i.R8UI),ce===i.UNSIGNED_SHORT&&(Ce=i.R16UI),ce===i.UNSIGNED_INT&&(Ce=i.R32UI),ce===i.BYTE&&(Ce=i.R8I),ce===i.SHORT&&(Ce=i.R16I),ce===i.INT&&(Ce=i.R32I)),A===i.RG&&(ce===i.FLOAT&&(Ce=i.RG32F),ce===i.HALF_FLOAT&&(Ce=i.RG16F),ce===i.UNSIGNED_BYTE&&(Ce=i.RG8)),A===i.RG_INTEGER&&(ce===i.UNSIGNED_BYTE&&(Ce=i.RG8UI),ce===i.UNSIGNED_SHORT&&(Ce=i.RG16UI),ce===i.UNSIGNED_INT&&(Ce=i.RG32UI),ce===i.BYTE&&(Ce=i.RG8I),ce===i.SHORT&&(Ce=i.RG16I),ce===i.INT&&(Ce=i.RG32I)),A===i.RGB_INTEGER&&(ce===i.UNSIGNED_BYTE&&(Ce=i.RGB8UI),ce===i.UNSIGNED_SHORT&&(Ce=i.RGB16UI),ce===i.UNSIGNED_INT&&(Ce=i.RGB32UI),ce===i.BYTE&&(Ce=i.RGB8I),ce===i.SHORT&&(Ce=i.RGB16I),ce===i.INT&&(Ce=i.RGB32I)),A===i.RGBA_INTEGER&&(ce===i.UNSIGNED_BYTE&&(Ce=i.RGBA8UI),ce===i.UNSIGNED_SHORT&&(Ce=i.RGBA16UI),ce===i.UNSIGNED_INT&&(Ce=i.RGBA32UI),ce===i.BYTE&&(Ce=i.RGBA8I),ce===i.SHORT&&(Ce=i.RGBA16I),ce===i.INT&&(Ce=i.RGBA32I)),A===i.RGB&&ce===i.UNSIGNED_INT_5_9_9_9_REV&&(Ce=i.RGB9_E5),A===i.RGBA){let Bt=Oe?Vl:Ln.getTransfer(Te);ce===i.FLOAT&&(Ce=i.RGBA32F),ce===i.HALF_FLOAT&&(Ce=i.RGBA16F),ce===i.UNSIGNED_BYTE&&(Ce=Bt===Gn?i.SRGB8_ALPHA8:i.RGBA8),ce===i.UNSIGNED_SHORT_4_4_4_4&&(Ce=i.RGBA4),ce===i.UNSIGNED_SHORT_5_5_5_1&&(Ce=i.RGB5_A1)}return(Ce===i.R16F||Ce===i.R32F||Ce===i.RG16F||Ce===i.RG32F||Ce===i.RGBA16F||Ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ce}function D(F,A){let ce;return F?A===null||A===wa||A===eo?ce=i.DEPTH24_STENCIL8:A===ks?ce=i.DEPTH32F_STENCIL8:A===Qo&&(ce=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===wa||A===eo?ce=i.DEPTH_COMPONENT24:A===ks?ce=i.DEPTH_COMPONENT32F:A===Qo&&(ce=i.DEPTH_COMPONENT16),ce}function ne(F,A){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==as&&F.minFilter!==Is?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function X(F){let A=F.target;A.removeEventListener("dispose",X),oe(A),A.isVideoTexture&&p.delete(A)}function J(F){let A=F.target;A.removeEventListener("dispose",J),I(A)}function oe(F){let A=n.get(F);if(A.__webglInit===void 0)return;let ce=F.source,Te=_.get(ce);if(Te){let Oe=Te[A.__cacheKey];Oe.usedTimes--,Oe.usedTimes===0&&O(F),Object.keys(Te).length===0&&_.delete(ce)}n.remove(F)}function O(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let ce=F.source,Te=_.get(ce);delete Te[A.__cacheKey],a.memory.textures--}function I(F){let A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Te=0;Te<6;Te++){if(Array.isArray(A.__webglFramebuffer[Te]))for(let Oe=0;Oe<A.__webglFramebuffer[Te].length;Oe++)i.deleteFramebuffer(A.__webglFramebuffer[Te][Oe]);else i.deleteFramebuffer(A.__webglFramebuffer[Te]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Te])}else{if(Array.isArray(A.__webglFramebuffer))for(let Te=0;Te<A.__webglFramebuffer.length;Te++)i.deleteFramebuffer(A.__webglFramebuffer[Te]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Te=0;Te<A.__webglColorRenderbuffer.length;Te++)A.__webglColorRenderbuffer[Te]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Te]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ce=F.textures;for(let Te=0,Oe=ce.length;Te<Oe;Te++){let Ce=n.get(ce[Te]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(ce[Te])}n.remove(F)}let K=0;function G(){K=0}function ve(){let F=K;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),K+=1,F}function ye(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function Ne(F,A){let ce=n.get(F);if(F.isVideoTexture&&He(F),F.isRenderTargetTexture===!1&&F.version>0&&ce.__version!==F.version){let Te=F.image;if(Te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Le(ce,F,A);return}}t.bindTexture(i.TEXTURE_2D,ce.__webglTexture,i.TEXTURE0+A)}function xe(F,A){let ce=n.get(F);if(F.version>0&&ce.__version!==F.version){Le(ce,F,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ce.__webglTexture,i.TEXTURE0+A)}function Me(F,A){let ce=n.get(F);if(F.version>0&&ce.__version!==F.version){Le(ce,F,A);return}t.bindTexture(i.TEXTURE_3D,ce.__webglTexture,i.TEXTURE0+A)}function be(F,A){let ce=n.get(F);if(F.version>0&&ce.__version!==F.version){je(ce,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture,i.TEXTURE0+A)}let ke={[Iu]:i.REPEAT,[ma]:i.CLAMP_TO_EDGE,[Lu]:i.MIRRORED_REPEAT},_t={[as]:i.NEAREST,[mg]:i.NEAREST_MIPMAP_NEAREST,[pc]:i.NEAREST_MIPMAP_LINEAR,[Is]:i.LINEAR,[Eh]:i.LINEAR_MIPMAP_NEAREST,[Sa]:i.LINEAR_MIPMAP_LINEAR},pt={[yg]:i.NEVER,[Tg]:i.ALWAYS,[Mg]:i.LESS,[Rp]:i.LEQUAL,[bg]:i.EQUAL,[Eg]:i.GEQUAL,[Sg]:i.GREATER,[wg]:i.NOTEQUAL};function dn(F,A){if(A.type===ks&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Is||A.magFilter===Eh||A.magFilter===pc||A.magFilter===Sa||A.minFilter===Is||A.minFilter===Eh||A.minFilter===pc||A.minFilter===Sa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,ke[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,ke[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,ke[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,_t[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,_t[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,pt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===as||A.minFilter!==pc&&A.minFilter!==Sa||A.type===ks&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Fn(F,A){let ce=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",X));let Te=A.source,Oe=_.get(Te);Oe===void 0&&(Oe={},_.set(Te,Oe));let Ce=ye(A);if(Ce!==F.__cacheKey){Oe[Ce]===void 0&&(Oe[Ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ce=!0),Oe[Ce].usedTimes++;let Bt=Oe[F.__cacheKey];Bt!==void 0&&(Oe[F.__cacheKey].usedTimes--,Bt.usedTimes===0&&O(A)),F.__cacheKey=Ce,F.__webglTexture=Oe[Ce].texture}return ce}function Le(F,A,ce){let Te=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Te=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Te=i.TEXTURE_3D);let Oe=Fn(F,A),Ce=A.source;t.bindTexture(Te,F.__webglTexture,i.TEXTURE0+ce);let Bt=n.get(Ce);if(Ce.version!==Bt.__version||Oe===!0){t.activeTexture(i.TEXTURE0+ce);let ut=Ln.getPrimaries(Ln.workingColorSpace),ot=A.colorSpace===kr?null:Ln.getPrimaries(A.colorSpace),Tn=A.colorSpace===kr||ut===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tn);let We=R(A.image,!1,s.maxTextureSize);We=Jt(A,We);let ht=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type),ct=B(A.internalFormat,ht,Ot,A.colorSpace,A.isVideoTexture);dn(Te,A);let St,Mn=A.mipmaps,mn=A.isVideoTexture!==!0,Xn=Bt.__version===void 0||Oe===!0,Q=Ce.dataReady,st=ne(A,We);if(A.isDepthTexture)ct=D(A.format===qa,A.type),Xn&&(mn?t.texStorage2D(i.TEXTURE_2D,1,ct,We.width,We.height):t.texImage2D(i.TEXTURE_2D,0,ct,We.width,We.height,0,ht,Ot,null));else if(A.isDataTexture)if(Mn.length>0){mn&&Xn&&t.texStorage2D(i.TEXTURE_2D,st,ct,Mn[0].width,Mn[0].height);for(let we=0,Be=Mn.length;we<Be;we++)St=Mn[we],mn?Q&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,St.width,St.height,ht,Ot,St.data):t.texImage2D(i.TEXTURE_2D,we,ct,St.width,St.height,0,ht,Ot,St.data);A.generateMipmaps=!1}else mn?(Xn&&t.texStorage2D(i.TEXTURE_2D,st,ct,We.width,We.height),Q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,We.width,We.height,ht,Ot,We.data)):t.texImage2D(i.TEXTURE_2D,0,ct,We.width,We.height,0,ht,Ot,We.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){mn&&Xn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ct,Mn[0].width,Mn[0].height,We.depth);for(let we=0,Be=Mn.length;we<Be;we++)if(St=Mn[we],A.format!==Ss)if(ht!==null)if(mn){if(Q)if(A.layerUpdates.size>0){let mt=Fp(St.width,St.height,A.format,A.type);for(let ft of A.layerUpdates){let un=St.data.subarray(ft*mt/St.data.BYTES_PER_ELEMENT,(ft+1)*mt/St.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,ft,St.width,St.height,1,ht,un)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,St.width,St.height,We.depth,ht,St.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,ct,St.width,St.height,We.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mn?Q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,St.width,St.height,We.depth,ht,Ot,St.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,ct,St.width,St.height,We.depth,0,ht,Ot,St.data)}else{mn&&Xn&&t.texStorage2D(i.TEXTURE_2D,st,ct,Mn[0].width,Mn[0].height);for(let we=0,Be=Mn.length;we<Be;we++)St=Mn[we],A.format!==Ss?ht!==null?mn?Q&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,St.width,St.height,ht,St.data):t.compressedTexImage2D(i.TEXTURE_2D,we,ct,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mn?Q&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,St.width,St.height,ht,Ot,St.data):t.texImage2D(i.TEXTURE_2D,we,ct,St.width,St.height,0,ht,Ot,St.data)}else if(A.isDataArrayTexture)if(mn){if(Xn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ct,We.width,We.height,We.depth),Q)if(A.layerUpdates.size>0){let we=Fp(We.width,We.height,A.format,A.type);for(let Be of A.layerUpdates){let mt=We.data.subarray(Be*we/We.data.BYTES_PER_ELEMENT,(Be+1)*we/We.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,We.width,We.height,1,ht,Ot,mt)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,We.width,We.height,We.depth,ht,Ot,We.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,We.width,We.height,We.depth,0,ht,Ot,We.data);else if(A.isData3DTexture)mn?(Xn&&t.texStorage3D(i.TEXTURE_3D,st,ct,We.width,We.height,We.depth),Q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,We.width,We.height,We.depth,ht,Ot,We.data)):t.texImage3D(i.TEXTURE_3D,0,ct,We.width,We.height,We.depth,0,ht,Ot,We.data);else if(A.isFramebufferTexture){if(Xn)if(mn)t.texStorage2D(i.TEXTURE_2D,st,ct,We.width,We.height);else{let we=We.width,Be=We.height;for(let mt=0;mt<st;mt++)t.texImage2D(i.TEXTURE_2D,mt,ct,we,Be,0,ht,Ot,null),we>>=1,Be>>=1}}else if(Mn.length>0){if(mn&&Xn){let we=bt(Mn[0]);t.texStorage2D(i.TEXTURE_2D,st,ct,we.width,we.height)}for(let we=0,Be=Mn.length;we<Be;we++)St=Mn[we],mn?Q&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,ht,Ot,St):t.texImage2D(i.TEXTURE_2D,we,ct,ht,Ot,St);A.generateMipmaps=!1}else if(mn){if(Xn){let we=bt(We);t.texStorage2D(i.TEXTURE_2D,st,ct,we.width,we.height)}Q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Ot,We)}else t.texImage2D(i.TEXTURE_2D,0,ct,ht,Ot,We);S(A)&&y(Te),Bt.__version=Ce.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function je(F,A,ce){if(A.image.length!==6)return;let Te=Fn(F,A),Oe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ce);let Ce=n.get(Oe);if(Oe.version!==Ce.__version||Te===!0){t.activeTexture(i.TEXTURE0+ce);let Bt=Ln.getPrimaries(Ln.workingColorSpace),ut=A.colorSpace===kr?null:Ln.getPrimaries(A.colorSpace),ot=A.colorSpace===kr||Bt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Tn=A.isCompressedTexture||A.image[0].isCompressedTexture,We=A.image[0]&&A.image[0].isDataTexture,ht=[];for(let Be=0;Be<6;Be++)!Tn&&!We?ht[Be]=R(A.image[Be],!0,s.maxCubemapSize):ht[Be]=We?A.image[Be].image:A.image[Be],ht[Be]=Jt(A,ht[Be]);let Ot=ht[0],ct=r.convert(A.format,A.colorSpace),St=r.convert(A.type),Mn=B(A.internalFormat,ct,St,A.colorSpace),mn=A.isVideoTexture!==!0,Xn=Ce.__version===void 0||Te===!0,Q=Oe.dataReady,st=ne(A,Ot);dn(i.TEXTURE_CUBE_MAP,A);let we;if(Tn){mn&&Xn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Mn,Ot.width,Ot.height);for(let Be=0;Be<6;Be++){we=ht[Be].mipmaps;for(let mt=0;mt<we.length;mt++){let ft=we[mt];A.format!==Ss?ct!==null?mn?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt,0,0,ft.width,ft.height,ct,ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt,Mn,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mn?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt,0,0,ft.width,ft.height,ct,St,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt,Mn,ft.width,ft.height,0,ct,St,ft.data)}}}else{if(we=A.mipmaps,mn&&Xn){we.length>0&&st++;let Be=bt(ht[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Mn,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(We){mn?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ht[Be].width,ht[Be].height,ct,St,ht[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Mn,ht[Be].width,ht[Be].height,0,ct,St,ht[Be].data);for(let mt=0;mt<we.length;mt++){let un=we[mt].image[Be].image;mn?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt+1,0,0,un.width,un.height,ct,St,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt+1,Mn,un.width,un.height,0,ct,St,un.data)}}else{mn?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ct,St,ht[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Mn,ct,St,ht[Be]);for(let mt=0;mt<we.length;mt++){let ft=we[mt];mn?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt+1,0,0,ct,St,ft.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt+1,Mn,ct,St,ft.image[Be])}}}S(A)&&y(i.TEXTURE_CUBE_MAP),Ce.__version=Oe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Nt(F,A,ce,Te,Oe,Ce){let Bt=r.convert(ce.format,ce.colorSpace),ut=r.convert(ce.type),ot=B(ce.internalFormat,Bt,ut,ce.colorSpace),Tn=n.get(A),We=n.get(ce);if(We.__renderTarget=A,!Tn.__hasExternalTextures){let ht=Math.max(1,A.width>>Ce),Ot=Math.max(1,A.height>>Ce);Oe===i.TEXTURE_3D||Oe===i.TEXTURE_2D_ARRAY?t.texImage3D(Oe,Ce,ot,ht,Ot,A.depth,0,Bt,ut,null):t.texImage2D(Oe,Ce,ot,ht,Ot,0,Bt,ut,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),yt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,Oe,We.__webglTexture,0,Ge(A)):(Oe===i.TEXTURE_2D||Oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Te,Oe,We.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(F,A,ce){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let Te=A.depthTexture,Oe=Te&&Te.isDepthTexture?Te.type:null,Ce=D(A.stencilBuffer,Oe),Bt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Ge(A);yt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Ce,A.width,A.height):ce?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Ce,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,F)}else{let Te=A.textures;for(let Oe=0;Oe<Te.length;Oe++){let Ce=Te[Oe],Bt=r.convert(Ce.format,Ce.colorSpace),ut=r.convert(Ce.type),ot=B(Ce.internalFormat,Bt,ut,Ce.colorSpace),Tn=Ge(A);ce&&yt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tn,ot,A.width,A.height):yt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tn,ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ot,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Te=n.get(A.depthTexture);Te.__renderTarget=A,(!Te.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Ne(A.depthTexture,0);let Oe=Te.__webglTexture,Ce=Ge(A);if(A.depthTexture.format===Va)yt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Oe,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Oe,0);else if(A.depthTexture.format===qa)yt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Oe,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Oe,0);else throw new Error("Unknown depthTexture format")}function Gt(F){let A=n.get(F),ce=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let Te=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Te){let Oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Te.removeEventListener("dispose",Oe)};Te.addEventListener("dispose",Oe),A.__depthDisposeCallback=Oe}A.__boundDepthTexture=Te}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(ce)throw new Error("target.depthTexture not supported in Cube render targets");Et(A.__webglFramebuffer,F)}else if(ce){A.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Te]),A.__webglDepthbuffer[Te]===void 0)A.__webglDepthbuffer[Te]=i.createRenderbuffer(),it(A.__webglDepthbuffer[Te],F,!1);else{let Oe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer[Te];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,Ce)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),it(A.__webglDepthbuffer,F,!1);else{let Te=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,Oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(F,A,ce){let Te=n.get(F);A!==void 0&&Nt(Te.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ce!==void 0&&Gt(F)}function Rn(F){let A=F.texture,ce=n.get(F),Te=n.get(A);F.addEventListener("dispose",J);let Oe=F.textures,Ce=F.isWebGLCubeRenderTarget===!0,Bt=Oe.length>1;if(Bt||(Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture()),Te.__version=A.version,a.memory.textures++),Ce){ce.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0){ce.__webglFramebuffer[ut]=[];for(let ot=0;ot<A.mipmaps.length;ot++)ce.__webglFramebuffer[ut][ot]=i.createFramebuffer()}else ce.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ce.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)ce.__webglFramebuffer[ut]=i.createFramebuffer()}else ce.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let ut=0,ot=Oe.length;ut<ot;ut++){let Tn=n.get(Oe[ut]);Tn.__webglTexture===void 0&&(Tn.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&yt(F)===!1){ce.__webglMultisampledFramebuffer=i.createFramebuffer(),ce.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer);for(let ut=0;ut<Oe.length;ut++){let ot=Oe[ut];ce.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ce.__webglColorRenderbuffer[ut]);let Tn=r.convert(ot.format,ot.colorSpace),We=r.convert(ot.type),ht=B(ot.internalFormat,Tn,We,ot.colorSpace,F.isXRRenderTarget===!0),Ot=Ge(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,ht,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ce.__webglDepthRenderbuffer=i.createRenderbuffer(),it(ce.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,Te.__webglTexture),dn(i.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)Nt(ce.__webglFramebuffer[ut][ot],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ot);else Nt(ce.__webglFramebuffer[ut],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);S(A)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Bt){for(let ut=0,ot=Oe.length;ut<ot;ut++){let Tn=Oe[ut],We=n.get(Tn);t.bindTexture(i.TEXTURE_2D,We.__webglTexture),dn(i.TEXTURE_2D,Tn),Nt(ce.__webglFramebuffer,F,Tn,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),S(Tn)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ut=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ut=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ut,Te.__webglTexture),dn(ut,A),A.mipmaps&&A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)Nt(ce.__webglFramebuffer[ot],F,A,i.COLOR_ATTACHMENT0,ut,ot);else Nt(ce.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,ut,0);S(A)&&y(ut),t.unbindTexture()}F.depthBuffer&&Gt(F)}function Ae(F){let A=F.textures;for(let ce=0,Te=A.length;ce<Te;ce++){let Oe=A[ce];if(S(Oe)){let Ce=W(F),Bt=n.get(Oe).__webglTexture;t.bindTexture(Ce,Bt),y(Ce),t.unbindTexture()}}}let Ze=[],N=[];function zt(F){if(F.samples>0){if(yt(F)===!1){let A=F.textures,ce=F.width,Te=F.height,Oe=i.COLOR_BUFFER_BIT,Ce=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(F),ut=A.length>1;if(ut)for(let ot=0;ot<A.length;ot++)t.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let ot=0;ot<A.length;ot++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Oe|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Oe|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[ot]);let Tn=n.get(A[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tn,0)}i.blitFramebuffer(0,0,ce,Te,0,0,ce,Te,Oe,i.NEAREST),u===!0&&(Ze.length=0,N.length=0,Ze.push(i.COLOR_ATTACHMENT0+ot),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Ze.push(Ce),N.push(Ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let ot=0;ot<A.length;ot++){t.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[ot]);let Tn=n.get(A[ot]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Tn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&u){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ge(F){return Math.min(s.maxSamples,F.samples)}function yt(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(F){let A=a.render.frame;p.get(F)!==A&&(p.set(F,A),F.update())}function Jt(F,A){let ce=F.colorSpace,Te=F.format,Oe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ce!==Xa&&ce!==kr&&(Ln.getTransfer(ce)===Gn?(Te!==Ss||Oe!==mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ce)),A}function bt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=G,this.setTexture2D=Ne,this.setTexture2DArray=xe,this.setTexture3D=Me,this.setTextureCube=be,this.rebindTextures=Dt,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=yt}function ub(i,e){function t(n,s=kr){let r,a=Ln.getTransfer(s);if(n===mr)return i.UNSIGNED_BYTE;if(n===Ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xp)return i.BYTE;if(n===_p)return i.SHORT;if(n===Qo)return i.UNSIGNED_SHORT;if(n===Th)return i.INT;if(n===wa)return i.UNSIGNED_INT;if(n===ks)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===Mp)return i.ALPHA;if(n===bp)return i.RGB;if(n===Ss)return i.RGBA;if(n===Sp)return i.LUMINANCE;if(n===wp)return i.LUMINANCE_ALPHA;if(n===Va)return i.DEPTH_COMPONENT;if(n===qa)return i.DEPTH_STENCIL;if(n===Ep)return i.RED;if(n===Ch)return i.RED_INTEGER;if(n===Tp)return i.RG;if(n===Ph)return i.RG_INTEGER;if(n===Ih)return i.RGBA_INTEGER;if(n===mc||n===gc||n===vc||n===xc)if(a===Gn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lh||n===Dh||n===Uh||n===Fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nh||n===Bh||n===Oh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nh||n===Bh)return a===Gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zh||n===kh||n===Hh||n===Vh||n===Gh||n===Wh||n===qh||n===Xh||n===Zh||n===Yh||n===Kh||n===$h||n===Jh||n===Qh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$h)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qh)return a===Gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===jh||n===ef)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return a===Gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ef)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ap||n===tf||n===nf||n===sf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hb={type:"move"},Mc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,u=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let R of e.hand.values()){let S=t.getJointPose(R,n),y=this._getHandJoint(c,R);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}let p=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],_=p.position.distanceTo(m.position),v=.02,g=.005;c.inputState.pinching&&_>v+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&_<=v-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hb)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,db=`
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

}`,Yp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Zi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:fb,fragmentShader:db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kn(new bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kp=class extends Nr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",u=1,c=null,p=null,m=null,_=null,v=null,g=null,R=new Yp,S=t.getContextAttributes(),y=null,W=null,B=[],D=[],ne=new Ke,X=null,J=new rs;J.viewport=new qn;let oe=new rs;oe.viewport=new qn;let O=[J,oe],I=new lh,K=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Le){let je=B[Le];return je===void 0&&(je=new Mc,B[Le]=je),je.getTargetRaySpace()},this.getControllerGrip=function(Le){let je=B[Le];return je===void 0&&(je=new Mc,B[Le]=je),je.getGripSpace()},this.getHand=function(Le){let je=B[Le];return je===void 0&&(je=new Mc,B[Le]=je),je.getHandSpace()};function ve(Le){let je=D.indexOf(Le.inputSource);if(je===-1)return;let Nt=B[je];Nt!==void 0&&(Nt.update(Le.inputSource,Le.frame,c||a),Nt.dispatchEvent({type:Le.type,data:Le.inputSource}))}function ye(){s.removeEventListener("select",ve),s.removeEventListener("selectstart",ve),s.removeEventListener("selectend",ve),s.removeEventListener("squeeze",ve),s.removeEventListener("squeezestart",ve),s.removeEventListener("squeezeend",ve),s.removeEventListener("end",ye),s.removeEventListener("inputsourceschange",Ne);for(let Le=0;Le<B.length;Le++){let je=D[Le];je!==null&&(D[Le]=null,B[Le].disconnect(je))}K=null,G=null,R.reset(),e.setRenderTarget(y),v=null,_=null,m=null,s=null,W=null,Fn.stop(),n.isPresenting=!1,e.setPixelRatio(X),e.setSize(ne.width,ne.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Le){r=Le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Le){o=Le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Le){c=Le},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Le){if(s=Le,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ve),s.addEventListener("selectstart",ve),s.addEventListener("selectend",ve),s.addEventListener("squeeze",ve),s.addEventListener("squeezestart",ve),s.addEventListener("squeezeend",ve),s.addEventListener("end",ye),s.addEventListener("inputsourceschange",Ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(ne),s.renderState.layers===void 0){let je={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,je),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),W=new Ci(v.framebufferWidth,v.framebufferHeight,{format:Ss,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let je=null,Nt=null,it=null;S.depth&&(it=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,je=S.stencil?qa:Va,Nt=S.stencil?eo:wa);let Et={colorFormat:t.RGBA8,depthFormat:it,scaleFactor:r};m=new XRWebGLBinding(s,t),_=m.createProjectionLayer(Et),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),W=new Ci(_.textureWidth,_.textureHeight,{format:Ss,type:mr,depthTexture:new Ql(_.textureWidth,_.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,je),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}W.isXRRenderTarget=!0,this.setFoveation(u),c=null,a=await s.requestReferenceSpace(o),Fn.setContext(s),Fn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function Ne(Le){for(let je=0;je<Le.removed.length;je++){let Nt=Le.removed[je],it=D.indexOf(Nt);it>=0&&(D[it]=null,B[it].disconnect(Nt))}for(let je=0;je<Le.added.length;je++){let Nt=Le.added[je],it=D.indexOf(Nt);if(it===-1){for(let Gt=0;Gt<B.length;Gt++)if(Gt>=D.length){D.push(Nt),it=Gt;break}else if(D[Gt]===null){D[Gt]=Nt,it=Gt;break}if(it===-1)break}let Et=B[it];Et&&Et.connect(Nt)}}let xe=new j,Me=new j;function be(Le,je,Nt){xe.setFromMatrixPosition(je.matrixWorld),Me.setFromMatrixPosition(Nt.matrixWorld);let it=xe.distanceTo(Me),Et=je.projectionMatrix.elements,Gt=Nt.projectionMatrix.elements,Dt=Et[14]/(Et[10]-1),Rn=Et[14]/(Et[10]+1),Ae=(Et[9]+1)/Et[5],Ze=(Et[9]-1)/Et[5],N=(Et[8]-1)/Et[0],zt=(Gt[8]+1)/Gt[0],Ge=Dt*N,yt=Dt*zt,He=it/(-N+zt),Jt=He*-N;if(je.matrixWorld.decompose(Le.position,Le.quaternion,Le.scale),Le.translateX(Jt),Le.translateZ(He),Le.matrixWorld.compose(Le.position,Le.quaternion,Le.scale),Le.matrixWorldInverse.copy(Le.matrixWorld).invert(),Et[10]===-1)Le.projectionMatrix.copy(je.projectionMatrix),Le.projectionMatrixInverse.copy(je.projectionMatrixInverse);else{let bt=Dt+He,F=Rn+He,A=Ge-Jt,ce=yt+(it-Jt),Te=Ae*Rn/F*bt,Oe=Ze*Rn/F*bt;Le.projectionMatrix.makePerspective(A,ce,Te,Oe,bt,F),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert()}}function ke(Le,je){je===null?Le.matrixWorld.copy(Le.matrix):Le.matrixWorld.multiplyMatrices(je.matrixWorld,Le.matrix),Le.matrixWorldInverse.copy(Le.matrixWorld).invert()}this.updateCamera=function(Le){if(s===null)return;let je=Le.near,Nt=Le.far;R.texture!==null&&(R.depthNear>0&&(je=R.depthNear),R.depthFar>0&&(Nt=R.depthFar)),I.near=oe.near=J.near=je,I.far=oe.far=J.far=Nt,(K!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),K=I.near,G=I.far),J.layers.mask=Le.layers.mask|2,oe.layers.mask=Le.layers.mask|4,I.layers.mask=J.layers.mask|oe.layers.mask;let it=Le.parent,Et=I.cameras;ke(I,it);for(let Gt=0;Gt<Et.length;Gt++)ke(Et[Gt],it);Et.length===2?be(I,J,oe):I.projectionMatrix.copy(J.projectionMatrix),_t(Le,I,it)};function _t(Le,je,Nt){Nt===null?Le.matrix.copy(je.matrixWorld):(Le.matrix.copy(Nt.matrixWorld),Le.matrix.invert(),Le.matrix.multiply(je.matrixWorld)),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.updateMatrixWorld(!0),Le.projectionMatrix.copy(je.projectionMatrix),Le.projectionMatrixInverse.copy(je.projectionMatrixInverse),Le.isPerspectiveCamera&&(Le.fov=Uu*2*Math.atan(1/Le.projectionMatrix.elements[5]),Le.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(_===null&&v===null))return u},this.setFoveation=function(Le){u=Le,_!==null&&(_.fixedFoveation=Le),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Le)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(I)};let pt=null;function dn(Le,je){if(p=je.getViewerPose(c||a),g=je,p!==null){let Nt=p.views;v!==null&&(e.setRenderTargetFramebuffer(W,v.framebuffer),e.setRenderTarget(W));let it=!1;Nt.length!==I.cameras.length&&(I.cameras.length=0,it=!0);for(let Gt=0;Gt<Nt.length;Gt++){let Dt=Nt[Gt],Rn=null;if(v!==null)Rn=v.getViewport(Dt);else{let Ze=m.getViewSubImage(_,Dt);Rn=Ze.viewport,Gt===0&&(e.setRenderTargetTextures(W,Ze.colorTexture,_.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(W))}let Ae=O[Gt];Ae===void 0&&(Ae=new rs,Ae.layers.enable(Gt),Ae.viewport=new qn,O[Gt]=Ae),Ae.matrix.fromArray(Dt.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Dt.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Rn.x,Rn.y,Rn.width,Rn.height),Gt===0&&(I.matrix.copy(Ae.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),it===!0&&I.cameras.push(Ae)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Gt=m.getDepthInformation(Nt[0]);Gt&&Gt.isValid&&Gt.texture&&R.init(e,Gt,s.renderState)}}for(let Nt=0;Nt<B.length;Nt++){let it=D[Nt],Et=B[Nt];it!==null&&Et!==void 0&&Et.update(it,je,c||a)}pt&&pt(Le,je),je.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:je}),g=null}let Fn=new rv;Fn.setAnimationLoop(dn),this.setAnimationLoop=function(Le){pt=Le},this.dispose=function(){}}},so=new Os,pb=new ai;function mb(i,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function n(S,y){y.color.getRGB(S.fogColor.value,Ip(i)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function s(S,y,W,B,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?r(S,y):y.isMeshToonMaterial?(r(S,y),m(S,y)):y.isMeshPhongMaterial?(r(S,y),p(S,y)):y.isMeshStandardMaterial?(r(S,y),_(S,y),y.isMeshPhysicalMaterial&&v(S,y,D)):y.isMeshMatcapMaterial?(r(S,y),g(S,y)):y.isMeshDepthMaterial?r(S,y):y.isMeshDistanceMaterial?(r(S,y),R(S,y)):y.isMeshNormalMaterial?r(S,y):y.isLineBasicMaterial?(a(S,y),y.isLineDashedMaterial&&o(S,y)):y.isPointsMaterial?u(S,y,W,B):y.isSpriteMaterial?c(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Yi&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Yi&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);let W=e.get(y),B=W.envMap,D=W.envMapRotation;B&&(S.envMap.value=B,so.copy(D),so.x*=-1,so.y*=-1,so.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),S.envMapRotation.value.setFromMatrix4(pb.makeRotationFromEuler(so)),S.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function a(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function o(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function u(S,y,W,B){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*W,S.scale.value=B*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function c(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function p(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function m(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function _(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function v(S,y,W){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Yi&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=W.texture,S.transmissionSamplerSize.value.set(W.width,W.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function g(S,y){y.matcap&&(S.matcap.value=y.matcap)}function R(S,y){let W=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(W.matrixWorld),S.nearDistance.value=W.shadow.camera.near,S.farDistance.value=W.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(W,B){let D=B.program;n.uniformBlockBinding(W,D)}function c(W,B){let D=s[W.id];D===void 0&&(g(W),D=p(W),s[W.id]=D,W.addEventListener("dispose",S));let ne=B.program;n.updateUBOMapping(W,ne);let X=e.render.frame;r[W.id]!==X&&(_(W),r[W.id]=X)}function p(W){let B=m();W.__bindingPointIndex=B;let D=i.createBuffer(),ne=W.__size,X=W.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,ne,X),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,B,D),D}function m(){for(let W=0;W<o;W++)if(a.indexOf(W)===-1)return a.push(W),W;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(W){let B=s[W.id],D=W.uniforms,ne=W.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let X=0,J=D.length;X<J;X++){let oe=Array.isArray(D[X])?D[X]:[D[X]];for(let O=0,I=oe.length;O<I;O++){let K=oe[O];if(v(K,X,O,ne)===!0){let G=K.__offset,ve=Array.isArray(K.value)?K.value:[K.value],ye=0;for(let Ne=0;Ne<ve.length;Ne++){let xe=ve[Ne],Me=R(xe);typeof xe=="number"||typeof xe=="boolean"?(K.__data[0]=xe,i.bufferSubData(i.UNIFORM_BUFFER,G+ye,K.__data)):xe.isMatrix3?(K.__data[0]=xe.elements[0],K.__data[1]=xe.elements[1],K.__data[2]=xe.elements[2],K.__data[3]=0,K.__data[4]=xe.elements[3],K.__data[5]=xe.elements[4],K.__data[6]=xe.elements[5],K.__data[7]=0,K.__data[8]=xe.elements[6],K.__data[9]=xe.elements[7],K.__data[10]=xe.elements[8],K.__data[11]=0):(xe.toArray(K.__data,ye),ye+=Me.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,K.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(W,B,D,ne){let X=W.value,J=B+"_"+D;if(ne[J]===void 0)return typeof X=="number"||typeof X=="boolean"?ne[J]=X:ne[J]=X.clone(),!0;{let oe=ne[J];if(typeof X=="number"||typeof X=="boolean"){if(oe!==X)return ne[J]=X,!0}else if(oe.equals(X)===!1)return oe.copy(X),!0}return!1}function g(W){let B=W.uniforms,D=0,ne=16;for(let J=0,oe=B.length;J<oe;J++){let O=Array.isArray(B[J])?B[J]:[B[J]];for(let I=0,K=O.length;I<K;I++){let G=O[I],ve=Array.isArray(G.value)?G.value:[G.value];for(let ye=0,Ne=ve.length;ye<Ne;ye++){let xe=ve[ye],Me=R(xe),be=D%ne,ke=be%Me.boundary,_t=be+ke;D+=ke,_t!==0&&ne-_t<Me.storage&&(D+=ne-_t),G.__data=new Float32Array(Me.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=D,D+=Me.storage}}}let X=D%ne;return X>0&&(D+=ne-X),W.__size=D,W.__cache={},this}function R(W){let B={boundary:0,storage:0};return typeof W=="number"||typeof W=="boolean"?(B.boundary=4,B.storage=4):W.isVector2?(B.boundary=8,B.storage=8):W.isVector3||W.isColor?(B.boundary=16,B.storage=12):W.isVector4?(B.boundary=16,B.storage=16):W.isMatrix3?(B.boundary=48,B.storage=48):W.isMatrix4?(B.boundary=64,B.storage=64):W.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",W),B}function S(W){let B=W.target;B.removeEventListener("dispose",S);let D=a.indexOf(B.__bindingPointIndex);a.splice(D,1),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function y(){for(let W in s)i.deleteBuffer(s[W]);a=[],s={},r={}}return{bind:u,update:c,dispose:y}}var uf=class{constructor(e={}){let{canvas:t=Ag(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let g=new Uint32Array(4),R=new Int32Array(4),S=null,y=null,W=[],B=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fi,this.toneMapping=zr,this.toneMappingExposure=1;let D=this,ne=!1,X=0,J=0,oe=null,O=-1,I=null,K=new qn,G=new qn,ve=null,ye=new fn(0),Ne=0,xe=t.width,Me=t.height,be=1,ke=null,_t=null,pt=new qn(0,0,xe,Me),dn=new qn(0,0,xe,Me),Fn=!1,Le=new Jl,je=!1,Nt=!1,it=new ai,Et=new ai,Gt=new j,Dt=new qn,Rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Ze(){return oe===null?be:1}let N=n;function zt(P,ee){return t.getContext(P,ee)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",ft,!1),N===null){let ee="webgl2";if(N=zt(ee,P),N===null)throw zt(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ge,yt,He,Jt,bt,F,A,ce,Te,Oe,Ce,Bt,ut,ot,Tn,We,ht,Ot,ct,St,Mn,mn,Xn,Q;function st(){Ge=new DM(N),Ge.init(),mn=new ub(N,Ge),yt=new AM(N,Ge,e,mn),He=new lb(N,Ge),yt.reverseDepthBuffer&&_&&He.buffers.depth.setReversed(!0),Jt=new NM(N),bt=new K2,F=new cb(N,Ge,He,bt,yt,mn,Jt),A=new CM(D),ce=new LM(D),Te=new Gx(N),Xn=new EM(N,Te),Oe=new UM(N,Te,Jt,Xn),Ce=new OM(N,Oe,Te,Jt),ct=new BM(N,yt,F),We=new RM(bt),Bt=new Y2(D,A,ce,Ge,yt,Xn,We),ut=new mb(D,bt),ot=new J2,Tn=new ib(Ge),Ot=new wM(D,A,ce,He,Ce,v,u),ht=new ab(D,Ce,yt),Q=new gb(N,Jt,yt,He),St=new TM(N,Ge,Jt),Mn=new FM(N,Ge,Jt),Jt.programs=Bt.programs,D.capabilities=yt,D.extensions=Ge,D.properties=bt,D.renderLists=ot,D.shadowMap=ht,D.state=He,D.info=Jt}st();let we=new Kp(D,N);this.xr=we,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=Ge.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ge.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(P){P!==void 0&&(be=P,this.setSize(xe,Me,!1))},this.getSize=function(P){return P.set(xe,Me)},this.setSize=function(P,ee,de=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}xe=P,Me=ee,t.width=Math.floor(P*be),t.height=Math.floor(ee*be),de===!0&&(t.style.width=P+"px",t.style.height=ee+"px"),this.setViewport(0,0,P,ee)},this.getDrawingBufferSize=function(P){return P.set(xe*be,Me*be).floor()},this.setDrawingBufferSize=function(P,ee,de){xe=P,Me=ee,be=de,t.width=Math.floor(P*de),t.height=Math.floor(ee*de),this.setViewport(0,0,P,ee)},this.getCurrentViewport=function(P){return P.copy(K)},this.getViewport=function(P){return P.copy(pt)},this.setViewport=function(P,ee,de,he){P.isVector4?pt.set(P.x,P.y,P.z,P.w):pt.set(P,ee,de,he),He.viewport(K.copy(pt).multiplyScalar(be).round())},this.getScissor=function(P){return P.copy(dn)},this.setScissor=function(P,ee,de,he){P.isVector4?dn.set(P.x,P.y,P.z,P.w):dn.set(P,ee,de,he),He.scissor(G.copy(dn).multiplyScalar(be).round())},this.getScissorTest=function(){return Fn},this.setScissorTest=function(P){He.setScissorTest(Fn=P)},this.setOpaqueSort=function(P){ke=P},this.setTransparentSort=function(P){_t=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(P=!0,ee=!0,de=!0){let he=0;if(P){let te=!1;if(oe!==null){let Xe=oe.texture.format;te=Xe===Ih||Xe===Ph||Xe===Ch}if(te){let Xe=oe.texture.type,Mt=Xe===mr||Xe===wa||Xe===Qo||Xe===eo||Xe===Ah||Xe===Rh,It=Ot.getClearColor(),Rt=Ot.getClearAlpha(),an=It.r,Xt=It.g,Ut=It.b;Mt?(g[0]=an,g[1]=Xt,g[2]=Ut,g[3]=Rt,N.clearBufferuiv(N.COLOR,0,g)):(R[0]=an,R[1]=Xt,R[2]=Ut,R[3]=Rt,N.clearBufferiv(N.COLOR,0,R))}else he|=N.COLOR_BUFFER_BIT}ee&&(he|=N.DEPTH_BUFFER_BIT),de&&(he|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),Ot.dispose(),ot.dispose(),Tn.dispose(),bt.dispose(),A.dispose(),ce.dispose(),Ce.dispose(),Xn.dispose(),Q.dispose(),Bt.dispose(),we.dispose(),we.removeEventListener("sessionstart",oo),we.removeEventListener("sessionend",al),vr.stop()};function Be(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ne=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),ne=!1;let P=Jt.autoReset,ee=ht.enabled,de=ht.autoUpdate,he=ht.needsUpdate,te=ht.type;st(),Jt.autoReset=P,ht.enabled=ee,ht.autoUpdate=de,ht.needsUpdate=he,ht.type=te}function ft(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function un(P){let ee=P.target;ee.removeEventListener("dispose",un),$n(ee)}function $n(P){gi(P),bt.remove(P)}function gi(P){let ee=bt.get(P).programs;ee!==void 0&&(ee.forEach(function(de){Bt.releaseProgram(de)}),P.isShaderMaterial&&Bt.releaseShaderCache(P))}this.renderBufferDirect=function(P,ee,de,he,te,Xe){ee===null&&(ee=Rn);let Mt=te.isMesh&&te.matrixWorld.determinant()<0,It=Tt(P,ee,de,he,te);He.setMaterial(he,Mt);let Rt=de.index,an=1;if(he.wireframe===!0){if(Rt=Oe.getWireframeAttribute(de),Rt===void 0)return;an=2}let Xt=de.drawRange,Ut=de.attributes.position,gn=Xt.start*an,En=(Xt.start+Xt.count)*an;Xe!==null&&(gn=Math.max(gn,Xe.start*an),En=Math.min(En,(Xe.start+Xe.count)*an)),Rt!==null?(gn=Math.max(gn,0),En=Math.min(En,Rt.count)):Ut!=null&&(gn=Math.max(gn,0),En=Math.min(En,Ut.count));let ci=En-gn;if(ci<0||ci===1/0)return;Xn.setup(te,he,It,de,Rt);let ni,Dn=St;if(Rt!==null&&(ni=Te.get(Rt),Dn=Mn,Dn.setIndex(ni)),te.isMesh)he.wireframe===!0?(He.setLineWidth(he.wireframeLinewidth*Ze()),Dn.setMode(N.LINES)):Dn.setMode(N.TRIANGLES);else if(te.isLine){let Wt=he.linewidth;Wt===void 0&&(Wt=1),He.setLineWidth(Wt*Ze()),te.isLineSegments?Dn.setMode(N.LINES):te.isLineLoop?Dn.setMode(N.LINE_LOOP):Dn.setMode(N.LINE_STRIP)}else te.isPoints?Dn.setMode(N.POINTS):te.isSprite&&Dn.setMode(N.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Dn.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Dn.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Wt=te._multiDrawStarts,ui=te._multiDrawCounts,vn=te._multiDrawCount,Ii=Rt?Te.get(Rt).bytesPerElement:1,Vr=bt.get(he).currentProgram.getUniforms();for(let ji=0;ji<vn;ji++)Vr.setValue(N,"_gl_DrawID",ji),Dn.render(Wt[ji]/Ii,ui[ji])}else if(te.isInstancedMesh)Dn.renderInstances(gn,ci,te.count);else if(de.isInstancedBufferGeometry){let Wt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,ui=Math.min(de.instanceCount,Wt);Dn.renderInstances(gn,ci,ui)}else Dn.render(gn,ci)};function Nn(P,ee,de){P.transparent===!0&&P.side===Ni&&P.forceSinglePass===!1?(P.side=Yi,P.needsUpdate=!0,Gs(P,ee,de),P.side=Js,P.needsUpdate=!0,Gs(P,ee,de),P.side=Ni):Gs(P,ee,de)}this.compile=function(P,ee,de=null){de===null&&(de=P),y=Tn.get(de),y.init(ee),B.push(y),de.traverseVisible(function(te){te.isLight&&te.layers.test(ee.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),P!==de&&P.traverseVisible(function(te){te.isLight&&te.layers.test(ee.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),y.setupLights();let he=new Set;return P.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Xe=te.material;if(Xe)if(Array.isArray(Xe))for(let Mt=0;Mt<Xe.length;Mt++){let It=Xe[Mt];Nn(It,de,te),he.add(It)}else Nn(Xe,de,te),he.add(Xe)}),B.pop(),y=null,he},this.compileAsync=function(P,ee,de=null){let he=this.compile(P,ee,de);return new Promise(te=>{function Xe(){if(he.forEach(function(Mt){bt.get(Mt).currentProgram.isReady()&&he.delete(Mt)}),he.size===0){te(P);return}setTimeout(Xe,10)}Ge.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let ds=null;function ws(P){ds&&ds(P)}function oo(){vr.stop()}function al(){vr.start()}let vr=new rv;vr.setAnimationLoop(ws),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(P){ds=P,we.setAnimationLoop(P),P===null?vr.stop():vr.start()},we.addEventListener("sessionstart",oo),we.addEventListener("sessionend",al),this.render=function(P,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ne===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(ee),ee=we.getCamera()),P.isScene===!0&&P.onBeforeRender(D,P,ee,oe),y=Tn.get(P,B.length),y.init(ee),B.push(y),Et.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),Le.setFromProjectionMatrix(Et),Nt=this.localClippingEnabled,je=We.init(this.clippingPlanes,Nt),S=ot.get(P,W.length),S.init(),W.push(S),we.enabled===!0&&we.isPresenting===!0){let Xe=D.xr.getDepthSensingMesh();Xe!==null&&Mi(Xe,ee,-1/0,D.sortObjects)}Mi(P,ee,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(ke,_t),Ae=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Ae&&Ot.addToRenderList(S,P),this.info.render.frame++,je===!0&&We.beginShadows();let de=y.state.shadowsArray;ht.render(de,P,ee),je===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=S.opaque,te=S.transmissive;if(y.setupLights(),ee.isArrayCamera){let Xe=ee.cameras;if(te.length>0)for(let Mt=0,It=Xe.length;Mt<It;Mt++){let Rt=Xe[Mt];Sc(he,te,P,Rt)}Ae&&Ot.render(P);for(let Mt=0,It=Xe.length;Mt<It;Mt++){let Rt=Xe[Mt];ol(S,P,Rt,Rt.viewport)}}else te.length>0&&Sc(he,te,P,ee),Ae&&Ot.render(P),ol(S,P,ee);oe!==null&&(F.updateMultisampleRenderTarget(oe),F.updateRenderTargetMipmap(oe)),P.isScene===!0&&P.onAfterRender(D,P,ee),Xn.resetDefaultState(),O=-1,I=null,B.pop(),B.length>0?(y=B[B.length-1],je===!0&&We.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,W.pop(),W.length>0?S=W[W.length-1]:S=null};function Mi(P,ee,de,he){if(P.visible===!1)return;if(P.layers.test(ee.layers)){if(P.isGroup)de=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ee);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Le.intersectsSprite(P)){he&&Dt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);let Mt=Ce.update(P),It=P.material;It.visible&&S.push(P,Mt,It,de,Dt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Le.intersectsObject(P))){let Mt=Ce.update(P),It=P.material;if(he&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Dt.copy(P.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Dt.copy(Mt.boundingSphere.center)),Dt.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(It)){let Rt=Mt.groups;for(let an=0,Xt=Rt.length;an<Xt;an++){let Ut=Rt[an],gn=It[Ut.materialIndex];gn&&gn.visible&&S.push(P,Mt,gn,de,Dt.z,Ut)}}else It.visible&&S.push(P,Mt,It,de,Dt.z,null)}}let Xe=P.children;for(let Mt=0,It=Xe.length;Mt<It;Mt++)Mi(Xe[Mt],ee,de,he)}function ol(P,ee,de,he){let te=P.opaque,Xe=P.transmissive,Mt=P.transparent;y.setupLightsView(de),je===!0&&We.setGlobalState(D.clippingPlanes,de),he&&He.viewport(K.copy(he)),te.length>0&&lo(te,ee,de),Xe.length>0&&lo(Xe,ee,de),Mt.length>0&&lo(Mt,ee,de),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function Sc(P,ee,de,he){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[he.id]===void 0&&(y.state.transmissionRenderTarget[he.id]=new Ci(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?os:mr,minFilter:Sa,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ln.workingColorSpace}));let Xe=y.state.transmissionRenderTarget[he.id],Mt=he.viewport||K;Xe.setSize(Mt.z,Mt.w);let It=D.getRenderTarget();D.setRenderTarget(Xe),D.getClearColor(ye),Ne=D.getClearAlpha(),Ne<1&&D.setClearColor(16777215,.5),D.clear(),Ae&&Ot.render(de);let Rt=D.toneMapping;D.toneMapping=zr;let an=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),y.setupLightsView(he),je===!0&&We.setGlobalState(D.clippingPlanes,he),lo(P,de,he),F.updateMultisampleRenderTarget(Xe),F.updateRenderTargetMipmap(Xe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ut=0,gn=ee.length;Ut<gn;Ut++){let En=ee[Ut],ci=En.object,ni=En.geometry,Dn=En.material,Wt=En.group;if(Dn.side===Ni&&ci.layers.test(he.layers)){let ui=Dn.side;Dn.side=Yi,Dn.needsUpdate=!0,Vs(ci,de,he,ni,Dn,Wt),Dn.side=ui,Dn.needsUpdate=!0,Xt=!0}}Xt===!0&&(F.updateMultisampleRenderTarget(Xe),F.updateRenderTargetMipmap(Xe))}D.setRenderTarget(It),D.setClearColor(ye,Ne),an!==void 0&&(he.viewport=an),D.toneMapping=Rt}function lo(P,ee,de){let he=ee.isScene===!0?ee.overrideMaterial:null;for(let te=0,Xe=P.length;te<Xe;te++){let Mt=P[te],It=Mt.object,Rt=Mt.geometry,an=he===null?Mt.material:he,Xt=Mt.group;It.layers.test(de.layers)&&Vs(It,ee,de,Rt,an,Xt)}}function Vs(P,ee,de,he,te,Xe){P.onBeforeRender(D,ee,de,he,te,Xe),P.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),te.onBeforeRender(D,ee,de,he,P,Xe),te.transparent===!0&&te.side===Ni&&te.forceSinglePass===!1?(te.side=Yi,te.needsUpdate=!0,D.renderBufferDirect(de,ee,he,te,P,Xe),te.side=Js,te.needsUpdate=!0,D.renderBufferDirect(de,ee,he,te,P,Xe),te.side=Ni):D.renderBufferDirect(de,ee,he,te,P,Xe),P.onAfterRender(D,ee,de,he,te,Xe)}function Gs(P,ee,de){ee.isScene!==!0&&(ee=Rn);let he=bt.get(P),te=y.state.lights,Xe=y.state.shadowsArray,Mt=te.state.version,It=Bt.getParameters(P,te.state,Xe,ee,de),Rt=Bt.getProgramCacheKey(It),an=he.programs;he.environment=P.isMeshStandardMaterial?ee.environment:null,he.fog=ee.fog,he.envMap=(P.isMeshStandardMaterial?ce:A).get(P.envMap||he.environment),he.envMapRotation=he.environment!==null&&P.envMap===null?ee.environmentRotation:P.envMapRotation,an===void 0&&(P.addEventListener("dispose",un),an=new Map,he.programs=an);let Xt=an.get(Rt);if(Xt!==void 0){if(he.currentProgram===Xt&&he.lightsStateVersion===Mt)return nn(P,It),Xt}else It.uniforms=Bt.getUniforms(P),P.onBeforeCompile(It,D),Xt=Bt.acquireProgram(It,Rt),an.set(Rt,Xt),he.uniforms=It.uniforms;let Ut=he.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ut.clippingPlanes=We.uniform),nn(P,It),he.needsLights=vi(P),he.lightsStateVersion=Mt,he.needsLights&&(Ut.ambientLightColor.value=te.state.ambient,Ut.lightProbe.value=te.state.probe,Ut.directionalLights.value=te.state.directional,Ut.directionalLightShadows.value=te.state.directionalShadow,Ut.spotLights.value=te.state.spot,Ut.spotLightShadows.value=te.state.spotShadow,Ut.rectAreaLights.value=te.state.rectArea,Ut.ltc_1.value=te.state.rectAreaLTC1,Ut.ltc_2.value=te.state.rectAreaLTC2,Ut.pointLights.value=te.state.point,Ut.pointLightShadows.value=te.state.pointShadow,Ut.hemisphereLights.value=te.state.hemi,Ut.directionalShadowMap.value=te.state.directionalShadowMap,Ut.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ut.spotShadowMap.value=te.state.spotShadowMap,Ut.spotLightMatrix.value=te.state.spotLightMatrix,Ut.spotLightMap.value=te.state.spotLightMap,Ut.pointShadowMap.value=te.state.pointShadowMap,Ut.pointShadowMatrix.value=te.state.pointShadowMatrix),he.currentProgram=Xt,he.uniformsList=null,Xt}function Jn(P){if(P.uniformsList===null){let ee=P.currentProgram.getUniforms();P.uniformsList=nl.seqWithValue(ee.seq,P.uniforms)}return P.uniformsList}function nn(P,ee){let de=bt.get(P);de.outputColorSpace=ee.outputColorSpace,de.batching=ee.batching,de.batchingColor=ee.batchingColor,de.instancing=ee.instancing,de.instancingColor=ee.instancingColor,de.instancingMorph=ee.instancingMorph,de.skinning=ee.skinning,de.morphTargets=ee.morphTargets,de.morphNormals=ee.morphNormals,de.morphColors=ee.morphColors,de.morphTargetsCount=ee.morphTargetsCount,de.numClippingPlanes=ee.numClippingPlanes,de.numIntersection=ee.numClipIntersection,de.vertexAlphas=ee.vertexAlphas,de.vertexTangents=ee.vertexTangents,de.toneMapping=ee.toneMapping}function Tt(P,ee,de,he,te){ee.isScene!==!0&&(ee=Rn),F.resetTextureUnits();let Xe=ee.fog,Mt=he.isMeshStandardMaterial?ee.environment:null,It=oe===null?D.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Xa,Rt=(he.isMeshStandardMaterial?ce:A).get(he.envMap||Mt),an=he.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Xt=!!de.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ut=!!de.morphAttributes.position,gn=!!de.morphAttributes.normal,En=!!de.morphAttributes.color,ci=zr;he.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ci=D.toneMapping);let ni=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Dn=ni!==void 0?ni.length:0,Wt=bt.get(he),ui=y.state.lights;if(je===!0&&(Nt===!0||P!==I)){let zi=P===I&&he.id===O;We.setState(he,P,zi)}let vn=!1;he.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==ui.state.version||Wt.outputColorSpace!==It||te.isBatchedMesh&&Wt.batching===!1||!te.isBatchedMesh&&Wt.batching===!0||te.isBatchedMesh&&Wt.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Wt.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Wt.instancing===!1||!te.isInstancedMesh&&Wt.instancing===!0||te.isSkinnedMesh&&Wt.skinning===!1||!te.isSkinnedMesh&&Wt.skinning===!0||te.isInstancedMesh&&Wt.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Wt.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Wt.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Wt.instancingMorph===!1&&te.morphTexture!==null||Wt.envMap!==Rt||he.fog===!0&&Wt.fog!==Xe||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==We.numPlanes||Wt.numIntersection!==We.numIntersection)||Wt.vertexAlphas!==an||Wt.vertexTangents!==Xt||Wt.morphTargets!==Ut||Wt.morphNormals!==gn||Wt.morphColors!==En||Wt.toneMapping!==ci||Wt.morphTargetsCount!==Dn)&&(vn=!0):(vn=!0,Wt.__version=he.version);let Ii=Wt.currentProgram;vn===!0&&(Ii=Gs(he,ee,te));let Vr=!1,ji=!1,js=!1,xn=Ii.getUniforms(),et=Wt.uniforms;if(He.useProgram(Ii.program)&&(Vr=!0,ji=!0,js=!0),he.id!==O&&(O=he.id,ji=!0),Vr||I!==P){He.buffers.depth.getReversed()?(it.copy(P.projectionMatrix),Cg(it),Pg(it),xn.setValue(N,"projectionMatrix",it)):xn.setValue(N,"projectionMatrix",P.projectionMatrix),xn.setValue(N,"viewMatrix",P.matrixWorldInverse);let ki=xn.map.cameraPosition;ki!==void 0&&ki.setValue(N,Gt.setFromMatrixPosition(P.matrixWorld)),yt.logarithmicDepthBuffer&&xn.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&xn.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),I!==P&&(I=P,ji=!0,js=!0)}if(te.isSkinnedMesh){xn.setOptional(N,te,"bindMatrix"),xn.setOptional(N,te,"bindMatrixInverse");let zi=te.skeleton;zi&&(zi.boneTexture===null&&zi.computeBoneTexture(),xn.setValue(N,"boneTexture",zi.boneTexture,F))}te.isBatchedMesh&&(xn.setOptional(N,te,"batchingTexture"),xn.setValue(N,"batchingTexture",te._matricesTexture,F),xn.setOptional(N,te,"batchingIdTexture"),xn.setValue(N,"batchingIdTexture",te._indirectTexture,F),xn.setOptional(N,te,"batchingColorTexture"),te._colorsTexture!==null&&xn.setValue(N,"batchingColorTexture",te._colorsTexture,F));let ii=de.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ct.update(te,de,Ii),(ji||Wt.receiveShadow!==te.receiveShadow)&&(Wt.receiveShadow=te.receiveShadow,xn.setValue(N,"receiveShadow",te.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(et.envMap.value=Rt,et.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&ee.environment!==null&&(et.envMapIntensity.value=ee.environmentIntensity),ji&&(xn.setValue(N,"toneMappingExposure",D.toneMappingExposure),Wt.needsLights&&Ws(et,js),Xe&&he.fog===!0&&ut.refreshFogUniforms(et,Xe),ut.refreshMaterialUniforms(et,he,be,Me,y.state.transmissionRenderTarget[P.id]),nl.upload(N,Jn(Wt),et,F)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(nl.upload(N,Jn(Wt),et,F),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&xn.setValue(N,"center",te.center),xn.setValue(N,"modelViewMatrix",te.modelViewMatrix),xn.setValue(N,"normalMatrix",te.normalMatrix),xn.setValue(N,"modelMatrix",te.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let zi=he.uniformsGroups;for(let ki=0,Gr=zi.length;ki<Gr;ki++){let er=zi[ki];Q.update(er,Ii),Q.bind(er,Ii)}}return Ii}function Ws(P,ee){P.ambientLightColor.needsUpdate=ee,P.lightProbe.needsUpdate=ee,P.directionalLights.needsUpdate=ee,P.directionalLightShadows.needsUpdate=ee,P.pointLights.needsUpdate=ee,P.pointLightShadows.needsUpdate=ee,P.spotLights.needsUpdate=ee,P.spotLightShadows.needsUpdate=ee,P.rectAreaLights.needsUpdate=ee,P.hemisphereLights.needsUpdate=ee}function vi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(P,ee,de){bt.get(P.texture).__webglTexture=ee,bt.get(P.depthTexture).__webglTexture=de;let he=bt.get(P);he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=de===void 0,he.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,ee){let de=bt.get(P);de.__webglFramebuffer=ee,de.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(P,ee=0,de=0){oe=P,X=ee,J=de;let he=!0,te=null,Xe=!1,Mt=!1;if(P){let Rt=bt.get(P);if(Rt.__useDefaultFramebuffer!==void 0)He.bindFramebuffer(N.FRAMEBUFFER,null),he=!1;else if(Rt.__webglFramebuffer===void 0)F.setupRenderTarget(P);else if(Rt.__hasExternalTextures)F.rebindTextures(P,bt.get(P.texture).__webglTexture,bt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ut=P.depthTexture;if(Rt.__boundDepthTexture!==Ut){if(Ut!==null&&bt.has(Ut)&&(P.width!==Ut.image.width||P.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(P)}}let an=P.texture;(an.isData3DTexture||an.isDataArrayTexture||an.isCompressedArrayTexture)&&(Mt=!0);let Xt=bt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[ee])?te=Xt[ee][de]:te=Xt[ee],Xe=!0):P.samples>0&&F.useMultisampledRTT(P)===!1?te=bt.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?te=Xt[de]:te=Xt,K.copy(P.viewport),G.copy(P.scissor),ve=P.scissorTest}else K.copy(pt).multiplyScalar(be).floor(),G.copy(dn).multiplyScalar(be).floor(),ve=Fn;if(He.bindFramebuffer(N.FRAMEBUFFER,te)&&he&&He.drawBuffers(P,te),He.viewport(K),He.scissor(G),He.setScissorTest(ve),Xe){let Rt=bt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Rt.__webglTexture,de)}else if(Mt){let Rt=bt.get(P.texture),an=ee||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.__webglTexture,de||0,an)}O=-1},this.readRenderTargetPixels=function(P,ee,de,he,te,Xe,Mt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It){He.bindFramebuffer(N.FRAMEBUFFER,It);try{let Rt=P.texture,an=Rt.format,Xt=Rt.type;if(!yt.textureFormatReadable(an)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=P.width-he&&de>=0&&de<=P.height-te&&N.readPixels(ee,de,he,te,mn.convert(an),mn.convert(Xt),Xe)}finally{let Rt=oe!==null?bt.get(oe).__webglFramebuffer:null;He.bindFramebuffer(N.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(P,ee,de,he,te,Xe,Mt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It){let Rt=P.texture,an=Rt.format,Xt=Rt.type;if(!yt.textureFormatReadable(an))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=P.width-he&&de>=0&&de<=P.height-te){He.bindFramebuffer(N.FRAMEBUFFER,It);let Ut=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ut),N.bufferData(N.PIXEL_PACK_BUFFER,Xe.byteLength,N.STREAM_READ),N.readPixels(ee,de,he,te,mn.convert(an),mn.convert(Xt),0);let gn=oe!==null?bt.get(oe).__webglFramebuffer:null;He.bindFramebuffer(N.FRAMEBUFFER,gn);let En=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Rg(N,En,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ut),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Xe),N.deleteBuffer(Ut),N.deleteSync(En),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,ee=null,de=0){P.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,P=arguments[1]);let he=Math.pow(2,-de),te=Math.floor(P.image.width*he),Xe=Math.floor(P.image.height*he),Mt=ee!==null?ee.x:0,It=ee!==null?ee.y:0;F.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,de,0,0,Mt,It,te,Xe),He.unbindTexture()};let Ki=N.createFramebuffer(),Ta=N.createFramebuffer();this.copyTextureToTexture=function(P,ee,de=null,he=null,te=0,Xe=null){P.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,P=arguments[1],ee=arguments[2],Xe=arguments[3]||0,de=null),Xe===null&&(te!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Xe=te,te=0):Xe=0);let Mt,It,Rt,an,Xt,Ut,gn,En,ci,ni=P.isCompressedTexture?P.mipmaps[Xe]:P.image;if(de!==null)Mt=de.max.x-de.min.x,It=de.max.y-de.min.y,Rt=de.isBox3?de.max.z-de.min.z:1,an=de.min.x,Xt=de.min.y,Ut=de.isBox3?de.min.z:0;else{let ii=Math.pow(2,-te);Mt=Math.floor(ni.width*ii),It=Math.floor(ni.height*ii),P.isDataArrayTexture?Rt=ni.depth:P.isData3DTexture?Rt=Math.floor(ni.depth*ii):Rt=1,an=0,Xt=0,Ut=0}he!==null?(gn=he.x,En=he.y,ci=he.z):(gn=0,En=0,ci=0);let Dn=mn.convert(ee.format),Wt=mn.convert(ee.type),ui;ee.isData3DTexture?(F.setTexture3D(ee,0),ui=N.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(F.setTexture2DArray(ee,0),ui=N.TEXTURE_2D_ARRAY):(F.setTexture2D(ee,0),ui=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,ee.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,ee.unpackAlignment);let vn=N.getParameter(N.UNPACK_ROW_LENGTH),Ii=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Vr=N.getParameter(N.UNPACK_SKIP_PIXELS),ji=N.getParameter(N.UNPACK_SKIP_ROWS),js=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ni.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ni.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,an),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ut);let xn=P.isDataArrayTexture||P.isData3DTexture,et=ee.isDataArrayTexture||ee.isData3DTexture;if(P.isDepthTexture){let ii=bt.get(P),zi=bt.get(ee),ki=bt.get(ii.__renderTarget),Gr=bt.get(zi.__renderTarget);He.bindFramebuffer(N.READ_FRAMEBUFFER,ki.__webglFramebuffer),He.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gr.__webglFramebuffer);for(let er=0;er<Rt;er++)xn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(P).__webglTexture,te,Ut+er),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(ee).__webglTexture,Xe,ci+er)),N.blitFramebuffer(an,Xt,Mt,It,gn,En,Mt,It,N.DEPTH_BUFFER_BIT,N.NEAREST);He.bindFramebuffer(N.READ_FRAMEBUFFER,null),He.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(te!==0||P.isRenderTargetTexture||bt.has(P)){let ii=bt.get(P),zi=bt.get(ee);He.bindFramebuffer(N.READ_FRAMEBUFFER,Ki),He.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ta);for(let ki=0;ki<Rt;ki++)xn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ii.__webglTexture,te,Ut+ki):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ii.__webglTexture,te),et?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zi.__webglTexture,Xe,ci+ki):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zi.__webglTexture,Xe),te!==0?N.blitFramebuffer(an,Xt,Mt,It,gn,En,Mt,It,N.COLOR_BUFFER_BIT,N.NEAREST):et?N.copyTexSubImage3D(ui,Xe,gn,En,ci+ki,an,Xt,Mt,It):N.copyTexSubImage2D(ui,Xe,gn,En,an,Xt,Mt,It);He.bindFramebuffer(N.READ_FRAMEBUFFER,null),He.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else et?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(ui,Xe,gn,En,ci,Mt,It,Rt,Dn,Wt,ni.data):ee.isCompressedArrayTexture?N.compressedTexSubImage3D(ui,Xe,gn,En,ci,Mt,It,Rt,Dn,ni.data):N.texSubImage3D(ui,Xe,gn,En,ci,Mt,It,Rt,Dn,Wt,ni):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Xe,gn,En,Mt,It,Dn,Wt,ni.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Xe,gn,En,ni.width,ni.height,Dn,ni.data):N.texSubImage2D(N.TEXTURE_2D,Xe,gn,En,Mt,It,Dn,Wt,ni);N.pixelStorei(N.UNPACK_ROW_LENGTH,vn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ii),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Vr),N.pixelStorei(N.UNPACK_SKIP_ROWS,ji),N.pixelStorei(N.UNPACK_SKIP_IMAGES,js),Xe===0&&ee.generateMipmaps&&N.generateMipmap(ui),He.unbindTexture()},this.copyTextureToTexture3D=function(P,ee,de=null,he=null,te=0){return P.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,he=arguments[1]||null,P=arguments[2],ee=arguments[3],te=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,ee,de,he,te)},this.initRenderTarget=function(P){bt.get(P).__webglFramebuffer===void 0&&F.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?F.setTextureCube(P,0):P.isData3DTexture?F.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?F.setTexture2DArray(P,0):F.setTexture2D(P,0),He.unbindTexture()},this.resetState=function(){X=0,J=0,oe=null,He.reset(),Xn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ln._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ln._getUnpackColorSpace()}};var ff={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ds=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},xb=new $o(-1,1,1,-1,0,1),Jp=class extends ti{constructor(){super(),this.setAttribute("position",new ri([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ri([0,2,0,0,2,0],2))}},_b=new Jp,Ea=class{constructor(e){this._mesh=new kn(_b,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var sl=class extends Ds{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof _n?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hr.clone(e.uniforms),this.material=new _n({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ea(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var bc=class extends Ds{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},df=class extends Ds{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ke);this._width=n.width,this._height=n.height,t=new Ci(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:os}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sl(ff),this.copyPass.material.blending=Qs,this.clock=new Ja}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}bc!==void 0&&(a instanceof bc?n=!0:a instanceof df&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mf=class extends Ds{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new fn}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var uv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var rl=class i extends Ds{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ke(e.x,e.y):new Ke(256,256),this.clearColor=new fn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ci(r,a,{type:os}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let _=new Ci(r,a,{type:os});_.texture.name="UnrealBloomPass.h"+m,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let v=new Ci(r,a,{type:os});v.texture.name="UnrealBloomPass.v"+m,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),r=Math.round(r/2),a=Math.round(a/2)}let o=uv;this.highPassUniforms=Hr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _n({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let u=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new Ke(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let p=ff;this.copyUniforms=Hr.clone(p.uniforms),this.blendMaterial=new _n({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:ba,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fn,this.oldClearAlpha=1,this.basic=new Ya,this.fsQuad=new Ea(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ke(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new _n({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ke(.5,.5)},direction:{value:new Ke(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new _n({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};rl.BlurDirectionX=new Ke(1,0);rl.BlurDirectionY=new Ke(0,1);var hv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var gf=class extends Ds{constructor(){super();let e=hv;this.uniforms=Hr.clone(e.uniforms),this.material=new cc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ea(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ln.getTransfer(this._outputColorSpace)===Gn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o",a=r==="s2";function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let u=null;try{u=document.createElement("canvas").getContext("webgl2")}catch{}if(!u){o("kein-webgl2");return}i.classList.add("lw-3d");let c=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),p=j,m=(l,M,f)=>new p(l,M,f),_=Math.PI*2,v=(l,M,f)=>Math.min(f,Math.max(M,l)),g=(l,M,f)=>{let b=v((f-l)/(M-l),0,1);return b*b*(3-2*b)},R=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),S=()=>{let l=0;for(let M=0;M<4;M++)l+=R();return(l-2)*.87},y=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new fn().setRGB(l[0],l[1],l[2],Fi));function W(l,M){l=v(l,0,1)*6;let f=Math.min(5,Math.floor(l));return(M||new fn).copy(y[f]).lerp(y[f+1],l-f)}let B=new fn(1,.97,.92),D=l=>1.47+.15*l,ne=1.05,X={x:0,z:.34};function J(l){let M=[];for(let f=0;f<3;f++){let b=l+f*_/3;M.push([X.x+ne*Math.cos(b),X.z+ne*Math.sin(b)])}return M}function oe(l,M,f,b,U,H){let $=-(l*f+M*b),q=U/H,ae=1-q*q*(1-$*$);if(ae<0)return null;let me=q*$-Math.sqrt(ae);return[q*l+me*f,q*M+me*b]}function O(l,M){let f=J(l),b=-50,U=0,H=1,$=0,q=!1,ae=[];for(let me=0;me<6;me++){let le=null;for(let ge=0;ge<3;ge++){let _e=f[ge],Re=f[(ge+1)%3],Ye=Re[0]-_e[0],De=Re[1]-_e[1],nt=H*De-$*Ye;if(Math.abs(nt)<1e-9)continue;let rt=((_e[0]-b)*De-(_e[1]-U)*Ye)/nt,sn=((_e[0]-b)*$-(_e[1]-U)*H)/nt;if(rt>1e-6&&sn>=0&&sn<=1&&(!le||rt<le.t)){let gt=De,$e=-Ye,Je=Math.hypot(gt,$e);gt/=Je,$e/=Je;let wt=(_e[0]+Re[0])/2-X.x,vt=(_e[1]+Re[1])/2-X.z;gt*wt+$e*vt<0&&(gt=-gt,$e=-$e),le={t:rt,nx:gt,nz:$e,s:sn,k:ge}}}if(!le)return null;if(b+=H*le.t,U+=$*le.t,ae.push([b,U,le.s,le.k]),q){let ge=oe(H,$,-le.nx,-le.nz,M,1);if(ge)return{ein:ae[0],aus:[b,U],d:ge};let _e=H*le.nx+$*le.nz;H-=2*_e*le.nx,$-=2*_e*le.nz}else{let ge=oe(H,$,le.nx,le.nz,1,M);if(!ge)return null;H=ge[0],$=ge[1],q=!0}}return null}let I=0,K=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=O(l,D(.5));if(!M)continue;let f=Math.atan2(M.d[1],M.d[0]);f>.2&&f<K&&M.ein[2]>.3&&M.ein[2]<.7&&(K=f,I=l)}let G={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ve=l=>v((l-G.geburt[0])/(G.geburt[1]-G.geburt[0]),0,1),ye=G.bruch,Ne=G.ideen[1]+8e-4,xe={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},Me=7,be=c?.4:.25,ke=-22,_t=[28,45],pt=60,dn=-18.5,Fn=-4.6,Le=-8.6,je=3.6,Nt=1.1,it=l=>je*(1-.93*g(Le,Fn,l)),Et=ke+.8,Gt=dn-.75,Dt=Gt+.3,Rn=2.6,Ae=8,Ze=1.26,N=c?1.4:1.9,zt=.55,Ge=Dt+Rn+2.45,yt=l=>Ge+l*Ze,He=8.6,Jt=1,bt=.35,F=1.5,A=9.4,ce=1,Te=A+(Me-1)*ce,Oe=l=>He+(l-3)*Jt,Ce=l=>F*(l-3)*(l-3)/9,Bt=l=>2*F*(l-3)/(9*Jt),ut=l=>A+l*ce,ot=Math.ceil(pt/be)+1,Tn=Math.ceil((Te+2)/be)+1,We=l=>l/(Me-1),ht=[];for(let l=0;l<Me;l++)ht.push(O(I,D(We(l))));let Ot=ht[0].ein[0],ct=[{s:_t[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:_t[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];ct.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=W(l.u)});let St=new Float32Array(Me),Mn=c?Te+1.05:Te+.15;function mn(l,M,f){let b=ct[l];return M!==b.leit?0:l===ct.length-1?1-g(b.unten_s+.6,b.unten_s+3,f):1}let Xn=m(),Q=m(),st=[0,0,0,0];function we(l,M,f){let b=M.d[1]/M.d[0],U=M.aus[1],H=M.aus[0],$=Oe(l),q=ut(l),ae=2*(H+($-U)/b)-q,me=Math.max(q-ae,.5),le=v((f-ae)/me,0,1);return f<=ae?(st[0]=U+b*(f-H),st[1]=b):f>=q?(st[0]=$,st[1]=0):(st[0]=U+b*(ae-H)+b*(f-ae-me*le*le*le*(1-.5*le)),st[1]=b*(1-le*le*(3-2*le))),st[2]=le,st[3]=Ce(l)*g(ae,q+1.5,f),st}function Be(l,M,f,b,U){let H=f[l],$=g(1.5,6,M),q=(H.aus[0]+H.d[0]*M)*(1-$)+M*$,ae=we(l,H,q),me=ae[0],le=ae[1],ge=ae[2],_e=ae[3],Re=l===3?0:_e/Ce(l);b.set(me,-q,_e),U.set(1,le,Bt(l)*Re+.42*Math.sin(Math.PI*ge)).normalize();let Ye=l<Me-1?l+1:l-1;ae=we(Ye,f[Ye],q);let De=Math.max(.012,Math.hypot(ae[0]-me,ae[3]-_e)/Math.sqrt(1+le*le)*.52),nt=Math.min(De,bt)*(1+(l===ct[0].leit?.78:.55)*St[l]*g(A-1.2,A-.2,M)),rt=1-g(.8,1.15,De/bt);for(let $e=0;$e<ct.length;$e++){let Je=ct[$e],wt=$e===ct.length-1;if(M<Je.oben_s-7||!wt&&M>Je.unten_s+6.4)continue;let vt=g(Je.oben_s-7,Je.oben_s-.8,M)*(wt?1:1-g(Je.unten_s+.8,Je.unten_s+6.4,M)),Ee=0,lt=0;for(let Ie=0;Ie<Me;Ie++){let Vt=1+1.4*mn($e,Ie,M);Ee+=Vt,Ie<l&&(lt+=Vt)}let Kt=1+1.4*mn($e,l,M);Xn.set(He+((lt+Kt/2)/Ee-.5)*Je.b,-M,-.06),b.lerp(Xn,vt),Q.set(1,0,0),U.lerp(Q,vt).normalize(),nt+=(Kt/Ee*Je.b/2*1.02-nt)*vt,rt=Math.max(rt,vt)}let sn=ct[1].unten_s+.8,gt=v((M-sn)/(pt-.15-sn),0,1);return gt>0&&(b.x+=(He-b.x)*gt,b.z*=1-gt,nt=Math.max(.012,nt*(1-gt)*(1+1.8*gt))),[nt,rt]}let mt=new Float32Array(ot*Me*4),ft=new Float32Array(ot*Me*4),un=m(),$n=m(),gi=ht;function Nn(l,M){gi=l;for(let f=0;f<Me;f++)for(let b=0;b<M;b++){let U=Be(f,b*be,l,un,$n),H=(f*ot+b)*4;mt[H]=un.x,mt[H+1]=un.y,mt[H+2]=un.z,mt[H+3]=U[0],ft[H]=$n.x,ft[H+1]=$n.y,ft[H+2]=$n.z,ft[H+3]=U[1]}}Nn(ht,ot);function ds(l){let M=new qo(l,ot,Me,Ss,ks);return M.minFilter=M.magFilter=as,M.needsUpdate=!0,M}let ws=ds(mt),oo=ds(ft),al=!1;function vr(l,M){let[f,b]=ct,U=1-Math.exp(-M*7),H=[g(Mn,Mn+.6,l)*(1-g(f.unten_s+2,f.unten_s+4,l)),g(f.unten_s+5.15,f.unten_s+5.75,l)*(1-g(b.unten_s+2,b.unten_s+4,l))],$=!1;[f.leit,b.leit].forEach((q,ae)=>{let me=St[q]+(H[ae]-St[q])*U;Math.abs(H[ae]-me)<.002&&(me=H[ae]),me!==St[q]&&(St[q]=me,$=!0)}),Tt.uLeitA.value=St[f.leit],Tt.uLeitB.value=St[b.leit],($||!al)&&(al=!0,Nn(gi,ot),ws.needsUpdate=!0,oo.needsUpdate=!0)}let Mi=new uf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),ol=window.devicePixelRatio||1,Sc=Math.min(ol,c?1.5:2),lo=Math.min(ol,c?1:1.25),Vs=(function(){let l=[Sc];[1.5,1.25,1].forEach(b=>{b<l[l.length-1]-.01&&b>=lo-.01&&l.push(b)});let M=l.map(b=>({pr:b,schein:1,menge:1})),f=l[l.length-1];return M.push({pr:f,schein:.62,menge:1},{pr:f,schein:.62,menge:.55}),M})(),Gs=1;Mi.setPixelRatio(Vs[0].pr),Mi.setClearColor(0,1);let Jn=new $l,nn=new rs(45,1,.05,300),Tt={uFront:{value:ke},uZeit:{value:0},uMaus:{value:new Ke(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:y},tC:{value:ws},tB:{value:oo},uWelle0:{value:new qn(0,0,0,-99)},uWelle1:{value:new qn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new qn(0,22,0,0)},uStrahlL:{value:new qn(0,0,0,0)},uRingL:{value:new qn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Ws=(l,M)=>{let f={};return l.forEach(b=>{f[b]=Tt[b]}),Object.assign(f,M||{})},vi={blending:ba,depthWrite:!1,depthTest:!1,transparent:!0},Ki=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Ta=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,P=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,ee=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,de=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${ot}.0; const float NB = ${Me}.0; const float DS = ${be.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${ct[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${ct[1].leit}.0))) * uLeitB) * smoothstep(${(A-1.2).toFixed(2)}, ${(A-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(A-1.2).toFixed(2)}, ${(A-.2).toFixed(2)}, s); }`;(function(){let l=Me*ot*2,M=new Float32Array(l),f=new Float32Array(l),b=new Float32Array(l),U=[];for(let gt=0,$e=0;gt<Me;gt++)for(let Je=0;Je<ot;Je++)for(let wt=0;wt<2;wt++,$e++)M[$e]=Je*be,f[$e]=wt?1:-1,b[$e]=gt;for(let gt=0;gt<Me;gt++)for(let $e=0;$e<ot-1;$e++){let Je=(gt*ot+$e)*2;U.push(Je,Je+1,Je+2,Je+1,Je+3,Je+2)}let H=new ti;H.setAttribute("position",new tn(new Float32Array(l*3),3)),H.setAttribute("aS",new tn(M,1)),H.setAttribute("aU",new tn(f,1)),H.setAttribute("aI",new tn(b,1)),H.setIndex(U);let $=new kn(H,new _n(Object.assign({side:Ni,uniforms:Ws(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Ki+Ta+de+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Ki+`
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
          gl_FragColor = vec4(c, 1.0); }`},vi)));$.frustumCulled=!1,$.renderOrder=3,Jn.add($),Tt.bandHell=$.material.uniforms.uHell;let q=c?900:2600,ae=q*2,me=new Float32Array(ae),le=new Float32Array(ae),ge=new Float32Array(ae),_e=new Float32Array(ae),Re=new Float32Array(ae),Ye=new Float32Array(ae);for(let gt=0;gt<q;gt++){let $e=Math.floor(R()*Me),Je=R()*pt,wt=(R()*2-1)*.95,vt=1.6+R()*3.4,Ee=R()*100;for(let lt=0;lt<2;lt++){let Kt=gt*2+lt;me[Kt]=$e,le[Kt]=Je,ge[Kt]=wt,_e[Kt]=vt,Re[Kt]=Ee,Ye[Kt]=lt}}let De=new ti;De.setAttribute("position",new tn(new Float32Array(ae*3),3)),[["aI",me],["aS0",le],["aU",ge],["aV",_e],["aK",Re],["aEnde",Ye]].forEach(gt=>De.setAttribute(gt[0],new tn(gt[1],1)));let nt=gt=>new _n(Object.assign({uniforms:Ws(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Ki+Ta+de+P+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${pt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${gt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:gt?ee+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},vi)),rt=new Or(De,nt(!1)),sn=new _a(De,nt(!0));rt.frustumCulled=sn.frustumCulled=!1,rt.renderOrder=sn.renderOrder=4,Jn.add(rt,sn),Tt.flussGroesse=sn.material.uniforms.uGroesse})();let he=(function(){let l=c?240:420,M=l*2,f=new Float32Array(M),b=new Float32Array(M),U=[],H=Dt-.3,$=Ot+.02;for(let le=0;le<l;le++)for(let ge=0;ge<2;ge++)f[le*2+ge]=H+($-H)*le/(l-1),b[le*2+ge]=ge?1:-1;for(let le=0;le<l-1;le++){let ge=le*2;U.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let q=new ti;q.setAttribute("position",new tn(new Float32Array(M*3),3)),q.setAttribute("aS",new tn(f,1)),q.setAttribute("aSeite",new tn(b,1)),q.setIndex(U);let ae=[];for(let le=0;le<Ae;le++)ae.push(new qn(99,0,99,0));let me=new kn(q,new _n(Object.assign({side:Ni,uniforms:Ws(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:ae}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Ki+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Ae}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Ae}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(Dt-.06).toFixed(3)}, ${(Dt+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},vi)));return me.frustumCulled=!1,me.renderOrder=6,me.visible=!1,Jn.add(me),me})(),te=.46,Xe=m(1,0,0),Mt=m(0,Math.sin(te),-Math.cos(te)),It=m(0,Math.cos(te),Math.sin(te)),Rt=c?.7:1.02,an=.085,Xt=new kn(new bs(2*Rt+1.8,2*Rt+1.8),new _n(Object.assign({side:Ni,uniforms:{uZeit:Tt.uZeit,uR:{value:Rt},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Rt+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ki+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},vi)));Xt.rotation.x=-Math.PI/2+te,Xt.renderOrder=5,Xt.frustumCulled=!1,Xt.visible=!1,Jn.add(Xt);let Ut=new kn(new bs(1,1),new _n(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},vi)));Ut.renderOrder=11,Ut.frustumCulled=!1,Ut.visible=!1,Jn.add(Ut);let gn=new kn(new bs(16,16),new _n(Object.assign({side:Ni,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},vi)));gn.rotation.x=-Math.PI/2+te,gn.renderOrder=8,gn.frustumCulled=!1,gn.visible=!1,Jn.add(gn);let En=xe.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[m(),m(),m(),m()],z:new qn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),ci=(function(){let l=c?56:90,M=Ae*l*2,f=new Float32Array(M),b=new Float32Array(M),U=new Float32Array(M),H=[];for(let me=0,le=0;me<Ae;me++)for(let ge=0;ge<l;ge++)for(let _e=0;_e<2;_e++,le++)f[le]=me,b[le]=ge/(l-1),U[le]=_e?1:-1;for(let me=0;me<Ae;me++)for(let le=0;le<l-1;le++){let ge=(me*l+le)*2;H.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let $=new ti;$.setAttribute("position",new tn(new Float32Array(M*3),3)),$.setAttribute("aJ",new tn(f,1)),$.setAttribute("aT",new tn(b,1)),$.setAttribute("aSeite",new tn(U,1)),$.setIndex(H);let q=me=>En.map(le=>le.p[me]),ae=new kn($,new _n(Object.assign({side:Ni,uniforms:Ws(["uFront","uZeit"],{uP0:{value:q(0)},uP1:{value:q(1)},uP2:{value:q(2)},uP3:{value:q(3)},uZ:{value:En.map(me=>me.z)},uBreite:{value:c?.034:.03}}),vertexShader:`uniform vec3 uP0[${Ae}]; uniform vec3 uP1[${Ae}]; uniform vec3 uP2[${Ae}]; uniform vec3 uP3[${Ae}]; uniform vec4 uZ[${Ae}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Ki+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},vi)));return ae.frustumCulled=!1,ae.renderOrder=6,ae.visible=!1,Jn.add(ae),ae})();function ni(l,M,f){let b=1-M,[U,H,$,q]=l.p;return f.set(b*b*b*U.x+3*b*b*M*H.x+3*b*M*M*$.x+M*M*M*q.x,b*b*b*U.y+3*b*b*M*H.y+3*b*M*M*$.y+M*M*M*q.y,b*b*b*U.z+3*b*b*M*H.z+3*b*M*M*$.z+M*M*M*q.z)}function Dn(l){En.forEach(function(M,f){let b=yt(f),U=(l?.98:1.5)+(l?.1:.2)*(f*7%3)/2,H=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][f]*(l?.45:1),$=(l?1.75:2.05)+.14*(f*5%3),[q,ae,me,le]=M.p;if(le.set(0,-(b-zt),0),q.set(M.seite*U,le.y+$,H),ae.set(q.x*.42,q.y-.22,q.z*.42),me.copy(le),me.y+=.95,a){let ge=new j,_e=0,Re=1;for(let nt=0;nt<22;nt++){let rt=(_e+Re)/2;ni(M,rt,ge),Math.hypot(ge.x,ge.z)>.09?_e=rt:Re=rt}ni(M,Re,ge),M.pT=(M.pT||new j).copy(ge);let Ye=0,De=1;for(let nt=0;nt<22;nt++){let rt=(Ye+De)/2;rt*rt*(3-2*rt)*.55+rt*.45<Re?Ye=rt:De=rt}M.vor=(1-De)*N}})}let Wt=_f();Wt.visible=!1;let ui=c?8:16,vn=14,Ii=(function(){let l=ui*(vn+1)*2,M=new Float32Array(l*3),f=new Float32Array(l*3),b=new Float32Array(l),U=new Float32Array(l),H=new Float32Array(l),$=new Float32Array(l),q=[];for(let ge=0;ge<ui;ge++)for(let _e=0;_e<=vn;_e++)for(let Re=0;Re<2;Re++){let Ye=(ge*(vn+1)+_e)*2+Re;b[Ye]=Re?1:-1,U[Ye]=_e/vn}for(let ge=0;ge<ui;ge++)for(let _e=0;_e<vn;_e++){let Re=(ge*(vn+1)+_e)*2;q.push(Re,Re+1,Re+2,Re+1,Re+3,Re+2)}let ae=new ti;ae.setAttribute("position",new tn(M,3).setUsage(Hs)),ae.setAttribute("aTan",new tn(f,3).setUsage(Hs)),ae.setAttribute("aSeite",new tn(b,1)),ae.setAttribute("aK",new tn(U,1)),ae.setAttribute("aA",new tn(H,1).setUsage(Hs)),ae.setAttribute("aB",new tn($,1).setUsage(Hs)),ae.setIndex(q);let me=new kn(ae,new _n(Object.assign({side:Ni,uniforms:Ws(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},vi)));me.frustumCulled=!1,me.renderOrder=7,me.visible=!1,Jn.add(me);let le=[];for(let ge=ui-1;ge>=0;ge--)le.push(ge);return{m:me,g:ae,pos:M,tan:f,aa:H,bb:$,frei:le}})();function Vr(){return Ii.frei.length?Ii.frei.pop():-1}function ji(l){l.schweif>=0&&(Ii.frei.push(l.schweif),l.schweif=-1)}let js=[-1,-.9,1.5,1.6],xn=c?88:156,et=[],ii=new ti,zi=new Float32Array(xn*6),ki=new Float32Array(xn*2),Gr=new Float32Array(xn*2),er=new Float32Array(xn*2),vf=new Float32Array(xn*2);(function(){let l=xe.ideen,M=c?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],f=[.24,.36,.48,.9],b=0,U=0;for(let $=0;$<xn;$++){let q=($+R()*.8)/xn,ae=!1,me=q<.55?.26+.58*q/.55:.84+.145*(q-.55)/.45,le,ge,_e;if(ae)le=M[$][0],ge=M[$][1],_e=M[$][2];else{let lt=R()*_,Kt=(.55+.45*R())*(.85+.75*me);le=Math.cos(lt)*Kt*(c?1:1.3),ge=Math.sin(lt)*Kt*(c?1.5:1),ge<.12&&(ge=.12+(.12-ge)*.7),_e=S()*1}let Re=me-.25*R()*R(),Ye=R()*_,De=Math.acos(R()*2-1),nt=(c?1.3:1.75)+Math.pow(R(),.8)*(c?1.25:2.15),rt=m(Math.sin(De)*Math.cos(Ye)*nt*(c?.85:1.25),Math.cos(De)*nt,Math.sin(De)*Math.sin(Ye)*nt);rt.y<0?rt.y*=.4:c&&(rt.y*=1.4);let sn="",gt=me>.84?.1+.04*R():.14+.04*R(),$e=R()*100,Je=R(),wt=Math.pow(R(),2.6),vt=.62+.45*Je+1*wt,Ee=.42+1.9*wt;et.push({g:me,auf:Math.max(0,me-Re),reise:gt,ab:m(le,ge,_e),heim:m(),weit:rt,k:$e,gr:vt,hell:Ee,text:sn,versteckt:!ae,sicht:0,ort:m(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),er[$*2+1]=1}et.forEach(function($){let q=$.k*.6180339%1;$.geb=v(Math.min(.74*q,.06+1.5*($.g-$.reise)-.1),0,.74)}),ii.setAttribute("position",new tn(zi,3).setUsage(Hs)),ii.setAttribute("aA",new tn(ki,1).setUsage(Hs)),ii.setAttribute("aG",new tn(Gr,1)),ii.setAttribute("aEnde",new tn(er,1)),ii.setAttribute("aS",new tn(vf,1).setUsage(Hs));for(let $=0;$<xn;$++)Gr[$*2]=Gr[$*2+1]=et[$].gr;let H=new Float32Array(xn*2);for(let $=0;$<xn;$++)H[$*2]=H[$*2+1]=et[$].k;ii.setAttribute("aK",new tn(H,1))})();let xf=(function(){let l=b=>new _n(Object.assign({uniforms:Ws(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Ki+Ta+P+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${b?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${b?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:b?ee+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},vi)),M=new _a(ii,l(!0)),f=new Or(ii,l(!1));return M.frustumCulled=f.frustumCulled=!1,M.renderOrder=f.renderOrder=7,Jn.add(M,f),Tt.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:f}})(),co=(function(){let l=c?3200:8200,M=new Float32Array(l*3),f=new Float32Array(l),b=new Float32Array(l),U=new Float32Array(l);for(let le=0;le<l;le++){let ge=ke-12+R()*(pt-ke+26),_e=ge<3,Re=(_e?5.2:5)+Math.pow(R(),.65)*17,Ye=R()*_;_e&&Math.sin(Ye)*Re>1.2&&(Ye=-Ye),M.set([Math.cos(Ye)*Re+He*g(1,9,ge),-ge,Math.sin(Ye)*Re],le*3),f[le]=R()*100,b[le]=(.2+R()*.42)*(1+1.6*g(0,pt,ge)),U[le]=ge<0?0:g(0,20,ge)*(R()<.55?1:0)}let H=new ti;H.setAttribute("position",new tn(M,3)),H.setAttribute("aK",new tn(f,1)),H.setAttribute("aH",new tn(b,1)),H.setAttribute("aF",new tn(U,1));let $={value:1},q=()=>{let le=new _a(H,new _n(Object.assign({uniforms:Ws(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:$,uDa:{value:1}}),vertexShader:Ki+Ta+P+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ee+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},vi)));return le.frustumCulled=!1,le.renderOrder=1,Jn.add(le),le},ae=q(),me=q();return me.visible=!1,Tt.leereGroesse=$,{a:ae,b:me}})(),ll=(function(){let l=c?1300:3400,M=c?8:20,f=c?260:620,b=l+M+f,U=new Float32Array(b*3),H=new Float32Array(b),$=new Float32Array(b),q=new Float32Array(b);for(let Re=0;Re<l;Re++){let Ye=R()<.2,De=Ye?ke-5+R()*(Dt+5-ke+5):ke-3+R()*(Ot+.5-ke+3),nt=Ye?3.8+R()*5.4:.3+3.3*R(),rt=R()*_,sn=Math.cos(rt)*nt,gt=Math.sin(rt)*nt;gt>.8&&Math.abs(sn)<2.4&&(gt=-gt),U.set([sn,-De,gt],Re*3),H[Re]=R()*100,$[Re]=.35+.9*Math.pow(R(),2.2)}{let Re=(De,nt)=>{let rt=Math.sin(De*12.9898+nt*78.233)*43758.5453;return rt-Math.floor(rt)},Ye=(Et+Gt)/2;for(let De=0;De<M;De++){let nt=l+De,rt=Re(De,1)*2-1,sn=Re(De,2)*_,gt=Math.sqrt(1-rt*rt),$e=4.3+1.2*Re(De,3),Je=gt*Math.cos(sn),wt=gt*Math.sin(sn)*.8,vt=rt;vt>.55&&(vt=-vt),U.set([Je*$e,-Ye+wt*$e,vt*$e],nt*3),H[nt]=Re(De,4)*100,$[nt]=4+3*Re(De,5)}for(let De=0;De<f;De++){let nt=l+M+De,rt=Re(De,6)*_,sn=(Re(De,7)<.7?.17:.5)*Math.sqrt(Re(De,8)),gt=Dt+.2+Re(De,9)*(Ot+.1-Dt-.2);U.set([Math.cos(rt)*sn,-gt,Math.sin(rt)*sn],nt*3),H[nt]=Re(De,10)*100,$[nt]=1,q[nt]=1}}let ae=new ti;ae.setAttribute("position",new tn(U,3)),ae.setAttribute("aK",new tn(H,1)),ae.setAttribute("aH",new tn($,1)),ae.setAttribute("aT",new tn(q,1));let me={value:1},le=()=>{let Re=new _a(ae,new _n(Object.assign({uniforms:Ws(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:me,uHell:{value:1}}),vertexShader:Ki+Ta+P+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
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
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ee+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},vi)));return Re.frustumCulled=!1,Re.renderOrder=2,Jn.add(Re),Re},ge=le(),_e=le();return _e.visible=!1,Tt.staubGroesse=me,{a:ge,b:_e}})(),uo=new kn(new lc(150,40,20),new _n({side:Yi,depthWrite:!1,depthTest:!1,blending:ba,transparent:!0,uniforms:Ws(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ki+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));uo.renderOrder=0,uo.frustumCulled=!1,Jn.add(uo);function _f(){let l=new kn(new bs(1,1),new _n(Object.assign({uniforms:{uZeit:Tt.uZeit,uSp:Tt.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Ke(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Ki+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},vi)));return l.frustumCulled=!1,l.renderOrder=9,Jn.add(l),l}function yf(l,M,f,b,U){let H=l.material.uniforms,$=2*(b*3.2+36);H.uKern.value=f,H.uHof.value=b,H.uPx.value=$,l.position.copy(M),l.scale.setScalar($*U)}let ho=_f(),wc=_f(),Qp=m(He,-pt,0),Wr=1,fo=new dr;fo.position.set(X.z,-X.x,0);let po=J(I).map(l=>new Ke(l[1]-X.z,-(l[0]-X.x))),jp=(function(){let l=new Yo(po),M=new oc(l,{depth:2*Wr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-Wr+.07),M.computeVertexNormals(),M})(),em=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Mf=new Ci(4,4,{type:os,depthBuffer:!1}),Aa=new _n({transparent:!0,depthWrite:!1,depthTest:!1,side:Js,uniforms:{tHinter:{value:Mf.texture},uAufl:{value:new Ke(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new j},uZeit:Tt.uZeit,uSp:Tt.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ki+em+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),tm=new _n(Object.assign({side:Yi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:em+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},vi)),cl=new kn(jp,Aa),bf=new kn(jp,tm);cl.renderOrder=12,bf.renderOrder=8;let ul=(function(){let l=[],M=[],f=[];for(let q=0;q<3;q++){let ae=po[q],me=po[(q+1)%3];f.push([ae.x,ae.y,Wr,me.x,me.y,Wr])}for(let q=0;q<3;q++){let ae=po[q];f.push([ae.x,ae.y,Wr,ae.x,ae.y,-Wr])}for(let q=0;q<3;q++){let ae=po[q],me=po[(q+1)%3];f.push([ae.x,ae.y,-Wr,me.x,me.y,-Wr])}let b=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],U=[.18,.36,.54,.7,.7,.7,.82,.91,1];f.forEach((q,ae)=>{let me=ae<3?b[ae]:ae<6?.54:[.7,.8,.9][ae-6],le=ae<3?U[ae]:ae<6?.7:[.8,.9,1][ae-6];l.push(...q),M.push(me,le)});let H=new ti;H.setAttribute("position",new ri(l,3)),H.setAttribute("aL",new ri(M,1));let $=new Or(H,new _n(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},vi)));return $.renderOrder=13,$})();fo.add(bf,cl,ul),Jn.add(fo);let mo=new ti,Sf=new Float32Array((Me+1)*2*3),wf=new Float32Array((Me+1)*2*3),Ef=new Float32Array((Me+1)*2),Ec=new fn;{let l=[];for(let M=0;M<Me;M++){let f=M*2;l.push(f,f+1,f+2,f+1,f+3,f+2)}mo.setIndex(l);for(let M=0;M<=Me;M++)W((M-.5)/(Me-1),Ec).lerp(B,.35),wf.set([1,.97,.92],M*6),wf.set([Ec.r,Ec.g,Ec.b],M*6+3),Ef[M*2]=0,Ef[M*2+1]=1}mo.setAttribute("position",new tn(Sf,3).setUsage(Hs)),mo.setAttribute("color",new tn(wf,3)),mo.setAttribute("aD",new tn(Ef,1));let hl=new kn(mo,new _n(Object.assign({side:Ni,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Tt.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},vi)));hl.frustumCulled=!1,hl.renderOrder=10,Jn.add(hl);function nm(l){for(let f=0;f<=Me;f++){let b=l[Math.min(f,Me-1)],U=l[Math.max(f-1,0)],H=(f/Me-.5)*2*.07;Sf.set([b.ein[1]+H,-b.ein[0],0],f*6);let $=(b.aus[1]+U.aus[1])/2,q=-(b.aus[0]+U.aus[0])/2,ae=f===0?b.aus[1]-(l[1].aus[1]-b.aus[1])*.5:f===Me?U.aus[1]+(U.aus[1]-l[Me-2].aus[1])*.5:$,me=f===0?-b.aus[0]+(l[1].aus[0]-b.aus[0])*.5:f===Me?-U.aus[0]-(U.aus[0]-l[Me-2].aus[0])*.5:q;Sf.set([ae,me,0],f*6+3)}mo.attributes.position.needsUpdate=!0}nm(ht),Aa.uniforms.uEin.value.set(ht[0].ein[1],-ht[0].ein[0],0);let qr=m((ht[0].aus[1]+ht[Me-1].aus[1])/2,-(ht[0].aus[0]+ht[Me-1].aus[0])/2,0),xr=new kn(new bs(15,15),new _n(Object.assign({uniforms:{uZeit:Tt.uZeit,uSp:Tt.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Ki+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},vi)));xr.position.copy(qr),xr.frustumCulled=!1,xr.renderOrder=14,Jn.add(xr);let tr=new kn(new bs(56,56),new _n(Object.assign({side:Ni,uniforms:{uSp:Tt.uSp,uZeit:Tt.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ki+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},vi)));tr.position.copy(qr),tr.frustumCulled=!1,tr.renderOrder=14,Jn.add(tr);let im=[cl,xr,tr];function fv(l){let M=[];for(let f=0;f<Me;f++)M.push(O(l,D(We(f)))||ht[f]);Nn(M,Tn),ws.needsUpdate=!0,oo.needsUpdate=!0,nm(M)}let dv=new hc,Tc=null;function pv(){return Tc||(Tc=new Promise(function(l){try{let M=navigator.userAgent,f=/^((?!chrome|android).)*safari/i.test(M),b=f?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||f&&b<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(U){let H=document.createElement("canvas");H.width=1,H.height=2;let $=H.getContext("2d");$.drawImage(U,0,0);let q=$.getImageData(0,0,1,1).data;l(q[2]>200&&q[0]<50)},function(){l(!1)})}catch{l(!1)}}),Tc)}function Ac(l,M){let f=new Zi;f.colorSpace=Fi,f.anisotropy=4;let b=function(){let $=function(){try{Mi.initTexture(f)}catch{}};window.requestIdleCallback?requestIdleCallback($,{timeout:1500}):setTimeout($,60)},U=function(){dv.load(l,function($){f.image=$.image,f.flipY=!0,f.needsUpdate=!0,b()})},H=function(){pv().then(function($){if(!$){U();return}fetch(l).then(function(q){if(!q.ok)throw new Error(q.status);return q.blob()}).then(function(q){return createImageBitmap(q,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(q){f.image=q,f.flipY=!1,f.needsUpdate=!0,b()}).catch(U)})};return M>0?setTimeout(H,M):H(),f}let Rc=new qo(new Uint8Array([6,7,10,255]),1,1);Rc.needsUpdate=!0,ct.forEach(function(l){let M=new dr;M.position.set(He,-l.s,0),Jn.add(M);let f=new kn(new bs(l.b,l.h),new _n({transparent:!0,depthWrite:!1,depthTest:!1,blending:ch,blendSrc:uh,blendDst:Ho,uniforms:{uBild:{value:Rc},uBild2:{value:Rc},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Tt.uZeit,uSp:Tt.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ki+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));f.renderOrder=15,f.frustumCulled=!1;let b=new kn(new bs(l.b+5,l.h+5),new _n(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new Ke(l.b/(l.b+5),l.h/(l.h+5))},uZeit:Tt.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},vi)));b.position.z=-.08,b.renderOrder=2,b.frustumCulled=!1,M.add(b,f);let U=new kn(tr.geometry,tr.material.clone());U.position.z=-.12,U.renderOrder=14,U.frustumCulled=!1,U.visible=!1,M.add(U),l.ring=U,l.moment=-99,l.gruppe=M,l.flaeche=f.material.uniforms,l.schein=b.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Tf=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),Xr=[],Cc=0,Pc=0,mv=Ac(Tf[0]);ct[0].flaeche.uBild.value=mv;let gv=Ac("/assets/img/ref-golf-film.webp");ct[1].flaeche.uBild.value=gv;let zn=null,nr=null,_r=r==="z2"?17.72:-1;function vv(){zn||(zn=document.createElement("video"),zn.muted=!0,zn.loop=!0,zn.playsInline=!0,zn.setAttribute("playsinline",""),zn.preload="auto",zn.src="/assets/img/ref-golf-film.mp4",zn.addEventListener("playing",function(){nr||(nr=new Xo(zn),nr.colorSpace=Fi,ct[1].flaeche.uBild2.value=nr)}),_r>=0&&(zn.addEventListener("loadeddata",function(){zn.paused&&(zn.currentTime=_r)},{once:!0}),zn.load(),zn.addEventListener("seeked",function(){nr||(nr=new Xo(zn),nr.colorSpace=Fi,ct[1].flaeche.uBild2.value=nr),nr.needsUpdate=!0})))}let xv=new Ci(4,4,{type:os,samples:c?0:4}),Ra=new pf(Mi,xv);Ra.addPass(new mf(Jn,nn));let Es=new rl(new Ke(256,256),.5,.6,.78);Ra.addPass(Es),(function(){let l=[1.36,2.45,3.53,4.6,5.7];Es.separableBlurMaterials.forEach(M=>M.dispose()),Es.separableBlurMaterials=l.map(function(M){let f=Math.ceil(M*3)+1,b=Es.getSeperableBlurMaterial(f),U=[];for(let H=0;H<f;H++)U.push(Math.exp(-.5*H*H/(M*M)));return b.uniforms.gaussianCoefficients.value=U,b}),Es.threshold=.6,Es.highPassUniforms.smoothWidth.value=.38})(),(function(){let l=Es.compositeMaterial;Es.radius=0,l.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],l.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Ke(1,1))};let M=(U,H)=>`bik(blurTexture${U}, vUv, uTexel[${H}])`,f=U=>`texture2D(blurTexture${U}, vUv)`;l.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${f(1)} + bloomFactors[1] * ${c?f(2):M(2,1)} + bloomFactors[2] * ${M(3,2)}
        + bloomFactors[3] * ${M(4,3)} + bloomFactors[4] * ${M(5,4)}); }`,l.needsUpdate=!0;let b=Es.setSize.bind(Es);Es.setSize=function(U,H){b(Math.max(8,Math.round(U*Gs)),Math.max(8,Math.round(H*Gs))),Es.renderTargetsVertical.forEach(($,q)=>{l.uniforms.uTexel.value[q].set(1/$.width,1/$.height)})}})(),Mi.toneMapping=Jo,Mi.toneMappingExposure=1,Ra.addPass(new gf);let Af=new sl({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Ra.addPass(Af);function _v(l){let M=l==="p",f=M?4:8,b=null,U,H,$,q,ae,me,le,ge,_e,Re,Ye,De=[],nt=!1,rt=!1,sn=!1,gt=0,$e=0;try{nt=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Je=M?.8:.5,wt=()=>nt||sn?0:Je*(1-.8*gt)*(1-.85*$e),vt=Ue=>440*Math.pow(2,(Ue-69)/12),Ee=0,lt=0,Kt=0,Ie=0,Vt=0,rn=0,bn=0,hn=0,Ht=0;function Qn(Ue,Fe){let Se=Math.floor(b.sampleRate*Ue),Ve=b.createBuffer(2,Se,b.sampleRate);for(let qe=0;qe<2;qe++){let Y=Ve.getChannelData(qe);for(let Zt=0;Zt<Se;Zt++)Y[Zt]=(Math.random()*2-1)*(Fe?Math.pow(1-Zt/Se,Fe):1)}return Ve}let di={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Si=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],us=["F","C","Dm","Bb"],xi={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},wi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Us=60/76/4,kt=0,ur=0,$i="Dm",_i=!0,Tr=0,Ei=0,Ar=0,Ft=[],Ua=[38,45,50,52,57,62,64,69],tt=[38,45,50,54,57,62,64,69],Bn=[38,45,50,54,57,62,66,69],Pt=[33,45,52,57,61,64,69,73],Yn=[Bn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Pt],In=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],C=0,ue=0,ze=0,Qt=2.5,pn=-1,pi=0,At=0,Wn=0,Ti=0,Ui=0,oi=0,Sn=M?di.Dm.pad:Ua;function Kn(){let Ue=window.AudioContext||window.webkitAudioContext;if(!Ue)return!1;b=(function(){try{return new Ue(c?{latencyHint:"playback"}:{})}catch{return new Ue}})(),U=b.createGain(),U.gain.value=0;let Fe=b.createDynamicsCompressor();Fe.threshold.value=-16,Fe.ratio.value=4,Fe.attack.value=.01,Fe.release.value=.3,$=b.createAnalyser(),$.fftSize=1024,U.connect(Fe),Fe.connect($),$.connect(b.destination),H=b.createConvolver(),H.buffer=Qn(4.2,2.4);let Se=b.createGain();Se.gain.value=.55,H.connect(Se),Se.connect(U),ae=b.createBiquadFilter(),ae.type="lowpass",ae.frequency.value=220,ae.Q.value=.4,ae.connect(U),ae.connect(H),q=b.createGain(),q.gain.value=1,q.connect(ae),me=b.createOscillator(),me.frequency.value=5,le=b.createGain(),le.gain.value=0,me.connect(le),le.connect(q.gain),me.start();for(let Y=0;Y<f;Y++){let Zt=b.createGain();Zt.gain.value=0,Zt.connect(q);let mi=[-6,7].map(function(Ji){let Zn=b.createOscillator();return Zn.type="sawtooth",Zn.frequency.value=vt(Sn[Y]),Zn.detune.value=Ji+(Y-f/2)*1.3,Zn.connect(Zt),Zn.start(),Zn}),Ai=b.createOscillator(),yi=b.createGain();Ai.frequency.value=.05+Y*.021,yi.gain.value=.008,Ai.connect(yi),yi.connect(Zt.gain),Ai.start(),De.push({g:Zt,os:mi})}Ye=Qn(2,0);let Ve=b.createBufferSource();Ve.buffer=Ye,Ve.loop=!0,_e=b.createBiquadFilter(),_e.type="bandpass",_e.frequency.value=500,_e.Q.value=.7,ge=b.createGain(),ge.gain.value=0,Ve.connect(_e),_e.connect(ge),ge.connect(U),ge.connect(H);let qe=b.createBiquadFilter();return qe.type="highpass",qe.frequency.value=4200,Re=b.createGain(),Re.gain.value=0,Ve.connect(qe),qe.connect(Re),Re.connect(U),Re.connect(H),Ve.start(),!0}function $t(Ue,Fe,Se){Sn=Ue,De.forEach((Ve,qe)=>Ve.os.forEach(Y=>Y.frequency.setTargetAtTime(vt(Ue[qe]),Se,Fe)))}function pe(Ue,Fe,Se){De.forEach((Ve,qe)=>Ve.g.gain.setTargetAtTime(Ue[qe]||0,Se,Fe))}function re(Ue,Fe,Se,Ve,qe,Y,Zt){if(!rt||nt||!(Fe>0))return;let mi=Math.max(b.currentTime,Se||0),Ai=vt(Ue),yi=Ve||1.6,Ji=qe||.006,Zn=b.createGain();Zn.gain.setValueAtTime(1e-4,mi),Zn.gain.exponentialRampToValueAtTime(Fe,mi+Ji),Zn.gain.exponentialRampToValueAtTime(1e-4,mi+Ji+yi);let Hn=b.createBiquadFilter();Hn.type="lowpass",Hn.frequency.value=Math.min(9e3,Ai*(Y||4)),Hn.Q.value=.3,Hn.connect(Zn);let Rr=b.createOscillator();Rr.type=Zt||"triangle",Rr.frequency.value=Ai,Rr.connect(Hn);let ie=b.createOscillator(),dt=b.createGain();ie.type="sine",ie.frequency.value=Ai*2,dt.gain.value=.16,ie.connect(dt),dt.connect(Hn);let On=Zn;if(b.createStereoPanner){let Gi=b.createStereoPanner();Gi.pan.value=Math.random()-.5,Zn.connect(Gi),On=Gi}let Fs=b.createGain();Fs.gain.value=.55,On.connect(Fs),Fs.connect(U),On.connect(H),Rr.start(mi),ie.start(mi),Rr.stop(mi+Ji+yi+.1),ie.stop(mi+Ji+yi+.1)}function Qe(Ue,Fe,Se,Ve){if(!rt||nt||!(Fe>0))return;let qe=Math.max(b.currentTime,Se||0),Y=b.createOscillator(),Zt=b.createGain();Y.type="sine",Y.frequency.value=vt(Ue),Zt.gain.setValueAtTime(1e-4,qe),Zt.gain.exponentialRampToValueAtTime(Fe,qe+.012),Zt.gain.exponentialRampToValueAtTime(1e-4,qe+Ve),Y.connect(Zt),Zt.connect(U),Y.start(qe),Y.stop(qe+Ve+.1)}function cn(Ue,Fe,Se,Ve,qe,Y,Zt){if(!rt||nt||!(Ue>0))return;let mi=Math.max(b.currentTime,Fe||0),Ai=Zt||.01,yi=b.createBufferSource(),Ji=b.createBiquadFilter(),Zn=b.createGain();yi.buffer=Ye,yi.loop=!0,Ji.type=Ve,Ji.frequency.value=qe,Ji.Q.value=Y||.7,Zn.gain.setValueAtTime(1e-4,mi),Zn.gain.exponentialRampToValueAtTime(Ue,mi+Ai),Zn.gain.exponentialRampToValueAtTime(1e-4,mi+Ai+Se),yi.connect(Ji),Ji.connect(Zn),Zn.connect(U),Zn.connect(H),yi.start(mi),yi.stop(mi+Ai+Se+.1)}function Un(){if(nt||!b&&!Kn())return!1;if(b.state==="suspended"&&b.resume(),!rt){rt=!0,U.gain.setTargetAtTime(wt(),b.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function qt(){return Ee<=1?"Dm":Ee===2?"As":Ee===3?Si[Kt]:Ee===4?"Cs":us[Math.floor(Math.max(0,Ar-1)/2)%4]}function Ct(Ue){let Fe=ur%16;Fe===0&&Ee===5&&Ar++;let Se=qt();(Se!==$i||_i)&&($i=Se,_i=!1,$t(di[$i].pad,.012,Ue));let Ve=di[$i],qe=1-rn;if(Ft.length){let Y=Ft.shift();re(Y[0],Y[1],Ue,Y[2]),Y[3]&&re(Y[3],Y[1]*.5,Ue+Us,Y[2])}else if(Tr>0&&Ee<=2){Tr--;let Y=v(Math.floor(lt*wi.length)+[0,1,0,2][Ei++%4]-1,0,wi.length-1);re(wi[Y],.05+.04*lt,Ue,1.1)}if(Ee===0)Fe%8===0&&Math.random()<.5&&re(Ve.toene[Math.floor(Math.random()*4)],.04,Ue,2.6);else if(Ee===1)Fe%8===0&&!Tr&&Math.random()<.5&&re(Ve.toene[Math.floor(Math.random()*3)]-12,.04,Ue,2.4);else if(Ee===2)Fe%4===0&&re(Fe%8?69:57,.03+.05*Vt,Ue,.9),Fe%8===0&&Qe(33,.08+.1*Vt,Ue,.8);else if(Ee===3||Ee===4){(Fe===0||Fe===8)&&Qe(Ve.pad[0]<34?Ve.pad[0]+12:Ve.pad[0],.12+.012*Kt,Ue,1.4);let Y=Ee===4&&Ie>.5&&bn>.2;if(bn>.06?Y||Fe%2===0:Fe%4===0&&Math.random()<.6){let Zt=Ei++;re(Ve.toene[[0,1,2,3,2,1][Zt%6]]+(Ee===4&&Zt%12>5?12:0),(.028+.03*bn)*(1+.5*Ie),Ue,1)}Ee===4&&Fe%4===0&&Qe(36,.05+.12*Ie,Ue,.5)}else{(Fe===0||Fe===8||Fe===14)&&Qe(Ve.pad[0]+12,(Fe===14?.1:.16)*(.4+.6*qe),Ue,1.3),(Fe===0||Fe===8)&&bn>.05&&Qe(31,.16*Math.min(1,bn*2)*qe,Ue,.22);let Y=Ei++;if((bn>.06?Fe%2===0:Fe%4===0)&&re(Ve.toene[[0,2,1,3,2,1,3,2][Y%8]]+(Y%16>7?12:0),(.022+.03*bn)*(.3+.7*qe),Ue,1.1),Fe===0||Fe===8){let Zt=xi[$i];Zt&&re(Zt[Math.max(0,Ar-1)%2*2+(Fe?1:0)],.05*(.5+.5*qe),Ue,2.6,.03,3)}}ur++}function jt(Ue,Fe){if(hn+=Ue,hn>.15){hn=0;let Se=Ee===0?240:Ee===1?240+420*lt:Ee===2?700+500*Vt:Ee===3?900+150*Kt:Ee===4?2100+1500*Ie:500+2900*(1-.75*rn),Ve=Ee<=1?.6+.3*lt:Ee===2?.95:Ee===3?.8+.04*Kt:Ee===4?1.1+.2*Ie:1.15-.45*rn;ae.frequency.setTargetAtTime(Se+2400*Ht,Fe,.4),pe([.1,.085,.075,.065].map(qe=>qe*Ve),.6,Fe)}for(kt<Fe-.5&&(kt=Fe+.02);kt<Fe+.14;)Ct(kt),kt+=Us}function jn(Ue,Fe){let Se=Ee===4?g(.93,1,Ie):0;if(oi-=Ue,Ee===5){if(Wn+=At,Wn>1e3&&oi<=0){Wn=0,C=(C+1)%Yn.length;let qe=1-.7*rn;Qe(Yn[C][0]+12,.12*qe,Fe,1.8),re(Yn[C][7]+12,.04*qe,Fe,3,.08,3),Ht=Math.max(Ht,.25*qe)}}else Wn=0;Ee===5||Ee===3?(Ti+=At,Ti>130&&(Ti=0,re(Sn[2+[0,2,1,3,2,4,3,5][Ui++%8]]+12,(.018+.03*bn)*(1-.6*rn)*(Ee===3?.7:1),Fe,1.8,.02,3))):Ti=0;let Ve=Ee<=2?Ua:Ee===3?Kt>=5?Bn:Kt>=2?tt:Ua:Ee===4?Pt:Yn[C];if(Ve!==Sn&&$t(Ve,.015,Fe),hn+=Ue,hn>.12){hn=0;let qe=Ee===2||Ee===4?1:.72+.6*bn,Y=[.085,.075,.07,.06,.055,.05,.045,.04],Zt=Y.map(function(Ai,yi){let Ji=Ee===0?yi<2?.5:0:Ee===1?yi<2?.5+.3*lt:v(lt*7-(yi-2),0,1)*.9:Ee===2?1+.15*Vt:Ee===3?1+.05*Kt:Ee===4?(1.25+.35*Ie)*(1-.75*Se):(1.2-.6*rn)*(yi>5?.8:1);return Ai*Ji*qe});pe(Zt,Ee===4?.25:.4,Fe);let mi=Ee===0?200:Ee===1?200+700*lt:Ee===2?950+400*Vt:Ee===3?1100+170*Kt:Ee===4?(2400+2200*Ie)*(1-.6*Se):600+2200*(1-.7*rn);ae.frequency.setTargetAtTime(mi*.6*(.8+.55*bn)+1300*Ht,Fe,Ee===4?.2:.35),le.gain.setTargetAtTime(Ee===4?.3*Ie*(1-Se):0,Fe,.2),me.frequency.setTargetAtTime(5+5*Ie,Fe,.3),Re.gain.setTargetAtTime(Ee===4?.02*Ie*(1-Se):Ee===5?.005*(1-rn):0,Fe,.3)}Ee===4&&(ze-=Ue,ze<=0&&(ze=.62-.36*Ie,Qe(33,(.06+.16*Ie)*(1-Se),Fe,.28))),Qt-=Ue,Qt<=0&&Ee!==4&&Ee!==2&&(Qt=Ee===5?2+Math.random()*3:3.5+Math.random()*4,re(Sn[3+Math.floor(Math.random()*5)]+12,(Ee===5?.028:.018)*(1-.5*rn),Fe,3.2,.12,3))}return{start:Un,laeuft:()=>rt&&!nt,aus:()=>nt,schalte(){nt=!nt;try{sessionStorage.setItem("lw-ton",nt?"aus":"an")}catch{}return nt?(b&&U.gain.setTargetAtTime(0,b.currentTime,.15),rt=!1):Un(),!nt},takt(Ue,Fe,Se,Ve,qe){if(!rt||nt)return;let Y=b.currentTime;Math.abs((qe||0)-gt)>.02&&(gt=qe||0,sn||U.gain.setTargetAtTime(wt(),Y,2.2)),Ee=Ve?5:Fe<G.ideen[0]?0:Fe<G.ring[0]?1:Fe<G.zuend?2:Fe<G.linie?3:4,Fe<G.loesungen-.02?Kt=0:Fe>=G.linie&&(Kt=8),Fe<G.ideen[0]?lt=0:Fe>=G.ring[0]&&(lt=1),Ie=g(G.linie,ye,Fe),Vt=g(G.ring[0],G.zuend,Fe),rn=g(.84,.97,Fe);let Zt=Math.min(1,Math.abs(Se)*9);if(bn+=(Zt-bn)*(1-Math.exp(-Ue*4)),Ht*=Math.exp(-Ue*.55),ge.gain.setTargetAtTime(Zt*(M?.06:.1),Y,.12),_e.frequency.setTargetAtTime(350+Zt*1500,Y,.2),!pi){let mi=document.querySelector(".lw-weg");pi=Math.max(4e3,(mi?mi.offsetHeight:0)-innerHeight)}At=pn<0?0:Math.abs(Fe-pn)*pi,pn=Fe,M?jt(Ue,Y):jn(Ue,Y)},ereignis(Ue,Fe){if(!rt||nt)return;let Se=b.currentTime;if(M)if(Ue==="idee")lt=v(Fe,0,1);else if(Ue==="wunsch"){let Ve=v(Math.floor(lt*wi.length),0,wi.length-1);cn(.05,Se,.035,"bandpass",2600,1,.003),re(wi[Ve],.095,Se,2.2,.004),re(wi[Ve]+7,.045,Se+.09,2.2)}else if(Ue==="ring")_i=!0,re(69,.07,Se,3,.05),re(76,.04,Se+.1,2.8,.05);else if(Ue==="enger")cn(.035,Se,1,"bandpass",1400,.8,2.2);else if(Ue==="zuenden2")Ee=3,Kt=0,ur=0,kt=Se+.03,_i=!0,Qe(34,.42,Se,2.4),Qe(46,.2,Se,2),cn(.1,Se,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((Ve,qe)=>re(Ve,.07,Se+.035*qe,3.4)),Ht=.4;else if(Ue==="muendung"){Kt=Math.max(Kt,Math.min(8,Fe+1)),_i=!0;let Ve=di[Si[Kt]];re(Ve.toene[3]+12,.055,Se,2.6,.02),Qe(Ve.pad[0]<34?Ve.pad[0]+12:Ve.pad[0],.14,Se,1.6)}else if(Ue==="bruch")Ee=5,Ar=0,ur=0,kt=Se+.03,_i=!0,Ei=0,Qe(29,.5,Se,3.2),Qe(41,.3,Se,2.8),cn(.12,Se,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((Ve,qe)=>re(Ve,.075,Se+.03*qe,4.2)),Ht=1;else if(Ue==="bahn")Ft.length<4&&Ft.push([[65,67,69,72,74,77,81][Fe%7],.06,2.2]);else if(Ue==="werk"){let Ve=di[$i];Qe(Ve.pad[0]+12,.25,Se,2.2),cn(.05,Se,2,"highpass",2500,.5,.25),Ve.toene.concat([Ve.toene[0]+12,Ve.toene[2]+12]).forEach((qe,Y)=>re(qe+12,.055,Se+.04*Y,3.6)),Ht=.5}else Ue==="welle"?Ft.length<3&&Ft.push([di[$i].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ue==="zuenden"?(re(74,.09,Se,2.6),re(81,.05,Se+.12,2.4)):Ue==="funke"?(re(62,.08,Se,2.6),re(69,.06,Se+.14,2.6),re(74,.05,Se+.28,2.8)):Ue==="feld"?(re(77,.04,Se,2.4),re(81,.03,Se+.12,2.4)):Ue==="tipp"&&re([72,74,77,79,81,84][Fe%6],.018,Se,.7);else if(Ue==="idee")lt=v(Fe,0,1);else if(Ue==="wunsch"){let Ve=In[v(Math.floor(lt*In.length),0,In.length-1)];cn(.05,Se,.035,"bandpass",2600,1,.003),re(Ve,.09,Se,2.6,.006,3),re(Ve+7,.04,Se+.08,2.4,.01,3),q.gain.setTargetAtTime(1.18,Se,.03),q.gain.setTargetAtTime(1,Se+.09,.22)}else Ue==="ring"?(re(69,.05,Se,3.6,.45,2.5),re(76,.03,Se+.1,3.4,.5,2.5)):Ue==="enger"?cn(.05,Se,1,"bandpass",1400,.8,2.2):Ue==="zuenden2"?(Qe(26,.5,Se,2.6),Qe(38,.3,Se,2.2),cn(.14,Se,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((Ve,qe)=>re(Ve,.05,Se+.02*qe,4,.15,2.5)),Ht=.5):Ue==="muendung"?(Kt=Math.max(Kt,Math.min(8,Fe+1)),re([62,64,66,69,71,74,76,78][Fe%8],.055,Se,3.2,.18,2.5),Qe(38,.1,Se,1.6)):Ue==="bruch"?(Ee=5,C=0,ue=0,Qe(26,.6,Se,3.6),Qe(38,.35,Se,3.2),cn(.07,Se,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ve,qe)=>re(Ve,.05,Se+.015*qe,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(Ve=>re(Ve[0],.075,Se+Ve[1],Ve[2],.07,3.5)),Ht=1):Ue==="bahn"?(C=[0,2,1,3,0,2,3][Fe%7],oi=2.5,Wn=0,Qe(Yn[C][0]+12,.16,Se,2),cn(.03,Se,1.2,"highpass",2200,.5,.15),re([62,66,69,74,78,81,86][Fe%7],.06,Se,2.8,.05,3),re(Yn[C][5]+12,.035,Se+.12,2.6,.05,3),Ht=Math.max(Ht,.4)):Ue==="werk"?(C=0,oi=4,Wn=0,Qe(26,.42,Se,3),Qe(38,.3,Se,2.6),cn(.05,Se,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ve,qe)=>re(Ve,.045,Se+.015*qe,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(Ve=>re(Ve[0],.06,Se+Ve[1],Ve[2],.07,3.5)),Ht=.8):Ue==="welle"?re(Sn[4+Math.floor(Math.random()*4)]+12,.035,Se,2.6,.06,2.5):Ue==="zuenden"?(re(74,.06,Se,2.8,.02,3),re(81,.03,Se+.1,2.6,.02,3)):Ue==="funke"?(re(62,.05,Se,3,.05,3),re(69,.04,Se+.15,3,.05,3),re(74,.035,Se+.3,3,.05,3)):Ue==="feld"?(re(74,.03,Se,2.4,.03,3),re(81,.02,Se+.12,2.4,.03,3)):Ue==="tipp"&&re([74,76,78,81,83,86][Fe%6],.014,Se,.7,.02,2.5)},ducke(Ue){sn=Ue,b&&rt&&U.gain.setTargetAtTime(wt(),b.currentTime,Ue?.25:.8)},pegel(){if(!$)return 0;let Ue=new Float32Array($.fftSize);$.getFloatTimeDomainData(Ue);let Fe=0;for(let Se=0;Se<Ue.length;Se++)Fe+=Ue[Se]*Ue[Se];return Math.sqrt(Fe/Ue.length)},zustand(){return b?b.state:"keiner"},leiser(){return gt},stille(Ue){Math.abs(Ue-$e)<.01||($e=Ue,b&&rt&&!sn&&U.gain.setTargetAtTime(wt(),b.currentTime,.6))},stilleWert(){return $e}}}let on=r==="p"||r==="q"?_v(r):(function(l){let M=l==="s2";M&&(l="s");let f=null,b,U,H,$,q=[],ae,me,le=!1,ge=!1,_e=!1,Re=0,Ye=0,De=0,nt=0,rt=1.5;try{le=sessionStorage.getItem("lw-ton")==="aus"}catch{}let sn=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],gt=l==="x"||l==="y",$e=l==="v"||l==="w"||gt,Je=l==="z"||l==="zz",wt=l==="zz",vt=/^z[1-4]$/.test(l),Ee=vt?+l[1]:0,lt=l==="x"||Je?"t":l==="y"?"w":vt?["t","u","w","v"][Ee-1]:l,Kt=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:lt==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:lt==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:lt==="t"?[sn[2],sn[3],sn[0],sn[1]]:lt==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:sn,Ie=lt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:lt==="u"||lt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Vt=lt==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:lt==="u"||lt==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],rn=lt==="t"?41:lt==="w"?40:38,bn=lt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:lt==="u"||lt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],hn=1,Ht=0,Qn=null,di=-1,Si=null,us=null,xi=0,wi=l==="s"||l==="t"||l==="u"||$e||Je||vt,Us=l==="r"||wi,kt=1,ur=.55,$i=0,_i=()=>le||_e?0:ur*(1-.8*Re)*(1-.85*$i)*(1-.75*xi),Tr={};function Ei(h,x){let d=h+"/"+(x||0);if(Tr[d])return Tr[d];let E=Math.floor(f.sampleRate*h),w=Tr[d]=f.createBuffer(2,E,f.sampleRate);for(let T=0;T<2;T++){let L=w.getChannelData(T);for(let z=0;z<E;z++)L[z]=(Math.random()*2-1)*(x?Math.pow(1-z/E,x):1)}return w}function Ar(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;f=(function(){try{return new h(c?{latencyHint:"playback"}:{})}catch{return new h}})(),b=f.createGain(),b.gain.value=0;let x=f.createDynamicsCompressor();x.threshold.value=-16,x.ratio.value=4,x.attack.value=.01,x.release.value=.3,$=f.createAnalyser(),$.fftSize=1024,b.connect(x),x.connect($),$.connect(f.destination),H=f.createConvolver(),H.buffer=Ei(c?2.4:3.8,2.6);let d=f.createGain();d.gain.value=.6,H.connect(d),d.connect(b),U=f.createBiquadFilter(),U.type="lowpass",U.frequency.value=230,U.Q.value=.5,U.connect(b),U.connect(H),Kt[0].forEach(function(w,T){let L=f.createGain();L.gain.value=0,L.connect(U);let z=[-7,6].map(function(fe){let se=f.createOscillator();return se.type="sawtooth",se.frequency.value=w,se.detune.value=fe+(T-2)*1.5,se.connect(L),se.start(),se}),V=f.createOscillator(),Z=f.createGain();V.frequency.value=.05+T*.023,Z.gain.value=.012,V.connect(Z),Z.connect(L.gain),V.start(),q.push({g:L,os:z})});let E=f.createBufferSource();return E.buffer=Ei(2,0),E.loop=!0,me=f.createBiquadFilter(),me.type="bandpass",me.frequency.value=500,me.Q.value=.7,ae=f.createGain(),ae.gain.value=0,E.connect(me),me.connect(ae),ae.connect(b),ae.connect(H),E.start(),Qn=Ei(.05,1.5),Us&&(Si=Ei(.3,2),us=Ei(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(w=>Ei(w[0],w[1])),!0}function Ft(h,x,d,E,w){if(!ge||le)return;let T=f.currentTime+(d||0),L=E||2.4;h*=kt;let z=f.createGain();z.gain.setValueAtTime(0,T),z.gain.linearRampToValueAtTime(x,T+.008),z.gain.exponentialRampToValueAtTime(1e-4,T+L);let V=f.createOscillator();V.type="sine",V.frequency.value=h,V.connect(z);let Z=f.createOscillator(),fe=f.createGain();Z.type="sine",Z.frequency.value=h*2.76,fe.gain.value=.22,Z.connect(fe),fe.connect(z);let se=z;w&&(se=f.createGain(),z.connect(se),w.push({g:se,von:T,bis:T+L}));let k=se;if(f.createStereoPanner){let at=f.createStereoPanner();at.pan.value=Math.random()*1.4-.7,se.connect(at),k=at}let Pe=f.createGain();Pe.gain.value=.45,k.connect(Pe),Pe.connect(b),k.connect(H),V.start(T),Z.start(T),V.stop(T+L+.1),Z.stop(T+L+.1)}function Ua(h,x){if(!ge||le)return;let d=f.currentTime;Ft(h,x,0,1.1),h<900&&Ft(h*2,x*.5,0,.8);let E=f.createBufferSource(),w=f.createBiquadFilter(),T=f.createGain();E.buffer=Qn,w.type="bandpass",w.frequency.value=2600,w.Q.value=1,T.gain.setValueAtTime(x*1.1,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.04),E.connect(w),w.connect(T),T.connect(b),E.start(d)}let tt=h=>440*Math.pow(2,(h-69)/12)*kt,Bn=h=>Math.max(f.currentTime,h||0),Pt=vt?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][Ee-1]:lt==="v"?[43,40,36,38]:lt==="w"?[45,49,50,52]:lt==="t"?[41,36,38,34]:lt==="u"?[38,36,43,45]:[38,34,41,36],Yn=[38,41,43,45],In=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],C=60/(vt?[92,100,112,76][Ee-1]:lt==="u"?104:lt==="w"?80:92)/2,ue=0,ze=0,Qt=0,pn=0,pi=0,At=0,Wn=0,Ti=-1,Ui=0,oi=0,Sn=0,Kn=0,$t=0,pe=-1,re=-1,Qe=0,cn=0,Un=0,qt=0,Ct=0,jt=0,jn=0,Ue=0,Fe=0,Se=[],Ve=!1;function qe(h,x){De=h;let d=Bn(x);q.forEach((E,w)=>E.os.forEach(function(T){T.frequency.cancelScheduledValues(d),T.frequency.setTargetAtTime(Kt[h][w]*kt,d,.04)}))}function Y(h,x,d,E,w,T){if(Se.length>40){let at=f?f.currentTime:0;Se=Se.filter(en=>en.bis>at)}if(!ge||le||!(x>0))return;x*=2.8;let L=Bn(d),z=tt(h),V=w||.07,Z=Math.max(.2,E||1.2),fe=f.createGain();fe.gain.setValueAtTime(1e-4,L),fe.gain.linearRampToValueAtTime(x,L+V),fe.gain.setTargetAtTime(x*.7,L+V,.35),fe.gain.setTargetAtTime(1e-4,L+Z,.18);let se=f.createBiquadFilter();se.type="lowpass",se.Q.value=.4,se.frequency.value=Math.min(T?3200:2400,z*(T||3.2)),se.connect(fe),[[z,"sawtooth",.5],[z,"triangle",.6],[z/2,"triangle",.45]].forEach(function(at){let en=f.createOscillator(),An=f.createGain();en.type=at[1],en.frequency.value=at[0],An.gain.value=at[2],en.connect(An),An.connect(se),en.start(L),en.stop(L+Z+1.3)});let k=f.createGain();fe.connect(k),Se.push({g:k,von:L,bis:L+Z+1.4});let Pe=f.createGain();Pe.gain.value=.5,k.connect(Pe),Pe.connect(b),k.connect(H)}function Zt(h){Se.forEach(x=>{x.bis>h&&x.g.gain.setTargetAtTime(0,h,.045)}),Se=[]}let mi=c?.45:.25,Ai=[],yi=0,Ji=-9;function Zn(h,x,d){if(!(x<f.currentTime+.03)&&(Ai.push({g:h,von:x,bis:d}),Ai.length>120)){let E=f.currentTime;Ai=Ai.filter(w=>w.von>E)}}function Hn(h){Ai.forEach(function(x){x.von>h+.012&&(x.g.gain.cancelScheduledValues(h),x.g.gain.setValueAtTime(0,h))}),Ai=[],Se=Se.filter(function(x){return x.von>h+.012?(x.g.gain.cancelScheduledValues(h),x.g.gain.setValueAtTime(0,h),!1):!0})}function Rr(h){for(qt<h-.5&&(qt=h+.02);qt<h-.06;)Ct%8===0&&(Ct>>3)%4===0&&jt++,Ct++,qt+=C;for(;qt<h+mi;)(vt?C1:Je?M1:gt?x1:$e?m1:l==="t"?u1:l==="u"?f1:M?N1:o1)(qt),qt+=C}function ie(h,x,d){if(!ge||le||!(x>0))return;x*=1.3;let E=Bn(d),w=tt(h),T=f.createOscillator(),L=f.createOscillator(),z=f.createGain(),V=f.createGain();T.type="sine",T.frequency.value=w,L.type="sine",L.frequency.value=w*2,z.gain.value=.5,L.connect(z),z.connect(V),T.connect(V),V.gain.setValueAtTime(1e-4,E),V.gain.exponentialRampToValueAtTime(x,E+.005),V.gain.exponentialRampToValueAtTime(1e-4,E+1.1);let Z=f.createGain();Z.gain.value=.4,V.connect(b),V.connect(Z),Z.connect(H),T.start(E),L.start(E),T.stop(E+1.2),L.stop(E+1.2);let fe=f.createBufferSource(),se=f.createBiquadFilter(),k=f.createGain();fe.buffer=Si,se.type="lowpass",se.frequency.value=260,se.Q.value=.7,k.gain.setValueAtTime(x*1.2,E),k.gain.exponentialRampToValueAtTime(1e-4,E+.22),fe.connect(se),se.connect(k),k.connect(b),fe.start(E),Zn(V,E,E+1.2),Zn(k,E,E+.3)}function dt(h,x,d){if(!ge||le||!(x>0))return;x*=2.6;let E=Bn(d),w=tt(h),T=f.createGain(),L=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,E),T.gain.exponentialRampToValueAtTime(x,E+.01),T.gain.exponentialRampToValueAtTime(1e-4,E+.24),L.type="lowpass",L.frequency.value=1e3,L.Q.value=.5,L.connect(T),[[w,.6],[w*2,.3]].forEach(function(V){let Z=f.createOscillator(),fe=f.createGain();Z.type="sawtooth",Z.frequency.value=V[0],fe.gain.value=V[1],Z.connect(fe),fe.connect(L),Z.start(E),Z.stop(E+.3)});let z=f.createGain();z.gain.value=.6,T.connect(z),z.connect(b),T.connect(H),Zn(T,E,E+.3)}function On(h,x){if(!ge||le||!(h>0))return;let d=Bn(x),E=f.createBufferSource(),w=f.createBiquadFilter(),T=f.createGain();E.buffer=Qn,w.type="bandpass",w.frequency.value=1500,w.Q.value=.6,T.gain.setValueAtTime(h,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.045),E.connect(w),w.connect(T),T.connect(b),T.connect(H),E.start(d),Zn(T,d,d+.1)}function Fs(h,x,d){if(!ge||le)return;let E=Bn(x),w=f.createBufferSource(),T=f.createBiquadFilter(),L=f.createGain();w.buffer=us,w.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,L.gain.setValueAtTime(1e-4,E),L.gain.exponentialRampToValueAtTime(h,E+d),L.gain.exponentialRampToValueAtTime(1e-4,E+d+.08),w.connect(T),T.connect(L),L.connect(b),L.connect(H),w.start(E),w.stop(E+d+.2)}function Gi(h,x,d,E,w,T,L){(L||In)[h].forEach(function(z){Y(z[0],E,x+z[1]*d,z[2]*d*.95),T&&Y(z[0]-12,E*.55,x+z[1]*d,z[2]*d*.95,.06,4.2),w&&Ft(tt(z[0]+12)/kt,E*.5,Math.max(0,x+z[1]*d-f.currentTime),2.2,Se)})}function r1(h,x,d,E,w,T){if(!Ui){let se=document.querySelector(".lw-weg");Ui=Math.max(4e3,(se?se.offsetHeight:0)-innerHeight)}let L=Ti<0?0:x-Ti,z=Math.abs(L)*Ui,V=L>0;Ti=x,Wn=x,ue=E?5:x<G.ideen[0]?0:x<G.ring[0]?1:x<G.zuend?2:x<G.linie?3:4,x<G.loesungen-.02?ze=0:x>=G.linie&&(ze=8),x<G.ideen[0]?Ht=0:x>=G.ring[0]&&(Ht=1),Qt=ue===4?v((x-G.linie)/(ye-G.linie),0,1):0,pn=g(.84,.97,x),pi+=(T-pi)*(1-Math.exp(-h*4));let Z=Math.min(1,pi*1.6);At+=(Z-At)*(1-Math.exp(-h*(Z>At?5:.7))),wi&&w<jn&&(At=Math.max(At,.7));let fe=ue===4&&!wi?g(.93,.985,Qt):0;(Math.abs(fe-xi)>.03||fe===0!=(xi===0))&&(xi=fe,_e||b.gain.setTargetAtTime(_i(),w,.08)),M&&U1(h,w,T),l==="r"?a1(z,V,w):Rr(w)}function a1(h,x,d){if(ue===0||ue===2)De!==0&&d>cn&&qe(0),Qe=0;else if(ue===1){let w=Math.min(3,Math.floor(Ht*4));w!==Qe&&(Qe=w,qe(w),x&&(Y(Pt[w]+12,.05,0,2.8,.25),ie(Pt[w],.12)))}let E=-1;if(ue===4&&Qt<.93&&(E=Math.min(31,Math.floor(Qt/.93*32))),E!==pe){if(E>=0&&x&&d-$t>.05){$t=d;let w=E>>3;w!==re&&(re=w,qe([0,2,1,0][w]),Y([69,72,74,76][w],.06+.012*w,0,2.4,.12),ie(Yn[w],.22+.06*w)),dt(Yn[w]+(E%2?12:0),(.05+.05*Qt)*(E%4===0?1.3:1)),E%4===2&&ie(Yn[w],.08+.12*Qt),E===26&&Fs(.05,0,1.2)}pe=E}if(ue!==4&&(re=-1),(ue===3||ue===5)&&d>cn){oi+=h;let w=ue===3?115:95*(1+1.5*pn);if(oi>=w&&(oi=0,d-$t>.07)){$t=d;let T=Sn%16,L=1-.65*pn;ue===5&&T===0&&Sn>0&&(Kn=(Kn+1)%4,qe(Kn),ie(Pt[Kn],.2*L),pn<.3&&d-Un>1.7&&(Un=d,Gi(Kn,d+.02,.36,.06,!1))),dt(Pt[De]+[0,12,7,12][T%4],ue===3?.03+.03*pi:(.035+.045*pi)*L),Sn++}}else oi=0}function o1(h){let x=Ct%8,d=(Ct>>3)%4;x===0&&d===0&&jt++;let E=ue===0||ue===2||ue===4&&Qt>.55,w=E?0:d,T=Pt[w],L=At,z=1-.7*pn;if(x===0&&w!==De&&qe(w,h),ue===0)x===0&&ie(38,.04,h);else if(ue===1)x===0&&(ie(T,.07+.1*L,h),Y(T+12,.023+.016*Ht,h,C*7,.3)),L>.12&&dt(T+(x%2?12:0),.02+.035*L,h);else if(ue===2){let V=g(G.ring[0],G.zuend,Wn);x%2===0&&ie(x%4?45:38,.06+.2*V,h),dt(38+(x%2?12:0),.03+.05*V,h),x===0&&Y(57,.04+.03*V,h,C*7,.2)}else if(ue===3)x===0?ie(T,.16+.1*L,h):x===4&&ie(T,.07+.06*L,h),dt(T+(x%2?12:0),.03+.04*L,h),x===0&&ze>=[1,3,5,7][d]&&Gi(d,h,C*2,.05+.03*L+.004*ze,ze>=7);else if(ue===4){let V=Qt;if(xi<.5){x===0||x===4||V>.5&&(x===3||x===6)?ie(T,(x===0?.2:.12)+.14*V,h):V>.72&&ie(38,.05+.5*(V-.72),h),V>.84&&ie(38,.04+.45*(V-.72),h+C/2),dt(T+(x%2?12:0),.045+.05*V,h),V>.3&&(On(.012+.035*V,h),On(.008+.025*V,h+C/2));let Z=Math.min(3,Math.floor(V*4));if(Z!==re||x===0&&h-Fe>C*3.5){let fe=Z!==re;re=Z,Fe=h,Y([69,72,74,76][Z],.06+.04*V,h,C*(fe&&x?5:7.5),.1),Z===3&&(Y(64,.05,h,C*7.5,.12),Y(57,.05,h,C*7.5,.12))}}}else{let V=(.25+.75*L)*z,Z=[.4,0,0,.16,.28,0,.2,0][x],fe=jt===1&&Ve,se=Math.abs(h-Ji)>.05;Z&&se&&(pn<.6||x===0)&&ie(T,Z*V,h),fe&&x===0&&ie(T-12,.19*V,h),pn<.6&&se&&dt(T+(x%2?12:0),(.03+.05*L)*z,h),x===0&&(jt%2===1&&pn<.5?Gi(d,h,C*2,(.05+.05*L)*z,!0,fe):Y(T+24,(.035+.02*L)*z,h,C*7.5,.25)),jt%2===0&&(x===2||x===5)&&pn<.6&&Ft(Ie[4+Ct*3%6],.03*V,Math.max(0,h-f.currentTime),2)}ue!==4&&(re=-1),Ct++}let sa=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Il=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],l1=[69,67,74,76],c1=[[66,67,71,74],[69,72,74,76]],eu=[0,7,12,0,7,12,0,7],vd=[1.4,.8,.85,1.25,.8,.85,1.25,.8],tu=0;function xd(h){let x=Math.max(h,qt);for(;x-C>h+.01;)x-=C;if(x-Ue>C*.9){Ue=x;let d=Pt[De]||Pt[0];ie(d>46?d-12:d,.14,x),dt(d+12,.07,x)}}function gs(h,x){let d=f.createBufferSource(),E=f.createBiquadFilter(),w=f.createGain();d.buffer=Ei(1.3,1.8),E.type="highpass",E.frequency.value=3200,E.Q.value=.5,w.gain.setValueAtTime(1e-4,h),w.gain.exponentialRampToValueAtTime(x,h+.03),w.gain.exponentialRampToValueAtTime(1e-4,h+1.25),d.connect(E),E.connect(w),w.connect(b),w.connect(H),d.start(h)}function u1(h){let x=Ct%8,d=(Ct>>3)%4;x===0&&d===0&&jt++,kt!==1&&ue!==5&&x===0&&(kt=1,De=-1);let E=ue===0||ue===2?0:ue===4&&Qt>.55?1:d,w=Pt[E],T=At,L=1-.7*pn;if(x===0&&E!==De&&qe(E,h),ue===0)x===0&&ie(41,.04,h);else if(ue===1)x===0&&(ie(w,.07+.1*T,h),Y(w+12,.023+.016*Ht,h,C*7,.3),Y(w+19,.011+.01*Ht,h,C*7,.4)),T>.12&&dt(w+(x%2?12:0),.02+.035*T,h);else if(ue===2){let z=g(G.ring[0],G.zuend,Wn);x%2===0&&ie(x%4?36:41,.06+.2*z,h),dt(41+(x%2?12:0),.03+.05*z,h),x===0&&Y(60,.04+.03*z,h,C*7,.2)}else if(ue===3)x===0?ie(w,.16+.1*T,h):x===4&&ie(w,.07+.06*T,h),dt(w+[0,12,7,12][x%4],.03+.04*T,h),x===0&&ze>=[1,3,5,7][d]&&Gi(d,h,C*2,.05+.03*T+.004*ze,ze>=7,!1,sa);else if(ue===4){let z=Qt;x===0||x===4||z>.5&&(x===3||x===6)?ie(w,(x===0?.2:.12)+.14*z,h):z>.72&&ie(36,.05+.5*(z-.72),h),z>.84&&ie(36,.04+.45*(z-.72),h+C/2),dt(w+(x%2?12:0),.045+.05*z,h),z>.3&&(On(.012+.035*z,h),On(.008+.025*z,h+C/2));let V=Math.min(3,Math.floor(z*4));if(V!==re||x===0&&h-Fe>C*3.5){let Z=V!==re;re=V,Fe=h,Y([67,72,74,76][V],.06+.04*z,h,C*(Z&&x?5:7.5),.1),V===3&&(Y(72,.042,h,C*7.5,.12),Y(67,.042,h,C*7.5,.12),Y(60,.036,h,C*7.5,.12))}}else{let z=(.25+.75*T)*L,V=[.42,0,0,.14,.28,0,.2,.1][x],Z=jt===1&&Ve,fe=jt%2===1;V&&(pn<.6||x===0)&&ie(w,V*z,h),Z&&x===0&&ie(w-12,.19*z,h),pn<.6&&dt(w+[0,12,7,12][x%4],(.03+.05*T)*L,h),x===0&&(pn<.5?(Y(w+12,(.026+.02*T)*L,h,C*7.5,.2,4.5),Gi(d,h,C*2,(.05+.05*T)*L,fe||Z,!fe||Z,fe?sa:Il)):Y(w+24,(.035+.02*T)*L,h,C*7.5,.25))}ue!==4&&(re=-1),Ct++}function h1(h,x,d){let E=C*2;if(h==="ring")Y(48,.05,0,3.2,.3),Y(55,.04,0,3.2,.3),ie(48,.22);else if(h==="muendung")ze=Math.max(ze,Math.min(8,x+1)),xd(d);else if(h==="zuenden2")kt=1,Hn(d),ze=0,ue=3,Ct=0,qt=d+.03,ie(29,.28),Gi(0,d+.04,E,.08,!0,!1,sa);else if(h==="bruch"){let w=d+2*E;kt=1,Hn(d),Zt(d),ue=5,Ct=0,jt=0,Ve=!0,qt=w,At=Math.max(At,.8),jn=w+8*E,re=-1,xi=0,_e||b.gain.setTargetAtTime(_i(),d,.015),qe(0,d),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>Y(T[0],T[1],d+.015,E*2.3,.045,T[2])),ie(41,.3,d+.015),ie(41,.15,d+E),dt(41,.07,d+E),ie(48,.2,d+1.5*E),dt(48,.08,d+1.5*E),ie(48,.25,d+1.75*E),dt(53,.09,d+1.75*E),Fs(.035,d+.9*E,1.05*E)}else if(h==="werk"){let w=d+2*E;Hn(d),Zt(d),kt=x?Math.pow(2,2/12):1,Ct=0,jt=0,Ve=!0,qt=w,At=Math.max(At,.7),jn=w+8*E,qe(0,d),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>Y(T[0],T[1],d+.012,E*2.2,.04,T[2])),ie(41,.4,d+.012),ie(29,.2,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>Ft(tt(T[0])/kt,T[1],.015,4.5)),gs(d,.06),ie(36,.14,d+E),ie(36,.19,d+1.5*E),dt(48,.07,d+1.5*E),ie(36,.25,d+1.75*E),dt(48,.09,d+1.75*E),Fs(.03,d+.9*E,1.05*E)}}function f1(h){let x=Ct%8,d=(Ct>>3)%4;x===0&&d===0&&jt++;let E=ue===0||ue===2||ue===4&&Qt>.55,w=E?0:d,T=Pt[w],L=At,z=1-.7*pn,V=x===0||x===3||x===6;if(x===0&&w!==De&&qe(w,h),ue===0)x===0&&ie(38,.04,h);else if(ue===1)x===0&&(ie(T,.07+.1*L,h),Y(T+12,.022+.015*Ht,h,C*7,.3),Y(T+19,.013+.012*Ht,h,C*7,.4)),L>.12&&aa(T,.018+.03*L,h,x);else if(ue===2){let Z=g(G.ring[0],G.zuend,Wn);V&&ie(38,.06+.2*Z,h),aa(38,.03+.045*Z,h,x),x===0&&(Y(57,.04+.03*Z,h,C*7,.2),Y(50,.03+.02*Z,h,C*7,.2))}else if(ue===3){if(x===0?ie(T,.16+.1*L,h):V&&ie(T,.06+.06*L,h),aa(T,.028+.038*L,h,x,ze>=5),x===0&&ze>=[1,3,5,7][d]){let Z=l1[d];Y(Z,.045+.03*L+.004*ze,h,C*7.5,.2,4),Y(Z-12,.03+.015*L,h,C*7.5,.25,4),ze>=7&&Ft(tt(Z+12)/kt,.03,Math.max(0,h-f.currentTime),2.6,Se)}}else if(ue===4){let Z=Qt;V?ie(T,(x===0?.2:.11)+.14*Z,h):Z>.72&&ie(38,.05+.5*(Z-.72),h),Z>.84&&ie(38,.04+.45*(Z-.72),h+C/2),aa(T,.04+.045*Z,h,x,Z>.4),Z>.3&&(On(.012+.035*Z,h),On(.008+.025*Z,h+C/2));let fe=Math.min(3,Math.floor(Z*4));if(fe!==re||x===0&&h-Fe>C*3.5){let se=fe!==re;re=fe,Fe=h,Y([69,71,74,76][fe],.06+.04*Z,h,C*(se&&x?5:7.5),.1),fe===3&&(Y(69,.05,h,C*7.5,.12),Y(62,.05,h,C*7.5,.12))}}else{let Z=(.25+.75*L)*z,fe=[.44,0,0,.24,0,0,.3,0][x],se=jt===1&&Ve,k=se||tu>0;if(fe&&(pn<.6||x===0)&&ie(T,fe*Z,h),x===0&&(se||L>.5)&&ie(T-12,.17*Z,h),pn<.6&&(aa(T,(.03+.045*L)*z,h,x,k||L>.35),L>.3&&x%2&&On(.008+.02*L,h)),x===0){let Pe=c1[(jt+1)%2][d],at=(.05+.045*L)*z;pn<.5?(Y(Pe,at,h,C*7.6,.16,4),Y(Pe-12,at*.6,h,C*7.6,.2,4.2),Y(T+12,at*.5,h,C*7.6,.25,4.5),(k||jt%2===0)&&Ft(tt(Pe+12)/kt,at*.5,Math.max(0,h-f.currentTime),3,Se)):Y(T+24,(.035+.02*L)*z,h,C*7.5,.25)}}ue!==4&&(re=-1),Ct++}function d1(h,x,d){let E=C*2;if(h==="ring")Y(45,.05,0,3.2,.3),Y(52,.04,0,3.2,.3),ie(45,.22);else if(h==="muendung")ze=Math.max(ze,Math.min(8,x+1)),xd(d);else if(h==="zuenden2")Hn(d),ze=0,ue=3,Ct=0,qt=d+.03,tu=0,ie(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(w=>Y(w[0],w[1],d+.04,E*3.4,.08,4));else if(h==="bruch"){let w=d+2*E;Hn(d),Zt(d),ue=5,Ct=0,jt=0,Ve=!0,tu=0,qt=w,At=Math.max(At,.8),jn=w+8*E,re=-1,xi=0,_e||b.gain.setTargetAtTime(_i(),d,.015),qe(0,d),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>Y(T[0],T[1],d+.015,E*2.3,.045,T[2])),ie(38,.3,d+.015),dt(50,.06,d+E),dt(57,.075,d+1.5*E),dt(62,.09,d+1.75*E),On(.03,d+1.5*E),On(.04,d+1.75*E),Fs(.035,d+.9*E,1.05*E)}else if(h==="werk"){let w=d+2*E;Hn(d),Zt(d),Ct=0,jt=0,Ve=!0,tu=x?1:0,qt=w,At=Math.max(At,.7),jn=w+8*E,qe(0,d),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>Y(T[0],T[1],d+.012,E*2.6,.03,T[2])),ie(38,.42,d+.012),ie(26,.24,d+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>Ft(tt(T[0])/kt,T[1],.015,5)),gs(d,.055),On(.025,d+1.5*E),On(.035,d+1.75*E),Fs(.03,d+.8*E,1.15*E)}}let ei=$e?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;ei&&!ei.episch&&(ei.episch=ei.sanft);let _d=G.werk1[0]+.68*(G.werk1[1]-G.werk1[0]),yd=G.werk2[0]+.68*(G.werk2[1]-G.werk2[0]),Cn=0,Wi=h=>h>46?h-12:h,p1=h=>h.map(x=>[x[0]-12,x[1],x[2]]);function Md(){let h=Wn;if(h<G.werk1[0]-.01?Cn=0:h>G.werk2[1]+.012?Cn=2:h>G.werk1[1]+.012?Cn=h<G.werk2[0]-.01?1:Math.max(1,Cn):Cn=Math.min(1,Cn),ue<2)return{m:ue,e:0};if(ue<4)return{m:2,e:0};if(ue===4)return{m:3,e:Qt,halt:Qt>.86};if(Cn===0){let x=v((h-ye)/(_d-ye),0,1);return{m:4,e:.4+.6*x,halt:x>.9}}if(Cn===1){let x=v((h-G.werk1[2])/(yd-G.werk1[2]),0,1);return x>.08?{m:4,e:.4+.56*x,halt:x>.82}:{m:5,e:0}}return{m:5,e:0}}function hs(h,x,d,E){if(Se.length>60){let se=f?f.currentTime:0;Se=Se.filter(k=>k.bis>se)}if(!ge||le||!(x>0))return;x*=2.2;let w=Bn(d),T=tt(h),L=Math.max(.3,E||1.2),z=f.createGain(),V=f.createBiquadFilter();z.gain.setValueAtTime(1e-4,w),z.gain.linearRampToValueAtTime(x,w+.014),z.gain.setTargetAtTime(x*.28,w+.014,.32),z.gain.setTargetAtTime(1e-4,w+L,.22),V.type="lowpass",V.Q.value=.3,V.frequency.value=Math.min(1900,T*3.6),V.connect(z),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(se){let k=f.createOscillator(),Pe=f.createGain();k.type=se[1],k.frequency.value=se[0],Pe.gain.value=se[2],k.connect(Pe),Pe.connect(V),k.start(w),k.stop(w+L+1.4)});let Z=f.createGain();z.connect(Z),Se.push({g:Z,von:w,bis:w+L+1.4});let fe=f.createGain();fe.gain.value=.55,Z.connect(fe),fe.connect(b),Z.connect(H)}function vs(h,x,d,E,w,T,L){let z=C*2;h.forEach(function(V){let Z=x+V[1]*z,fe=V[2]*z*.95;E===1?hs(V[0],d,Z,fe+.4):Y(V[0],d,Z,fe,.07,L),w&&Y(V[0]-12,d*w,Z,fe,.06,4.2),T&&Ft(tt(V[0]+12)/kt,d*T,Math.max(0,Z-f.currentTime),2.2,Se)})}function m1(h){let x=Ct%8,d=(Ct>>3)%8,E=d%4;x===0&&d===0&&jt++;let w=Md(),T=At,L=1-.7*pn,z=l==="v",V=ue===5?ei.hub:1;kt!==V&&x===0&&(kt=V,De=-1);let Z=w.m<2?0:w.halt?ei.dom:(w.m===4||w.m===3&&w.e>.6?ei.epischF:ei.sanftF)[E],fe=Pt[Z],se=Wi(fe);if(x===0&&Z!==De&&qe(Z,h),x===0){let k=w.m<2?1:w.m===2?.85:w.m===3?.9+.25*w.e:w.m===4?.6+.55*w.e:.42;Math.abs(k-hn)>.04&&(hn=k,fs(w.m===5?.5:1.1))}if(w.m===0)x===0&&ie(se,.04,h);else if(w.m===1)x===0&&(ie(se,.06+.08*T,h),Y(fe+12,.02+.014*Ht,h,C*7,.3),Y(fe+19,.01+.01*Ht,h,C*7,.4));else if(w.m===2||w.m===5){let k=w.m===2&&ue===3,Pe=w.m===5?.5*L:ue===2?1.1:.74+.035*ze,at=(.5+.5*T)*Pe;x===0&&(Y(fe+12,.022*at,h,C*7.6,.3,3.6),k&&ie(se,(.05+.07*T)*Pe,h),z?vs(ei.sanft[d],h,(.044+.03*T)*Pe,0,0,k&&ze>=4?.4:0,3.2):vs(ei.sanft[d],h,(.052+.03*T)*Pe,1,0,0)),z?(T>.1||k)&&dt(fe+[0,7,12,7,12,7,12,7][x],(.012+.028*T)*Pe,h):(x%2===0&&ei.tasten[Z].forEach(en=>hs(en,(.014+.012*T)*Pe*(x===0?1.2:.85),h,C*1.8)),k&&ze>=4&&T>.1&&dt(fe+(x%2?12:0),(.008+.02*T)*Pe,h))}else if(w.m===3){let k=w.e,Pe=(.5+.5*T)*(1.15+.5*k),at=1-g(.15,.55,k);x===0||x===4||k>.6&&(x===3||x===6)?ie(se,((x===0?.1:.06)+.16*k)*Pe,h):w.halt&&ie(se,(.05+.5*(k-.72))*Pe,h),k>.93&&ie(se,(.04+.45*(k-.72))*Pe,h+C/2),dt(fe+(x%2?12:0),(.028+.06*k)*Pe,h),k>.5&&(On((.008+.03*k)*Pe,h),k>.8&&On((.006+.02*k)*Pe,h+C/2)),!z&&x%2===0&&!w.halt&&ei.tasten[Z].forEach(en=>hs(en,.02*Pe*(x===0?1.2:.85),h,C*1.8)),x===0&&(Y(fe+12,(.03+.03*k)*Pe,h,C*7.6,.25,4),w.halt?ei.halt.forEach((en,An)=>Y(en,(.045+.04*k)*Pe*(An===2?1:.8),h,C*7.6,.1)):z?(at>.05&&vs(ei.sanft[d],h,(.04+.025*T)*at,0,0,0,3.2),k>.6?vs(ei.episch[E],h,(.03+.05*k)*Pe,0,.5,0):k>.3?vs(p1(ei.episch[E%2]),h,(.036+.04*k)*Pe,0,0,0,4):E%2===0&&vs([[50,0,1],[55,1,3]],h,(.034+.03*k)*Pe,0,0,0,4)):(vs(ei.sanft[d],h,.056*Pe,1,0,0),k>.45?vs(ei.sanft[d],h,(.02+.05*k)*Pe,0,k>.7?.5:0,0):k>.12&&vs([[ei.sanft[d][0][0]-12,0,2]],h,(.03+.03*k)*Pe,0,0,0,4)))}else{let k=w.e,Pe=jt===1&&Ve,at=(.3+.7*T)*(.6+k),en=[1,0,0,k>.45?.45:0,.6,0,k>.45?.5:0,k>.7?.3:0][x];w.halt?(ie(se,(x===0?.2:.06+.3*(k-.5))*at,h),k>.93&&ie(se,(.05+.3*(k-.5))*at,h+C/2)):en&&ie(se,.34*en*at,h),x===0&&(Pe||k>.7)&&se-12>=28&&ie(se-12,.16*at,h),dt(fe+(x%2?12:0),(.03+.05*k)*at,h),k>.55&&dt(fe+12+[0,7,12,7][x%4],(.018+.03*k)*at,h),k>.8&&dt(fe+(x%2?0:12),(.02+.03*k)*at,h+C/2),k>.6&&(x%2&&On((.01+.03*k)*at,h),k>.85&&On((.008+.02*k)*at,h+C/2)),!z&&x%2===0&&ei.tasten[Z].forEach(An=>hs(An,.02*at,h,C*1.8)),x===0&&(Y(fe+12,(.026+.02*k)*at,h,C*7.6,.2,4.5),w.halt?ei.halt.forEach((An,ns)=>{Y(An,(.045+.035*k)*at,h,C*7.6,.1),ns===2&&Y(An+12,(.03+.03*k)*at,h,C*7.6,.1)}):vs(ei.episch[d],h,(.05+.05*k)*at,0,Pe||k>.5?.55:0,Pe||k>.66?.5:0))}Ct++}function g1(h,x,d){let E=C*2,w=ei.klang,T=Wi(Pt[0]);h==="ring"?(Hn(d),Zt(d),Ct=0,jt=0,qt=d+.03,qe(0,d),ei.tasten&&w.slice(0,6).forEach((L,z)=>hs(L,.034,d+.03+z*.09,3)),w.slice(0,6).forEach((L,z)=>Y(L,(.06-.004*z)*(ei.tasten?.6:1),d+.02+z*.06,E*4.5,.35,3.8)),ie(T,.28,d+.02)):h==="muendung"?(ze=Math.max(ze,Math.min(8,x+1)),xd(d)):h==="zuenden2"?(kt=1,Hn(d),Zt(d),ze=0,ue=3,Ct=0,jt=0,qt=d+.03,qe(0,d),ie(T,.24,d+.02),Y(w[0],.042,d+.02,E*4,.12,4),Y(w[1],.03,d+.02,E*4,.12,4)):h==="bruch"?(Hn(d),Zt(d),kt=ei.hub,ue=5,Cn=0,Ct=0,jt=0,Ve=!0,qt=d+.02,At=Math.max(At,.8),jn=d+8*E,re=-1,xi=0,_e||b.gain.setTargetAtTime(_i(),d,.015),qe(0,d),[[w[0],.034,5.5],[w[1],.024,5],[w[2],.032,5],[w[3],.026,4.5],[w[4],.024,4]].forEach(L=>Y(L[0],L[1],d+.015,E*3.2,.045,L[2])),T-12>=28&&ie(T-12,.2,d+.015),gs(d,.04)):h==="werk"&&(Hn(d),Zt(d),Cn=x+1,Ct=0,jt=0,Ve=!1,qt=d+4*E,jn=0,hn=.42,fs(.45),qe(0,d),w.forEach((L,z)=>Y(L,[.042,.03,.042,.034,.034,.04,.034,.03,.034][z],d+.012,E*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][z])),ie(T,.46,d+.012),T-12>=28&&ie(T-12,.26,d+.012),ei.glocken.forEach((L,z)=>Ft(tt(L)/kt,[.09,.075,.065,.05][z],.015,5)),gs(d,.065))}let Vn=!gt&&!Je?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:sa.concat(Il)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},bd=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],ra=-99;function Sd(h,x,d,E,w){let T=Vn.tasten[h],L=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][x],z=d*(x===0?1.25:x===4?1.1:.8);hs(L,z,E,C*2.4),w>0&&hs(L+12,z*w*.7,E,C*2)}function o0(h,x,d,E,w){let T=bd[x%4][d];if(T<0||!(E>0))return;let L=Vn.tasten[h],z=[L[0]+24,L[1]+24,L[2]+24,L[0]+36,L[1]+36][T];Ft(tt(z)/kt,E,Math.max(0,w-f.currentTime),2.6,Se),hs(z-12,E*(d%4===0?.55:.4),w,C*3)}function v1(h,x){let d=Math.max(x,qt);for(;d-C>x+.01;)d-=C;if(d<Ue+C*.9&&(d=Ue+C),d>x+C*6)return;Ue=d;let E=Vn.lsg[Math.max(0,Math.min(7,h))],w=Math.max(0,d-f.currentTime);hs(E,.09,d,1.7),hs(E-12,.04,d,1.5),Ft(tt(E+12)/kt,.075,w,3.2),Ft(tt(E+19)/kt,.028,w+C,2.4),h>=7&&Ft(tt(E+24)/kt,.03,w+2*C,3.2),ie(Wi(Pt[De]||Pt[0]),.06,d)}function x1(h){let x=Ct%8,d=(Ct>>3)%8,E=d%4;x===0&&d===0&&jt++;let w=Md(),T=At,L=1-.7*pn,z=ue===5?Vn.hub:1;kt!==z&&x===0&&(kt=z,De=-1);let V=w.m===3&&w.e>.55,Z=w.m<2?0:w.halt||V?Vn.dom:Vn.folge[E],fe=Pt[Z],se=Wi(fe);if(x===0&&Z!==De&&qe(Z,h),x===0){let k=w.m<2?.5:w.m===2?.3:w.m===3?.3+.25*w.e:w.m===4?.32+.28*w.e:.1;Math.abs(k-hn)>.03&&(hn=k,fs(w.m===5?.5:1.1))}if(w.m===0)x===0&&ie(se,.04,h);else if(w.m===1)x===0&&(ie(se,.05+.07*T,h),Y(fe+12,.018+.012*Ht,h,C*7,.3,3.4)),x%2===0&&Ht>.3&&hs(Vn.tasten[0][(x>>1)%3],.01+.014*Ht,h,C*2.4);else if(w.m===2){let k=ue===3,Pe=k?.82+.04*ze:.9,at=(.6+.4*T)*Pe;Sd(Z,x,(.02+.012*T)*Pe,h,0),x===0&&(Y(fe+12,.02*at,h,C*7.6,.3,3.4),k&&ie(se,(.05+.06*T)*Pe,h),vs(Vn.mel[d],h,(.056+.028*T)*Pe,Vn.wie,Vn.wie?k&&ze>=4?.35:0:k&&ze>=6?.4:0,Vn.wie||k&&ze>=3?.4:.22,3.2)),k&&ze>=2&&dt(fe+(x%2?12:0),(.006+.004*ze+.016*T)*Pe,h),k&&ze>=5&&x===4&&ie(se,.045*Pe,h)}else if(w.m===3){let k=w.e,Pe=(.55+.45*T)*(1.15+.75*k)*(Vn.wie?1.35:1);if(x===0||x===4||k>.5&&(x===3||x===6)?ie(se,((x===0?.12:.07)+.16*k)*Pe,h):k>.72&&ie(se,(.04+.5*(k-.72))*Pe,h),k>.86&&ie(se,(.04+.45*(k-.72))*Pe,h+C/2),dt(fe+(x%2?12:0),(.03+.06*k)*Pe,h),k>.4&&dt(fe+12+[0,7,12,7][x%4],(.012+.035*k)*Pe,h),k>.82&&dt(fe+(x%2?0:12),(.02+.03*k)*Pe,h+C/2),k>.3&&(On((.01+.03*k)*Pe,h),k>.6&&On((.006+.022*k)*Pe,h+C/2)),Sd(Z,x,(.022+.014*k)*Pe,h,k>.3?k:0),!V)x===0&&(Y(fe+12,(.03+.03*k)*Pe,h,C*7.6,.25,3.8),vs(Vn.mel[d],h,(.06+.04*k)*Pe,Vn.wie,Vn.wie?0:.3+.5*k,.4,3.4),Vn.wie&&k>.15&&vs(Vn.mel[d],h,(.02+.07*k)*Pe,0,k>.35?.5:0,0,3.4));else{let at=Math.min(3,Math.floor((k-.55)/.45*4));if(at!==re||x===0&&h-Fe>C*3.5){let en=at!==re,An=C*(en&&x?5:7.5),ns=Vn.steig[at];re=at,Fe=h,Y(ns,(.065+.045*k)*Pe,h,An,.1),Y(ns-12,(.04+.03*k)*Pe,h,An,.1,4.2),en&&Ft(tt(ns+12)/kt,.04,Math.max(0,h-f.currentTime),2.4,Se),at>=2&&Y(Vn.halt[0]-12,.04*Pe,h,An,.12,4),at===3&&Vn.halt.forEach(k1=>Y(k1,.044*Pe,h,An,.12))}}}else if(w.m===4){let k=w.e,Pe=jt===1&&Ve,at=(.3+.7*T)*(.75+1.25*k),en=[1,0,0,k>.45?.45:0,.6,0,k>.45?.5:0,k>.7?.3:0][x];w.halt?(ie(se,(x===0?.2:.06+.3*(k-.5))*at,h),k>.93&&ie(se,(.05+.3*(k-.5))*at,h+C/2)):en&&ie(se,.34*en*at,h),x===0&&(Pe||k>.7)&&se-12>=28&&ie(se-12,.16*at,h),dt(fe+(x%2?12:0),(.03+.05*k)*at,h),k>.55&&dt(fe+12+[0,7,12,7][x%4],(.018+.03*k)*at,h),k>.8&&dt(fe+(x%2?0:12),(.02+.03*k)*at,h+C/2),k>.6&&(x%2&&On((.01+.03*k)*at,h),k>.85&&On((.008+.02*k)*at,h+C/2)),w.halt||Sd(Z,x,.026*at,h,.7),x===0&&(Y(fe+12,(.02+.014*k)*at,h,C*7.6,.2,3.6),w.halt?Vn.halt.forEach((An,ns)=>{Y(An,(.045+.035*k)*at,h,C*7.6,.1),ns===2&&Y(An+12,(.03+.03*k)*at,h,C*7.6,.1)}):vs(Vn.mel[d],h,(.052+.05*k)*at,0,Pe||k>.5?.55:.25,Pe||k>.66?.5:.28))}else{let k=g(0,8*C,h-ra),Pe=(.62+.38*T)*L*(.4+.6*k);o0(Z,d,x,.085*Pe,h),x===0&&(Y(fe+12,.019*Pe,h,C*7.6,.4,3.2),hs(Vn.tasten[Z][0],.032*Pe,h,C*6),hs(Vn.tasten[Z][2],.022*Pe,h,C*6))}V||(re=-1),Ct++}function _1(h,x,d){let E=C*2,w=Vn.klang,T=Wi(Pt[0]);h==="ring"?(Hn(d),Zt(d),Ct=0,jt=0,qt=d+2*E,qe(0,d),w.slice(1,8).forEach((L,z)=>hs(L,(Vn.wie?.05:.04)+.003*z,d+.03+z*.085,3.2)),Ft(tt(w[8])/kt,.055,.03+7*.085,3.4),w.slice(0,5).forEach((L,z)=>Y(L,.034-.003*z,d+.02+z*.06,E*4,.35,3.6)),ie(T,.26,d+.02)):h==="muendung"?(ze=Math.max(ze,Math.min(8,x+1)),v1(x,d)):h==="zuenden2"?(kt=1,Hn(d),Zt(d),ze=0,ue=3,Ct=0,jt=0,qt=d+.03,qe(0,d),ie(T,.22,d+.02),Y(w[0],.036,d+.02,E*4,.12,3.8),Y(w[1],.026,d+.02,E*4,.12,3.8)):h==="bruch"?(Hn(d),Zt(d),kt=Vn.hub,ue=5,Cn=0,Ct=0,jt=0,Ve=!0,qt=d+.02,At=Math.max(At,.8),jn=d+8*E,re=-1,xi=0,_e||b.gain.setTargetAtTime(_i(),d,.015),qe(0,d),[[w[0],.034,5],[w[1],.024,4.6],[w[2],.032,4.6],[w[3],.026,4.2],[w[4],.024,4]].forEach(L=>Y(L[0],L[1],d+.015,E*3.2,.045,L[2])),T-12>=28&&ie(T-12,.2,d+.015),gs(d,.04)):h==="werk"&&(Hn(d),Zt(d),Cn=x+1,Ct=0,jt=0,Ve=!1,qt=d+2*E,jn=0,ra=d,hn=.1,fs(.45),qe(0,d),w.forEach((L,z)=>Y(L,[.04,.028,.04,.034,.034,.04,.034,.03,.034][z],d+.012,E*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][z])),ie(T,.46,d+.012),T-12>=28&&ie(T-12,.26,d+.012),Vn.glocken.forEach((L,z)=>Ft(tt(L)/kt,[.09,.075,.065,.05][z],.015,5)),gs(d,.065))}let l0=Math.pow(2,2/12);function y1(h,x){let d=Math.max(x,qt);for(;d-C>x+.01;)d-=C;if(d<Ue+C*.9&&(d=Ue+C),d>x+C*6)return;Ue=d;let E=Vn.lsg[Math.max(0,Math.min(7,h))],w=Math.max(0,d-f.currentTime);Y(E,.062,d,.9,.025,5),Y(E-12,.03,d,.8,.03,4.4),Ft(tt(E+12)/kt,.07,w,2.8),h>=7&&Ft(tt(E+19)/kt,.03,w+C,2.6),ie(Wi(Pt[De]||Pt[0]),.09,d)}function M1(h){let x=Ct%8,d=(Ct>>3)%8,E=d%4;x===0&&d===0&&jt++;let w=Md(),T=At,L=1-.7*pn,z=ue===5&&Cn>=2?l0:1;kt!==z&&x===0&&(kt=z,De=-1);let V=ue===4&&Qt>.55,Z=ue===5&&w.m===4&&w.halt,fe=ue===0||ue===2?0:V||Z?1:E,se=Pt[fe];if(x===0&&fe!==De&&qe(fe,h),x===0){let k=ue<4?.45:ue===4?.4+.22*Qt:w.m===4?.34+(wt?.32:.22)*w.e:.12;Math.abs(k-hn)>.03&&(hn=k,fs(w.m===5?.5:1.1))}if(ue===0)x===0&&ie(41,.04,h);else if(ue===1)x===0&&(ie(se,.07+.1*T,h),Y(se+12,.023+.016*Ht,h,C*7,.3),Y(se+19,.011+.01*Ht,h,C*7,.4)),T>.12&&dt(se+(x%2?12:0),.02+.035*T,h);else if(ue===2){let k=g(G.ring[0],G.zuend,Wn);x%2===0&&ie(x%4?36:41,.06+.2*k,h),dt(41+(x%2?12:0),.03+.05*k,h),x===0&&Y(60,.04+.03*k,h,C*7,.2)}else if(ue===3){let k=.86+.035*ze;x===0?ie(se,(.14+.1*T)*k,h):x===4&&ie(se,(.06+.06*T)*k,h),dt(se+[0,12,7,12][x%4],(.028+.04*T)*k,h),x===0&&(Y(se+12,.02*k,h,C*7.5,.25,3.6),Gi(E,h,C*2,(.056+.03*T)*k,d===0||ze>=3,wt&&ze>=6,sa))}else if(ue===4){let k=Qt,Pe=wt?1.08+.32*k:1;x===0||x===4||k>.5&&(x===3||x===6)?ie(se,((x===0?.2:.12)+.14*k)*Pe,h):k>.72&&ie(36,(.05+.5*(k-.72))*Pe,h),k>.84&&ie(36,(.04+.45*(k-.72))*Pe,h+C/2),dt(se+(x%2?12:0),(.045+.05*k)*Pe,h),k>.3&&(On(.012+.035*k,h),On(.008+.025*k,h+C/2)),wt&&k>.4&&dt(se+12+[0,7,12,7][x%4],(.018+.04*k)*Pe,h+C/2);let at=Math.min(3,Math.floor(k*4));if(at!==re||x===0&&h-Fe>C*3.5){let en=at!==re,An=C*(en&&x?5:7.5),ns=[67,72,74,76][at];re=at,Fe=h,Y(ns,(.06+.04*k)*Pe,h,An,.1),wt&&(Y(ns-12,(.04+.03*k)*Pe,h,An,.1,4.4),at>=1&&Y(48,.04*Pe,h,An,.12,4.6),en&&ie(36,.3*Pe,h)),at===3&&(Y(72,.042*Pe,h,An,.12),Y(67,.042*Pe,h,An,.12),Y(60,.036*Pe,h,An,.12),wt&&Y(79,.03*Pe,h,An,.12))}}else if(w.m===4){let k=w.e,Pe=jt===1&&Ve&&d<4,at=d<4,en=(.3+.7*T)*L*(wt?.82+.78*k:.72+.62*k),An=[.42,0,0,k>.5?.22:.14,.28,0,.2,k>.7?.24:.1][x];Z?(ie(36,(x===0?.22:.06+.34*(k-.5))*en,h),(k>.93||wt)&&ie(36,(.04+.3*(k-.5))*en,h+C/2)):An&&ie(se,An*1.1*en,h),x===0&&!Z&&(Pe||k>.7||wt)&&ie(se-12,.17*en,h),dt(se+[0,12,7,12][x%4],(.03+.05*k)*en,h),k>(wt?.5:.62)&&dt(se+12+[0,7,12,7][x%4],(.016+.03*k)*en,h+C/2),k>.6&&(x%2&&On((.01+.03*k)*en,h),k>.85&&On((.008+.02*k)*en,h+C/2)),x===0&&(Y(se+12,(.026+.02*k)*en,h,C*7.5,.2,4.5),wt&&Y(se+19,(.014+.014*k)*en,h,C*7.5,.25,4.2),Z?([60,64,67].forEach(ns=>Y(ns,(.045+.035*k)*en,h,C*7.5,.1)),Y(76,(.03+.03*k)*en,h,C*7.5,.1),wt&&Y(79,(.024+.02*k)*en,h,C*7.5,.1)):Gi(E,h,C*2,(.05+.042*k)*en,at||Pe,!at||Pe||wt&&k>.5,at?sa:Il))}else{let k=g(0,8*C,h-ra),Pe=(.62+.38*T)*L*(.4+.6*k);o0(fe,d,x,(wt?.078:.068)*Pe,h),x===0&&(Y(se+12,.021*Pe,h,C*7.6,.4,3.2),Y(se+24,.011*Pe,h,C*7.6,.5,3.2))}ue!==4&&(re=-1),Ct++}function b1(h,x,d){let E=C*2;if(h==="ring")Vn.klang.slice(0,6).forEach((w,T)=>hs(w,.034,d+.03+T*.09,3)),Vn.klang.slice(0,6).forEach((w,T)=>Y(w,(.05-.004*T)*.7,d+.02+T*.06,E*4,.35,3.8)),ie(41,.26,d+.02);else if(h==="muendung")ze=Math.max(ze,Math.min(8,x+1)),y1(x,d);else if(h==="zuenden2")kt=1,Hn(d),Zt(d),ze=0,ue=3,Ct=0,jt=0,qt=d+.03,At=Math.max(At,.7),jn=d+4*E,ie(29,.28,d+.02);else if(h==="bruch"){let w=d+(wt?4:2)*E;if(kt=1,Hn(d),Zt(d),ue=5,Cn=0,Ct=0,jt=0,Ve=!0,qt=w,At=Math.max(At,wt?.85:.8),jn=w+8*E,re=-1,xi=0,_e||b.gain.setTargetAtTime(_i(),d,.015),qe(0,d),!wt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>Y(T[0],T[1],d+.015,E*2.3,.045,T[2])),ie(41,.3,d+.015),ie(41,.15,d+E),dt(41,.07,d+E),ie(48,.2,d+1.5*E),dt(48,.08,d+1.5*E),ie(48,.25,d+1.75*E),dt(53,.09,d+1.75*E),Fs(.035,d+.9*E,1.05*E);else{hn=.66,fs(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(L=>Y(L[0],L[1],d+.015,E*1.8,.045,L[2])),ie(41,.34,d+.015),ie(29,.22,d+.015),gs(d,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(L){let z=d+L[1]*E;Y(L[0],L[3],z,L[2]*E*.95,.04,4.6),Y(L[0]-12,L[3]*.6,z,L[2]*E*.95,.05,4.6),ie(L[0]===60?36:41,.2+.06*L[1],z),dt(L[0]-24,.07,z)}),Y(53,.04,d+2*E,E*.95,.05,5),Y(41,.04,d+2*E,E*.95,.05,5.5);let T=d+3*E;qe(1,T),Y(72,.09,T,E*.98,.04,4.4),Y(60,.05,T,E*.98,.05,4.6),[36,48,55,64].forEach(L=>Y(L,.04,T,E*.98,.05,5));for(let L=0;L<4;L++)ie(36,.14+.07*L,T+L*C/2),dt(36+(L%2?12:0),.06+.012*L,T+L*C/2);Fs(.04,T+.05,E*.9)}}else h==="werk"&&(Hn(d),Zt(d),Cn=x+1,kt=x?l0:1,Ct=0,jt=0,Ve=!1,qt=d+2*E,jn=0,ra=d,hn=.12,fs(.45),qe(0,d),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(w=>Y(w[0],w[1]*(wt?1.12:1),d+.012,E*2.6,.04,w[2])),ie(41,.42,d+.012),ie(29,.22,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(w=>Ft(tt(w[0])/kt,w[1],.015,4.5)),gs(d,.06))}let qi=vt?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:sa.concat(Il)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][Ee-1]:null;function ts(h,x,d){let E=qi.pc[h],w=[];for(let T=x;T<=d;T++)E.indexOf((T%12+12)%12)>=0&&w.push(T);return w}function c0(h,x,d,E){let w=qi.pc[h];return ts(h,x,d).filter(T=>T>=50||(T%12+12)%12===w[0]||(T%12+12)%12===w[2]).slice(0,E)}function xs(h,x,d,E,w){if(Se.length>80){let en=f?f.currentTime:0;Se=Se.filter(An=>An.bis>en)}if(!ge||le||!(x>0))return;x*=1.5;let T=Bn(d),L=tt(h),z=w||.25,V=Math.max(.4,E||2),Z=f.createGain();Z.gain.setValueAtTime(1e-4,T),Z.gain.linearRampToValueAtTime(x,T+z),Z.gain.setTargetAtTime(1e-4,T+V,.4);let fe=f.createBiquadFilter();fe.type="lowpass",fe.frequency.value=Math.min(2800,L*5),fe.Q.value=.3;let se=f.createBiquadFilter();se.type="peaking",se.frequency.value=780,se.Q.value=1.4,se.gain.value=7;let k=f.createBiquadFilter();k.type="peaking",k.frequency.value=1180,k.Q.value=1.8,k.gain.value=5,fe.connect(se),se.connect(k),k.connect(Z),(c?[-7,7]:[-10,0,10]).forEach(function(en){let An=f.createOscillator(),ns=f.createGain();An.type="sawtooth",An.frequency.value=L,An.detune.value=en,ns.gain.value=c?.5:.36,An.connect(ns),ns.connect(fe),An.start(T),An.stop(T+V+1.8)});let Pe=f.createGain();Z.connect(Pe),Se.push({g:Pe,von:T,bis:T+V+1.8});let at=f.createGain();at.gain.value=.45,Pe.connect(at),at.connect(b),Pe.connect(H)}function Qi(h,x){if(!ge||le||!(h>0))return;h*=1.5;let d=Bn(x),E=f.createOscillator(),w=f.createGain();E.type="sine",E.frequency.value=tt(qi?qi.tr:29),w.gain.setValueAtTime(1e-4,d),w.gain.exponentialRampToValueAtTime(h,d+.006),w.gain.exponentialRampToValueAtTime(1e-4,d+.95);let T=f.createGain();T.gain.value=.3,E.connect(w),w.connect(b),w.connect(T),T.connect(H),E.start(d),E.stop(d+1);let L=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();L.buffer=Si,z.type="lowpass",z.frequency.value=520,z.Q.value=.6,V.gain.setValueAtTime(h*.9,d),V.gain.exponentialRampToValueAtTime(1e-4,d+.28),L.connect(z),z.connect(V),V.connect(b),V.connect(T),L.start(d),Zn(w,d,d+1),Zn(V,d,d+.3)}function hr(h,x,d,E){if(!ge||le||!(h>0))return;let w=Bn(x),T=d||2.6,L=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createBiquadFilter(),Z=f.createGain();L.buffer=us,L.loop=!0,z.type="highpass",z.frequency.value=3e3,V.type="lowpass",V.frequency.value=8e3,Z.gain.setValueAtTime(1e-4,w),E?(Z.gain.exponentialRampToValueAtTime(h,w+E),Z.gain.exponentialRampToValueAtTime(1e-4,w+E+.08)):(Z.gain.exponentialRampToValueAtTime(h,w+.012),Z.gain.exponentialRampToValueAtTime(1e-4,w+T)),L.connect(z),z.connect(V),V.connect(Z),Z.connect(b),Z.connect(H),L.start(w),L.stop(w+(E?E+.2:T+.1)),Zn(Z,w,w+(E||T))}function Cr(h,x,d,E){if(!ge||le||!(x>0))return;x*=2;let w=Bn(d),T=tt(h),L=f.createGain(),z=f.createBiquadFilter();L.gain.setValueAtTime(1e-4,w),L.gain.exponentialRampToValueAtTime(x,w+.006),L.gain.exponentialRampToValueAtTime(x*.25,w+.11),L.gain.exponentialRampToValueAtTime(1e-4,w+C*.9),z.type="lowpass",z.Q.value=2,z.frequency.value=Math.min(3e3,500+2400*(E||.3)),z.connect(L),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(fe){let se=f.createOscillator(),k=f.createGain();se.type=fe[0],se.frequency.value=T,se.detune.value=fe[1],k.gain.value=fe[2],se.connect(k),k.connect(z),se.start(w),se.stop(w+C+.1)});let V=f.createGain();V.gain.value=.5,L.connect(V),V.connect(b);let Z=f.createGain();Z.gain.value=.5,L.connect(Z),Z.connect(H),Zn(L,w,w+C)}function u0(h,x,d){let E=f.createBufferSource(),w=f.createBiquadFilter(),T=f.createGain();E.buffer=us,E.loop=!0,w.type="bandpass",w.frequency.value=1500,w.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(d,x),T.gain.exponentialRampToValueAtTime(1e-4,x+.06),E.connect(w),w.connect(T),T.connect(b),T.connect(H),E.start(h),E.stop(x+.15)}function S1(h,x){let d=qt;for(;d-C>x+.14;)d-=C;for(;d<x+.14;)d+=C;if(d<Ue+2*C&&(d=Ue+2*C),d>x+6*C)return;Ue=d;let E=Math.max(0,Ct+Math.round((d-qt)/C)),w=ue===3?(E>>3)%4:De>=0&&De<4?De:0,T=ts(w,55,86),L=T[Math.min(T.length-1,h)],z=Pt[w],V=qi.stil;u0(x,d,.028+.004*h),ie(Wi(z),.1+.01*h,d),V!=="weite"&&Qi(.08+.012*h,d),xs(L,.05+.004*h,d,C*6,.03),xs(L-12,.024,d,C*6,.05),Y(L,.03+.003*h,d,C*3,.05,3),V==="trailer"&&Y(Wi(z)+12,.05,d,C*2.5,.03,3.4),V==="puls"&&(Cr(L,.05,d,.6),Cr(L-12,.035,d+C,.4)),gs(d,.012+.002*h)}function aa(h,x,d,E,w,T){let L=qi.stil;if(L==="trailer")dt(E+12+eu[x],w*vd[x],h),T&&dt(E+12+eu[x],w*.5,h+C/2);else if(L==="puls"){let z=ts(d,57,76),V=.25+Math.min(.45,w*8);Cr(z[[0,1,2,1,3,2,1,2][x]%z.length],w*(x%4===0?1.25:1),h,V),T&&Cr(z[[2,3,1,3,4,3,2,0][x]%z.length],w*.7,h+C/2,V)}else L==="weite"?(dt(E+[12,19,24,19][x%4],w*.9,h),T&&x%2===0&&dt(E+24,w*.4,h+C/2)):(dt(E+[0,12,7,12][x%4],w,h),T&&dt(E+12+[0,7,12,7][x%4],w*.55,h+C/2))}function h0(h,x,d,E,w){let T=C*2;qi.mel[h%8].forEach(function(L){let z=x+L[1]*T,V=L[2]*T*.95,Z=L[0]+qi.okt;Y(Z,d,z,V,.06,qi.hf),E&&Y(Z-12,d*E,z,V,.06,4.2),w&&Y(Z+12,d*w,z,V,.08,3),qi.stil==="puls"&&w&&Cr(L[0],d*.5,z,.5)})}function w1(h,x,d,E,w,T){let L=.8+.03*ze,z=Wi(w);if(x===0?ie(z,(.12+.08*T)*L,h):x===4&&ze>=2&&ie(z,(.05+.05*T)*L,h),ze>=4&&x===0&&Qi(.08*L,h),ze>=6&&x===4&&Qi(.05*L,h),aa(h,x,E,w,(.012+.0035*ze+.014*T)*L,ze>=5),ze>=6&&x%2&&On(.008+.002*ze,h),x===0){let V=ts(E,55,86),Z=Math.min(ze,c?3:6);for(let fe=Math.max(0,ze-Z);fe<ze;fe++)xs(V[Math.min(V.length-1,fe)],.012+.0015*ze,h,C*7.6,.2);Y(w+12,.018*L,h,C*7.5,.25,3.4),h0(d,h,(.042+.022*T)*L,ze>=7?.4:0,0)}}function E1(h,x,d){let E=qi.dom,w=Pt[E],T=Wi(w),L=1+.7*d,z=qi.stil;if((x%2===0||d>.35)&&ie(T,((x===0?.16:x%2?.05:.09)+.14*d)*L,h),d>.62&&ie(T,(.03+.3*(d-.62))*L,h+C/2),d>.86&&(ie(T,(.03+.3*(d-.62))*L,h+C/4),ie(T,(.03+.3*(d-.62))*L,h+3*C/4)),(x===0||d>.3&&x===4||d>.7&&x%2===0)&&Qi((.1+.14*d)*L,h),dt(w+(x%2?12:0),(.03+.05*d)*L,h),d>.3&&dt(w+12+[0,7,12,7][x%4],(.014+.035*d)*L,h+C/2),z==="puls"){let Z=ts(E,57,76);Cr(Z[x%Z.length],(.02+.04*d)*L,h,.3+.6*d),d>.4&&Cr(Z[(x+2)%Z.length],(.015+.03*d)*L,h+C/2,.3+.6*d)}d>.25&&(On((.008+.03*d)*L,h),d>.55&&On((.006+.022*d)*L,h+C/2));let V=Math.min(3,Math.floor(d*4));if(V!==re||x===0&&h-Fe>C*3.5){let Z=V!==re,fe=C*(Z&&x?5:7.5),se=qi.steig[V];re=V,Fe=h,Y(se,(.055+.04*d)*L,h,fe,.08,3.6),Y(se-12,(.035+.03*d)*L,h,fe,.08,4),Z&&(ie(T,.22*L,h),Qi(.16*L,h))}x===0&&(ts(E,55,84).slice(0,c?3:6).forEach((Z,fe)=>xs(Z,(.014+.03*d)*(1-.06*fe),h,C*7.8,.15)),Y(w,(.03+.03*d)*L,h,C*7.6,.1,4.2),d>.5&&hr(.008+.045*(d-.5),h,0,C*7.9))}function T1(h,x,d,E,w,T){let L=Pt[E],z=Wi(L),V=qi.stil,Z=(.6+.4*At)*(1.05+.6*w)*(T?1.2:1),fe=V==="puls"?[1,0,.75,0,1,0,.75,0]:V==="trailer"?[1,0,0,.6,0,0,.8,0]:V==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];fe[x]&&Qi(.16*fe[x]*Z,h),V==="trailer"&&w>.7&&x===7&&(Qi(.07*Z,h),Qi(.1*Z,h+C/2));let se=[.32,0,0,.12,.22,0,.16,.1][x];V==="puls"?x%4===2&&ie(z,.12*Z,h):se&&ie(z,se*Z,h),x===0&&z-12>=28&&ie(z-12,(T?.2:.12)*Z,h),aa(h,x,E,L,(.03+.03*w)*Z,!0),(V==="puls"||w>.6)&&x%2&&On((.01+.02*w)*Z,h),x===0&&(ts(E,55,84).slice(0,c?3:6).forEach((k,Pe)=>xs(k,(.018+.022*w)*Z*(1-.06*Pe),h,C*7.8,.12)),Y(L,(.035+.02*w)*Z,h,C*7.6,.1,4.4),Y(L+7,(.02+.012*w)*Z,h,C*7.6,.12,4),V==="trailer"&&d%2===0&&Y(z,.05*Z,h,C*3,.03,3.2),h0(d,h,(.055+.035*w)*Z,.55,w>.55||T?.3:0),d%4===0&&hr((T&&d===0?.045:.02)*Z,h,2.4)),x===6&&d%4===3&&hr(.012+.02*w,h,0,C*1.9)}function A1(h,x,d,E,w){let T=g(0,8*C,h-ra),L=(.62+.38*At)*(1-.7*pn)*(.4+.6*T),z=bd[d%4][x];if(z>=0){let V=ts(E,74,92);Ft(tt(V[z%V.length])/kt,.055*L,Math.max(0,h-f.currentTime),2.6,Se)}x===0&&(Y(w+12,.018*L,h,C*7.6,.4,3.2),ts(E,60,72).slice(0,3).forEach(V=>xs(V,.011*L,h,C*7.6,.5))),qi.stil==="puls"&&x%2===0&&Cr(ts(E,57,70)[(x>>1)%3],.012*L,h,.2)}function R1(){let h=Wn;if(h<G.werk1[0]-.01?Cn=0:h>G.werk2[1]+.012?Cn=2:h>G.werk1[1]+.012?Cn=h<G.werk2[0]-.01?1:Math.max(1,Cn):Cn=Math.min(1,Cn),ue<4)return{m:ue,e:0,bau:-1};if(ue===4)return{m:3,e:Qt,bau:Qt};if(Cn===0){let x=v((h-ye)/(_d-ye),0,1);return{m:4,e:.6+.4*Math.min(1,x/.7),bau:x>.7?(x-.7)/.3:-1}}if(Cn===1&&h>G.werk1[2]){let x=v((h-G.werk1[2])/(yd-G.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,x/.45),bau:x>.45?(x-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let wd=-1;function C1(h){let x=R1();Ct%8===0&&x.m===6&&wd===5&&(Ct=0,jt=0,Qi(.2,h),ie(Wi(Pt[0]),.2,h),hr(.03,h,2.4)),wd=x.m;let d=Ct%8,E=(Ct>>3)%8,w=E%4,T=At;d===0&&E===0&&jt++,kt!==1&&d===0&&(kt=1,De=-1);let L=ue===0||ue===2?0:x.bau>=0?qi.dom:w,z=Pt[L];if(d===0){let V=ue<3?.4:ue===3?.3:x.m===3?.3+.25*x.e:x.m===4||x.m===6?.3+.2*x.e:.1;Math.abs(V-hn)>.03&&(hn=V,fs(x.m===5?.5:1.1))}if(d===0&&L!==De&&qe(L,h),ue===0)d===0&&ie(Wi(Pt[0]),.04,h);else if(ue===1)d===0&&(ie(Wi(z),.06+.08*T,h),Y(z+12,.02+.014*Ht,h,C*7,.3,3.2),xs(z+24,.008+.01*Ht,h,C*7.6,.5)),T>.12&&d%2===0&&dt(z+12,.015+.025*T,h);else if(ue===2){let V=g(G.ring[0],G.zuend,Wn),Z=Pt[qi.dom];d%2===0&&ie(Wi(d%4?Z:z),.06+.18*V,h),dt(z+(d%2?12:0),.025+.045*V,h),d===0&&(Y(z+19,.035+.03*V,h,C*7,.2,3.2),xs(z+24,.012+.015*V,h,C*7.6,.4))}else ue===3?w1(h,d,E,L,z,T):x.bau>=0?E1(h,d,x.bau):x.m===4||x.m===6?T1(h,d,E,L,x.e,jt===1&&Ve&&E<4):A1(h,d,E,L,z);x.bau<0&&(re=-1),Ct++}function P1(h,x,d){let E=C*2,w=qi.stil,T=Pt[0],L=Wi(T),z=L-12>=28?L-12:L;if(h==="ring")ts(0,T+12,T+36).slice(0,6).forEach((V,Z)=>{Y(V,.032-.003*Z,d+.02+Z*.07,E*3.5,.3,3.4),xs(V+12,.022,d+.05+Z*.09,E*3.5,.4)}),ie(L,.24,d+.02),gs(d+.02,.02);else if(h==="muendung")ze=Math.max(ze,Math.min(8,x+1)),S1(Math.min(7,x),d);else if(h==="zuenden2")kt=1,Hn(d),Zt(d),ze=0,ue=3,Ct=0,jt=0,qt=d+.03,At=Math.max(At,.7),jn=d+4*E,ie(z,.28,d+.02),Qi(.16,d+.02);else if(h==="bruch"){let V=w==="puls"?1:w==="trailer"?2:4,Z=d+V*E,fe=d+.015;if(kt=1,Hn(d),Zt(d),ue=5,Cn=0,Ct=0,jt=0,Ve=!0,qt=Z,At=Math.max(At,.85),jn=Z+8*E,re=-1,xi=0,_e||b.gain.setTargetAtTime(_i(),d,.015),qe(0,d),hn=.6,fs(.25),c0(0,z,T+40,c?7:10).forEach((se,k)=>Y(se,k<2?.042:.03,fe,E*Math.max(1.6,V*.95),.04,se<50?5:4)),ts(0,T+12,T+40).slice(0,c?4:7).forEach(se=>xs(se,.03,fe,E*Math.max(1.5,V*.95),.04)),Qi(.5,fe),ie(L,.36,fe),z!==L&&ie(z,.24,fe),hr(.07,fe,3.4),gs(d,.05),w==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(k){let Pe=d+k[1]*E;Y(k[0],k[3],Pe,k[2]*E*.95,.04,4.6),Y(k[0]-12,k[3]*.6,Pe,k[2]*E*.95,.05,4.6),ie(k[0]===60?36:41,.2+.06*k[1],Pe),Qi(.12+.04*k[1],Pe)});let se=d+3*E;qe(1,se),Y(72,.09,se,E*.98,.04,4.4),Y(60,.05,se,E*.98,.05,4.6),[36,48,55,64].forEach(k=>Y(k,.04,se,E*.98,.05,5)),ts(1,55,79).forEach(k=>xs(k,.022,se,E*.98,.06));for(let k=0;k<4;k++)ie(36,.14+.07*k,se+k*C/2),dt(36+(k%2?12:0),.06+.012*k,se+k*C/2);hr(.05,se+.02,0,E*.95)}else if(w==="trailer"){[L,L+7,L+12].forEach(se=>Y(se,.06,fe,E*1.9,.05,3));for(let se=0;se<4;se++)Qi(.1+.05*se,d+E+se*C/2),ie(L,.1+.05*se,d+E+se*C/2);hr(.05,d+E,0,E*.97)}else if(w==="puls")ts(0,57,76).slice(0,2).forEach((se,k)=>Cr(se,.05,d+E/2+k*C/2,.7)),Qi(.14,d+E/2),hr(.035,d+.1,0,E*.85);else{for(let se=0;se<18;se++)ie(L,.05+.016*se,d+E+se*C/3);Y(T+12,.05,d+E,E*3,.3,4),Y(T+19,.04,d+E,E*3,.3,4),hr(.06,d+E,0,E*2.97)}}else if(h==="werk"){Hn(d),Zt(d),Cn=x+1,kt=1,Ct=0,jt=0,Ve=!1,qt=d+2*E,jn=0,ra=d,hn=.12,fs(.45),re=-1,wd=5,qe(0,d);let V=d+.012;c0(0,T,T+40,c?7:10).forEach(Z=>Y(Z,.03,V,E*2.6,.04,Z<50?5:3.8)),ts(0,T+12,T+36).slice(0,c?3:5).forEach(Z=>xs(Z,.022,V,E*2.2,.04)),Qi(.42,V),ie(L,.36,V),z!==L&&ie(z,.2,V),hr(.05,V,3),ts(0,76,92).slice(0,4).forEach((Z,fe)=>Ft(tt(Z)/kt,[.08,.066,.056,.045][fe],.015,4.5)),gs(d,.06)}}let _s=1,Ll=0,Zs=null,Ed=0,nu=null,iu=null,Td=0,Ad=0,f0=0,Rs=0,oa=0,Fa=-1,Na=0,I1=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],d0=.585,L1=2,p0=.5;function m0(h,x,d){let E=I1[h],w=[];for(let T=x;T<=d;T++)E.indexOf(T%12)>=0&&w.push(T);return w}function D1(){let h=f.createBufferSource(),x=f.createBiquadFilter(),d=f.createBiquadFilter(),E=f.createGain();Zs=f.createGain(),Zs.gain.value=0,h.buffer=us,h.loop=!0,x.type="lowpass",x.frequency.value=260,x.Q.value=.8,d.type="lowpass",d.frequency.value=420,h.connect(x),x.connect(d),d.connect(Zs);let w=f.createBiquadFilter(),T=f.createGain();w.type="bandpass",w.frequency.value=520,w.Q.value=.5,T.gain.value=.22,h.connect(w),w.connect(T),T.connect(Zs),E.gain.value=.3,Zs.connect(b),Zs.connect(E),E.connect(H),h.start();let L=z=>{let V=f.createGain(),Z=f.createBiquadFilter(),fe=f.createGain();return V.gain.value=0,Z.type="lowpass",Z.frequency.value=420,Z.Q.value=.4,Z.connect(V),z.forEach((se,k)=>(c?[0]:[-6,6]).forEach(Pe=>{let at=f.createOscillator(),en=f.createGain();at.type="sawtooth",at.frequency.value=se,at.detune.value=Pe,en.gain.value=[.5,.42,.3][k]*(c?1.6:1),at.connect(en),en.connect(Z),at.start()})),fe.gain.value=.5,V.connect(fe),fe.connect(b),V.connect(H),V.tp=Z,V};nu=L([73.42,110,146.83]),iu=L([65.41,98,130.81])}function U1(h,x,d){d>.03?Ll=0:Ll+=h;let E=Ll<.7||x<jn?1:0;_s+=(E-_s)*(1-Math.exp(-h*(E>_s?14:2.2))),!E&&_s<.02&&(_s=0);let w=Wn;w<G.werk1[0]-.01?Cn=0:w>G.werk2[1]+.012?Cn=2:w>G.werk1[1]+.012?Cn=w<G.werk2[0]-.01?1:Math.max(1,Cn):Cn=Math.min(1,Cn);let T=0;if(Rs=0,oa=0,ue===3?T=ze>=6?.1*(ze-5):0:ue===4?T=.3+.7*Qt:ue===5&&(Cn===0?(oa=v((w-d0)/(_d-d0),0,1),oa>0&&(Rs=1)):Cn===1?w<=G.werk1[2]?Rs=2:(Rs=1,oa=v((w-G.werk1[2])/(yd-G.werk1[2]),0,1)):Rs=2,Rs===1&&(T=.8*oa)),f0=T,!Zs&&us&&D1(),Zs){let z=Math.pow(T,1.4)*_s;Math.abs(z-Ed)>.006&&(Ed=z,Zs.gain.setTargetAtTime(L1*z,x,.1));let V=ue===4?Math.pow(v((Qt-.15)/.85,0,1),1.2)*_s:0,Z=Rs===1?Math.pow(oa,1.3)*_s:0;Math.abs(V-Td)>.006&&(Td=V,nu.gain.setTargetAtTime(p0*V,x,.09),nu.tp.frequency.setTargetAtTime(420+830*V,x,.09)),Math.abs(Z-Ad)>.006&&(Ad=Z,iu.gain.setTargetAtTime(p0*.85*Z,x,.09),iu.tp.frequency.setTargetAtTime(420+700*Z,x,.09))}let L=Rs===2?.5:.4+.6*_s;Math.abs(L-hn)>.04&&(hn=L,fs(.8))}function F1(h,x,d){let E=C/2;qt<d-.5&&Rr(d);let w=qt+Math.round((d+x-qt)/E)*E;for(;w<d+.004;)w+=E;w<Ue+C&&(w=Ue+C),Ue=w,ze=Math.max(ze,Math.min(8,h+1));let T=Math.max(0,Ct+Math.round((w-qt)/C)),L=ue===3?(T>>3)%4:De>=0&&De<4?De:0,z=m0(L,55,86),V=z[Math.min(z.length-1,h)],Z=Pt[L];return w-d>.07&&u0(d,w,.02+.003*h),ie(Wi(Z),.1+.01*h,w),Qi(.08+.012*h,w),xs(V,.05+.004*h,w,C*6,.03),xs(V-12,.024,w,C*6,.05),Y(V,.03+.003*h,w,C*3,.05,3),gs(w,.012+.002*h),w-d}function N1(h){let x=Ct%8,d=(Ct>>3)%4;x===0&&d===0&&jt++;let E=h<jn?1:_s;if(ue===5&&Rs){B1(h,x,E),Ct++;return}Fa=-1,Na=0;let w=Qt,T=ue===0||ue===2||ue===4&&w>.2,L=T?0:d,z=Pt[L],V=At,Z=1-.7*pn;if(E<.03){ue!==4&&(re=-1),Ct++;return}if(x===0&&L!==De&&qe(L,h),ue===0)x===0&&ie(38,.04*E,h);else if(ue===1)x===0&&(ie(z,(.07+.1*V)*E,h),Y(z+12,(.023+.016*Ht)*E,h,C*7,.3)),V>.12&&dt(z+(x%2?12:0),(.02+.035*V)*E,h);else if(ue===2){let fe=g(G.ring[0],G.zuend,Wn);x%2===0&&ie(x%4?45:38,(.06+.2*fe)*E,h),dt(38+(x%2?12:0),(.03+.05*fe)*E,h),x===0&&Y(57,(.04+.03*fe)*E,h,C*7,.2)}else if(ue===3)x===0?ie(z,(.16+.1*V)*E,h):x===4?ie(z,(.07+.06*V)*E,h):(ze>=6&&x===6||ze>=7&&x===3||ze>=8&&(x===2||x===7))&&ie(z,(.045+.012*(ze-5)+.04*V)*E,h),dt(z+(x%2?12:0),(.03+.04*V)*E,h),x===0&&ze>=3&&Y(z+12,(.01+.002*ze)*E,h,C*7.5,.3),x===0&&ze>=[1,3,5,7][d]&&Gi(d,h,C*2,(.05+.03*V+.004*ze)*E,ze>=7);else if(ue===4){let fe=(.9+.7*w)*E;x===0||x===4||w>.15&&(x===3||x===6)?ie(z,((x===0?.2:.12)+.14*w)*fe,h):w>.3&&ie(38,(.05+.3*(w-.3))*fe,h),w>.55&&ie(38,(.04+.4*(w-.55))*fe,h+C/2),dt(z+(x%2?12:0),(.045+.05*w)*fe,h),w>.45&&dt(z+12+(x%2?0:7),(.012+.03*w)*fe,h+C/2),w>.3&&(On((.008+.02*w)*E,h),On((.005+.015*w)*E,h+C/2));let se=Math.min(3,Math.floor(w*4));if(se!==re||x===0&&h-Fe>C*3.5){let k=se!==re;re=se,Fe=h,Y([69,72,74,76][se],(.06+.04*w)*fe,h,C*(k&&x?5:7.5),.1),Y([57,60,62,64][se],(.03+.025*w)*fe,h,C*(k&&x?5:7.5),.1,4),se===3&&(Y(64,.05*fe,h,C*7.5,.12),Y(57,.05*fe,h,C*7.5,.12))}}else{let fe=(.25+.75*V)*Z*E,se=[.4,0,0,.16,.28,0,.2,0][x],k=jt===1&&Ve;se&&(pn<.6||x===0)&&ie(z,se*fe,h),k&&x===0&&ie(z-12,.19*fe,h),pn<.6&&dt(z+(x%2?12:0),(.03+.05*V)*Z*E,h),x===0&&(jt%2===1&&pn<.5?Gi(d,h,C*2,(.05+.05*V)*Z*E,!0,k):Y(z+24,(.035+.02*V)*Z*E,h,C*7.5,.25)),jt%2===0&&(x===2||x===5)&&pn<.6&&Ft(Ie[4+Ct*3%6],.03*fe,Math.max(0,h-f.currentTime),2)}ue!==4&&(re=-1),Ct++}function B1(h,x,d){let E=Ct>>3,w=At;if(Rs===1){if(Na=0,d<.03)return;let se=oa;d*=.85+.75*se,Fa<0&&(Zt(h),qe(3,h)),x%4===0?ie(36,((x===0?.15:.09)+.13*se)*d,h):(x%2===0?se>.15:se>.4)&&ie(36,(.035+.15*se)*d,h),se>.55&&ie(36,(.035+.4*(se-.55))*d,h+C/2),dt(36+(x%2?12:0),(.035+.05*se)*d,h),se>.35&&dt(48+(x%2?0:7),(.012+.03*se)*d,h+C/2);let k=Cn?[67,69,70,72]:[62,64,65,67],Pe=Math.min(3,Math.floor(se*4));if(Pe!==Fa||x===0&&h-Fe>C*3.5){let at=Pe!==Fa,en=C*(at&&x?5:7.5);Fa=Pe,Fe=h,Y(k[Pe],(.05+.035*se)*d,h,en,.1),Y(k[Pe]-12,(.03+.02*se)*d,h,en,.1,4),Y(48,(.03+.02*se)*d,h,en,.15,4)}return}Fa=-1,x===0&&(_s<.5&&h>=jn?Na++:Na=0);let T=Math.max(d,1-g(8,16,Na)),L=g(0,8*C,h-ra),z=1.35*(.7+.3*w)*(1-.6*pn)*(.45+.55*L)*T;if(z<.02)return;let V=[2,3,0,1][E%4],Z=Pt[V],fe=(E>>2)%4;if(x===0&&(V!==De&&qe(V,h),Y(Z+12,.02*z,h,C*7.6,.4,3.2),Y(Z+19,.011*z,h,C*7.6,.5,3),E%2===0&&ie(Wi(Z),.045*z,h)),fe%2===0){let se=bd[(E+fe)%4][x];if(se>=0){let k=m0(V,74,92);Ft(tt(k[se%k.length])/kt,.05*z,Math.max(0,h-f.currentTime),2.6,Se)}}else x===0&&(fe===1?sa:Il)[E%4].forEach(se=>Ft(tt(se[0]+12)/kt,.055*z,Math.max(0,h+se[1]*C*2-f.currentTime),3,Se))}function O1(h,x,d){if((h==="bruch"||h==="werk")&&(Zs&&([Zs,nu,iu].forEach(L=>{L.gain.cancelScheduledValues(d),L.gain.setTargetAtTime(0,d,.025)}),Ed=Td=Ad=0),Fa=-1,Ll=0),h==="muendung")return ze=Math.max(ze,Math.min(8,x+1)),!0;if(h!=="werk")return!1;let E=C*2,w=d+.012,T=x?.95:.87;return Hn(d),Zt(d),Cn=x+1,Rs=2,Ct=0,jt=0,Ve=!1,qt=d+2*E,At=Math.max(At,.6),jn=d+6*E,ra=d,Na=0,qe(2,d),hn=.5,fs(.5),[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]].concat(x?[[77,.04,3]]:[]).forEach(L=>Y(L[0],L[1]*T,w,E*2.6,.04,L[2])),ie(41,.4*T,w),ie(29,.22*T,w),Qi(.4*T,w),[77,81,84,89].forEach((L,z)=>Ft(tt(L)/kt,[.085,.07,.06,.045][z]*T,.015,4.5)),gs(d,.055),!0}function z1(h,x,d){if(vt){P1(h,x,d);return}if(Je){b1(h,x,d);return}if(gt){_1(h,x,d);return}if($e){g1(h,x,d);return}if(l==="t"){h1(h,x,d);return}if(l==="u"){d1(h,x,d);return}if(!(M&&O1(h,x,d))){if(h==="ring"?(Y(45,.05,0,3.2,.3),Y(52,.04,0,3.2,.3),ie(45,.22)):h==="muendung"&&(ze=Math.max(ze,Math.min(8,x+1))),h==="werk"&&l==="r"&&(ie(38,.45),ie(26,.25),x===0?(qe(3),[48,55,64].forEach(E=>Y(E,.06,0,3,.1))):(qe(0),[50,57,62].forEach(E=>Y(E,.06,0,3,.1))),Kn=De,Sn=1,Un=d),l==="r"){if(h==="zuenden2")ze=0,qe(0),ie(38,.45),ie(26,.28),Gi(0,d+.06,.3,.085,!0),Un=d;else if(h==="muendung"){let E=x%4;qe(E),ie(Pt[E],x>=4?.3:.16),Gi(E,d+.03,.27,x>=4?.08:.06,x>=4),Un=d,Sn=0}else if(h==="bruch"){ue=5,Sn=0,Kn=0,oi=0;let E=.7,w=4*E,T=d+.3;cn=T+4*w+2.5;for(let z=0;z<4;z++){let V=T+z*w;qe(z,V),Gi(z,V,E,.1,!0),ie(Pt[z],.42,V),ie(Pt[z],.2,V+2*E),ie(Pt[z],.14,V+3.5*E);for(let Z=0;Z<8;Z++)dt(Pt[z]+(Z%2?12:0),.05,V+Z*E/2)}let L=T+4*w;qe(0,L),Y(74,.11,L,3.2),Y(62,.08,L,3.2),ie(38,.5,L),ie(26,.3,L),Ft(tt(86),.06,L-f.currentTime,4)}}else if(h==="zuenden2")Hn(d),ze=0,ue=3,Ct=0,qt=d+.03,ie(26,.28),Gi(0,d+.04,C*2,.08,!0);else if(h==="muendung"){let E=Math.max(d,qt);for(;E-C>d+.01;)E-=C;E-Ue>C*.9&&(Ue=E,ie(Pt[De],.14,E),dt(Pt[De]+12,.07,E))}else if(h==="bruch"){let E=C*2,w=d+2*E;Hn(d),ue=5,Ct=0,jt=0,Ve=!0,qt=w,At=Math.max(At,.8),jn=w+8*E,re=-1,Zt(d),xi=0,_e||b.gain.setTargetAtTime(_i(),d,.015),qe(0,d),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>Y(T[0],T[1],d+.015,E*2.3,.045,T[2])),ie(38,.3,d+.015),ie(38,.15,d+E),dt(38,.07,d+E),ie(45,.2,d+1.5*E),dt(45,.08,d+1.5*E),ie(45,.25,d+1.75*E),dt(50,.09,d+1.75*E),Fs(.035,d+.9*E,1.05*E)}else if(h==="werk"){let E=C*2,w=Pt[De]||38,T=0;for(let L=qt-C;L>d+.012;L-=C)T++;Hn(d),Zt(d);for(let L=1;L<=T;L++)(Ct-L)%32===0&&jt--;Ct=Math.max(0,Ct-T),qt=d+.012,Ji=qt,Ve=!1,At=Math.max(At,.6),jn=d+4*E,[[w,.05,5.5],[w+12,.06,5],[w+19,.05,5],[w+24,.06,4],[w+31,.045,3.4],[w+36,.05,3.2]].forEach(L=>Y(L[0],L[1],d+.012,E*2.1,.04,L[2])),ie(w,.4,d+.012),ie(w-12,.2,d+.012),[[w+36,.085],[w+43,.07],[w+48,.055]].forEach((L,z)=>Ft(tt(L[0]),L[1],.015+z*.012,4.2));{let L=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();L.buffer=Ei(1.3,1.8),z.type="highpass",z.frequency.value=2600,z.Q.value=.5,V.gain.setValueAtTime(1e-4,d),V.gain.exponentialRampToValueAtTime(.055,d+.03),V.gain.exponentialRampToValueAtTime(1e-4,d+1.2),L.connect(z),z.connect(V),V.connect(b),V.connect(H),L.start(d)}}}}function fs(h){if(!f)return;let x=f.currentTime,d=[.17,.13,.1*Ye,.085*Ye,.07*Ye];q.forEach((E,w)=>{E.g.gain.setTargetAtTime(d[w]*hn,x,h||1.4)}),U.frequency.setTargetAtTime(230+2500*Math.pow(Ye,1.4),x,1)}function g0(){if(le||!f&&!Ar())return!1;if(f.state==="suspended"&&f.resume(),!ge){ge=!0,b.gain.setTargetAtTime(_i(),f.currentTime,.9),fs();try{sessionStorage.setItem("lw-ton","an")}catch{}}return wi&&!yi&&(yi=setInterval(function(){ge&&!le&&!_e&&!document.hidden&&f.state==="running"&&Ti>=0&&Rr(f.currentTime)},90)),!0}return{start:g0,laeuft:()=>ge&&!le,aus:()=>le,voraus:()=>f&&wi?+(qt-f.currentTime).toFixed(3):null,schalte(){le=!le;try{sessionStorage.setItem("lw-ton",le?"aus":"an")}catch{}return le?(f&&b.gain.setTargetAtTime(0,f.currentTime,.15),ge=!1):g0(),!le},takt(h,x,d,E,w){if(!ge||le)return;let T=f.currentTime;Math.abs((w||0)-Re)>.02&&(Re=w||0,_e||b.gain.setTargetAtTime(_i(),T,2.2));let L=(gt?.55:Je||vt?.62:1)*(E?(.35+.65*g(ye+.005,.62,x))*(1-.72*g(.84,.97,x))*(($e||Je||vt)&&Cn?.5:1):$e&&x>=G.ring[0]?.2+.12*g(G.linie,ye,x):0);Math.abs(L-Ye)>.02&&(Ye=L,fs());let z=Math.min(1,Math.abs(d)*9);ae.gain.setTargetAtTime(z*.16,T,.12),me.frequency.setTargetAtTime(350+z*1500,T,.2),Us&&r1(h,x,d,E,T,z);{let V=x>=G.eng[0]&&x<G.zuend?Math.floor((x-G.eng[0])/(G.zuend-G.eng[0])*6):-1;V>di&&V>=0&&d>0&&(Ft(Vt[V],.03+.006*V,0,1.3),Us&&ie(V%2?rn+7:rn,.1+.035*V)),di=V}if(nt+=h,!Us&&nt>13&&(nt=0,De=(De+1)%Kt.length,q.forEach((V,Z)=>V.os.forEach(fe=>fe.frequency.setTargetAtTime(Kt[De][Z],T,1.3)))),rt-=h*(1+z*2)*(M?.35+.65*_s:1),rt<=0){rt=((E?.7:1.8)+Math.random()*(E?1.9:3.2))*(1+2.5*Re);let V=E?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!(($e||Je||vt)&&x>=G.ring[0])&&!(M&&Rs===2)&&Ft(Ie[V]*(De===1&&!Us?.943874:1),(E?.05:.035)*(1-.5*Re)*(M?.6+.4*_s:1),0,3)}},ereignis(h,x){if(!ge||le)return;let d=f.currentTime;if(Us&&z1(h,x,d),h==="bruch"){let E=f.createOscillator(),w=f.createGain();E.type="sine",E.frequency.setValueAtTime(96,d),E.frequency.exponentialRampToValueAtTime(30,d+1.5);let T=$e||vt?.36:wi?.6:1;w.gain.setValueAtTime(.9*T,d),w.gain.exponentialRampToValueAtTime(1e-4,d+2),E.connect(w),w.connect(b),E.start(d),E.stop(d+2.1);let L=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();L.buffer=Ei(1.6,1.5),z.type="lowpass",z.frequency.setValueAtTime(8e3,d),z.frequency.exponentialRampToValueAtTime(160,d+1.4),V.gain.value=.4*T,L.connect(z),z.connect(V),V.connect(b),V.connect(H),L.start(d),(lt==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:lt==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((Z,fe)=>Ft(Z,($e?.07:.11)*(T<1?.7:1),.03+fe*.07,4.5)),Ye=.5,fs()}else if(h==="werk"&&!wi){let E=f.createOscillator(),w=f.createGain();E.type="sine",E.frequency.setValueAtTime(110,d),E.frequency.exponentialRampToValueAtTime(41,d+1.2),w.gain.setValueAtTime(.55,d),w.gain.exponentialRampToValueAtTime(1e-4,d+1.6),E.connect(w),w.connect(b),E.start(d),E.stop(d+1.7);let T=f.createBufferSource(),L=f.createBiquadFilter(),z=f.createGain();T.buffer=Ei(1.3,1.8),L.type="lowpass",L.frequency.setValueAtTime(400,d),L.frequency.exponentialRampToValueAtTime(5200,d+.5),z.gain.value=.16,T.connect(L),L.connect(z),z.connect(b),z.connect(H),T.start(d),(l==="s"?x?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:x?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((V,Z)=>Ft(V,.1-Z*.012,.04+Z*.09,4.2))}else if(h==="ring"){lt==="w"?(Ft(1318.51,.075,0,3.6),Ft(2637.02,.03,.02,3),Ft(1760,.035,.09,3.2)):(Ft(1174.66,.075,0,3.6),Ft(2349.32,.04,.02,3),Ft(1760,.035,.09,3.2));let E=f.createBufferSource(),w=f.createBiquadFilter(),T=f.createGain();E.buffer=Ei(1.1,1.6),w.type="bandpass",w.Q.value=1.1,w.frequency.value=1500,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.04,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1),E.connect(w),w.connect(T),T.connect(b),T.connect(H),E.start(d)}else if(h==="enger")Ft(lt==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let E=f.createOscillator(),w=f.createOscillator(),T=f.createGain();E.type="sine",w.type="sine",E.frequency.value=lt==="v"?98:lt==="w"?110:l==="z2"?73.42:65.41,w.frequency.value=E.frequency.value*2;let L=f.createGain();L.gain.value=.3,w.connect(L),L.connect(T),T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.4,d+.02),T.gain.exponentialRampToValueAtTime(1e-4,d+1.4),E.connect(T),T.connect(b),T.connect(H),E.start(d),w.start(d),E.stop(d+1.5),w.stop(d+1.5);let z=f.createBufferSource(),V=f.createBiquadFilter(),Z=f.createGain();z.buffer=Ei(.7,3),V.type="lowpass",V.frequency.value=1500,V.Q.value=.5,Z.gain.value=.13,z.connect(V),V.connect(Z),Z.connect(b),Z.connect(H),z.start(d),(lt==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((fe,se)=>Ft(fe[0],fe[1],.02+se*.045,4.2))}else if(h==="muendung"&&!gt&&!Je&&!vt&&!M){let E=Ie[2+x%8];Ft(E,.05,0,3.4),Ft(E*1.5,.018,.06,2.6);let w=f.createOscillator(),T=f.createGain();w.type="sine",w.frequency.value=E/4,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.07,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1.6),w.connect(T),T.connect(b),w.start(d),w.stop(d+1.7)}else if(h==="zuenden")Ft(1174.66,.11,0,3.6),Ft(2349.32,.035,.015,2.2),Ft(1760,.045,.11,3.2);else if(h==="welle")Ft(Ie[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")Ft(Ie[4+x%9],.016,0,.8);else if(h==="funke")Ft(1174.66,.09,0,3),Ft(1760,.06,.12,3.4);else if(h==="feld")Ft(1174.66,.045,0,2.6),Ft(1760,.03,.12,2.8);else if(h==="bahn")Ft(Ie[2+x%7],.04,0,2.2);else if(h==="idee")Ht=v(x,0,1);else if(h==="wunsch"){let E=bn[Math.min(bn.length-1,Math.floor(Ht*bn.length))];Ua(E,.13),Ft(E*1.5,.04,.07,2.2)}},ducke(h){_e=h,f&&ge&&b.gain.setTargetAtTime(_i(),f.currentTime,h?wi?.7:.25:.8)},pegel(){if(!$)return 0;let h=new Float32Array($.fftSize);$.getFloatTimeDomainData(h);let x=0;for(let d=0;d<h.length;d++)x+=h[d]*h[d];return Math.sqrt(x/h.length)},muendung(h,x){return M&&ge&&!le&&f?F1(h,x,f.currentTime):null},s2(){return M?{wach:+_s.toFixed(2),mod:Rs,bau:+oa.toFixed(2),spann:+f0.toFixed(2),zu:ze,teil:ue,nachWerk:Cn,steh:+Ll.toFixed(1),ruhTakte:Na}:null},zustand(){return f?f.state:"keiner"},messer(){return $},leiser(){return Re},stille(h){Math.abs(h-$i)<.01||($i=h,f&&ge&&!_e&&b.gain.setTargetAtTime(_i(),f.currentTime,.6))},stilleWert(){return $i}}})(r);function yr(l){let M=l.length,f=[];for(let b=0;b<M;b++){let U=l[Math.max(0,b-1)],H=l[Math.min(M-1,b+1)],$=(H[1]-U[1])/(H[0]-U[0]);if(b>0&&b<M-1){let q=(l[b][1]-U[1])/(l[b][0]-U[0]),ae=(H[1]-l[b][1])/(H[0]-l[b][0]);$=q*ae<=0?0:Math.sign(q)*Math.min(Math.abs($),3*Math.abs(q),3*Math.abs(ae))}f.push($)}return function(b){let U=0;for(;U<M-2&&b>l[U+1][0];)U++;let H=l[U],$=l[U+1],q=$[0]-H[0],ae=v((b-H[0])/q,0,1),me=ae*ae,le=me*ae;return(2*le-3*me+1)*H[1]+(le-2*me+ae)*q*f[U]+(-2*le+3*me)*$[1]+(le-me)*q*f[U+1]}}let yv=1.35,sm=.25,Rf=[5,5],Cf=null,fl=null,rm=null,am=null,om=null,lm=null,cm=null,um=null,hm=null,go=45,Mv=112;function bv(){let l=nn.aspect,M=Math.tan(go*Math.PI/360),f=l<.8;Rf=ct.map(Ye=>Math.max(Ye.b/((f?.94:.7)*2*M*l),Ye.h/(.62*2*M)));let[b,U]=ct,H=Rf,$=pt,q=G,ae=f?1.25:1;fl=yr([[0,ke],[q.auftakt,ke+.1],[q.ideen[0],Et],[.106,Et+(Gt-Et)*.205],[.13,Et+(Gt-Et)*.494],[.152,Et+(Gt-Et)*.759],[q.ideen[1],Gt],[q.zuend,Dt],[q.schuss,Dt+Rn],[q.loesungen,Dt+Rn+.55],[q.linie,yt(Ae-1)+.35],[.32,-2.3],[.347,-1.15],[q.eintritt,Ot-.05],[q.bruch,0],[.378,3.4],[.392,5.2],[q.faecher,7.6],[q.lenken[0],A],[q.lenken[1],Te],[q.bahnen,Te+2.2],[.62,b.oben_s-2.8],[q.werk1[0],b.oben_s],[q.werk1[1],b.unten_s+.4],[q.werk1[2],b.unten_s+1.3],[q.andere,b.unten_s+4.8],[.762,U.oben_s-3.85],[q.werk2[0],U.oben_s],[q.werk2[1],U.unten_s+.4],[q.werk2[2],U.unten_s+1.3],[.875,U.unten_s+5],[.915,$-2.5],[q.schluss,$],[.945,$+1.5],[1,$+3]]);let me=f?.74:1,le=[[0,.05,4.4],[q.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[q.ideen[1],.03,6.4],[.1815,-.02,5.95],[q.zuend,-.06,5],[q.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Ye=>[Ye[0],fl(Ye[0])-Ye[1]*2*Ye[2]*me*M,Ye[2]*me]),ge=Ye=>[Ye,fl(Ye)-yv];Cf=yr(le.map(Ye=>[Ye[0],Ye[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ge(.408),ge(q.faecher),ge(q.lenken[0]),ge(q.lenken[1]),ge(q.bahnen),ge(.62),[.638,b.s-2.9],[q.werk1[1],b.s-.12],[q.werk1[2],b.s+.45],ge(q.andere),ge(.762),[.779,U.s-3],[q.werk2[1],U.s-.12],[q.werk2[2],U.s+.45],ge(.875),[.915,$-3.2],[.935,$-.1],[1,$]]));let _e=f?(6*Jt+1.6)/(2*M*l):Math.max(v(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),Re=6.2;Mv=f?0:112,rm=yr(le.map(Ye=>[Ye[1],Ye[2]]).concat([[-3.3,6.3*me],[-1.6,(f?5.3:6)*ae],[-.4,(f?5.35:5.45)*ae],[1.5,5.6*ae],[4.2,_e*.94],[6.5,_e],[b.s-6.2,_e],[b.s-1.6,H[0]],[b.s+.8,H[0]],[b.s+5.5,_e],[U.s-6.5,_e],[U.s-1.6,H[1]],[U.s+.8,H[1]],[$-2,Re],[$,Re]])),am=yr([[ke-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[$,0]]),om=yr([[ke-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[b.s-5.5,.5],[b.s-1.2,0],[b.s+.8,0],[b.s+4.5,.5],[U.s-5.5,.5],[U.s-1.2,0],[U.s+.8,0],[U.s+4.5,.5],[$-6,.5],[$-1,0],[$,0]]),lm=yr([[ke-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[b.s-5.5,1.5],[b.s-1.2,0],[b.s+.8,0],[b.s+4.5,1.5],[U.s-5.5,1.5],[U.s-1.2,0],[U.s+.8,0],[U.s+4.5,1.5],[$-6,1.5],[$-1,0],[$,0]]),Yc=r0(),cm=yr([[ke-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,He],[$,He]]),um=yr([[ke-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,He],[$,He]]),hm=yr([[ke-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[b.s-4,.42],[b.s-1.2,.24],[b.s+.8,.24],[b.s+5,.42],[U.s-4,.42],[U.s-1.2,.24],[U.s+.8,.24],[U.s+5,.42],[$-3,.4],[$-.5,.17],[$,.17]]),sm=.04*2*4.5*me*M*l,Tt.uRadK.value=f?.85:1,Dn(f),Nv()}let es=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(l=>{let M=l.getAttribute("data-lw-st").split(",");return{el:l,von:+M[0],bis:+M[1],ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(f=>({el:f,ab:+f.getAttribute("data-lw-ab")})),bleibt:l.querySelector(".lw-bleibt")}}),fm=es.find(l=>l.ort==="anfrage"),Ic=fm?fm.von:.935;function dm(l){let M=es.length?es[0].ort:"";return es.forEach(f=>{f.ort&&l>=f.von-.004&&(M=f.ort)}),M}c&&es.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let pm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Lc=e.querySelector(".lw-weg"),vo=0;function mm(){return vo||(vo=Math.max(1,(Lc?Lc.offsetHeight:i.scrollHeight)-innerHeight)),vo}window.addEventListener("resize",function(){vo=0}),window.addEventListener("load",function(){vo=0});let dl=1,Sv=0;function wv(){if(dl>es.length||Sv++%3)return;let l=dl>1?es[dl-1]:null,M=es[dl]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",c&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),dl++}let gm=-9,vm=-9,xm=0;function Ev(l,M){let f=innerHeight;Math.abs(l-gm)<1e-6&&Math.abs(M-vm)<.004&&f===xm||(gm=l,vm=M,xm=f,es.forEach((b,U)=>{let H=b.dv||(b.dv=1/Of(b.von)),$=b.db||(b.db=1/Of(b.bis)),q=b.von<=0?1:g(b.von-.004*H,b.von+.012*H,l),ae=b.bis>=1?1:1-g(b.bis-.012*$,b.bis+.004*$,l),me=Math.min(q,ae);if(me<=0&&b.sicht===0&&!(b.bleibt&&l>b.bis&&l<b.bis+.06))return;let le=me;if(b.bleibt){let _e=1-g(b.bis+.03*$,b.bis+.044*$,l),Re=Math.min(q,_e);le=Math.max(me,Re);let Ye=le>.001?me/le:0;b.el.style.setProperty("--lw-rest",Ye.toFixed(3)),b.el.style.setProperty("--lw-glanz",v((Re-me)*1.4,0,1).toFixed(3))}if(b.sicht=le,b.el.style.opacity=le.toFixed(3),c){let _e=le>.001;_e!==b.daV&&(b.daV=_e,b.el.style.visibility=_e?"":"hidden")}let ge=U===0?-g(0,G.auftakt*1.12,l)*.12*f:(ae-q)*.07*f+((b.von+b.bis)/2-l)*60;b.el.style.transform="translate3d("+(b.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+ge.toFixed(1)+"px,0)",b.el.classList.toggle("lw-da",me>.6),b.spaet.forEach(_e=>{_e.el.style.opacity=(g(_e.ab,_e.ab+.014/Of(_e.ab),l)*(b.bleibt&&le>.001?me/le:1)).toFixed(3)})}),pm.forEach(b=>{let U=+b.getAttribute("data-lw-sprung");b.setAttribute("aria-current",Math.abs(l-U)<.06?"true":"false")}))}function Dc(l,M){window.scrollTo({top:zf(l)*mm(),behavior:M?"auto":"smooth"})}es.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||Dc(M===0?0:(l.von+l.bis)/2,!0)})}),pm.forEach(l=>{l.addEventListener("click",function(){Dc(+l.getAttribute("data-lw-sprung"))})});let _m=document.querySelector("#menue [data-kontakt]");_m&&_m.addEventListener("click",function(l){l.preventDefault(),Dc(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=dm(Math.max(0,ln));M==="loesungen"&&!/\/lichtwerk\/([o-z]{1,2}\d?\/)?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let pl=e.querySelector(".lw-weiter"),Pf=pl?pl.querySelector("span"):null,ym=performance.now(),If=!1,Lf=0,yb=e.querySelector(".lw-start"),ir=null;function Zr(){let l=on.laeuft();i.classList.toggle("lw-ton-an",l),ir&&(ir.setAttribute("aria-pressed",l?"true":"false"),ir.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),ir.title=l?"Musik aus":"Musik an")}function Df(){i.classList.add("lw-gewaehlt"),Lf=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(ir=document.createElement("button"),ir.type="button",ir.className="rund lw-ton",ir.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(ir,l.firstChild),ir.addEventListener("click",function(){on.laeuft()||on.aus()?on.schalte():on.start(),Zr(),Df()}));let M=e.querySelector("[data-lw-los]"),f=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){on.aus()?on.schalte():on.start(),Zr(),Df(),on.ereignis("funke"),Tt.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),f&&f.addEventListener("click",function(){on.aus()||on.schalte(),Zr(),Df()});let b="";try{b=sessionStorage.getItem("lw-ton")||""}catch{}if(b&&i.classList.add("lw-gewaehlt"),b==="an"){on.start();let U=function(){on.start(),Zr(),window.removeEventListener("pointerdown",U,!0),window.removeEventListener("keydown",U,!0)};window.addEventListener("pointerdown",U,!0),window.addEventListener("keydown",U,!0)}Zr()})();let Uf=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Li=e.querySelector(".lw-live"),Ff=Li?Li.querySelector("iframe"):null,Tv=Li?Li.querySelector("[data-lw-live-name]"):null,Av=Li?Li.querySelector("[data-lw-live-neu]"):null,Ts=!1;function Mm(l){let M=ct[l],f=Uf[l];if(!Li||Ts)return;let b=f.getBoundingClientRect();Li.style.setProperty("--x",b.left+"px"),Li.style.setProperty("--y",b.top+"px"),Li.style.setProperty("--w",b.width+"px"),Li.style.setProperty("--h",b.height+"px"),Tv.textContent=M.name,Av.href=M.url.split("?")[0],Ff.title="Website "+M.name,Ff.src=M.url,Li.hidden=!1,Li.offsetWidth,Li.classList.add("lw-auf"),i.classList.add("lw-fest"),Ts=!0,on.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let U=Li.querySelector("[data-lw-live-zu]");U&&U.focus()}function Uc(l){if(Ts){if(Ts=!1,Li.classList.remove("lw-auf"),i.classList.remove("lw-fest"),on.ducke(!1),setTimeout(function(){Ts||(Li.hidden=!0,Ff.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}od.getDelta(),Lf=performance.now()+7e3}}if(Uf.forEach((l,M)=>{l.addEventListener("click",function(){on.start(),Zr(),Mm(M)})}),Li){let l=Li.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){Uc(!1)})}window.addEventListener("popstate",function(){Uc(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Ts&&Uc(!1)});let Yr=e.querySelector("form"),xo=0,Rv=0;function Cv(){if(!Yr)return;let l=f=>{let b=Yr.querySelector('[name="'+f+'"]');return b&&b.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>xo&&on.ereignis("feld"),xo=M,Yr.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Yr&&(Yr.addEventListener("input",function(){Tt.uPuls.value=Math.min(1,Tt.uPuls.value+.5),on.ereignis("tipp",Rv++),Cv()}),Yr.addEventListener("focusin",function(){Tt.uPuls.value=Math.max(Tt.uPuls.value,.6),on.start(),Zr()}));let Nf=!1,Kr=0,ln=-1,ml=0,bi=0,$r=0,Jr=0,Mr=0,Qr=0,jr=!1,sr=null,bm=0,Ca=0,ea=0,gl=0;window.addEventListener("wheel",function(l){!Ts&&l.deltaX&&(ea=v(ea+l.deltaX*.0018,-1,1)),!Ts&&ln>.985&&l.deltaY&&(rr=v(rr+l.deltaY*.0011,0,1))},{passive:!0});let rr=0,Fc=null;window.addEventListener("touchstart",function(l){Fc=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(Fc===null||!l.touches[0]||ln<.985)return;let M=l.touches[0].clientY;rr=v(rr+(Fc-M)*.0025,0,1),Fc=M},{passive:!0}),document.addEventListener("keydown",function(l){ln<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?rr=v(rr+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(rr=v(rr-.15,0,1)))}),document.addEventListener("keydown",function(l){Ts||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?ea=v(ea-.55,-1,1):l.key==="ArrowRight"&&(ea=v(ea+.55,-1,1)))});let Sm=1960,wm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Pv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Em=l=>M=>{let f=0;for(;f<l.length-2&&M>l[f+1][0];)f++;let b=l[f],U=l[f+1];return b[1]+(U[1]-b[1])*g(b[0],U[0],M)},Tm=[[.546,0],[.556,.75],[.616,.75],[.626,0]],Bf=Em((l=>{let M=l.findIndex(f=>f[0]>=Tm[0][0]);return l.slice(0,M).concat(Tm,l.slice(M)).map(f=>a&&(f[0]===.736||f[0]===.766)?[f[0],.9]:f)})(c?Pv:wm)),ar={r:Sm/1400},br=4e3,or=new Float64Array(br+1);{let l=1/br,M=U=>{let H=0,$=U(0);for(let q=1;q<=br;q++){let ae=U(q*l);H+=($+ae)*l/2,$=ae}return H};ar.f=1+(ar.r-1)/M(Em(wm));let f=0,b=Bf(0);for(let U=1;U<=br;U++){let H=Bf(U*l);f+=(b+H)*l/2,b=H,or[U]=f}{ar.r=1+(ar.f-1)*f;let U=ar.r*1400-Sm;if(Lc&&U>.5){let H=document.createElement("div");H.style.height=U.toFixed(1)+"vh",Lc.appendChild(H),vo=0}}for(let U=0;U<=br;U++)or[U]=U*l+(ar.f-1)*or[U]}function Of(l){return 1+(ar.f-1)*Bf(l)}function zf(l){let M=v(l,0,1)*br,f=Math.min(br-1,Math.floor(M));return v((or[f]+(or[f+1]-or[f])*(M-f))/ar.r,0,1)}function Iv(l){let M=v(l,0,1)*ar.r,f=0,b=br;for(;b-f>1;){let U=f+b>>1;or[U]<=M?f=U:b=U}return v((f+(M-or[f])/Math.max(1e-12,or[b]-or[f]))/br,0,1)}function Nc(){Kr=sr!==null?sr:Iv(v((window.scrollY||i.scrollTop)/mm(),0,1))}window.addEventListener("scroll",function(){Nc(),ym=performance.now(),(window.scrollY||0)>30&&(If=!0,Kr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Sr=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,f=l.clientY/innerHeight*2-1;if(bm+=Math.hypot(M-$r,f-Jr),$r=M,Jr=f,jr=!0,Nf=l.pointerType==="mouse",Sr&&l.pointerType==="mouse"){Sr.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",Sr.classList.add("lw-an");let b=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Sr.classList.toggle("lw-tauchen",!!(b&&b.hasAttribute("data-lw-tauch"))),Sr.classList.toggle("lw-klick",!!(b&&!b.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){jr=!1,Sr&&Sr.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(jr=!1)});let Bc=new fc,bb=m(),qs=m(),Am=new Bs,_o=m();function Lv(l,M,f){return Bc.setFromCamera({x:l,y:-M},nn),nn.getWorldDirection(qs),Am.setFromNormalAndCoplanarPoint(qs,_o),Bc.ray.intersectPlane(Am,f)}window.addEventListener("pointerdown",function(l){if(Ts)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let f=Lv(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,m());f&&(Tt.uWelle1.value.set(f.x,f.y,f.z,Tt.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!on.aus()&&(on.start(),Zr()),on.ereignis("welle"))});let Rm=e.querySelector(".lw-buehne"),ps={w:0,h:0,pr:0,sch:0};function kf(){let l=Rm.clientWidth||innerWidth,M=Rm.clientHeight||innerHeight,f=l/M,b=Mi.getPixelRatio(),U=M;c&&ps.w===l&&ps.pr===b&&ps.sch===Gs&&Math.abs(M-ps.h)<ps.h*.22&&(U=ps.h),(ps.w!==l||ps.h!==U||ps.pr!==b||ps.sch!==Gs)&&(ps.w=l,ps.h=U,ps.pr=b,ps.sch=Gs,Mi.setSize(l,U,!1),Ra.setPixelRatio(b),Ra.setSize(l,U),Mf.setSize(Math.max(2,Math.round(l*b*(c?.5:.75))),Math.max(2,Math.round(U*b*(c?.5:.75))))),Aa.uniforms.uAufl.value.set(l*b,U*b),nn.aspect=f,go=f>=1.25?45:v(2*Math.atan(Math.tan(27*Math.PI/180)/f)*180/Math.PI,45,92),nn.fov=go,nn.updateProjectionMatrix();let H=U*b;Tt.uSeit.value=f,Tt.uTanH.value=Math.tan(go*Math.PI/360),Tt.uBildPx.value=H,Tt.leereGroesse.value=H*.012,Tt.staubGroesse.value=H*.014,Tt.ideenGroesse.value=H*.028,Tt.flussGroesse.value=H*.01,bv(),ln=-1,yo.forEach($=>{$.breit=0})}let Cm=e.querySelector(".lw-schilder"),yo=[],vl=m();function Oc(l,M){let f=document.createElement("span");f.className="lw-schild"+(M?" "+M:""),f.innerHTML=l,Cm&&Cm.appendChild(f);let b={el:f,ort:m(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(U,H,$){let q=v(U||0,0,1),ae=1;if(b.k=1,q>.004){vl.copy(b.ort).applyMatrix4(nn.matrixWorldInverse);let me=-vl.z;if(me<.3)q=0;else{q*=g(b.nah*.5,b.nah,me)*(1-g(b.fern*.7,b.fern,me)),ae=b.fest?1:v(5.5/me,b.kMin||.55,b.kMax||1.3),b.zug&&(ae*=1-.3*b.zug),b.k=ae,vl.applyMatrix4(nn.projectionMatrix),b.breit||(b.breit=Math.max(f.offsetWidth,b.platz?b.platz.offsetWidth:0)||1);let le=b.breit*ae/2;b.x=b.randX?b.randX>0?innerWidth-16-le:16+le:v((vl.x*.5+.5)*innerWidth+(H||0)+b.seite*(le+b.luft),le+10,innerWidth-le-10),b.y=(-vl.y*.5+.5)*innerHeight+($||0)+b.hoch,q*=g(c?112:64,c?150:104,b.y)}}if(q<=.004){b.da&&(b.da=!1,f.style.opacity="0",f.style.visibility="hidden");return}b.da||(b.da=!0,f.style.visibility="visible"),f.style.opacity=q.toFixed(3),f.style.transform="translate3d("+b.x.toFixed(1)+"px,"+b.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+ae.toFixed(3)+")"}};return yo.push(b),b}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){yo.forEach(l=>{l.breit=0})});let zc=e.querySelector(".lw-satzpunkt"),Mo=es.length?es[0].el:null,hi=m(),xl=m(),Sb=m(),Hi=m(),Pa=0,wb=0,Eb=0,Tb=0,Dv=-1,Ia=0,Ab=0,Pm=0,Im=0,Lm=0,ta=m(),Dm=m(),Rb=m(),ms=m(),Um=m(),bo=new Pi,Fm=new Pi;function Cb(l,M){if(Pa<.3)return-1;let f=-1,b=c?38:26;for(let U=0;U<xn;U++){let H=et[U];if(H.sx<-900)continue;let $=Math.hypot(H.sx-l,H.sy-M);$<b&&(b=$,f=U)}return f}let Uv=null,Pb=6,kc=-9,Hf=.5,Vf=2.2,Hc=-1,Nm=0,Gf=!1,Bm=0,Om=0,Ib=null,So=-9,Wf=-99,qf=0,zm=.8,Fv=.02,km=.095,Vi=0,Xs=0,La=0,Vc=Rt,Da=null,lr=-99,Xf=-99,na=null,Zf=0,Hm=new Pi,Vm=new Pi,Yf=m(),Gm=new Pi,_l=0,wo=0,Kf=-9,Wm=!1,yl=m(0,-Dt,0),Ml=0,bl=0;function qm(l,M){let f=g(ke+.05,ke+.7,l)*(1-g(Et+.9,Gt-.45,l));return M.set(Math.sin((l-ke)*1.9)*sm*f,-l,0)}function Lb(l,M,f){Bc.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},nn);let b=Bc.ray;return Math.abs(b.direction.z)<1e-5?null:f.copy(b.direction).multiplyScalar(-b.origin.z/b.direction.z).add(b.origin)}function Nv(){et.forEach(function(l){qm(Et+(Gt-Et)*l.g,l.heim).add(l.ab)})}let Sl=Oc(xe.funke,c?"lw-marke lw-mittig":"lw-marke");c?Sl.hoch=30:(Sl.seite=1,Sl.luft=20),Sl.wo=function(){return Sl.ort.copy(hi),g(G.funke[0]+.001,G.funke[0]+.012,ln)*(1-g(G.funke[1]-.01,G.funke[1]+.001,ln))};function Gc(l,M){let f=Oc(l,"lw-wunsch");return f.kMin=.98,c?(f.seite=M?1:-1,f.luft=-22,f.hoch=-19,f.kMax=1):(f.seite=M?1:-1,f.luft=13,f.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),f}let Xm=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',Bv=xe.fest.slice(),Wc=[];function Ov(){let l=Bv.shift();if(!l){let M=xe.versteckt.filter(f=>Wc.indexOf(f)<0);l=M[Math.floor(Math.random()*M.length)]||xe.versteckt[0]}return Wc.push(l),Wc.length>10&&Wc.shift(),l}let zv=[];for(let l=0;l<6;l++){let M=Gc("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let f=et[M.pt];M.ort.copy(f.ort);let b=f.sx>=innerWidth/2;return b!==M.rechts&&(M.rechts=b,M.seite=b?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",b),M.el.classList.toggle("lw-nach-links",!b))),M.a},zv.push(M)}let Di=et.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),$f=(function(){let l=xe.versteckt.slice();for(let M=l.length-1;M>0;M--){let f=Math.floor(R()*(M+1)),b=l[M];l[M]=l[f],l[f]=b}return xe.fest.concat(l).map(function(M){let f=Gc(Xm(M),!0);f.el.classList.add("lw-versteckt"),f.text=M,f.id=null,f.hoch0=f.hoch;let b=null;return f.wo=function(){let U=f.id;return!U||U.lbl<.004?(b=null,f.zug=0,0):(f.ort.copy(U.ort),b===null&&(b=U.sx>=cs||U.sx<-900,f.seite=c?0:b?1:-1,f.breit=0,c||(f.el.classList.toggle("lw-nach-rechts",b),f.el.classList.toggle("lw-nach-links",!b)),f.el.classList.remove("lw-plopp"),f.el.offsetWidth,f.el.classList.add("lw-plopp")),f.hoch=f.hoch0+(U.schieb||0),f.zug=U.zug||0,U.lbl*(U.dimm===void 0?1:U.dimm)*g(As-8,As-34,U.sy+f.hoch+12))},f})})(),qc=()=>$f.find(l=>!l.id)||$f.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||$f.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function kv(l){if(l.schild)return!0;let M=qc();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}et.forEach(function(l){if(!l.text)return;let M=Gc(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let f=null,b=!1;M.wo=function(){if(l.sicht<.004)return b=!1,0;b||(b=!0,M.el.innerHTML=Xm(Ov()),M.breit=0),M.ort.copy(l.ort);let U=l.sx>=innerWidth/2;return U!==f&&(f=U,M.seite=U?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",U),M.el.classList.toggle("lw-nach-links",!U))),l.sicht}});let cs=0,wr=0,Jf=es.find(l=>l.ort==="ideen")||null,Zm=Jf?Jf.el.querySelector("h2"):null,As=600,Hv=["funke","linie","loesungen"].map(l=>es.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function Vv(){let l=Zm?Zm.getBoundingClientRect().top-(Jf.sicht<.5?innerHeight*.075:0):innerHeight*.74;Hv.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),As=l}function Qf(l,M){let f=innerWidth,b=innerHeight;if(l.sx<-900)return!1;let U=l.schild||qc(),H=(U&&(U.breit||U.el.offsetWidth)||230)*v(5.5/Math.max(.5,Tt.uFokus.value-l.nah),.98,1.3);if(c)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>As-60:l.vz<.1||l.sy<120||l.sy>As-26)?!1:!(Math.abs(l.sy-19-wr)<32&&Math.abs(v(l.sx,H/2+10,f-H/2-10)-cs)<H/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(b*.69,As-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>As-30||l.sx<8||l.sx>f-8)return!1;let $=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=cs;if(($?f-l.sx:l.sx)<13+H+(M?18:0))return!1;let q=$?l.sx:l.sx-13-H,ae=$?l.sx+13+H:l.sx;return!(Math.abs(l.sy-wr)<34&&cs>q-26&&cs<ae+26)}function Gv(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(c)return l.sy>=110&&l.sy<=As-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>As-30||l.sx<8||l.sx>M-8)return!1;let f=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+f*.9}let Ym=new Pi,jf=m(),Km=m(),wl=m();function Wv(l){let M=Ia;if(M<.05)return 1.5;Km.set(ms.x/M,ms.y/M,0),jf.copy(l.weit).applyQuaternion(bo);let f=innerHeight/(2*Math.tan(nn.fov*Math.PI/360)),b=Tt.uFokus.value,U=Math.max(.01,jf.length()),H=0;for(let $=1;$<=6;$++){let q=$*.25;Ym.setFromAxisAngle(Km,M*q),wl.copy(jf).applyQuaternion(Ym);let ae=f/Math.max(1,b-wl.z),me=cs+wl.x*ae,le=wr-wl.y*ae;if(wl.z/U<.06||le<96||le>As-36||me<40||me>innerWidth-40)break;H=q}return H}function qv(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>As-56)return!1;if(c)return!0;let f=l.schild||qc(),b=(f&&(f.breit||f.el.offsetWidth)||230)*1.06,U=l.sx>=cs;if((U?M-l.sx:l.sx)<13+b+10)return!1;let H=U?l.sx:l.sx-13-b,$=U?l.sx+13+b:l.sx;return!(Math.abs(l.sy-wr)<34&&cs>H-26&&cs<$+26)}function Xv(l){let M=l.schild||qc(),f=(M&&M.breit||230)*1.1,b=l.sx>=cs,U=c?v(l.sx,f/2+10,innerWidth-f/2-10)-f/2:b?l.sx:l.sx-15-f,H=U+f+(c?0:15),$=l.sy+(c?-19:0);for(let q=0;q<Di.length;q++){let ae=et[Di[q]];if(ae===l||!(ae.zeigen&&ae.t===0||ae.lbl>.02)||ae.sx<-900)continue;if(Math.abs(ae.sy-l.sy)<26&&Math.abs(ae.sx-l.sx)<70)return!1;let me=ae.schild;if(!me)continue;let le=(me.breit||230)*(me.k||1)/2,ge=me.da?me.x:ae.sx+(me.seite||0)*(le+13),_e=me.da?me.y:ae.sy;if(Math.abs(_e-$)<42&&U<ge+le+16&&H>ge-le-16)return!1}return!0}function $m(l){let M=l.schild;if(!M||l.sx<-900)return 0;let f=(M.breit||230)*(M.k||1)/2,b=(M.seite||0)*(f+(M.luft||13));for(let U=0;U<Di.length;U++){let H=et[Di[U]];if(H===l||!(H.lbl>.03)||!H.schild||!H.schild.da)continue;let $=H.schild,q=$.breit*($.k||1)/2;for(let ae=1;ae<=5;ae++){let me=ae/6,le=l.sx+(cs-l.sx)*me+b,ge=l.sy+(wr-l.sy)*me+(M.hoch||0);if(Math.abs(le-$.x)<f+q+10&&Math.abs(ge-$.y)<30)return 0}}return 1}En.forEach(function(l,M){let f=Gc(l.text,l.seite>0),b=yt(M),U=M===0,H=M===Ae-1;f.el.classList.add("lw-antwort","lw-zufluss"),l.schild=f,c?(f.randX=l.seite,f.hoch=-34,f.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(f.luft=6,f.hoch=2),f.wo=function(){let $=Tt.uFront.value,q=$-b;return!(ln>G.zuend)||q<-N-Ze||q>1.6?0:(f.ort.copy(l.p[0]),c?(U?g(-N+.05,-N+.3,q):g(-Ze-.02,-Ze+.08,q))*(1-(H?g(.25,.5,q):g(-.08,.02,q))):g(-N,-N+.28,q)*(1-g(.9,1.3,q)))}});let Zv=1.9,Jm=.14,Yv=.96,Kv=2.2,Qm=.995,ed=l=>Qm-km-l*Fv,jm=-9,e0=0;function $v(l,M,f){let b=Math.tan(nn.fov*Math.PI/360),U=v(f,ke,Ot);qm(U,xl),nn.getWorldDirection(qs);let H=2*Math.max(.5,Hi.copy(xl).sub(nn.position).dot(qs))*b/innerHeight,$=1-g(Et+.9,Gt-.45,U);xl.x+=Mr*20*H*$*Ca,xl.y-=Qr*12*H*$*Ca,hi.copy(xl),fi.copy(hi).project(nn),cs=(fi.x*.5+.5)*innerWidth,wr=(-fi.y*.5+.5)*innerHeight;let q=ho.material.uniforms,ae=1,me=0,le=2.4,ge=M*.045/G.auftakt,_e=Math.exp(-Math.pow((ge-.036)/.0055,2));Om<.034&&ge>=.034&&ge<.05&&bi>0&&(on.ereignis("zuenden"),kc=Lt,Hf=Lt*7.31%1),Om=ge,ge<.05?(ae=g(.031,.037,ge),me=0,le=2.4,zc&&(zc.style.opacity=(1-g(.016,.025,ge)).toFixed(3)),Mo&&(Mo.style.setProperty("--lw-weg",g(.004,.026,ge).toFixed(3)),Mo.style.setProperty("--lw-fort",g(.002,.012,ge).toFixed(3))),Gf=!1):Gf||(Gf=!0,zc&&(zc.style.opacity="0"),Mo&&(Mo.style.setProperty("--lw-weg","1"),Mo.style.setProperty("--lw-fort","1")));let Re=(f-Et)/(Gt-Et),Ye=ve(M),De=Ye>0&&M<Ne;qf=Re;let nt=!De&&M>=Ne?xn:0,rt=0,sn=0,gt=0,$e=!1;{let tt=v((M-G.ring[0])/(G.ring[1]-G.ring[0]),0,1);La=1-(1-tt)*(1-tt)*(1-tt)}{let tt=v((M-G.eng[0])/(G.zuend-G.eng[0]),0,1);Vi=tt*tt*(.55+.45*tt)}if(Xs=g(G.zuend-.003,G.zuend+.0015,M),Vc=(an+(Rt-an)*Math.pow(1-Vi,1.25))*(.1+.9*La),De){let tt=Tt.uZug.value*.18/(Gt-Et),Bn=g(.03,.4,Math.abs(Tt.uZug.value)),Pt=g(.3,1,Ye)*(1-g(Ne-.0035,Ne-4e-4,M));Pa=g(js[0],js[1],Re)*(1-g(js[2],js[3],Re));{let In=jr?$r-Pm:0,C=jr?Jr-Im:0;Pm=$r,Im=Jr;let ue=Math.abs(In)<.4&&Math.abs(C)<.4?1:0,ze=1-Math.exp(-l*5),Qt=Math.max(l,.008),pn=1-Math.exp(-l*9);Ml+=($r-Ml)*pn,bl+=(Jr-bl)*pn;let pi=Math.max(Math.abs(Ml),Math.abs(bl)),At=Math.hypot(Ml,bl)||1,Wn=Zv*Math.pow(v((pi-Jm)/(Yv-Jm),0,1),Kv)*Ca*(Nf?1:0),Ti=(-(In/Qt)*1.35*ue-Ml/At*Wn-gl*1+(c?.3:.03))*Pt,Ui=(-(C/Qt)*1.35*ue-bl/At*Wn-v(bi*22,-.5,.5)*Pt*(1-g(.45,.62,Re)))*Pt;ms.x+=(Ui-ms.x)*ze,ms.y+=(Ti-ms.y)*ze;{let Sn=Math.hypot(ms.x,ms.y);Sn>3.4&&ms.multiplyScalar(3.4/Sn)}let oi=Math.hypot(ms.x,ms.y);oi>1e-5&&(Um.set(ms.x/oi,ms.y/oi,0),Fm.setFromAxisAngle(Um,oi*l),bo.premultiply(Fm).normalize(),Lm+=oi*l),Ia=oi}nn.getWorldDirection(qs),Dm.copy(nn.position).sub(hi).normalize(),Yf.set(0,-f,0),Hm.copy(Gm).invert().premultiply(ia),Gm.copy(ia);let Yn=Ii;for(let In=0;In<xn;In++){let C=et[In],ue=v((Re-(C.g-C.reise))/C.reise,0,1);ue>0&&!C.los&&(C.flugMit=!!(C.zeigen&&C.schild));let ze=ue>0&&C.flugMit,Qt=ze?ue*(.55+.45*ue):ue*ue*(.3+.7*ue);if(C.eFlug=Qt,ue>0&&ue<1){(C.eAlt===null||C.eAlt===void 0)&&(C.eAlt=Qt,C.ev=0,C.bew=0);let Sn=(Qt-C.eAlt)/Math.max(l,.001),Kn=Math.sign(C.ev)*g(.05,.25,Math.abs(C.ev));C.eAlt=Qt,C.ev+=(Sn-C.ev)*(1-Math.exp(-l*6)),C.bew+=(Kn-C.bew)*(1-Math.exp(-l*(Kn*C.bew>=0&&Math.abs(Kn)>Math.abs(C.bew)?7:4.5)))}else C.eAlt=null,C.ev=0,C.bew=0;let pn=g(C.geb,C.geb+.26,Ye);C.eb=pn;let pi=.8+.2*Math.sin(Lt*(.45+C.k%.9)+C.k)+.55*Math.pow(Math.max(0,Math.sin(Lt*(.11+C.k*7.7%.09)+C.k*3.1)),60),At=pn*(1-g(.88,1,ue)),Wn=.024*(1-Qt);if(ta.copy(C.heim),!C.text||C.versteckt){fi.copy(hi).addScaledVector(C.weit,1+.6*(1-pn)*(1-pn)),ta.lerp(fi,Pa);let Sn=C.weit.dot(Dm),Kn=Sn/Math.max(.01,C.weit.length());C.dvz=(C.dvz||0)+((Kn-(C.vz||0))/Math.max(l,.001)-(C.dvz||0))*(1-Math.exp(-l*4)),C.vz=Kn,C.nah=Sn}if(ue>0){if(C.los||(C.los=m().copy(ta),C.tVor=ue,C.tBew=Lt,ue<.7&&(C.flugMit||C.hell>1.2)&&(C.schweif=Vr())),ue>C.tVor+1e-6&&(C.tBew=Lt),ze){let Sn=g(0,.4,ue)*v((ue-C.tVor)/Math.max(l,.001)/.25,0,1);Sn>.001&&(Vm.identity().slerp(Hm,Sn),C.los.sub(Yf).applyQuaternion(Vm).add(Yf))}C.tVor=ue,ta.copy(C.los)}else C.los=null,C.flugMit=!1;if((ue<=0||ue>=1)&&C.schweif>=0){let Sn=C.schweif*(vn+1)*2;for(let Kn=0;Kn<(vn+1)*2;Kn++)Yn.aa[Sn+Kn]=0;ji(C)}C.t=ue;let Ti=Math.exp(-Math.max(0,Lt-C.klick)*1.6),Ui=v(ue-tt/C.reise,0,1);C.ort.set(ta.x+Math.sin(Lt*.33+C.k)*Wn,ta.y+Math.sin(Lt*.29+C.k*1.7)*Wn,ta.z).lerp(hi,Qt);{let Sn=ze?Ui*(.55+.45*Ui):Ui*Ui*(.3+.7*Ui);Hi.copy(ta).lerp(hi,Sn)}if(C.schweif>=0&&C.los){let Sn=Math.abs(C.bew||0),Kn=(C.bew||0)<0,$t=(ze?.24:.17)*g(0,.7,Sn),pe=At*g(0,.09,ue)*(1-g(.8,.97,ue))*(ze?.62:.2*Math.min(1.5,C.hell))*g(0,.45,Sn),re=(ze?7.5:4.2)*(c?.8:1);Er.copy(hi).sub(C.los).normalize();for(let Qe=0;Qe<=vn;Qe++){let cn=(C.schweif*(vn+1)+Qe)*2,Un=Qe*$t/vn,qt=Kn?Math.min(1,Qt+Un):Math.max(0,Qt-Un);fi.copy(C.los).lerp(hi,qt),Yn.pos.set([fi.x,fi.y,fi.z,fi.x,fi.y,fi.z],cn*3),Yn.tan.set([Er.x,Er.y,Er.z,Er.x,Er.y,Er.z],cn*3),Yn.aa[cn]=Yn.aa[cn+1]=(Kn?Qt+Un<1:Qt>Un)?pe:0,Yn.bb[cn]=Yn.bb[cn+1]=re*(1-.82*Qe/vn)}$e=!0}At>.05?(fi.copy(C.ort).project(nn),C.sx=(fi.x*.5+.5)*innerWidth,C.sy=(-fi.y*.5+.5)*innerHeight):C.sx=-999,C.hov=C.lbl,zi.set([C.ort.x,C.ort.y,C.ort.z,Hi.x,Hi.y,Hi.z],In*6);let oi=C.schweif>=0&&ue>0?g(0,.12,ue)*g(0,.5,Math.abs(C.bew||0)):0;ki[In*2]=At*C.hell*(pi+1.3*Qt)*(1+1.4*C.hov+2.2*Ti+(ze?.9:.5)*oi),ki[In*2+1]=At*C.hell*(ue>0&&ue<1?1:0)*Bn*(C.schweif>=0?.35:1),Gr[In*2]=C.gr*(1+.6*C.hov+.9*Ti+(ze?.35:.15)*oi),vf[In*2]=vf[In*2+1]=Math.min(1,C.hov*1.6+(ze?1:0)),C.sicht=C.versteckt?C.hov*At:g(C.auf,C.auf+.07,Re)*(1-g(.55,.92,ue)),nt+=g(0,.028,Re-C.g);{let Sn=(Re-C.g)/.06;Sn>0&&Sn<1&&(rt+=Math.sin(Sn*Math.PI)*(1-Sn))}Re>=C.g&&sn++,ue>=.94&&gt++}rt=Math.min(rt,1.1),wo+=(rt-wo)*(1-Math.exp(-l*5)),rt=wo;{let In=c?2:6,C=1-Math.exp(-l*7),ue=Re>zm,ze=innerWidth,Qt=Ia<.5,pn=Qt?1.5:.7;Vv(),Re<zm-.02&&et.forEach($t=>{$t.fin=!1}),Di.forEach($t=>{let pe=et[$t];pe.t>=.985?pe.zeigen&&(pe.zeigen=!1,pe.sperre=Lt+2):pe.t>0&&pe.t<.9&&bi<0&&pe.flugMit&&!pe.zeigen&&pe.schild&&pe.schild.id===pe?(pe.zeigen=!0,pe.seit=Lt,pe.dimm=1):pe.zeigen&&pe.t===0&&!(ue&&pe.fin?pe.sx>0&&pe.sx<ze&&pe.sy>60&&pe.sy<As-24&&pe.vz>-.3:Lt-pe.seit<pn?Gv(pe):Qf(pe,!1))&&(pe.zeigen=!1,pe.fin=!1,pe.sperre=Lt+1.2)}),Re<So-.02&&(So=-9);let pi=-1,At=9;for(let $t=0;$t<xn;$t++){let pe=et[$t],re=pe.g-pe.reise;pe.t===0&&re>Re&&re<At&&(At=re,pi=$t)}let Wn=($t,pe)=>$m(et[pe])-$m(et[$t])||et[$t].seit-et[pe].seit,Ti=$t=>!Di.some(pe=>et[pe].fin&&et[pe].finPlatz===$t&&(et[pe].zeigen||et[pe].t>0&&et[pe].t<1));if(ue){let $t=Di.filter(pe=>{let re=et[pe];return re.zeigen&&re.t===0&&!re.fin}).sort(Wn);for(let pe=$t.length-1;pe>=0;pe--){let re=et[$t[pe]],Qe=0;for(;Qe<In&&!(Ti(Qe)&&ed(Qe)>=Re+.003);)Qe++;let cn=Qe<In?ed(Qe):Re+.003,Un=Math.min(km,Qm-cn);if(Un<.03){re.zeigen=!1;continue}re.g=cn+Un,re.reise=Un,re.fin=!0,re.finPlatz=Qe<In?Qe:-1}}else if(pi>=0&&!et[pi].zeigen&&At-Re<.03&&bi>0&&At-So>.055){let $t=Di.filter(re=>et[re].t>0&&et[re].t<.985&&et[re].flugMit&&et[re].schild).map(re=>et[re].schild.seite),pe=Di.filter(re=>{let Qe=et[re];return Qe.zeigen&&Qe.t===0&&Qe.lbl>.5&&Lt-Qe.seit>.9&&(c?!$t.length:$t.indexOf(Qe.schild.seite)<0)}).sort(Wn)[0];if(pe!==void 0){let re=et[pi],Qe=et[pe];[re.g,Qe.g]=[Qe.g,re.g],[re.reise,Qe.reise]=[Qe.reise,re.reise],Qe.reise=.17,Qe.g=At+.17,So=At}}let Ui=Di.filter($t=>{let pe=et[$t];return pe.zeigen&&pe.t===0||pe.lbl>.02&&(!c||pe.t===0)}).length,oi=Qt?Ye<.95?.4:.22:.14,Sn=!ue;if(ue)for(let $t=0;$t<In;$t++)Ti($t)&&ed($t)>=Re+.03&&(Sn=!0);let Kn=ue&&!Sn&&Ui<2;if(Kn&&(Sn=!0),Ui<In&&Sn&&Ye>.2&&Lt-Kf>oi){let $t=Di.filter(pe=>{let re=et[pe];return!re.zeigen&&re.t===0&&re.eb>.55&&!(re.sperre>Lt)&&(ue&&!Kn||re.g-re.reise-Re>(Kn?.015:.035))&&(Qt?Qf(re,!0):qv(re)&&(re.dauer=Wv(re))>=(Ui<2?.5:.75))}).sort((pe,re)=>Qt?et[re].nah-et[pe].nah:et[re].dauer-et[pe].dauer||et[re].nah-et[pe].nah);for(let pe=0;pe<$t.length&&Ui<In&&Lt-Kf>oi;pe++){let re=et[$t[pe]];if(Xv(re)&&kv(re)&&(re.zeigen=!0,re.seit=Lt,re.schieb=0,re.dimm=1,re.fin=Kn,re.finPlatz=-1,re.vzMin=Qt?.1:-.02,Ui++,Kf=Lt,Ia>.2&&Lt-jm>.28&&(jm=Lt,on.ereignis("tipp",$t[pe])),!ue)){let Qe=null;for(let cn=0;cn<xn;cn++){let Un=et[cn];!Un.zeigen&&Un.t===0&&(!Qe||Un.g-Un.reise>Qe.g-Qe.reise)&&(Qe=Un)}Qe&&Qe.g-Qe.reise>re.g-re.reise&&([re.g,Qe.g]=[Qe.g,re.g],[re.reise,Qe.reise]=[Qe.reise,re.reise])}}}et.forEach($t=>{$t.vorn=0}),Di.forEach($t=>{let pe=et[$t];pe.dimmZ=1,pe.schiebZ=0});{let $t=Di.filter(pe=>et[pe].lbl>.03&&et[pe].schild&&et[pe].schild.da);$t.forEach(pe=>{let re=et[pe],Qe=re.schild,cn=Qe.breit*(Qe.k||1)/2+14,Un=11*(Qe.k||1)+14;Math.abs(cs-Qe.x)<cn&&Math.abs(wr-Qe.y)<Un&&(re.dimmZ=0,re.t>0&&(re.wegF=!0))});for(let pe=0;pe<$t.length;pe++)for(let re=pe+1;re<$t.length;re++){let Qe=et[$t[pe]],cn=et[$t[re]],Un=Qe.schild,qt=cn.schild,Ct=Un.y-(Qe.schieb||0),jt=qt.y-(cn.schieb||0),jn=Qe.t>0&&Lt-(Qe.tBew||-9)<.4,Ue=cn.t>0&&Lt-(cn.tBew||-9)<.4,Fe=jn||Ue;if(Math.abs(Un.x-qt.x)>(Un.breit*(Un.k||1)+qt.breit*(qt.k||1))/2+(Fe?34:12)||Math.abs(Ct-jt)>=(Fe?62:44))continue;if(Fe){(jn&&Ue?Qe.t>cn.t?Qe:cn:jn?cn:Qe).dimmZ=0;continue}let Se=(44-Math.abs(Ct-jt))/2,Ve=Ct<=jt?Qe:cn,qe=Ve===Qe?cn:Qe;if(Ve.schiebZ-=Se,qe.schiebZ+=Se,Math.abs(Un.y-qt.y)<(Qt?21:34)&&Math.abs(Un.x-qt.x)<(Un.breit*(Un.k||1)+qt.breit*(qt.k||1))/2+(Qt?-4:10)){let Y=Qe.seit>cn.seit?Qe:cn;Y.dimmZ=0,Qt||(Y.dimm=Math.min(Y.dimm===void 0?1:Y.dimm,.5))}}Di.forEach(pe=>{let re=et[pe];re.t>0&&re.wegF?re.dimmZ=0:re.t===0&&(re.wegF=!1)})}_l=0,Di.forEach($t=>{let pe=et[$t];pe.dimm=(pe.dimm===void 0?1:pe.dimm)+(pe.dimmZ-(pe.dimm===void 0?1:pe.dimm))*(1-Math.exp(-l*(pe.dimmZ<pe.dimm?15:9))),pe.schieb=(pe.schieb||0)+(pe.schiebZ-(pe.schieb||0))*(1-Math.exp(-l*5));let re=pe.zeigen?(pe.t>0?1:pe.fin?g(-.35,-.05,pe.vz):g(pe.vzMin===void 0?.1:pe.vzMin,(pe.vzMin===void 0?.1:pe.vzMin)+.2,pe.vz))*g(.3,.7,Pa):0;if(pe.lbl+=(re-pe.lbl)*C,pe.t>0){let Qe=pe.sx>-900?Math.hypot(pe.sx-cs,pe.sy-wr):0;(pe.d0===null||pe.d0===void 0)&&(pe.d0=Math.max(Qe,40));let cn=Math.min(g(.08,.26,Qe/pe.d0),g(22,58,Qe))*(1-g(.9,.975,pe.t));cn*=1-g(.15,.5,Hi.copy(pe.ort).distanceTo(nn.position)-hi.distanceTo(nn.position)),pe.lbl=Math.min(pe.lbl,cn),pe.zug=1-cn}else pe.d0=null,pe.zug=0;pe.vorn=pe.lbl,pe.zeigen&&pe.t>0&&(pe.mit=!0),pe.mit&&pe.t<.985&&(_l=Math.max(_l,g(.8,.985,pe.t))),pe.mit&&pe.t>=.95?(pe.mit=!1,bi>0&&!pe.wTon&&(pe.wTon=!0,Wf=Lt,on.ereignis("wunsch",$t))):pe.t===0&&(pe.mit=!1,pe.wTon=!1)})}ii.attributes.position.needsUpdate=!0,ii.attributes.aA.needsUpdate=!0,ii.attributes.aG.needsUpdate=!0,ii.attributes.aS.needsUpdate=!0,xf.striche.material.uniforms.uStrich.value=Bn,($e||Yn.m.visible)&&["position","aTan","aA","aB"].forEach(In=>{Yn.g.attributes[In].needsUpdate=!0}),Yn.m.visible=$e,gt>Hc&&Hc>=0&&bi>0&&Lt-Nm>.075&&(Nm=Lt,on.ereignis("idee",gt/xn)),Hc=gt}else Hc=Re<=-.02?0:xn,Pa=0,Dv=-1,So=-9,_l=0,Ia=0,ms.set(0,0,0),wo*=Math.exp(-l*1.6),M<Ne&&(wo=0),rt=wo,Ii.m.visible&&(Ii.m.visible=!1,Ii.aa.fill(0),et.forEach(ji)),Di.forEach(tt=>{let Bn=et[tt];Bn.zeigen=!1,Bn.lbl=0,Bn.mit=!1,Bn.zug=0});xf.punkte.visible=xf.striche.visible=De;{let tt=De&&Pa>.5&&!c;tt!==Wm&&(Wm=tt,i.classList.toggle("lw-o-wolke",tt))}Da!==null&&Da<G.ring[0]&&M>=G.ring[0]&&M<G.eng[0]&&bi>0&&(Xf=Lt,on.ereignis("ring")),Da!==null&&Da<G.eng[0]+.003&&M>=G.eng[0]+.003&&bi>0&&on.ereignis("enger"),Da!==null&&Da<G.zuend&&M>=G.zuend&&bi>0&&(lr=Lt,Tt.uWelle0.value.set(yl.x,yl.y,yl.z,Lt),on.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Da=M;let Je=Lt-lr,wt=lr>0&&Je>=0&&Je<4,vt=wt?(1-Math.exp(-Je*30))*Math.exp(-Je*3):0,Ee=Lt-Xf,lt=Xf>0&&Ee>=0&&Ee<3&&M<G.zuend?(1-Math.exp(-Ee*20))*Math.exp(-Ee*2.4):0,Kt=Xt.material.uniforms;Xt.visible=La>.002&&Xs<1&&M<G.zuend+.004,Xt.visible&&(Xt.position.copy(hi),Kt.uR.value=Vc,Kt.uB.value=(c?.019:.0165)*(1-.4*Vi)+.005,Kt.uA.value=g(0,.22,La)*(.8+2*Vi*Vi+.55*lt)*(1-Xs),Kt.uEng.value=Vi,Kt.uInnen.value=.1*La+1.25*Math.pow(Vi,1.5));let Ie=Ut.material.uniforms;if(Ut.visible=wt||Vi>.02&&Xs<1,Ut.visible){let tt=wt?yl:hi,Bn=2*Math.max(.5,Hi.copy(tt).sub(nn.position).dot(qs))*b/innerHeight;Ut.position.copy(tt),Ie.uPx.value=c?620:900,Ut.scale.setScalar(Ie.uPx.value*Bn),Ie.uA.value=wt?Je:-1,Ie.uEng.value=Vi*Vi*(1-Xs)}if(gn.visible=wt&&Je<1,gn.visible){let tt=gn.material.uniforms;gn.position.copy(yl),tt.uR.value=.1+(c?2.4:3.2)*(1-Math.exp(-Je*4.5)),tt.uB.value=.012+.03*Je,tt.uA.value=Math.exp(-Je*5.5)*.55*(1-Math.exp(-Je*40))}let Vt=he.material.uniforms,rn=M>G.zuend,bn=0,hn=-1,Ht=0,Qn=0;if(a&&(Zf+=((na===null?0:(f-na)/Math.max(l,.004))-Zf)*(1-Math.exp(-l*9))),En.forEach(function(tt,Bn){let Pt=yt(Bn),Yn=rn?v((f-(Pt-N))/N,0,1):0;tt.z.set(Yn*Yn*(3-2*Yn)*.55+Yn*.45,g(Pt+.05,Pt+1.05,f),g(Pt-N+.3,Pt-.2,f)*(1-g(Pt+.9,Pt+2.7,f)),rn?g(Pt-N,Pt-N+.32,f):0);let In=a?Pt-(tt.vor||0):Pt,C=rn?g(In,In+.32,f):0;if(bn+=C,a){if(f<In-.3||!rn)tt.tonDa=!1,tt.blitzZeit=-99,tt.tAn=-99;else if(!tt.tonDa)if(na!==null&&na<In&&bi>0){let At=Math.min(Zf,(f-na)/Math.max(l,.004)*1.5),Wn=f>=In?0:At>1e-4?(In-f)/At:9;if(Wn<.11){let Ti=on.muendung?on.muendung(Bn,Wn):null;(Ti!==null||Wn===0)&&(tt.tonDa=!0,tt.blitzZeit=Lt+(Ti||0),tt.tAn=-99)}}else f>=In&&(tt.tonDa=!0)}else na!==null&&na<Pt&&f>=Pt&&bi>0&&rn?(tt.blitzZeit=Lt,tt.tAn=-99,on.ereignis("muendung",Bn)):f<Pt-.05&&(tt.blitzZeit=-99,tt.tAn=-99);let ue=Lt-tt.blitzZeit,ze=tt.blitzZeit>0&&ue>=0&&ue<4,Qt=ze?Math.exp(-ue*2.1)*(1-Math.exp(-ue*16)):0,pn=a&&tt.pT?-tt.pT.y:Pt-zt,pi=ze?pn+ue*2.6:99;if(tt.blitz=rn?.45*Math.exp(-Math.pow((f-In)/.38,2))+.9*Qt:0,ze&&pi>=f-.05&&tt.tAn<0&&(tt.tAn=Lt),Vt.uKom.value[Bn].set(pn,C,pi,ze?Math.exp(-ue*.9)*(1-Math.exp(-ue*25))*(1-g(f-.1,f+.3,pi))*1.1:0),tt.tAn>0){let At=Lt-tt.tAn;At<2.5&&(Qn=Math.max(Qn,(1-Math.exp(-At*14))*Math.exp(-At*2.4)))}tt.blitz>Ht&&(Ht=tt.blitz,hn=Bn)}),na=f,ci.visible=rn&&f>yt(0)-N-.05&&f<yt(Ae-1)+2.8,Wt.visible=Ht>.01,Wt.visible){let tt=En[hn],Bn=a&&tt.pT?tt.pT:tt.p[3],Pt=Wt.material.uniforms,Yn=2*Math.max(.5,Hi.copy(Bn).sub(nn.position).dot(qs))*b/innerHeight;Pt.uStark.value=Math.min(.9,.75*Ht),Pt.uUnruhe.value=.15,Pt.uGlimm.value=0,Pt.uSplit.value.set(9,0),Pt.uBunt.value=0,Pt.uWeich.value=1,yf(Wt,Bn,1.4+1.4*Ht,(15+26*Ht)*(c?.7:1),Yn)}let di=2*Math.max(.5,Math.hypot(nn.position.x,nn.position.z))*b/innerHeight;he.visible=M>=G.zuend-.001&&f>Dt+.005&&f<30,he.visible&&(Vt.uKern.value=(c?1.3:1.55)*di,Vt.uEnde.value=f,Vt.uAn.value=1,Vt.uZuend.value=wt?Math.exp(-Je*5)*.6:0,Vt.uBreit.value=Math.min(1.8,((Vt.uKern.value*(1+Ae*Vt.uSchritt.value)*2.7+2*di)*2+4*di)*2.8*3.4));let Si=nt/xn,us=g(Dt,Fn,f),xi=1-g(.5,.9,Si),wi=Math.abs(bi);Vf-=l,(Vf<=0||wi>.02&&Bm<=.02&&Lt-kc>.7)&&xi>0&&ae>.9&&(kc=Lt,Hf=Lt*7.31%1,Vf=3+Lt*3.7%1*1.4),Bm=wi;let Us=Lt-kc;q.uSplit.value.set(xi>0?Us:9,Hf);let kt=Lt-Wf,ur=Math.max(_l,kt>=0&&kt<3.5?Math.exp(-kt*2.3):0)*1.45;q.uGlimm.value=(Math.exp(-Us*5)*.55+Math.min(.6,wi*7))*(.35+.65*xi)+rt*.7+Tt.uPuls.value*.5+_e*1.4+ur*1.05+lt*.9+Vi*Vi*(1-Xs)*.8+vt*1.2+Qn*.9,q.uGlimm.value+=.7*g(.92,1,Si)*(1-Xs),q.uUnruhe.value=(1-.62*Si)*(1-.5*us)+Vi*(1-Xs)*.5,q.uFlach.value=me,q.uStark.value=ae*(1-g(-.2,4,f)*.85);let $i=g(G.zuend-.0015,G.zuend+.0025,M),_i=1-.5*Math.pow(Vi,1.4),Tr=g(.92,1,Si)*(1-$i),Ei=(ge<.05?le:2.4+4.6*Si+.6*us+rt*.9)*(1+.9*_e+.36*ur+.3*lt+.25*Qn),Ar=(13+37*Si+14*us)*(1+rt*.12+1.5*_e+.42*ur+.3*lt+.18*Qn)*(c?.65:1)*_i*(1+.3*Tr),Ft=(2.2+.22*bn)*(1+.35*Qn)*(c?.85:1),Ua=(13+1.6*bn)*(1+.45*Qn+.35*vt)*(c?.75:1);yf(ho,hi,Ei+(Ft-Ei)*$i,Ar+(Ua-Ar)*$i,H),ho.visible=q.uStark.value>.002,q.uWarm.value=g(0,.3,Si)*(1-$i)*(1-.6*Vi),Tt.uFunkeL.value.set(hi.x,hi.y,hi.z,q.uStark.value*(.6+.9*Si+.5*lt+.5*Vi*(1-Xs)+1.6*vt+.6*Qn)),Tt.uRingL.value.set(hi.x,hi.y,hi.z,Vc),Tt.uRingHell.value=Xt.visible?g(0,.5,La)*(.35+2*Vi)*(1-Xs):0,Tt.uStrahlL.value.set(Dt,f,he.visible?(.42+.085*bn)*(1+1.5*vt):0,Vt.uKern.value*(1+Vt.uSchritt.value*bn)*2.7+2*di),e0=bn}ct.forEach(function(l){let M=l.b/2+.04,f=l.h/2+.04,b=[],U=[];[[0,f,M,f,0,.25],[M,f,M,-f,.25,.7],[M,-f,0,-f,.7,1]].forEach(q=>{[1,-1].forEach(ae=>{b.push(q[0]*ae,q[1],0,q[2]*ae,q[3],0),U.push(q[4],q[5])})});let H=new ti;H.setAttribute("position",new ri(b,3)),H.setAttribute("aL",new ri(U,1));let $=new Or(H,ul.material.clone());$.renderOrder=16,$.frustumCulled=!1,l.gruppe.add($),l.rahmen=$.material.uniforms});let t0=xe.farben.map(function(l,M){let f=Oc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");f.fest=!0,f.platz=f.el.querySelector("i"),f.platzA=-1,f.sicht=0;let b={};return W(We(M)).getRGB(b,Fi),f.el.style.setProperty("--lw-f","rgb("+[b.r,b.g,b.b].map(U=>Math.round((U*.42+.58)*255)).join(",")+")"),f.wo=function(){return f.sicht},f}),Eo=[],td=[],n0=new Float32Array(Me),nd=new Float32Array(Me),id=m(),Xc=m(),fi=m(),Er=m();for(let l=0;l<Me;l++)Eo.push(m()),td.push({x:0,y:0,w:0});let El=new ti,i0=new Float32Array(Me*6),sd=new Float32Array(Me*2);El.setAttribute("position",new tn(i0,3).setUsage(Hs)),El.setAttribute("aA",new tn(sd,1).setUsage(Hs));let Zc=new Or(El,new _n(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},vi)));Zc.frustumCulled=!1,Zc.renderOrder=5,Jn.add(Zc);let rd=-1,s0=0,Yc=1.4,Kc=null;function r0(){let l=Math.tan(go*Math.PI/360),M=nn.aspect<.8;!Kc&&Yr&&(Kc=Yr.closest(".lw-text"));let f=Kc?Kc.offsetTop:0;return(f>20?1-2*Math.max(M?120:96,f-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function Jv(l,M){let f=Math.tan(nn.fov*Math.PI/360),[b,U]=ct;if(M>4.7&&M<U.oben_s-3){nn.getWorldDirection(qs),id.setFromMatrixColumn(nn.matrixWorld,0),Xc.setFromMatrixColumn(nn.matrixWorld,1);let me=0;for(let _e=0;_e<Me;_e++){let Re=td[_e];Be(_e,M,gi,Eo[_e],Er),Re.w=2*Math.max(.5,Hi.copy(Eo[_e]).sub(nn.position).dot(qs))*f/innerHeight,Hi.copy(Eo[_e]).project(nn),Re.x=(Hi.x*.5+.5)*innerWidth,Re.y=(-Hi.y*.5+.5)*innerHeight,me=Math.max(me,Re.y),Be(_e,M+.85,gi,fi,Er),fi.project(nn),n0[_e]=(fi.x*.5+.5)*innerWidth}let le=me+(c?46:70);for(let _e=0;_e<Me;_e++)nd[_e]=v(n0[_e],70,innerWidth-70);let ge=1-g(Te+2.6,Te+4.2,M);for(let _e=0;_e<Me;_e++){let Re=t0[_e],Ye=td[_e],De=ut(_e),nt=c?4.9+.5*_e:5+.29*_e,rt,sn;if(c)rt=g(De-.83,De-.63,M)*(_e<Me-1?1-g(De-.05,De+.13,M):1-g(De+.35,De+.7,M)),sn=g(De-.83,De-.63,M);else{rt=g(De-.95,De-.45,M)*ge,sn=g(De-.4,De-.15,M)*(_e<Me-1?1-g(De+ce-.65,De+ce-.42,M):1)*(1-g(Te+1.6,Te+2.6,M));let Je=v(Math.round((M-A)/ce),0,Me-1),wt=g(A-1.2,A-.7,M)*(1-g(Te+.4,Te+1.2,M));_e!==Je&&(rt*=1-.55*wt)}let gt=_e===b.leit?g(Mn+.05,Mn+1.05,M)*(1-g(b.oben_s-3.9,b.oben_s-2.7,M)):_e===U.leit?g(b.unten_s+5.2,b.unten_s+6.2,M)*(1-g(U.oben_s-3.9,U.oben_s-2.7,M)):0;rt=Math.max(rt,gt),sn=Math.max(sn,g(.5,1,gt));{let Je=gt>.02?_e===b.leit?b.leitText:U.leitText:xe.farben[_e][1];Re.platz.textContent!==Je&&(Re.el.classList.toggle("lw-leit",gt>.02),Re.platz.textContent=Je,Re.breit=Math.max(Re.el.offsetWidth,Re.platz.offsetWidth)+8||0)}Re.sicht=rt,Re.ort.copy(Eo[_e]).addScaledVector(id,(nd[_e]-Ye.x)*Ye.w).addScaledVector(Xc,(Ye.y-le)*Ye.w),Math.abs(sn-Re.platzA)>.004&&(Re.platzA=sn,Re.platz.style.opacity=sn.toFixed(3));let $e=(le-15-Ye.y-10)/Math.max(1,le-Ye.y);Hi.copy(Eo[_e]).addScaledVector(Xc,-10*Ye.w),fi.copy(Hi).addScaledVector(id,(nd[_e]-Ye.x)*Ye.w*$e).addScaledVector(Xc,-(le-15-Ye.y-10)*Ye.w),i0.set([Hi.x,Hi.y,Hi.z,fi.x,fi.y,fi.z],_e*6),sd[_e*2]=rt*.22,sd[_e*2+1]=rt*.8}El.attributes.position.needsUpdate=!0,El.attributes.aA.needsUpdate=!0}else for(let me=0;me<Me;me++)t0[me].sicht=0;Zc.visible=!1;let $=v(Math.floor((M-A)/ce)+1,0,Me);$>rd&&rd>=0&&bi>0&&Lt-s0>.09&&(s0=Lt,on.ereignis("bahn",$-1)),rd=$;let q=g(pt-1.5,pt+1.2,M),ae=wc.material.uniforms;if(wc.visible=q>.001,wc.visible){nn.getWorldDirection(qs);let me=2*Math.max(.5,Hi.copy(Qp).sub(nn.position).dot(qs))*f/innerHeight;Yc+=(r0()-Yc)*(1-Math.exp(-l*5)),ae.uStark.value=q,ae.uGlimm.value=Tt.uPuls.value*.7,ae.uUnruhe.value=.8-.1*xo,ae.uBunt.value=.6+.1*xo,yf(wc,Qp,3.2+xo*1.5+Tt.uPuls.value*1.2,(24+xo*13)*(c?.7:1),me)}}window.addEventListener("resize",kf),kf(),Nc();let Tl=r==="z"||r==="z1"||r==="z3"?1:r==="zz"||r==="z2"||r==="z4"||a?2:0,Al=null,$c=-1,ad=Tl?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let f=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(f==="auto"?"":"z-index:"+f),t.insertAdjacentElement("afterend",l);let b=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],U=b.map(function($e){let Je=document.createElement("canvas"),wt=96,vt=wt/2,Ee=Je.getContext("2d");Je.width=Je.height=wt;let lt=function(Kt,Ie,Vt,rn,bn){let hn=Ee.createRadialGradient(0,0,0,0,0,Vt);hn.addColorStop(0,rn),hn.addColorStop(.3,bn),hn.addColorStop(1,"rgba(0,0,0,0)"),Ee.save(),Ee.translate(vt,vt),Ee.scale(Kt,Ie),Ee.fillStyle=hn,Ee.beginPath(),Ee.arc(0,0,Vt,0,6.2832),Ee.fill(),Ee.restore()};return Ee.globalCompositeOperation="lighter",lt(1,1,vt*.5,"#ffffff",$e),lt(1,.085,vt,"#ffffff",$e),lt(.085,1,vt,"#ffffff",$e),Je}),H=[],$=1,q=0,ae=0,me=!0,le=0,ge=Math.random(),_e=0,Re=0,Ye=0,De=function(){$=Math.min(c?1.25:1.5,window.devicePixelRatio||1),q=innerWidth,ae=innerHeight,l.width=Math.round(q*$),l.height=Math.round(ae*$),me=!0};De(),window.addEventListener("resize",De);let nt=($e,Je)=>$e+(Je-$e)*Math.random(),rt=(Tl===2?120:64)*(c?.6:1),sn=Tl===2?1.3:1;function gt($e,Je){let wt=$e[2]-$e[0],vt=$e[3]-$e[1],Ee=Je%1*2*(wt+vt);return Ee<wt?[Ee-wt/2,-vt/2]:Ee<wt+vt?[wt/2,Ee-wt-vt/2]:Ee<2*wt+vt?[wt/2-(Ee-wt-vt),vt/2]:[-wt/2,vt/2-(Ee-2*wt-vt)]}return{stoss($e){let Je=$e[2]-$e[0],wt=$e[3]-$e[1],vt=Math.hypot(Je,wt)/2;Re=($e[0]+$e[2])/2,Ye=($e[1]+$e[3])/2;for(let Ee=0;Ee<rt;Ee++){let lt=Math.random()*6.2832,Kt=nt(.42,1.12)*vt*(Math.random()<.2?1.2:1),Ie=nt(1.7,2.6);H.push({x:Math.cos(lt)*Je*.04,y:Math.sin(lt)*wt*.04,vx:Math.cos(lt)*Kt*Ie,vy:Math.sin(lt)*Kt*Ie*.8-nt(0,30),zug:Ie,fall:nt(18,46)*sn,r:nt(8,17)*(Math.random()<.14?1.6:1)*sn*(c?.8:1),alt:-nt(0,.12),leben:nt(1.3,2.5),f:Ee%b.length,ph:Math.random()*6.28,fl:nt(7,15),a:nt(.65,1)})}},bild($e,Je,wt){if(Je&&(Re=(Je[0]+Je[2])/2,Ye=(Je[1]+Je[3])/2),Je&&wt){if(le-=$e,le<=0){le=(Tl===2?.1:.2)*nt(.5,1.5);let vt;if(Math.random()<.45){let Ee=Math.random()*6.2832,lt=c?12.5:14.4,Kt=Math.min(Je[2]-Je[0],lt*22)/2+nt(6,22),Ie=lt*1.25+nt(6,16);vt=[Math.cos(Ee)*Kt,(Je[3]-Je[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-lt*1.25+Math.sin(Ee)*Ie]}else vt=gt(Je,Math.random());H.push({x:vt[0],y:vt[1],vx:vt[0]*.012,vy:vt[1]*.012-4,zug:1,fall:0,r:nt(8,15)*sn*(c?.8:1),alt:0,leben:nt(1,1.7),f:Math.floor(Math.random()*b.length),ph:Math.random()*6.28,fl:nt(5,9),a:nt(.6,.95)})}if(Tl===2&&(ge=(ge+$e/4.4)%1,_e-=$e,_e<=0)){_e=.014;let vt=gt(Je,ge);H.push({x:vt[0],y:vt[1],vx:0,vy:0,zug:1,fall:0,r:nt(9,15),alt:0,leben:nt(.4,.7),f:Math.random()<.5?7:Math.floor(ge*7),ph:0,fl:0,a:.85})}}if(!H.length){me||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),me=!0);return}me=!1,M.setTransform($,0,0,$,0,0),M.clearRect(0,0,q,ae),M.globalCompositeOperation="lighter",H.length>320&&H.splice(0,H.length-320);for(let vt=H.length-1;vt>=0;vt--){let Ee=H[vt];if(Ee.alt+=$e,Ee.alt>=Ee.leben){H.splice(vt,1);continue}if(Ee.alt<0)continue;let lt=Math.exp(-$e*Ee.zug);Ee.vx*=lt,Ee.vy=Ee.vy*lt+Ee.fall*$e,Ee.x+=Ee.vx*$e,Ee.y+=Ee.vy*$e;let Kt=Ee.alt/Ee.leben,Ie=Ee.a*Math.min(1,Ee.alt*14)*(Kt>.55?1-(Kt-.55)/.45:1)*(Ee.fl?.62+.38*Math.sin(Ee.ph+Ee.alt*Ee.fl):1),Vt=Ee.r*(1-.35*Kt);Ie<=.01||(M.globalAlpha=Ie,M.drawImage(U[Ee.f],Re+Ee.x-Vt,Ye+Ee.y-Vt,Vt*2,Vt*2))}M.globalAlpha=1}}})():null,od=new Ja,Rl=I,ld=!0,cd=!document.hidden,Lt=0,Cl=null,Jc=-99,ud=null,Qc=0,a0=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){cd=!document.hidden,cd&&(od.getDelta(),jc(1500),Yt.letzt=0,requestAnimationFrame(pd))}),window.addEventListener("resize",function(){jc(1500)});let hd=m(),cr=m(),Pl=m(),fd=m(),ia=new Pi,Qv=new Pi,jv=new Pi,e1=new Os,dd=m(),t1=new Pi;function n1(l,M){let f=1-g(-1.5,1.5,l),b=M&&ln<G.zuend?1-g(Ne+.0015,G.zuend-.005,ln):0,U=M?1-b:1;co.a.material.uniforms.uDa.value=U,co.b.visible=b>.002,co.b.material.uniforms.uDa.value=b,ll.a.visible=f*U>.001,ll.a.material.uniforms.uHell.value=f*U,ll.b.visible=f*b>.002,ll.b.material.uniforms.uHell.value=f*b,b>.002&&(dd.set(0,-l,0),[co.b,ll.b].forEach(function(H){H.quaternion.copy(bo),H.position.copy(dd).applyQuaternion(bo).negate().add(dd)})),uo.quaternion.copy(M?bo:t1)}function pd(){if(!cd)return;requestAnimationFrame(pd);let l=Math.min(od.getDelta(),.05);if(Ts)return;Lt+=l,ln<0?(ln=Kr,ml=ln):ln+=(Kr-ln)*(1-Math.exp(-l*6.5)),Math.abs(Kr-ln)<2e-5&&(ln=Kr),bi+=((ln-ml)/Math.max(l,.001)-bi)*(1-Math.exp(-l*8)),ml=ln;let M=Cf(ln),f=fl(ln);vr(f,ld?9:l),Qc+=((f-(ud===null?f:ud))/Math.max(l,.001)-Qc)*(1-Math.exp(-l*10)),ud=f,Tt.uZug.value=v(Qc*.11,-1.3,1.3),Tt.uFront.value=f,Tt.uZeit.value=Lt,Af.uniforms.uZeit.value=Lt%10,Tt.uPuls.value*=Math.exp(-l*2.2),Tt.uFluss.value+=l*(.85+1.25*Math.max(0,Qc)),Tt.uNebel.value=1-g(-3,2,f),uo.visible=Tt.uNebel.value>.001,Mr+=($r-Mr)*(1-Math.exp(-l*3.5)),Qr+=(Jr-Qr)*(1-Math.exp(-l*3.5)),Ca+=((jr?1:0)-Ca)*(1-Math.exp(-l*5)),Tt.uMausAn.value=Ca,jr&&Tt.uMaus.value.set($r,-Jr),ea*=Math.exp(-l*1.4),gl+=(ea-gl)*(1-Math.exp(-l*5));let b=v(Mr+gl,-1.4,1.4);Ev(ln,b),wv(),Cl===null?f>=0&&i.classList.add("lw-gebrochen"):Cl<0&&f>=0?(Jc=Lt,i.classList.add("lw-gebrochen"),Tt.uWelle0.value.set(qr.x,qr.y,qr.z,Lt),on.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):f<-.3&&Cl>=-.3&&i.classList.remove("lw-gebrochen"),Cl=f,a0!==null&&(Jc=Lt-a0,Tt.uWelle0.value.set(qr.x,qr.y,qr.z,Jc));let U=Lt-Jc,H=U<6?Math.exp(-U*1.7):0,$=U<2?Math.exp(-U*11):0,q=U<3?Math.exp(-U*2.4)*(1-Math.exp(-U*22)):0,ae=g(-2,-1.3,f),me=g(-1.5,-1,f)*(1-g(14,22,f)),le=.44*(1-g(-1.6,-.9,f)),ge=Math.exp(-Math.pow((f+.86)/.1,2));ul.material.uniforms.uZeichne.value=ae,ul.material.uniforms.uAn.value=1-g(12,20,f)*.9+ge*1.5,ul.visible=ae>0&&f<24,Aa.uniforms.uLicht.value=me,tm.uniforms.uLicht.value=me,Aa.uniforms.uBruch.value=H,Aa.uniforms.uGlut.value=g(Ot-2.5,Ot+.1,f)*(1-g(10,20,f)*.7)+H*1.2,Aa.uniforms.uFarbig.value=g(-.1,.3,f),cl.visible=bf.visible=me>.002,hl.material.uniforms.uInnen.value=v((f-Ot)/-Ot,0,1)*1.15,hl.visible=f>Ot&&f<26;let _e=g(-2,-1.3,f)*(1-g(.6,3.5,f)),Re=I+(Math.sin(Lt*.5)*.012+Mr*.13)*_e;Math.abs(Re-Rl)>1e-5&&(Rl+=(Re-Rl)*(1-Math.exp(-l*7)),fv(Rl)),fo.rotation.z=Rl-I+le,fo.rotation.x=Qr*.1*_e,fo.rotation.y=Math.sin(Lt*.3)*.03+Mr*.06*_e,xr.material.uniforms.uBruch.value=H,xr.material.uniforms.uGrell.value=$,xr.material.uniforms.uRest.value=g(-.05,.4,f)*(1-g(3,7,f)),xr.visible=f>-.1&&f<8,tr.material.uniforms.uR.value=U*.16,tr.material.uniforms.uA.value=U<5?Math.exp(-U*1.1)*1.4:0,tr.visible=U<5,Tt.bandHell.value=1+H*.9;let Ye=-1,De=-1,nt=0,rt=0;if(ct.forEach((Ie,Vt)=>{let rn=v((f-Ie.oben_s)/(Ie.unten_s+.4-Ie.oben_s),0,1),bn=g(Ie.s+1,Ie.s+2.6,M),hn=g(Ie.oben_s-2.2,Ie.oben_s-.3,f);Ie.auf=rn,Ie.fern=bn,Ie.flaeche.uAuf.value=rn,Ie.schein.uAn.value=g(.1,1,rn),Ie.rahmen.uZeichne.value=hn,Ie.rahmen.uAn.value=1-.8*g(.05,.9,rn),Ie.gruppe.visible=hn>0&&M<Ie.s+9,rn>.985&&bn<.03&&(Ye=Vt),rn>.3&&bn<.6&&(De=Vt),rn>.805&&!Ie.fertig?(Ie.fertig=!0,Cl!==null&&bi>1e-5&&(Ie.moment=Lt,Tt.uWelle0.value.set(He,-Ie.s,0,Lt),Tt.uWelle1.value.set(He,-Ie.s,0,Lt),on.ereignis("werk",Vt),$c=Vt)):rn<.5&&(Ie.fertig=!1);let Ht=Lt-Ie.moment,Qn=Ht<3?Math.exp(-Ht*3.2)*(1-Math.exp(-Ht*30)):0;Ie.flaeche.uBlitz.value=Qn,Ie.schein.uAn.value*=1+2.6*Qn,Ie.ring.visible=Ht<4.5,Ie.ring.visible&&(Ie.ring.material.uniforms.uR.value=Ht*.2+.12,Ie.ring.material.uniforms.uA.value=Math.exp(-Ht*1.2)*1.1),nt=Math.max(nt,Qn),rt=Math.max(rt,Ht<3?Math.exp(-Ht*2.6)*(1-Math.exp(-Ht*22)):0);let di=Ye===Vt?1:0;Ie.gruppe.rotation.y+=(Mr*.09*di-Ie.gruppe.rotation.y)*(1-Math.exp(-l*4)),Ie.gruppe.rotation.x+=(Qr*.06*di-Ie.gruppe.rotation.x)*(1-Math.exp(-l*4))}),f>_t[0]-9&&!Xr.length&&(Xr=Tf.map(Ie=>Ac(Ie,0))),Ye===0&&Xr.length){Pc+=l;let Ie=ct[0].flaeche;Pc>4.2?(Ie.uBild.value=Xr[Cc],Cc=(Cc+1)%Xr.length,Ie.uBild2.value=Xr[Cc],Ie.uMisch.value=0,Pc=0):Ie.uBild2.value!==Rc&&(Ie.uMisch.value=g(3,4.2,Pc))}if(f>_t[1]-12&&vv(),zn){let Ie=ct[1].auf>.5&&ct[1].fern<.6,Vt=_r<0||ct[1].fertig;if(Ie&&Vt&&zn.paused){_r>=0&&zn.currentTime<_r-.3&&(zn.currentTime=_r);let bn=zn.play();bn&&bn.catch&&bn.catch(function(){})}else(!Ie||!Vt)&&!zn.paused&&zn.pause();_r>=0&&!ct[1].fertig&&zn.paused&&zn.readyState>=1&&!zn.seeking&&Math.abs(zn.currentTime-_r)>.05&&(zn.currentTime=_r);let rn=ct[1].flaeche;rn.uMisch.value+=((nr&&Ie?1:0)-rn.uMisch.value)*(1-Math.exp(-l*3))}let sn=lr>0&&Lt-lr>=0&&Lt-lr<2?Math.exp(-(Lt-lr)*9)*.6:0;Es.strength=.5+.22*g(.3,1,ln)+$*.9+H*.2+nt*.45+sn*.5,Af.uniforms.uSaum.value=7e-4*g(-.5,.5,f)+H*.012+Math.min(.004,Math.abs(bi)*.02)*g(-.6,.4,f);let gt=hm(M),$e=Lt-lr,Je=lr>0&&$e>=0&&$e<3?Math.exp(-$e*2.6)*(1-Math.exp(-$e*22)):0,wt=rm(M)+q*1.3+rt*.55+Je*.45,vt=am(M)+b*.3*gt+Math.sin(Lt*.17)*.015*gt,Ee=om(M)-Qr*.5*gt+Math.sin(Lt*.23)*.03*gt;if(cr.set(um(M)+Math.sin(vt)*wt,-M+Ee,Math.cos(vt)*wt),_o.set(cm(M)+b*.42*gt,-M-lm(M)-g(pt-6,pt-1,M)*Yc-Qr*.2*gt,0),q>.001&&(cr.x+=Math.sin(U*41)*.05*q,cr.y+=Math.cos(U*53)*.05*q),Je>.001&&(cr.x+=Math.sin($e*37)*.025*Je,cr.y+=Math.cos($e*47)*.03*Je),c){let Ie=ct[0],Vt=g(Mn-.2,Mn+1.3,f)*(1-g(Ie.oben_s-7,Ie.oben_s-3.2,f))*1.05;cr.x-=Vt,_o.x-=Vt}{let Ie=g(.15,.85,ve(ln)),Vt=ln>=Ne,rn=Ie*Ca*(1-g(G.eng[0],G.zuend-.002,ln));ia.identity(),fd.set(0,1,0),Ie>.001&&ln<G.zuend&&(Pl.set(0,-f,0),Vt||ia.slerp(Qv.copy(bo).invert(),Ie),ia.multiply(jv.setFromEuler(e1.set(Qr*.05*rn,Mr*.07*rn,0))),cr.sub(Pl).applyQuaternion(ia).add(Pl),_o.sub(Pl).applyQuaternion(ia).add(Pl),fd.applyQuaternion(ia)),n1(f,Vt)}nn.position.copy(cr),nn.up.copy(fd),nn.lookAt(_o),uo.position.copy(cr),Tt.uFokus.value=cr.distanceTo(_o);let lt=g(G.zuend-.004,G.zuend+.004,ln)*(1-g(ye-.01,ye+.02,ln));nn.rotateZ(v(bi*1.4,-.07,.07)*(1-.7*g(1,6,M))*(1-lt)-b*.055*gt*(1-.6*lt));let Kt=go+v(Math.abs(bi)*70,0,7)+q*6+rt*3.5+Je*2.5;Math.abs(nn.fov-Kt)>.01&&(nn.fov+=(Kt-nn.fov)*(1-Math.exp(-l*6)),nn.updateProjectionMatrix()),nn.updateMatrixWorld(),$v(l,ln,f),Jv(l,f);for(let Ie=0;Ie<yo.length;Ie++){let Vt=yo[Ie];Vt.wo&&Vt.zeige(Vt.wo())}if(Al=null,Uf.forEach((Ie,Vt)=>{let rn=ct[Vt],bn=De===Vt;if(bn){rn.gruppe.updateMatrixWorld();let hn=1e9,Ht=1e9,Qn=-1e9,di=-1e9;for(let Si=0;Si<4;Si++){hd.set((Si%2?.5:-.5)*rn.b,(Si<2?.5:-.5)*rn.h,0).applyMatrix4(rn.gruppe.matrixWorld).project(nn);let us=(hd.x*.5+.5)*innerWidth,xi=(-hd.y*.5+.5)*innerHeight;hn=Math.min(hn,us),Ht=Math.min(Ht,xi),Qn=Math.max(Qn,us),di=Math.max(di,xi)}Ie.style.left=hn+"px",Ie.style.top=Ht+"px",Ie.style.width=Qn-hn+"px",Ie.style.height=di-Ht+"px",Al=[hn,Ht,Qn,di]}Ie.hidden===bn&&(Ie.hidden=!bn,!bn&&Sr&&Sr.classList.remove("lw-tauchen"))}),ad&&($c>=0&&(Al&&De===$c&&ad.stoss(Al),$c=-1),ad.bild(l,Al,De>=0&&ct[De].fertig&&!Ts)),pl){let Ie=performance.now(),Vt=Ie-ym,rn=!If&&ln<.02,bn=Ie<Lf&&Vt>250,hn=Pa>.5&&ln<Ne,Ht=(rn||bn||Vt>(hn?900:1800)&&ln<Ic-.04)&&!Ts&&ln<Ic-.005;if(pl.classList.toggle("lw-an",Ht),pl.classList.toggle("lw-gross",rn||bn||hn&&Vt>2600),Pf){let Qn=rn?"Nach unten scrollen":De>=0?c?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Pf.textContent!==Qn&&(Pf.textContent=Qn)}}ln<Ic-.01&&(rr*=Math.exp(-l*.8)),on.stille(rr),on.takt(l,ln,bi,f>=0,g(.86,Ic+.02,ln)),cl.visible&&(im.forEach(Ie=>{Ie.userData.s=Ie.visible,Ie.visible=!1}),Mi.setRenderTarget(Mf),Mi.clear(),Mi.render(Jn,nn),Mi.setRenderTarget(null),im.forEach(Ie=>{Ie.visible=Ie.userData.s})),Ra.render(l),ld&&(ld=!1,i.classList.add("lw-bereit"),jc(c?5e3:3500),setTimeout(function(){Xr.length||(Xr=Tf.map((Vt,rn)=>Ac(Vt,rn*450)))},3200)),i1()}let Yt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function jc(l){Yt.ruhBis=Math.max(Yt.ruhBis,performance.now()+l),Yt.t=0,Yt.n=0}function md(l){let M=Yt.stufe,f=Vs[M],b=Vs[l],U=performance.now();if(l>M&&U-Yt.hochZeit<2e4&&(Yt.gesperrt[M]=!0),l<M&&(Yt.hochZeit=U),Yt.stufe=l,Yt.gut=0,Yt.schlecht=0,Yt.wechsel++,i.setAttribute("data-lw-stufe",l),Tt.uMenge.value=b.menge,b.pr!==f.pr||b.schein!==f.schein){Gs=b.schein,Mi.setPixelRatio(b.pr);let H=ln;kf(),ln=H,ml=H}jc(1500)}function i1(){let l=performance.now(),M=Yt.letzt?(l-Yt.letzt)/1e3:0;if(Yt.letzt=l,!M||l<Yt.ruhBis){Yt.t=0,Yt.n=0;return}if(M>.2){Yt.t=0,Yt.n=0;return}if(Yt.t+=M,Yt.n++,Yt.t<2)return;let f=Yt.n/Yt.t;Yt.bps=f,Yt.t=0,Yt.n=0,Yt.pruef&&(f<Yt.pruef*1.1&&(Yt.fest=!0),Yt.pruef=0),f<(c?42:30)?(Yt.gut=0,++Yt.schlecht>=(c?2:3)&&Yt.stufe<Vs.length-1&&!Yt.fest&&(md(Yt.stufe+1),Yt.pruef=f)):f>50?(Yt.schlecht=0,++Yt.gut>=(c?8:5)&&Yt.stufe>0&&!Yt.gesperrt[Yt.stufe-1]&&(Yt.fest=!1,md(Yt.stufe-1))):(Yt.schlecht=0,Yt.gut=0)}n.has("p")&&(sr=v(parseFloat(n.get("p"))||0,0,1),Kr=sr);let gd=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),s1={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(gd&&sr===null){let l=es.find(M=>M.ort===gd[1])||es.find(M=>M.ort===s1[gd[1]]);l&&l.von>0&&(Dc((l.von+l.bis)/2,!0),Nc(),If=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:ln,ort:dm(Math.max(0,ln)),tau:Cf(Math.max(0,ln)),front:Tt.uFront.value,leicht:c,abstand:Rf,ton:on.zustand(),pegel:on.pegel(),voraus:on.voraus?on.voraus():null,tonAn:on.laeuft(),leiser:on.leiser(),neigung:Mr+gl,sEin:Ot,funke:[hi.x,hi.y,hi.z],punktOk:Uv,film:zn?+zn.currentTime.toFixed(2):null,filmLaeuft:zn?!zn.paused:null,s2:on.s2?on.s2():null,zuTon:En.map(l=>[+(l.vor||0).toFixed(3),l.tonDa?1:0,+l.blitzZeit.toFixed(2)]),zeit:+Lt.toFixed(3)}},wolke:function(){return et.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Di.map(l=>[+et[l].vz.toFixed(2),+(et[l].g-et[l].reise).toFixed(3),+et[l].t.toFixed(2),Math.round(et[l].sx),Math.round(et[l].sy),et[l].zeigen?1:0,+et[l].lbl.toFixed(2),+(et[l].nah||0).toFixed(2),(et[l].spruch||"").replace(/<[^>]+>/g,""),+(et[l].bew||0).toFixed(2),et[l].schweif])},wolkeStand:function(){return{g:(fl(Math.max(0,ln))-Et)/(Gt-Et),geburt:ve(Math.max(0,ln)),wunschLetzt:So,wunschAb:Wf,zeit:Lt,roh:zf(Math.max(0,ln)),dehnF:ar.f}},roh:function(l){return zf(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Ia.toFixed(2)};return Di.forEach(M=>{let f=et[M];if(f.zeigen){l.zeigen++;return}if(f.t>0){l.fliegt++;return}if(f.sperre>Lt){l.sperre++;return}if(!(f.g-f.reise-qf>.035)){l.baldLos++;return}if(!Qf(f,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return Di.forEach(M=>{let f=et[M],b=f.schild;if(!b||!b.da)return;let U=+b.el.style.opacity;if(!(U>.05))return;let H=b.el.getBoundingClientRect();l.push({text:(f.spruch||"").replace(/<[^>]+>/g,""),a:+U.toFixed(2),x0:Math.round(H.left),y0:Math.round(H.top),x1:Math.round(H.right),y1:Math.round(H.bottom),t:+f.t.toFixed(2),vz:+f.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(As),funke:[Math.round(cs),Math.round(wr)],tempo:+Ia.toFixed(3),g:+qf.toFixed(3),winkel:+Lm.toFixed(3),punkte:et.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+La.toFixed(3),kEng:+Vi.toFixed(3),koll:+Xs.toFixed(3),rRing:+Vc.toFixed(3),ring:Xt.visible,front:+Tt.uFront.value.toFixed(3),sZuend:Dt,zuendZeit:lr,strahl:he.visible,eingemuendet:+e0.toFixed(2),funke:[ho.visible,+ho.material.uniforms.uStark.value.toFixed(3),+ho.scale.x.toFixed(4)],zufluesse:En.map(l=>[+yt(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:he.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:ln>=Ne,umweltGedreht:co.b.visible?+co.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=Vs[Yt.stufe];return{stufe:Yt.stufe,von:Vs.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(Yt.bps),wechsel:Yt.wechsel,gesperrt:Object.keys(Yt.gesperrt).join(",")}},stufe:function(l){return md(v(l|0,0,Vs.length-1)),Vs[Yt.stufe]},szene:Jn,oeffne:Mm,zu:Uc,klang:on,schild:Oc,schilder:yo,kamera:nn,zeiger:function(l,M){$r=l,Jr=M,jr=!0,Nf=!0,bm+=.05},setze:function(l,M){if(l===null){sr=null,Nc();return}sr=v(+l||0,0,1),Kr=sr,M&&(ln=sr,ml=sr)}},(function(){let M=[],f=[],b=null;try{Jn.traverse(function(U){U.visible||(M.push(U),U.visible=!0),U.frustumCulled&&(f.push(U),U.frustumCulled=!1)}),b=new Ci(32,32,{type:os}),Mi.setRenderTarget(b),Mi.render(Jn,nn)}catch(U){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",U)}finally{try{Mi.setRenderTarget(null),b&&b.dispose()}catch{}M.forEach(function(U){U.visible=!1}),f.forEach(function(U){U.frustumCulled=!0})}})(),requestAnimationFrame(pd)})();
