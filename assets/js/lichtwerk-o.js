/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var Ym=0,Md=1,Km=2;var bd=1,$m=2,Hs=3,Rs=0,Pi=1,yi=2,Cs=0,ca=1,kr=2,Sd=3,wd=4,Cu=5,Ur=100,Jm=101,Qm=102,jm=103,e0=104,t0=200,Pu=201,n0=202,i0=203,$c=204,co=205,s0=206,r0=207,a0=208,o0=209,l0=210,c0=211,u0=212,h0=213,f0=214,Iu=0,Lu=1,Du=2,ua=3,Uu=4,Fu=5,Nu=6,Bu=7,Ed=0,d0=1,p0=2,cr=0,Ou=1,zu=2,ku=3,Hu=4,m0=5,Vu=6,_o=7;var Td=300,xa=301,_a=302,Gu=303,Wu=304,Fl=306,Jc=1e3,Dr=1001,Qc=1002,zi=1003,g0=1004;var Nl=1005;var os=1006,qu=1007;var Hr=1008;var Vs=1009,Ad=1010,Rd=1011,yo=1012,Xu=1013,Vr=1014,xs=1015,ki=1016,Zu=1017,Yu=1018,ya=1020,Cd=35902,Pd=1021,Id=1022,ji=1023,Ld=1024,Dd=1025,la=1026,ha=1027,Ud=1028,Ku=1029,Fd=1030,$u=1031;var Ju=1033,Bl=33776,Ol=33777,zl=33778,kl=33779,Qu=35840,ju=35841,eh=35842,th=35843,nh=36196,ih=37492,sh=37496,rh=37808,ah=37809,oh=37810,lh=37811,ch=37812,uh=37813,hh=37814,fh=37815,dh=37816,ph=37817,mh=37818,gh=37819,vh=37820,xh=37821,Hl=36492,_h=36494,yh=36495,Nd=36283,Mh=36284,bh=36285,Sh=36286;var ll=2300,jc=2301,Kc=2302,cd=2400,ud=2401,hd=2402;var v0=3200,x0=3201;var _0=0,y0=1,ur="",Ri="srgb",fa="srgb-linear",cl="linear",Pn="srgb";var oa=7680;var fd=519,M0=512,b0=513,S0=514,Bd=515,w0=516,E0=517,T0=518,A0=519,dd=35044,_s=35048;var Od="300 es",zs=2e3,ul=2001,ar=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bf=Math.PI/180,eu=180/Math.PI;function Mo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ni[i&255]+Ni[i>>8&255]+Ni[i>>16&255]+Ni[i>>24&255]+"-"+Ni[e&255]+Ni[e>>8&255]+"-"+Ni[e>>16&15|64]+Ni[e>>24&255]+"-"+Ni[t&63|128]+Ni[t>>8&255]+"-"+Ni[t>>16&255]+Ni[t>>24&255]+Ni[n&255]+Ni[n>>8&255]+Ni[n>>16&255]+Ni[n>>24&255]).toLowerCase()}function xn(i,e,t){return Math.max(e,Math.min(t,i))}function hv(i,e){return(i%e+e)%e}function Of(i,e,t){return(1-t)*i+t*e}function el(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],m=n[7],p=n[2],f=n[5],y=n[8],S=s[0],x=s[3],g=s[6],U=s[1],R=s[4],E=s[7],G=s[2],O=s[5],H=s[8];return r[0]=a*S+o*U+l*G,r[3]=a*x+o*R+l*O,r[6]=a*g+o*E+l*H,r[1]=u*S+h*U+m*G,r[4]=u*x+h*R+m*O,r[7]=u*g+h*E+m*H,r[2]=p*S+f*U+y*G,r[5]=p*x+f*R+y*O,r[8]=p*g+f*E+y*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=h*a-o*u,p=o*l-h*r,f=u*r-a*l,y=t*m+n*p+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=m*S,e[1]=(s*u-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=p*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zf.makeScale(e,t)),this}rotate(e){return this.premultiply(zf.makeRotation(-e)),this}translate(e,t){return this.premultiply(zf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zf=new tn;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R0(){let i=uo("canvas");return i.style.display="block",i}var xm={};function Ma(i){i in xm||(xm[i]=!0,console.warn(i))}function C0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function P0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function I0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _m=new tn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ym=new tn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fv(){let i={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pn&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pn&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ur?cl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fa]:{primaries:e,whitePoint:n,transfer:cl,toXYZ:_m,fromXYZ:ym,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:e,whitePoint:n,transfer:Pn,toXYZ:_m,fromXYZ:ym,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),i}var Mn=fv();function rr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ya,tu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ya===void 0&&(Ya=uo("canvas")),Ya.width=e.width,Ya.height=e.height;let n=Ya.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ya}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(rr(t[n]/255)*255):t[n]=rr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dv=0,hl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Mo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kf(s[a].image)):r.push(kf(s[a]))}else r=kf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pv=0,Ci=class i extends ar{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dr,s=Dr,r=os,a=Hr,o=ji,l=Vs,u=i.DEFAULT_ANISOTROPY,h=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=Mo(),this.name="",this.source=new hl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jc:e.x=e.x-Math.floor(e.x);break;case Dr:e.x=e.x<0?0:1;break;case Qc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jc:e.y=e.y-Math.floor(e.y);break;case Dr:e.y=e.y<0?0:1;break;case Qc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=Td;Ci.DEFAULT_ANISOTROPY=1;var Un=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],m=l[8],p=l[1],f=l[5],y=l[9],S=l[2],x=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-S)<.01&&Math.abs(y-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+S)<.1&&Math.abs(y+x)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(u+1)/2,E=(f+1)/2,G=(g+1)/2,O=(h+p)/4,H=(m+S)/4,K=(y+x)/4;return R>E&&R>G?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=O/n,r=H/n):E>G?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=O/s,r=K/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=H/r,s=K/r),this.set(n,s,r,t),this}let U=Math.sqrt((x-y)*(x-y)+(m-S)*(m-S)+(p-h)*(p-h));return Math.abs(U)<.001&&(U=1),this.x=(x-y)/U,this.y=(m-S)/U,this.z=(p-h)/U,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this.w=xn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this.w=xn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nu=class extends ar{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Un(0,0,e,t),this.scissorTest=!1,this.viewport=new Un(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:os,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ci(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new hl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends nu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fl=class extends Ci{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zi,this.minFilter=zi,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var iu=class extends Ci{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zi,this.minFilter=zi,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],m=n[s+3],p=r[a+0],f=r[a+1],y=r[a+2],S=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=y,e[t+3]=S;return}if(m!==S||l!==p||u!==f||h!==y){let x=1-o,g=l*p+u*f+h*y+m*S,U=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){let G=Math.sqrt(R),O=Math.atan2(G,g*U);x=Math.sin(x*O)/G,o=Math.sin(o*O)/G}let E=o*U;if(l=l*x+p*E,u=u*x+f*E,h=h*x+y*E,m=m*x+S*E,x===1-o){let G=1/Math.sqrt(l*l+u*u+h*h+m*m);l*=G,u*=G,h*=G,m*=G}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],m=r[a],p=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*m+l*f-u*p,e[t+1]=l*y+h*p+u*m-o*f,e[t+2]=u*y+h*f+o*p-l*m,e[t+3]=h*y-o*m-l*p-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),m=o(r/2),p=l(n/2),f=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"YXZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"ZXY":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"ZYX":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"YZX":this._x=p*h*m+u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m-p*f*y;break;case"XZY":this._x=p*h*m-u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m+p*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],m=t[10],p=n+o+m;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),m=Math.sin((1-t)*h)/u,p=Math.sin(t*h)/u;return this._w=a*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*u+a*m-o*h,this.y=n+l*h+o*u-r*m,this.z=s+l*m+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hf.copy(this).projectOnVector(e),this.sub(Hf)}reflect(e){return this.sub(Hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hf=new W,Mm=new fi,Fr=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Es.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Es.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Es.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Es):Es.fromBufferAttribute(r,a),Es.applyMatrix4(e.matrixWorld),this.expandByPoint(Es);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wc.copy(n.boundingBox)),wc.applyMatrix4(e.matrixWorld),this.union(wc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Es),Es.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tl),Ec.subVectors(this.max,tl),Ka.subVectors(e.a,tl),$a.subVectors(e.b,tl),Ja.subVectors(e.c,tl),Tr.subVectors($a,Ka),Ar.subVectors(Ja,$a),ia.subVectors(Ka,Ja);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-ia.z,ia.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,ia.z,0,-ia.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-ia.y,ia.x,0];return!Vf(t,Ka,$a,Ja,Ec)||(t=[1,0,0,0,1,0,0,0,1],!Vf(t,Ka,$a,Ja,Ec))?!1:(Tc.crossVectors(Tr,Ar),t=[Tc.x,Tc.y,Tc.z],Vf(t,Ka,$a,Ja,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Es).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Es).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},er=[new W,new W,new W,new W,new W,new W,new W,new W],Es=new W,wc=new Fr,Ka=new W,$a=new W,Ja=new W,Tr=new W,Ar=new W,ia=new W,tl=new W,Ec=new W,Tc=new W,sa=new W;function Vf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sa.fromArray(i,r);let o=s.x*Math.abs(sa.x)+s.y*Math.abs(sa.y)+s.z*Math.abs(sa.z),l=e.dot(sa),u=t.dot(sa),h=n.dot(sa);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var mv=new Fr,nl=new W,Gf=new W,Nr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nl.subVectors(e,this.center);let t=nl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nl.copy(e.center).add(Gf)),this.expandByPoint(nl.copy(e.center).sub(Gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},tr=new W,Wf=new W,Ac=new W,Rr=new W,qf=new W,Rc=new W,Xf=new W,da=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wf.copy(e).add(t).multiplyScalar(.5),Ac.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(Wf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ac),o=Rr.dot(this.direction),l=-Rr.dot(Ac),u=Rr.lengthSq(),h=Math.abs(1-a*a),m,p,f,y;if(h>0)if(m=a*l-o,p=a*o-l,y=r*h,m>=0)if(p>=-y)if(p<=y){let S=1/h;m*=S,p*=S,f=m*(m+a*p+2*o)+p*(a*m+p+2*l)+u}else p=r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p=-r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p<=-y?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u):p<=y?(m=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+u):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Wf).addScaledVector(Ac,p),f}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let n=tr.dot(this.direction),s=tr.dot(tr)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,n,s,r){qf.subVectors(t,e),Rc.subVectors(n,e),Xf.crossVectors(qf,Rc);let a=this.direction.dot(Xf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rr.subVectors(this.origin,e);let l=o*this.direction.dot(Rc.crossVectors(Rr,Rc));if(l<0)return null;let u=o*this.direction.dot(qf.cross(Rr));if(u<0||l+u>a)return null;let h=-o*Rr.dot(Xf);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class i{constructor(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x)}set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=m,g[14]=p,g[3]=f,g[7]=y,g[11]=S,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Qa.setFromMatrixColumn(e,0).length(),r=1/Qa.setFromMatrixColumn(e,1).length(),a=1/Qa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*h,f=a*m,y=o*h,S=o*m;t[0]=l*h,t[4]=-l*m,t[8]=u,t[1]=f+y*u,t[5]=p-S*u,t[9]=-o*l,t[2]=S-p*u,t[6]=y+f*u,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,f=l*m,y=u*h,S=u*m;t[0]=p+S*o,t[4]=y*o-f,t[8]=a*u,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=S+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,f=l*m,y=u*h,S=u*m;t[0]=p-S*o,t[4]=-a*m,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=S-p*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,f=a*m,y=o*h,S=o*m;t[0]=l*h,t[4]=y*u-f,t[8]=p*u+S,t[1]=l*m,t[5]=S*u+p,t[9]=f*u-y,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,f=a*u,y=o*l,S=o*u;t[0]=l*h,t[4]=S-p*m,t[8]=y*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*m+y,t[10]=p-S*m}else if(e.order==="XZY"){let p=a*l,f=a*u,y=o*l,S=o*u;t[0]=l*h,t[4]=-m,t[8]=u*h,t[1]=p*m+S,t[5]=a*h,t[9]=f*m-y,t[2]=y*m-f,t[6]=o*h,t[10]=S*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gv,e,vv)}lookAt(e,t,n){let s=this.elements;return rs.subVectors(e,t),rs.lengthSq()===0&&(rs.z=1),rs.normalize(),Cr.crossVectors(n,rs),Cr.lengthSq()===0&&(Math.abs(n.z)===1?rs.x+=1e-4:rs.z+=1e-4,rs.normalize(),Cr.crossVectors(n,rs)),Cr.normalize(),Cc.crossVectors(rs,Cr),s[0]=Cr.x,s[4]=Cc.x,s[8]=rs.x,s[1]=Cr.y,s[5]=Cc.y,s[9]=rs.y,s[2]=Cr.z,s[6]=Cc.z,s[10]=rs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],m=n[5],p=n[9],f=n[13],y=n[2],S=n[6],x=n[10],g=n[14],U=n[3],R=n[7],E=n[11],G=n[15],O=s[0],H=s[4],K=s[8],C=s[12],w=s[1],P=s[5],ge=s[9],re=s[13],oe=s[2],_e=s[6],Y=s[10],Fe=s[14],ie=s[3],We=s[7],qe=s[11],ut=s[15];return r[0]=a*O+o*w+l*oe+u*ie,r[4]=a*H+o*P+l*_e+u*We,r[8]=a*K+o*ge+l*Y+u*qe,r[12]=a*C+o*re+l*Fe+u*ut,r[1]=h*O+m*w+p*oe+f*ie,r[5]=h*H+m*P+p*_e+f*We,r[9]=h*K+m*ge+p*Y+f*qe,r[13]=h*C+m*re+p*Fe+f*ut,r[2]=y*O+S*w+x*oe+g*ie,r[6]=y*H+S*P+x*_e+g*We,r[10]=y*K+S*ge+x*Y+g*qe,r[14]=y*C+S*re+x*Fe+g*ut,r[3]=U*O+R*w+E*oe+G*ie,r[7]=U*H+R*P+E*_e+G*We,r[11]=U*K+R*ge+E*Y+G*qe,r[15]=U*C+R*re+E*Fe+G*ut,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],m=e[6],p=e[10],f=e[14],y=e[3],S=e[7],x=e[11],g=e[15];return y*(+r*l*m-s*u*m-r*o*p+n*u*p+s*o*f-n*l*f)+S*(+t*l*f-t*u*p+r*a*p-s*a*f+s*u*h-r*l*h)+x*(+t*u*m-t*o*f-r*a*m+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*m+t*o*p+s*a*m-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=e[9],p=e[10],f=e[11],y=e[12],S=e[13],x=e[14],g=e[15],U=m*x*u-S*p*u+S*l*f-o*x*f-m*l*g+o*p*g,R=y*p*u-h*x*u-y*l*f+a*x*f+h*l*g-a*p*g,E=h*S*u-y*m*u+y*o*f-a*S*f-h*o*g+a*m*g,G=y*m*l-h*S*l-y*o*p+a*S*p+h*o*x-a*m*x,O=t*U+n*R+s*E+r*G;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=U*H,e[1]=(S*p*r-m*x*r-S*s*f+n*x*f+m*s*g-n*p*g)*H,e[2]=(o*x*r-S*l*r+S*s*u-n*x*u-o*s*g+n*l*g)*H,e[3]=(m*l*r-o*p*r-m*s*u+n*p*u+o*s*f-n*l*f)*H,e[4]=R*H,e[5]=(h*x*r-y*p*r+y*s*f-t*x*f-h*s*g+t*p*g)*H,e[6]=(y*l*r-a*x*r-y*s*u+t*x*u+a*s*g-t*l*g)*H,e[7]=(a*p*r-h*l*r+h*s*u-t*p*u-a*s*f+t*l*f)*H,e[8]=E*H,e[9]=(y*m*r-h*S*r-y*n*f+t*S*f+h*n*g-t*m*g)*H,e[10]=(a*S*r-y*o*r+y*n*u-t*S*u-a*n*g+t*o*g)*H,e[11]=(h*o*r-a*m*r-h*n*u+t*m*u+a*n*f-t*o*f)*H,e[12]=G*H,e[13]=(h*S*s-y*m*s+y*n*p-t*S*p-h*n*x+t*m*x)*H,e[14]=(y*o*s-a*S*s-y*n*l+t*S*l+a*n*x-t*o*x)*H,e[15]=(a*m*s-h*o*s+h*n*l-t*m*l-a*n*p+t*o*p)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,m=o+o,p=r*u,f=r*h,y=r*m,S=a*h,x=a*m,g=o*m,U=l*u,R=l*h,E=l*m,G=n.x,O=n.y,H=n.z;return s[0]=(1-(S+g))*G,s[1]=(f+E)*G,s[2]=(y-R)*G,s[3]=0,s[4]=(f-E)*O,s[5]=(1-(p+g))*O,s[6]=(x+U)*O,s[7]=0,s[8]=(y+R)*H,s[9]=(x-U)*H,s[10]=(1-(p+S))*H,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Qa.set(s[0],s[1],s[2]).length(),a=Qa.set(s[4],s[5],s[6]).length(),o=Qa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ts.copy(this);let u=1/r,h=1/a,m=1/o;return Ts.elements[0]*=u,Ts.elements[1]*=u,Ts.elements[2]*=u,Ts.elements[4]*=h,Ts.elements[5]*=h,Ts.elements[6]*=h,Ts.elements[8]*=m,Ts.elements[9]*=m,Ts.elements[10]*=m,t.setFromRotationMatrix(Ts),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=zs){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),p=(n+s)/(n-s),f,y;if(o===zs)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ul)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zs){let l=this.elements,u=1/(t-e),h=1/(n-s),m=1/(a-r),p=(t+e)*u,f=(n+s)*h,y,S;if(o===zs)y=(a+r)*m,S=-2*m;else if(o===ul)y=r*m,S=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qa=new W,Ts=new $n,gv=new W(0,0,0),vv=new W(1,1,1),Cr=new W,Cc=new W,rs=new W,bm=new $n,Sm=new fi,gs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],m=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sm.setFromEuler(this),this.setFromQuaternion(Sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xv=0,wm=new W,ja=new fi,nr=new $n,Pc=new W,il=new W,_v=new W,yv=new fi,Em=new W(1,0,0),Tm=new W(0,1,0),Am=new W(0,0,1),Rm={type:"added"},Mv={type:"removed"},eo={type:"childadded",child:null},Zf={type:"childremoved",child:null},Ji=class i extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new gs,n=new fi,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $n},normalMatrix:{value:new tn}}),this.matrix=new $n,this.matrixWorld=new $n,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.multiply(ja),this}rotateOnWorldAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.premultiply(ja),this}rotateX(e){return this.rotateOnAxis(Em,e)}rotateY(e){return this.rotateOnAxis(Tm,e)}rotateZ(e){return this.rotateOnAxis(Am,e)}translateOnAxis(e,t){return wm.copy(e).applyQuaternion(this.quaternion),this.position.add(wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Em,e)}translateY(e){return this.translateOnAxis(Tm,e)}translateZ(e){return this.translateOnAxis(Am,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pc.copy(e):Pc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(il,Pc,this.up):nr.lookAt(Pc,il,this.up),this.quaternion.setFromRotationMatrix(nr),s&&(nr.extractRotation(s.matrixWorld),ja.setFromRotationMatrix(nr),this.quaternion.premultiply(ja.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rm),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mv),Zf.child=e,this.dispatchEvent(Zf),Zf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rm),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,e,_v),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,yv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let m=l[u];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),m=a(e.shapes),p=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ji.DEFAULT_UP=new W(0,1,0);Ji.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ji.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var As=new W,ir=new W,Yf=new W,sr=new W,to=new W,no=new W,Cm=new W,Kf=new W,$f=new W,Jf=new W,Qf=new Un,jf=new Un,ed=new Un,Lr=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),As.subVectors(e,t),s.cross(As);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){As.subVectors(s,t),ir.subVectors(n,t),Yf.subVectors(e,t);let a=As.dot(As),o=As.dot(ir),l=As.dot(Yf),u=ir.dot(ir),h=ir.dot(Yf),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,f=(u*l-o*h)*p,y=(a*h-o*l)*p;return r.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sr.x),l.addScaledVector(a,sr.y),l.addScaledVector(o,sr.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qf.setScalar(0),jf.setScalar(0),ed.setScalar(0),Qf.fromBufferAttribute(e,t),jf.fromBufferAttribute(e,n),ed.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qf,r.x),a.addScaledVector(jf,r.y),a.addScaledVector(ed,r.z),a}static isFrontFacing(e,t,n,s){return As.subVectors(n,t),ir.subVectors(e,t),As.cross(ir).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return As.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),As.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;to.subVectors(s,n),no.subVectors(r,n),Kf.subVectors(e,n);let l=to.dot(Kf),u=no.dot(Kf);if(l<=0&&u<=0)return t.copy(n);$f.subVectors(e,s);let h=to.dot($f),m=no.dot($f);if(h>=0&&m<=h)return t.copy(s);let p=l*m-h*u;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(to,a);Jf.subVectors(e,r);let f=to.dot(Jf),y=no.dot(Jf);if(y>=0&&f<=y)return t.copy(r);let S=f*u-l*y;if(S<=0&&u>=0&&y<=0)return o=u/(u-y),t.copy(n).addScaledVector(no,o);let x=h*y-f*m;if(x<=0&&m-h>=0&&f-y>=0)return Cm.subVectors(r,s),o=(m-h)/(m-h+(f-y)),t.copy(s).addScaledVector(Cm,o);let g=1/(x+S+p);return a=S*g,o=p*g,t.copy(n).addScaledVector(to,a).addScaledVector(no,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},Ic={h:0,s:0,l:0};function td(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Kt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Mn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Mn.workingColorSpace){if(e=hv(e,1),t=xn(t,0,1),n=xn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=td(a,r,e+1/3),this.g=td(a,r,e),this.b=td(a,r,e-1/3)}return Mn.toWorkingColorSpace(this,s),this}setStyle(e,t=Ri){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ri){let n=L0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ri){return Mn.fromWorkingColorSpace(Bi.copy(this),e),Math.round(xn(Bi.r*255,0,255))*65536+Math.round(xn(Bi.g*255,0,255))*256+Math.round(xn(Bi.b*255,0,255))}getHexString(e=Ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mn.workingColorSpace){Mn.fromWorkingColorSpace(Bi.copy(this),t);let n=Bi.r,s=Bi.g,r=Bi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let m=a-o;switch(u=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=Mn.workingColorSpace){return Mn.fromWorkingColorSpace(Bi.copy(this),t),e.r=Bi.r,e.g=Bi.g,e.b=Bi.b,e}getStyle(e=Ri){Mn.fromWorkingColorSpace(Bi.copy(this),e);let t=Bi.r,n=Bi.g,s=Bi.b;return e!==Ri?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(Ic);let n=Of(Pr.h,Ic.h,t),s=Of(Pr.s,Ic.s,t),r=Of(Pr.l,Ic.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bi=new Kt;Kt.NAMES=L0;var bv=0,or=class extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Mo(),this.name="",this.type="Material",this.blending=ca,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=co,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ca&&(n.blending=this.blending),this.side!==Rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$c&&(n.blendSrc=this.blendSrc),this.blendDst!==co&&(n.blendDst=this.blendDst),this.blendEquation!==Ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ua&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pa=class extends or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ui=new W,Lc=new Oe,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=xs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lc.fromBufferAttribute(this,t),Lc.applyMatrix3(e),this.setXY(t,Lc.x,Lc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix3(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=el(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$i(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=el(t,this.array)),t}setX(e,t){return this.normalized&&(t=$i(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=el(t,this.array)),t}setY(e,t){return this.normalized&&(t=$i(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=el(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$i(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=el(t,this.array)),t}setW(e,t){return this.normalized&&(t=$i(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$i(t,this.array),n=$i(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$i(t,this.array),n=$i(n,this.array),s=$i(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$i(t,this.array),n=$i(n,this.array),s=$i(s,this.array),r=$i(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dd&&(e.usage=this.usage),e}};var dl=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pl=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xn=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sv=0,ps=new $n,nd=new Ji,io=new W,as=new Fr,sl=new Fr,Ai=new W,Gn=class i extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?pl:dl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ps.makeRotationFromQuaternion(e),this.applyMatrix4(ps),this}rotateX(e){return ps.makeRotationX(e),this.applyMatrix4(ps),this}rotateY(e){return ps.makeRotationY(e),this.applyMatrix4(ps),this}rotateZ(e){return ps.makeRotationZ(e),this.applyMatrix4(ps),this}translate(e,t,n){return ps.makeTranslation(e,t,n),this.applyMatrix4(ps),this}scale(e,t,n){return ps.makeScale(e,t,n),this.applyMatrix4(ps),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];as.setFromBufferAttribute(r),this.morphTargetsRelative?(Ai.addVectors(this.boundingBox.min,as.min),this.boundingBox.expandByPoint(Ai),Ai.addVectors(this.boundingBox.max,as.max),this.boundingBox.expandByPoint(Ai)):(this.boundingBox.expandByPoint(as.min),this.boundingBox.expandByPoint(as.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(as.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sl.setFromBufferAttribute(o),this.morphTargetsRelative?(Ai.addVectors(as.min,sl.min),as.expandByPoint(Ai),Ai.addVectors(as.max,sl.max),as.expandByPoint(Ai)):(as.expandByPoint(sl.min),as.expandByPoint(sl.max))}as.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ai.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ai));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Ai.fromBufferAttribute(o,u),l&&(io.fromBufferAttribute(e,u),Ai.add(io)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let K=0;K<n.count;K++)o[K]=new W,l[K]=new W;let u=new W,h=new W,m=new W,p=new Oe,f=new Oe,y=new Oe,S=new W,x=new W;function g(K,C,w){u.fromBufferAttribute(n,K),h.fromBufferAttribute(n,C),m.fromBufferAttribute(n,w),p.fromBufferAttribute(r,K),f.fromBufferAttribute(r,C),y.fromBufferAttribute(r,w),h.sub(u),m.sub(u),f.sub(p),y.sub(p);let P=1/(f.x*y.y-y.x*f.y);isFinite(P)&&(S.copy(h).multiplyScalar(y.y).addScaledVector(m,-f.y).multiplyScalar(P),x.copy(m).multiplyScalar(f.x).addScaledVector(h,-y.x).multiplyScalar(P),o[K].add(S),o[C].add(S),o[w].add(S),l[K].add(x),l[C].add(x),l[w].add(x))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let K=0,C=U.length;K<C;++K){let w=U[K],P=w.start,ge=w.count;for(let re=P,oe=P+ge;re<oe;re+=3)g(e.getX(re+0),e.getX(re+1),e.getX(re+2))}let R=new W,E=new W,G=new W,O=new W;function H(K){G.fromBufferAttribute(s,K),O.copy(G);let C=o[K];R.copy(C),R.sub(G.multiplyScalar(G.dot(C))).normalize(),E.crossVectors(O,C);let P=E.dot(l[K])<0?-1:1;a.setXYZW(K,R.x,R.y,R.z,P)}for(let K=0,C=U.length;K<C;++K){let w=U[K],P=w.start,ge=w.count;for(let re=P,oe=P+ge;re<oe;re+=3)H(e.getX(re+0)),H(e.getX(re+1)),H(e.getX(re+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,u=new W,h=new W,m=new W;if(e)for(let p=0,f=e.count;p<f;p+=3){let y=e.getX(p+0),S=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,x),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),o.add(h),l.add(h),u.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ai.fromBufferAttribute(e,t),Ai.normalize(),e.setXYZ(t,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,m=o.normalized,p=new u.constructor(l.length*h),f=0,y=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)p[y++]=u[f++]}return new Bt(p,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,m=u.length;h<m;h++){let p=u[h],f=e(p,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let m=0,p=u.length;m<p;m++){let f=u[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],m=r[u];for(let p=0,f=m.length;p<f;p++)h.push(m[p].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pm=new $n,ra=new da,Dc=new Nr,Im=new W,Uc=new W,Fc=new W,Nc=new W,id=new W,Bc=new W,Lm=new W,Oc=new W,Rn=class extends Ji{constructor(e=new Gn,t=new pa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bc.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],m=r[l];h!==0&&(id.fromBufferAttribute(m,e),a?Bc.addScaledVector(id,h):Bc.addScaledVector(id.sub(t),h))}t.add(Bc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(r),ra.copy(e.ray).recast(e.near),!(Dc.containsPoint(ra.origin)===!1&&(ra.intersectSphere(Dc,Im)===null||ra.origin.distanceToSquared(Im)>(e.far-e.near)**2))&&(Pm.copy(r).invert(),ra.copy(e.ray).applyMatrix4(Pm),!(n.boundingBox!==null&&ra.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ra)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,S=p.length;y<S;y++){let x=p[y],g=a[x.materialIndex],U=Math.max(x.start,f.start),R=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let E=U,G=R;E<G;E+=3){let O=o.getX(E),H=o.getX(E+1),K=o.getX(E+2);s=zc(this,g,e,n,u,h,m,O,H,K),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let x=y,g=S;x<g;x+=3){let U=o.getX(x),R=o.getX(x+1),E=o.getX(x+2);s=zc(this,a,e,n,u,h,m,U,R,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,S=p.length;y<S;y++){let x=p[y],g=a[x.materialIndex],U=Math.max(x.start,f.start),R=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let E=U,G=R;E<G;E+=3){let O=E,H=E+1,K=E+2;s=zc(this,g,e,n,u,h,m,O,H,K),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let x=y,g=S;x<g;x+=3){let U=x,R=x+1,E=x+2;s=zc(this,a,e,n,u,h,m,U,R,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function wv(i,e,t,n,s,r,a,o){let l;if(e.side===Pi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Rs,o),l===null)return null;Oc.copy(o),Oc.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Oc);return u<t.near||u>t.far?null:{distance:u,point:Oc.clone(),object:i}}function zc(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,Uc),i.getVertexPosition(l,Fc),i.getVertexPosition(u,Nc);let h=wv(i,e,t,n,Uc,Fc,Nc,Lm);if(h){let m=new W;Lr.getBarycoord(Lm,Uc,Fc,Nc,m),s&&(h.uv=Lr.getInterpolatedAttribute(s,o,l,u,m,new Oe)),r&&(h.uv1=Lr.getInterpolatedAttribute(r,o,l,u,m,new Oe)),a&&(h.normal=Lr.getInterpolatedAttribute(a,o,l,u,m,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c:u,normal:new W,materialIndex:0};Lr.getNormal(Uc,Fc,Nc,p.normal),h.face=p,h.barycoord=m}return h}var fo=class i extends Gn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],m=[],p=0,f=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xn(u,3)),this.setAttribute("normal",new Xn(h,3)),this.setAttribute("uv",new Xn(m,2));function y(S,x,g,U,R,E,G,O,H,K,C){let w=E/H,P=G/K,ge=E/2,re=G/2,oe=O/2,_e=H+1,Y=K+1,Fe=0,ie=0,We=new W;for(let qe=0;qe<Y;qe++){let ut=qe*P-re;for(let Yt=0;Yt<_e;Yt++){let wn=Yt*w-ge;We[S]=wn*U,We[x]=ut*R,We[g]=oe,u.push(We.x,We.y,We.z),We[S]=0,We[x]=0,We[g]=O>0?1:-1,h.push(We.x,We.y,We.z),m.push(Yt/H),m.push(1-qe/K),Fe+=1}}for(let qe=0;qe<K;qe++)for(let ut=0;ut<H;ut++){let Yt=p+ut+_e*qe,wn=p+ut+_e*(qe+1),ve=p+(ut+1)+_e*(qe+1),ke=p+(ut+1)+_e*qe;l.push(Yt,wn,ke),l.push(wn,ve,ke),ie+=6}o.addGroup(f,ie,C),f+=ie,p+=Fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ba(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Hi(i){let e={};for(let t=0;t<i.length;t++){let n=ba(i[t]);for(let s in n)e[s]=n[s]}return e}function Ev(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mn.workingColorSpace}var hr={clone:ba,merge:Hi},Tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tv,this.fragmentShader=Av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ba(e.uniforms),this.uniformsGroups=Ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ml=class extends Ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $n,this.projectionMatrix=new $n,this.projectionMatrixInverse=new $n,this.coordinateSystem=zs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new W,Dm=new Oe,Um=new Oe,Oi=class extends ml{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eu*2*Math.atan(Math.tan(Bf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,Dm,Um),t.subVectors(Um,Dm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},so=-90,ro=1,su=class extends Ji{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oi(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new Oi(so,ro,e,t);r.layers=this.layers,this.add(r);let a=new Oi(so,ro,e,t);a.layers=this.layers,this.add(a);let o=new Oi(so,ro,e,t);o.layers=this.layers,this.add(o);let l=new Oi(so,ro,e,t);l.layers=this.layers,this.add(l);let u=new Oi(so,ro,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===zs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ul)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(m,p,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},gl=class extends Ci{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:xa,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:os}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fo(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:ba(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pi,blending:Cs});r.uniforms.tEquirect.value=t;let a=new Rn(s,r),o=t.minFilter;return t.minFilter===Hr&&(t.minFilter=os),new su(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var vl=class extends Ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var po=class extends Ci{constructor(e=null,t=1,n=1,s,r,a,o,l,u=zi,h=zi,m,p){super(null,a,o,l,u,h,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sd=new W,Rv=new W,Cv=new tn,ms=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sd.subVectors(n,t).cross(Rv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cv.getNormalMatrix(e),s=this.coplanarPoint(sd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},aa=new Nr,kc=new W,xl=class{constructor(e=new ms,t=new ms,n=new ms,s=new ms,r=new ms,a=new ms){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zs){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],m=s[6],p=s[7],f=s[8],y=s[9],S=s[10],x=s[11],g=s[12],U=s[13],R=s[14],E=s[15];if(n[0].setComponents(l-r,p-u,x-f,E-g).normalize(),n[1].setComponents(l+r,p+u,x+f,E+g).normalize(),n[2].setComponents(l+a,p+h,x+y,E+U).normalize(),n[3].setComponents(l-a,p-h,x-y,E-U).normalize(),n[4].setComponents(l-o,p-m,x-S,E-R).normalize(),t===zs)n[5].setComponents(l+o,p+m,x+S,E+R).normalize();else if(t===ul)n[5].setComponents(o,m,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),aa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),aa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(aa)}intersectsSprite(e){return aa.center.set(0,0,0),aa.radius=.7071067811865476,aa.applyMatrix4(e.matrixWorld),this.intersectsSphere(aa)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(kc.x=s.normal.x>0?e.max.x:e.min.x,kc.y=s.normal.y>0?e.max.y:e.min.y,kc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(kc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var au=class extends or{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ou=new W,lu=new W,Fm=new $n,rl=new da,Hc=new Nr,rd=new W,Nm=new W,cu=class extends Ji{constructor(e=new Gn,t=new au){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ou.fromBufferAttribute(t,s-1),lu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ou.distanceTo(lu);e.setAttribute("lineDistance",new Xn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hc.copy(n.boundingSphere),Hc.applyMatrix4(s),Hc.radius+=r,e.ray.intersectsSphere(Hc)===!1)return;Fm.copy(s).invert(),rl.copy(e.ray).applyMatrix4(Fm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let S=f,x=y-1;S<x;S+=u){let g=h.getX(S),U=h.getX(S+1),R=Vc(this,e,rl,l,g,U);R&&t.push(R)}if(this.isLineLoop){let S=h.getX(y-1),x=h.getX(f),g=Vc(this,e,rl,l,S,x);g&&t.push(g)}}else{let f=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let S=f,x=y-1;S<x;S+=u){let g=Vc(this,e,rl,l,S,S+1);g&&t.push(g)}if(this.isLineLoop){let S=Vc(this,e,rl,l,y-1,f);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ou.fromBufferAttribute(a,s),lu.fromBufferAttribute(a,r),t.distanceSqToSegment(ou,lu,rd,Nm)>n)return;rd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rd);if(!(l<e.near||l>e.far))return{distance:l,point:Nm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Bm=new W,Om=new W,lr=class extends cu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bm.fromBufferAttribute(t,s),Om.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bm.distanceTo(Om);e.setAttribute("lineDistance",new Xn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var uu=class extends or{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zm=new $n,pd=new da,Gc=new Nr,Wc=new W,Br=class extends Ji{constructor(e=new Gn,t=new uu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(s),Gc.radius+=r,e.ray.intersectsSphere(Gc)===!1)return;zm.copy(s).invert(),pd.copy(e.ray).applyMatrix4(zm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,m=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let y=p,S=f;y<S;y++){let x=u.getX(y);Wc.fromBufferAttribute(m,x),km(Wc,x,l,s,e,t,this)}}else{let p=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let y=p,S=f;y<S;y++)Wc.fromBufferAttribute(m,y),km(Wc,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function km(i,e,t,n,s,r,a){let o=pd.distanceSqToPoint(i);if(o<t){let l=new W;pd.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ks=class extends Ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},_l=class extends Ci{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:os,this.magFilter=r!==void 0?r:os,this.generateMipmaps=!1;let h=this;function m(){h.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var yl=class extends Ci{constructor(e,t,n,s,r,a,o,l,u,h=la){if(h!==la&&h!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===la&&(n=Vr),n===void 0&&h===ha&&(n=ya),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zi,this.minFilter=l!==void 0?l:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ls=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Oe:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new W,s=[],r=[],a=[],o=new W,l=new $n;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new W)}r[0]=new W,a[0]=new W;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(xn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,y))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(xn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mo=class extends ls{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,f=u-this.aY;l=p*h-f*m+this.aX,u=p*m+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hu=class extends mo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,m){let p=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var qc=new W,ad=new Hd,od=new Hd,ld=new Hd,fu=class extends ls{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(qc.subVectors(s[0],s[1]).add(s[0]),u=qc);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(m),f),S=Math.pow(m.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f);S<1e-4&&(S=1),y<1e-4&&(y=S),x<1e-4&&(x=S),ad.initNonuniformCatmullRom(u.x,m.x,p.x,h.x,y,S,x),od.initNonuniformCatmullRom(u.y,m.y,p.y,h.y,y,S,x),ld.initNonuniformCatmullRom(u.z,m.z,p.z,h.z,y,S,x)}else this.curveType==="catmullrom"&&(ad.initCatmullRom(u.x,m.x,p.x,h.x,this.tension),od.initCatmullRom(u.y,m.y,p.y,h.y,this.tension),ld.initCatmullRom(u.z,m.z,p.z,h.z,this.tension));return n.set(ad.calc(l),od.calc(l),ld.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Pv(i,e){let t=1-i;return t*t*e}function Iv(i,e){return 2*(1-i)*i*e}function Lv(i,e){return i*i*e}function al(i,e,t,n){return Pv(i,e)+Iv(i,t)+Lv(i,n)}function Dv(i,e){let t=1-i;return t*t*t*e}function Uv(i,e){let t=1-i;return 3*t*t*i*e}function Fv(i,e){return 3*(1-i)*i*i*e}function Nv(i,e){return i*i*i*e}function ol(i,e,t,n,s){return Dv(i,e)+Uv(i,t)+Fv(i,n)+Nv(i,s)}var Ml=class extends ls{constructor(e=new Oe,t=new Oe,n=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ol(e,s.x,r.x,a.x,o.x),ol(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},du=class extends ls{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ol(e,s.x,r.x,a.x,o.x),ol(e,s.y,r.y,a.y,o.y),ol(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends ls{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends ls{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends ls{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(al(e,s.x,r.x,a.x),al(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends ls{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(al(e,s.x,r.x,a.x),al(e,s.y,r.y,a.y),al(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Hm(o,l.x,u.x,h.x,m.x),Hm(o,l.y,u.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}},md=Object.freeze({__proto__:null,ArcCurve:hu,CatmullRomCurve3:fu,CubicBezierCurve:Ml,CubicBezierCurve3:du,EllipseCurve:mo,LineCurve:bl,LineCurve3:pu,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:mu,SplineCurve:wl}),gu=class extends ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new md[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new md[s.type]().fromJSON(s))}return this}},El=class extends gu{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bl(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Sl(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ml(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s),new Oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new mo(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var go=class extends El{constructor(e){super(e),this.uuid=Mo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new El().fromJSON(s))}return this}},Bv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=D0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,m,p,f;if(n&&(r=Vv(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let y=t;y<s;y+=t)m=i[y],p=i[y+1],m<o&&(o=m),p<l&&(l=p),m>u&&(u=m),p>h&&(h=p);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return Tl(r,a,t,o,l,f,0),a}};function D0(i,e,t,n,s){let r,a;if(s===jv(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Vm(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Vm(r,i[r],i[r+1],a);return a&&wh(a,a.next)&&(Rl(a),a=a.next),a}function ma(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wh(t,t.next)||Jn(t.prev,t,t.next)===0)){if(Rl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Tl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Zv(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?zv(i,n,s,r):Ov(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Rl(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=kv(ma(i),e,t),Tl(i,e,t,n,s,r,2)):a===2&&Hv(i,e,t,n,s,r):Tl(ma(i),e,t,n,s,r,1);break}}}function Ov(i){let e=i.prev,t=i,n=i.next;if(Jn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<u?o:u:l<u?l:u,p=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=p&&y.y>=m&&y.y<=f&&ao(s,o,r,l,a,u,y.x,y.y)&&Jn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function zv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Jn(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,m=r.y,p=a.y,f=o<l?o<u?o:u:l<u?l:u,y=h<m?h<p?h:p:m<p?m:p,S=o>l?o>u?o:u:l>u?l:u,x=h>m?h>p?h:p:m>p?m:p,g=gd(f,y,e,t,n),U=gd(S,x,e,t,n),R=i.prevZ,E=i.nextZ;for(;R&&R.z>=g&&E&&E.z<=U;){if(R.x>=f&&R.x<=S&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&ao(o,h,l,m,u,p,R.x,R.y)&&Jn(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=f&&E.x<=S&&E.y>=y&&E.y<=x&&E!==s&&E!==a&&ao(o,h,l,m,u,p,E.x,E.y)&&Jn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=g;){if(R.x>=f&&R.x<=S&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&ao(o,h,l,m,u,p,R.x,R.y)&&Jn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=U;){if(E.x>=f&&E.x<=S&&E.y>=y&&E.y<=x&&E!==s&&E!==a&&ao(o,h,l,m,u,p,E.x,E.y)&&Jn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function kv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!wh(s,r)&&U0(s,n,n.next,r)&&Al(s,r)&&Al(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Rl(n),Rl(n.next),n=i=r),n=n.next}while(n!==i);return ma(n)}function Hv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$v(a,o)){let l=F0(a,o);a=ma(a,a.next),l=ma(l,l.next),Tl(a,e,t,n,s,r,0),Tl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vv(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=D0(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(Kv(u));for(s.sort(Gv),r=0;r<s.length;r++)t=Wv(s[r],t);return t}function Gv(i,e){return i.x-e.x}function Wv(i,e){let t=qv(i,e);if(!t)return e;let n=F0(t,i);return ma(n,n.next),ma(t,t.next)}function qv(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,m;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ao(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),Al(t,i)&&(m<h||m===h&&(t.x>s.x||t.x===s.x&&Xv(s,t)))&&(s=t,h=m)),t=t.next;while(t!==o);return s}function Xv(i,e){return Jn(i.prev,i,e.prev)<0&&Jn(e.next,i,i.next)<0}function Zv(i,e,t,n){let s=i;do s.z===0&&(s.z=gd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yv(s)}function Yv(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function gd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Kv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ao(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function $v(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Jv(i,e)&&(Al(i,e)&&Al(e,i)&&Qv(i,e)&&(Jn(i.prev,i,e.prev)||Jn(i,e.prev,e))||wh(i,e)&&Jn(i.prev,i,i.next)>0&&Jn(e.prev,e,e.next)>0)}function Jn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wh(i,e){return i.x===e.x&&i.y===e.y}function U0(i,e,t,n){let s=Zc(Jn(i,e,t)),r=Zc(Jn(i,e,n)),a=Zc(Jn(t,n,i)),o=Zc(Jn(t,n,e));return!!(s!==r&&a!==o||s===0&&Xc(i,t,e)||r===0&&Xc(i,n,e)||a===0&&Xc(t,i,n)||o===0&&Xc(t,e,n))}function Xc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zc(i){return i>0?1:i<0?-1:0}function Jv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&U0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Al(i,e){return Jn(i.prev,i,i.next)<0?Jn(i,e,i.next)>=0&&Jn(i,i.prev,e)>=0:Jn(i,e,i.prev)<0||Jn(i,i.next,e)<0}function Qv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function F0(i,e){let t=new vd(i.i,i.x,i.y),n=new vd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vm(i,e,t,n){let s=new vd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vd(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var lo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gm(e),Wm(n,e);let a=e.length;t.forEach(Gm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Wm(n,t[l]);let o=Bv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cl=class i extends Gn{constructor(e=new go([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new Xn(s,3)),this.setAttribute("uv",new Xn(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,U=t.UVGenerator!==void 0?t.UVGenerator:ex,R,E=!1,G,O,H,K;g&&(R=g.getSpacedPoints(h),E=!0,p=!1,G=g.computeFrenetFrames(h,!1),O=new W,H=new W,K=new W),p||(x=0,f=0,y=0,S=0);let C=o.extractPoints(u),w=C.shape,P=C.holes;if(!lo.isClockWise(w)){w=w.reverse();for(let be=0,Pe=P.length;be<Pe;be++){let I=P[be];lo.isClockWise(I)&&(P[be]=I.reverse())}}let re=lo.triangulateShape(w,P),oe=w;for(let be=0,Pe=P.length;be<Pe;be++){let I=P[be];w=w.concat(I)}function _e(be,Pe,I){return Pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),be.clone().addScaledVector(Pe,I)}let Y=w.length,Fe=re.length;function ie(be,Pe,I){let Mt,Ae,Xe,ze=be.x-Pe.x,zt=be.y-Pe.y,tt=I.x-be.x,A=I.y-be.y,M=ze*ze+zt*zt,$=ze*A-zt*tt;if(Math.abs($)>Number.EPSILON){let de=Math.sqrt(M),we=Math.sqrt(tt*tt+A*A),me=Pe.x-zt/de,pt=Pe.y+ze/de,He=I.x-A/we,lt=I.y+tt/we,rn=((He-me)*A-(lt-pt)*tt)/(ze*A-zt*tt);Mt=me+ze*rn-be.x,Ae=pt+zt*rn-be.y;let Ee=Mt*Mt+Ae*Ae;if(Ee<=2)return new Oe(Mt,Ae);Xe=Math.sqrt(Ee/2)}else{let de=!1;ze>Number.EPSILON?tt>Number.EPSILON&&(de=!0):ze<-Number.EPSILON?tt<-Number.EPSILON&&(de=!0):Math.sign(zt)===Math.sign(A)&&(de=!0),de?(Mt=-zt,Ae=ze,Xe=Math.sqrt(M)):(Mt=ze,Ae=zt,Xe=Math.sqrt(M/2))}return new Oe(Mt/Xe,Ae/Xe)}let We=[];for(let be=0,Pe=oe.length,I=Pe-1,Mt=be+1;be<Pe;be++,I++,Mt++)I===Pe&&(I=0),Mt===Pe&&(Mt=0),We[be]=ie(oe[be],oe[I],oe[Mt]);let qe=[],ut,Yt=We.concat();for(let be=0,Pe=P.length;be<Pe;be++){let I=P[be];ut=[];for(let Mt=0,Ae=I.length,Xe=Ae-1,ze=Mt+1;Mt<Ae;Mt++,Xe++,ze++)Xe===Ae&&(Xe=0),ze===Ae&&(ze=0),ut[Mt]=ie(I[Mt],I[Xe],I[ze]);qe.push(ut),Yt=Yt.concat(ut)}for(let be=0;be<x;be++){let Pe=be/x,I=f*Math.cos(Pe*Math.PI/2),Mt=y*Math.sin(Pe*Math.PI/2)+S;for(let Ae=0,Xe=oe.length;Ae<Xe;Ae++){let ze=_e(oe[Ae],We[Ae],Mt);Re(ze.x,ze.y,-I)}for(let Ae=0,Xe=P.length;Ae<Xe;Ae++){let ze=P[Ae];ut=qe[Ae];for(let zt=0,tt=ze.length;zt<tt;zt++){let A=_e(ze[zt],ut[zt],Mt);Re(A.x,A.y,-I)}}}let wn=y+S;for(let be=0;be<Y;be++){let Pe=p?_e(w[be],Yt[be],wn):w[be];E?(H.copy(G.normals[0]).multiplyScalar(Pe.x),O.copy(G.binormals[0]).multiplyScalar(Pe.y),K.copy(R[0]).add(H).add(O),Re(K.x,K.y,K.z)):Re(Pe.x,Pe.y,0)}for(let be=1;be<=h;be++)for(let Pe=0;Pe<Y;Pe++){let I=p?_e(w[Pe],Yt[Pe],wn):w[Pe];E?(H.copy(G.normals[be]).multiplyScalar(I.x),O.copy(G.binormals[be]).multiplyScalar(I.y),K.copy(R[be]).add(H).add(O),Re(K.x,K.y,K.z)):Re(I.x,I.y,m/h*be)}for(let be=x-1;be>=0;be--){let Pe=be/x,I=f*Math.cos(Pe*Math.PI/2),Mt=y*Math.sin(Pe*Math.PI/2)+S;for(let Ae=0,Xe=oe.length;Ae<Xe;Ae++){let ze=_e(oe[Ae],We[Ae],Mt);Re(ze.x,ze.y,m+I)}for(let Ae=0,Xe=P.length;Ae<Xe;Ae++){let ze=P[Ae];ut=qe[Ae];for(let zt=0,tt=ze.length;zt<tt;zt++){let A=_e(ze[zt],ut[zt],Mt);E?Re(A.x,A.y+R[h-1].y,R[h-1].x+I):Re(A.x,A.y,m+I)}}}ve(),ke();function ve(){let be=s.length/3;if(p){let Pe=0,I=Y*Pe;for(let Mt=0;Mt<Fe;Mt++){let Ae=re[Mt];ct(Ae[2]+I,Ae[1]+I,Ae[0]+I)}Pe=h+x*2,I=Y*Pe;for(let Mt=0;Mt<Fe;Mt++){let Ae=re[Mt];ct(Ae[0]+I,Ae[1]+I,Ae[2]+I)}}else{for(let Pe=0;Pe<Fe;Pe++){let I=re[Pe];ct(I[2],I[1],I[0])}for(let Pe=0;Pe<Fe;Pe++){let I=re[Pe];ct(I[0]+Y*h,I[1]+Y*h,I[2]+Y*h)}}n.addGroup(be,s.length/3-be,0)}function ke(){let be=s.length/3,Pe=0;vt(oe,Pe),Pe+=oe.length;for(let I=0,Mt=P.length;I<Mt;I++){let Ae=P[I];vt(Ae,Pe),Pe+=Ae.length}n.addGroup(be,s.length/3-be,1)}function vt(be,Pe){let I=be.length;for(;--I>=0;){let Mt=I,Ae=I-1;Ae<0&&(Ae=be.length-1);for(let Xe=0,ze=h+x*2;Xe<ze;Xe++){let zt=Y*Xe,tt=Y*(Xe+1),A=Pe+Mt+zt,M=Pe+Ae+zt,$=Pe+Ae+tt,de=Pe+Mt+tt;_t(A,M,$,de)}}}function Re(be,Pe,I){l.push(be),l.push(Pe),l.push(I)}function ct(be,Pe,I){Ot(be),Ot(Pe),Ot(I);let Mt=s.length/3,Ae=U.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);Vt(Ae[0]),Vt(Ae[1]),Vt(Ae[2])}function _t(be,Pe,I,Mt){Ot(be),Ot(Pe),Ot(Mt),Ot(Pe),Ot(I),Ot(Mt);let Ae=s.length/3,Xe=U.generateSideWallUV(n,s,Ae-6,Ae-3,Ae-2,Ae-1);Vt(Xe[0]),Vt(Xe[1]),Vt(Xe[3]),Vt(Xe[1]),Vt(Xe[2]),Vt(Xe[3])}function Ot(be){s.push(l[be*3+0]),s.push(l[be*3+1]),s.push(l[be*3+2])}function Vt(be){r.push(be.x),r.push(be.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new md[s.type]().fromJSON(s)),new i(n,e.options)}},ex={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Oe(r,a),new Oe(o,l),new Oe(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],m=e[n*3+2],p=e[s*3],f=e[s*3+1],y=e[s*3+2],S=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Oe(a,1-l),new Oe(u,1-m),new Oe(p,1-y),new Oe(S,1-g)]:[new Oe(o,1-l),new Oe(h,1-m),new Oe(f,1-y),new Oe(x,1-g)]}};function tx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qi=class i extends Gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,m=e/o,p=t/l,f=[],y=[],S=[],x=[];for(let g=0;g<h;g++){let U=g*p-a;for(let R=0;R<u;R++){let E=R*m-r;y.push(E,-U,0),S.push(0,0,1),x.push(R/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let U=0;U<o;U++){let R=U+u*g,E=U+u*(g+1),G=U+1+u*(g+1),O=U+1+u*g;f.push(R,E,O),f.push(E,G,O)}this.setIndex(f),this.setAttribute("position",new Xn(y,3)),this.setAttribute("normal",new Xn(S,3)),this.setAttribute("uv",new Xn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Pl=class i extends Gn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],m=new W,p=new W,f=[],y=[],S=[],x=[];for(let g=0;g<=n;g++){let U=[],R=g/n,E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let G=0;G<=t;G++){let O=G/t;m.x=-e*Math.cos(s+O*r)*Math.sin(a+R*o),m.y=e*Math.cos(a+R*o),m.z=e*Math.sin(s+O*r)*Math.sin(a+R*o),y.push(m.x,m.y,m.z),p.copy(m).normalize(),S.push(p.x,p.y,p.z),x.push(O+E,1-R),U.push(u++)}h.push(U)}for(let g=0;g<n;g++)for(let U=0;U<t;U++){let R=h[g][U+1],E=h[g][U],G=h[g+1][U],O=h[g+1][U+1];(g!==0||a>0)&&f.push(R,E,O),(g!==n-1||l<Math.PI)&&f.push(E,G,O)}this.setIndex(f),this.setAttribute("position",new Xn(y,3)),this.setAttribute("normal",new Xn(S,3)),this.setAttribute("uv",new Xn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Il=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vu=class extends or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ga=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_u=class extends ga{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cd,endingEnd:cd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ud:r=e,o=2*t-n;break;case hd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ud:a=e,l=2*n-t;break;case hd:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,f=this._weightNext,y=(n-t)/(s-t),S=y*y,x=S*y,g=-p*x+2*p*S-p*y,U=(1+p)*x+(-1.5-2*p)*S+(-.5+p)*y+1,R=(-1-f)*x+(1.5+f)*S+.5*y,E=f*x-f*S;for(let G=0;G!==o;++G)r[G]=g*a[h+G]+U*a[u+G]+R*a[l+G]+E*a[m+G];return r}},yu=class extends ga{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),m=1-h;for(let p=0;p!==o;++p)r[p]=a[u+p]*m+a[l+p]*h;return r}},Mu=class extends ga{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vs=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yc(t,this.TimeBufferType),this.values=Yc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yc(e.times,Array),values:Yc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _u(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ll:t=this.InterpolantFactoryMethodDiscrete;break;case jc:t=this.InterpolantFactoryMethodLinear;break;case Kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ll;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&nx(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let m=o*n,p=m-n,f=m+n;for(let y=0;y!==n;++y){let S=t[m+y];if(S!==t[p+y]||S!==t[f+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vs.prototype.TimeBufferType=Float32Array;vs.prototype.ValueBufferType=Float32Array;vs.prototype.DefaultInterpolation=jc;var Or=class extends vs{constructor(e,t,n){super(e,t,n)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=ll;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends vs{};bu.prototype.ValueTypeName="color";var Su=class extends vs{};Su.prototype.ValueTypeName="number";var wu=class extends ga{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)fi.slerpFlat(r,0,a,u-o,a,u,l);return r}},Ll=class extends vs{InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}};Ll.prototype.ValueTypeName="quaternion";Ll.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends vs{constructor(e,t,n){super(e,t,n)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=ll;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends vs{};Eu.prototype.ValueTypeName="vector";var xd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Tu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=u.length;m<p;m+=2){let f=u[m],y=u[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},N0=new Tu,vo=class{constructor(e){this.manager=e!==void 0?e:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Au=class extends vo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xd.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=uo("img");function l(){h(),xd.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){h(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Dl=class extends vo{constructor(e){super(e)}load(e,t,n,s){let r=new Ci,a=new Au(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var xo=class extends ml{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ru=class extends Oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},va=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=qm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function qm(){return performance.now()}var Vd="\\[\\]\\.:\\/",ix=new RegExp("["+Vd+"]","g"),Gd="[^"+Vd+"]",sx="[^"+Vd.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",Gd),ax=/(WCOD+)?/.source.replace("WCOD",sx),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),cx=new RegExp("^"+rx+ax+ox+lx+"$"),ux=["material","materials","bones","map"],_d=class{constructor(e,t,n){let s=n||qn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ix,"")}static parseTrackName(e){let t=cx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ux.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qn.Composite=_d;qn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qn.prototype.GetterByBindingType=[qn.prototype._getValue_direct,qn.prototype._getValue_array,qn.prototype._getValue_arrayElement,qn.prototype._getValue_toArray];qn.prototype.SetterByBindingTypeAndVersioning=[[qn.prototype._setValue_direct,qn.prototype._setValue_direct_setNeedsUpdate,qn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qn.prototype._setValue_array,qn.prototype._setValue_array_setNeedsUpdate,qn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qn.prototype._setValue_arrayElement,qn.prototype._setValue_arrayElement_setNeedsUpdate,qn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qn.prototype._setValue_fromArray,qn.prototype._setValue_fromArray_setNeedsUpdate,qn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nb=new Float32Array(1);var Xm=new $n,Ul=class{constructor(e,t,n=0,s=1/0){this.ray=new da(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xm),this}intersectObject(e,t=!0,n=[]){return yd(e,this,n,t),n.sort(Zm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)yd(e[s],this,n,t);return n.sort(Zm),n}};function Zm(i,e){return i.distance-e.distance}function yd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)yd(r[a],e,t,!0)}}function Wd(i,e,t,n){let s=hx(n);switch(t){case Pd:return i*e;case Ld:return i*e;case Dd:return i*e*2;case Ud:return i*e/s.components*s.byteLength;case Ku:return i*e/s.components*s.byteLength;case Fd:return i*e*2/s.components*s.byteLength;case $u:return i*e*2/s.components*s.byteLength;case Id:return i*e*3/s.components*s.byteLength;case ji:return i*e*4/s.components*s.byteLength;case Ju:return i*e*4/s.components*s.byteLength;case Bl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zl:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ju:case th:return Math.max(i,16)*Math.max(e,8)/4;case Qu:case eh:return Math.max(i,8)*Math.max(e,8)/2;case nh:case ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case _h:case yh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nd:case Mh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bh:case Sh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hx(i){switch(i){case Vs:case Ad:return{byteLength:1,components:1};case yo:case Rd:case ki:return{byteLength:2,components:1};case Zu:case Yu:return{byteLength:2,components:4};case Vr:case Xu:case xs:return{byteLength:4,components:1};case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function ag(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dx(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,m=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,u){let h=l.array,m=l.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,h);else{m.sort((f,y)=>f.start-y.start);let p=0;for(let f=1;f<m.length;f++){let y=m[p],S=m[f];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++p,m[p]=S)}m.length=p+1;for(let f=0,y=m.length;f<y;f++){let S=m[f];i.bufferSubData(u,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,Mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,Ox=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zx=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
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
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,f_=`struct PhysicalMaterial {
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
}`,d_=`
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S_=`#if defined( USE_POINTS_UV )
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
#endif`,w_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,B_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,py=`uniform sampler2D t2D;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,My=`#define DISTANCE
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
}`,by=`#define DISTANCE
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`uniform float scale;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Py=`#define LAMBERT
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
}`,Iy=`#define MATCAP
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
}`,Ly=`#define MATCAP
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
}`,Dy=`#define NORMAL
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
}`,Uy=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,Oy=`#define STANDARD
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
}`,zy=`#define TOON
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
}`,ky=`#define TOON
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
}`,Hy=`uniform float size;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Gy=`#include <common>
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
}`,Wy=`uniform vec3 color;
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
}`,qy=`uniform float rotation;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,an={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:vx,alphatest_fragment:xx,alphatest_pars_fragment:_x,aomap_fragment:yx,aomap_pars_fragment:Mx,batching_pars_vertex:bx,batching_vertex:Sx,begin_vertex:wx,beginnormal_vertex:Ex,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Ux,color_pars_vertex:Fx,color_vertex:Nx,common:Bx,cube_uv_reflection_fragment:Ox,defaultnormal_vertex:zx,displacementmap_pars_vertex:kx,displacementmap_vertex:Hx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Gx,colorspace_fragment:Wx,colorspace_pars_fragment:qx,envmap_fragment:Xx,envmap_common_pars_fragment:Zx,envmap_pars_fragment:Yx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:a_,envmap_vertex:$x,fog_vertex:Jx,fog_pars_vertex:Qx,fog_fragment:jx,fog_pars_fragment:e_,gradientmap_pars_fragment:t_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:s_,lights_pars_begin:r_,lights_toon_fragment:o_,lights_toon_pars_fragment:l_,lights_phong_fragment:c_,lights_phong_pars_fragment:u_,lights_physical_fragment:h_,lights_physical_pars_fragment:f_,lights_fragment_begin:d_,lights_fragment_maps:p_,lights_fragment_end:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:v_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:__,map_fragment:y_,map_pars_fragment:M_,map_particle_fragment:b_,map_particle_pars_fragment:S_,metalnessmap_fragment:w_,metalnessmap_pars_fragment:E_,morphinstance_vertex:T_,morphcolor_vertex:A_,morphnormal_vertex:R_,morphtarget_pars_vertex:C_,morphtarget_vertex:P_,normal_fragment_begin:I_,normal_fragment_maps:L_,normal_pars_fragment:D_,normal_pars_vertex:U_,normal_vertex:F_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:B_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:z_,iridescence_pars_fragment:k_,opaque_fragment:H_,packing:V_,premultiplied_alpha_fragment:G_,project_vertex:W_,dithering_fragment:q_,dithering_pars_fragment:X_,roughnessmap_fragment:Z_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:$_,shadowmap_vertex:J_,shadowmask_pars_fragment:Q_,skinbase_vertex:j_,skinning_pars_vertex:ey,skinning_vertex:ty,skinnormal_vertex:ny,specularmap_fragment:iy,specularmap_pars_fragment:sy,tonemapping_fragment:ry,tonemapping_pars_fragment:ay,transmission_fragment:oy,transmission_pars_fragment:ly,uv_pars_fragment:cy,uv_pars_vertex:uy,uv_vertex:hy,worldpos_vertex:fy,background_vert:dy,background_frag:py,backgroundCube_vert:my,backgroundCube_frag:gy,cube_vert:vy,cube_frag:xy,depth_vert:_y,depth_frag:yy,distanceRGBA_vert:My,distanceRGBA_frag:by,equirect_vert:Sy,equirect_frag:wy,linedashed_vert:Ey,linedashed_frag:Ty,meshbasic_vert:Ay,meshbasic_frag:Ry,meshlambert_vert:Cy,meshlambert_frag:Py,meshmatcap_vert:Iy,meshmatcap_frag:Ly,meshnormal_vert:Dy,meshnormal_frag:Uy,meshphong_vert:Fy,meshphong_frag:Ny,meshphysical_vert:By,meshphysical_frag:Oy,meshtoon_vert:zy,meshtoon_frag:ky,points_vert:Hy,points_frag:Vy,shadow_vert:Gy,shadow_frag:Wy,sprite_vert:qy,sprite_frag:Xy},je={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tn}},envmap:{envMap:{value:null},envMapRotation:{value:new tn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tn},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0},uvTransform:{value:new tn}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}}},Gs={basic:{uniforms:Hi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:an.meshbasic_vert,fragmentShader:an.meshbasic_frag},lambert:{uniforms:Hi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Kt(0)}}]),vertexShader:an.meshlambert_vert,fragmentShader:an.meshlambert_frag},phong:{uniforms:Hi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:an.meshphong_vert,fragmentShader:an.meshphong_frag},standard:{uniforms:Hi([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:an.meshphysical_vert,fragmentShader:an.meshphysical_frag},toon:{uniforms:Hi([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new Kt(0)}}]),vertexShader:an.meshtoon_vert,fragmentShader:an.meshtoon_frag},matcap:{uniforms:Hi([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:an.meshmatcap_vert,fragmentShader:an.meshmatcap_frag},points:{uniforms:Hi([je.points,je.fog]),vertexShader:an.points_vert,fragmentShader:an.points_frag},dashed:{uniforms:Hi([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:an.linedashed_vert,fragmentShader:an.linedashed_frag},depth:{uniforms:Hi([je.common,je.displacementmap]),vertexShader:an.depth_vert,fragmentShader:an.depth_frag},normal:{uniforms:Hi([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:an.meshnormal_vert,fragmentShader:an.meshnormal_frag},sprite:{uniforms:Hi([je.sprite,je.fog]),vertexShader:an.sprite_vert,fragmentShader:an.sprite_frag},background:{uniforms:{uvTransform:{value:new tn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:an.background_vert,fragmentShader:an.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tn}},vertexShader:an.backgroundCube_vert,fragmentShader:an.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:an.cube_vert,fragmentShader:an.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:an.equirect_vert,fragmentShader:an.equirect_frag},distanceRGBA:{uniforms:Hi([je.common,je.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:an.distanceRGBA_vert,fragmentShader:an.distanceRGBA_frag},shadow:{uniforms:Hi([je.lights,je.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:an.shadow_vert,fragmentShader:an.shadow_frag}};Gs.physical={uniforms:Hi([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tn},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tn},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tn},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tn},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tn},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tn}}]),vertexShader:an.meshphysical_vert,fragmentShader:an.meshphysical_frag};var Eh={r:0,b:0,g:0},Sa=new gs,Zy=new $n;function Yy(i,e,t,n,s,r,a){let o=new Kt(0),l=r===!0?0:1,u,h,m=null,p=0,f=null;function y(R){let E=R.isScene===!0?R.background:null;return E&&E.isTexture&&(E=(R.backgroundBlurriness>0?t:e).get(E)),E}function S(R){let E=!1,G=y(R);G===null?g(o,l):G&&G.isColor&&(g(G,1),E=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,E){let G=y(E);G&&(G.isCubeTexture||G.mapping===Fl)?(h===void 0&&(h=new Rn(new fo(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:ba(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,H,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Sa.copy(E.backgroundRotation),Sa.x*=-1,Sa.y*=-1,Sa.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Sa.y*=-1,Sa.z*=-1),h.material.uniforms.envMap.value=G,h.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(Sa)),h.material.toneMapped=Mn.getTransfer(G.colorSpace)!==Pn,(m!==G||p!==G.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=G,p=G.version,f=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):G&&G.isTexture&&(u===void 0&&(u=new Rn(new Qi(2,2),new en({name:"BackgroundMaterial",uniforms:ba(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=G,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=Mn.getTransfer(G.colorSpace)!==Pn,G.matrixAutoUpdate===!0&&G.updateMatrix(),u.material.uniforms.uvTransform.value.copy(G.matrix),(m!==G||p!==G.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=G,p=G.version,f=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null))}function g(R,E){R.getRGB(Eh,kd(i)),n.buffers.color.setClear(Eh.r,Eh.g,Eh.b,E,a)}function U(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(R,E=1){o.set(R),l=E,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,g(o,l)},render:S,addToRenderList:x,dispose:U}}function Ky(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(w,P,ge,re,oe){let _e=!1,Y=m(re,ge,P);r!==Y&&(r=Y,u(r.object)),_e=f(w,re,ge,oe),_e&&y(w,re,ge,oe),oe!==null&&e.update(oe,i.ELEMENT_ARRAY_BUFFER),(_e||a)&&(a=!1,E(w,P,ge,re),oe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function l(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function m(w,P,ge){let re=ge.wireframe===!0,oe=n[w.id];oe===void 0&&(oe={},n[w.id]=oe);let _e=oe[P.id];_e===void 0&&(_e={},oe[P.id]=_e);let Y=_e[re];return Y===void 0&&(Y=p(l()),_e[re]=Y),Y}function p(w){let P=[],ge=[],re=[];for(let oe=0;oe<t;oe++)P[oe]=0,ge[oe]=0,re[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:ge,attributeDivisors:re,object:w,attributes:{},index:null}}function f(w,P,ge,re){let oe=r.attributes,_e=P.attributes,Y=0,Fe=ge.getAttributes();for(let ie in Fe)if(Fe[ie].location>=0){let qe=oe[ie],ut=_e[ie];if(ut===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor)),qe===void 0||qe.attribute!==ut||ut&&qe.data!==ut.data)return!0;Y++}return r.attributesNum!==Y||r.index!==re}function y(w,P,ge,re){let oe={},_e=P.attributes,Y=0,Fe=ge.getAttributes();for(let ie in Fe)if(Fe[ie].location>=0){let qe=_e[ie];qe===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(qe=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(qe=w.instanceColor));let ut={};ut.attribute=qe,qe&&qe.data&&(ut.data=qe.data),oe[ie]=ut,Y++}r.attributes=oe,r.attributesNum=Y,r.index=re}function S(){let w=r.newAttributes;for(let P=0,ge=w.length;P<ge;P++)w[P]=0}function x(w){g(w,0)}function g(w,P){let ge=r.newAttributes,re=r.enabledAttributes,oe=r.attributeDivisors;ge[w]=1,re[w]===0&&(i.enableVertexAttribArray(w),re[w]=1),oe[w]!==P&&(i.vertexAttribDivisor(w,P),oe[w]=P)}function U(){let w=r.newAttributes,P=r.enabledAttributes;for(let ge=0,re=P.length;ge<re;ge++)P[ge]!==w[ge]&&(i.disableVertexAttribArray(ge),P[ge]=0)}function R(w,P,ge,re,oe,_e,Y){Y===!0?i.vertexAttribIPointer(w,P,ge,oe,_e):i.vertexAttribPointer(w,P,ge,re,oe,_e)}function E(w,P,ge,re){S();let oe=re.attributes,_e=ge.getAttributes(),Y=P.defaultAttributeValues;for(let Fe in _e){let ie=_e[Fe];if(ie.location>=0){let We=oe[Fe];if(We===void 0&&(Fe==="instanceMatrix"&&w.instanceMatrix&&(We=w.instanceMatrix),Fe==="instanceColor"&&w.instanceColor&&(We=w.instanceColor)),We!==void 0){let qe=We.normalized,ut=We.itemSize,Yt=e.get(We);if(Yt===void 0)continue;let wn=Yt.buffer,ve=Yt.type,ke=Yt.bytesPerElement,vt=ve===i.INT||ve===i.UNSIGNED_INT||We.gpuType===Xu;if(We.isInterleavedBufferAttribute){let Re=We.data,ct=Re.stride,_t=We.offset;if(Re.isInstancedInterleavedBuffer){for(let Ot=0;Ot<ie.locationSize;Ot++)g(ie.location+Ot,Re.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Ot=0;Ot<ie.locationSize;Ot++)x(ie.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,wn);for(let Ot=0;Ot<ie.locationSize;Ot++)R(ie.location+Ot,ut/ie.locationSize,ve,qe,ct*ke,(_t+ut/ie.locationSize*Ot)*ke,vt)}else{if(We.isInstancedBufferAttribute){for(let Re=0;Re<ie.locationSize;Re++)g(ie.location+Re,We.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=We.meshPerAttribute*We.count)}else for(let Re=0;Re<ie.locationSize;Re++)x(ie.location+Re);i.bindBuffer(i.ARRAY_BUFFER,wn);for(let Re=0;Re<ie.locationSize;Re++)R(ie.location+Re,ut/ie.locationSize,ve,qe,ut*ke,ut/ie.locationSize*Re*ke,vt)}}else if(Y!==void 0){let qe=Y[Fe];if(qe!==void 0)switch(qe.length){case 2:i.vertexAttrib2fv(ie.location,qe);break;case 3:i.vertexAttrib3fv(ie.location,qe);break;case 4:i.vertexAttrib4fv(ie.location,qe);break;default:i.vertexAttrib1fv(ie.location,qe)}}}}U()}function G(){K();for(let w in n){let P=n[w];for(let ge in P){let re=P[ge];for(let oe in re)h(re[oe].object),delete re[oe];delete P[ge]}delete n[w]}}function O(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let ge in P){let re=P[ge];for(let oe in re)h(re[oe].object),delete re[oe];delete P[ge]}delete n[w.id]}function H(w){for(let P in n){let ge=n[P];if(ge[w.id]===void 0)continue;let re=ge[w.id];for(let oe in re)h(re[oe].object),delete re[oe];delete ge[w.id]}}function K(){C(),a=!0,r!==s&&(r=s,u(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:K,resetDefaultState:C,dispose:G,releaseStatesOfGeometry:O,releaseStatesOfProgram:H,initAttributes:S,enableAttribute:x,disableUnusedAttributes:U}}function $y(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,m){m!==0&&(i.drawArraysInstanced(n,u,h,m),t.update(h,n,m))}function o(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,m);let f=0;for(let y=0;y<m;y++)f+=h[y];t.update(f,n,1)}function l(u,h,m,p){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<u.length;y++)a(u[y],h[y],p[y]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,p,0,m);let y=0;for(let S=0;S<m;S++)y+=h[S]*p[S];t.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let H=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(H){return!(H!==ji&&n.convert(H)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(H){let K=H===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(H!==Vs&&n.convert(H)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&H!==xs&&!K)}function l(H){if(H==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";H="mediump"}return H==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),U=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=y>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:U,maxVaryings:R,maxFragmentUniforms:E,vertexTextures:G,maxSamples:O}}function Qy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ms,o=new tn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let f=m.length!==0||p||n!==0||s;return s=p,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=h(m,p,0)},this.setState=function(m,p,f){let y=m.clippingPlanes,S=m.clipIntersection,x=m.clipShadows,g=i.get(m);if(!s||y===null||y.length===0||r&&!x)r?h(null):u();else{let U=r?0:n,R=U*4,E=g.clippingState||null;l.value=E,E=h(y,p,R,f);for(let G=0;G!==R;++G)E[G]=t[G];g.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=U}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,p,f,y){let S=m!==null?m.length:0,x=null;if(S!==0){if(x=l.value,y!==!0||x===null){let g=f+S*4,U=p.matrixWorldInverse;o.getNormalMatrix(U),(x===null||x.length<g)&&(x=new Float32Array(g));for(let R=0,E=f;R!==S;++R,E+=4)a.copy(m[R]).applyMatrix4(U,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}function jy(i){let e=new WeakMap;function t(a,o){return o===Gu?a.mapping=xa:o===Wu&&(a.mapping=_a),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Gu||o===Wu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new ru(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var So=4,B0=[.125,.215,.35,.446,.526,.582],Ta=20,qd=new xo,O0=new Kt,Xd=null,Zd=0,Yd=0,Kd=!1,Ea=(1+Math.sqrt(5))/2,bo=1/Ea,z0=[new W(-Ea,bo,0),new W(Ea,bo,0),new W(-bo,0,Ea),new W(bo,0,Ea),new W(0,Ea,-bo),new W(0,Ea,bo),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Rh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Xd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xd,Zd,Yd),this._renderer.xr.enabled=Kd,e.scissorTest=!1,Th(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xa||e.mapping===_a?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:os,minFilter:os,generateMipmaps:!1,type:ki,format:ji,colorSpace:fa,depthBuffer:!1},s=k0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=k0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=t1(r,e,t)}return s}_compileMaterial(e){let t=new Rn(this._lodPlanes[0],e);this._renderer.compile(t,qd)}_sceneToCubeUV(e,t,n,s){let o=new Oi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,p=h.toneMapping;h.getClearColor(O0),h.toneMapping=cr,h.autoClear=!1;let f=new pa({name:"PMREM.Background",side:Pi,depthWrite:!1,depthTest:!1}),y=new Rn(new fo,f),S=!1,x=e.background;x?x.isColor&&(f.color.copy(x),e.background=null,S=!0):(f.color.copy(O0),S=!0);for(let g=0;g<6;g++){let U=g%3;U===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):U===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let R=this._cubeSize;Th(s,U*R,g>2?R:0,R,R),h.setRenderTarget(s),S&&h.render(y,o),h.render(e,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=m,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xa||e.mapping===_a;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=H0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Rn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Th(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,qd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=z0[(s-r-1)%z0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new Rn(this._lodPlanes[s],u),p=u.uniforms,f=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ta-1),S=r/y,x=isFinite(r)?1+Math.floor(h*S):Ta;x>Ta&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ta}`);let g=[],U=0;for(let H=0;H<Ta;++H){let K=H/S,C=Math.exp(-K*K/2);g.push(C),H===0?U+=C:H<x&&(U+=2*C)}for(let H=0;H<g.length;H++)g[H]=g[H]/U;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:R}=this;p.dTheta.value=y,p.mipInt.value=R-n;let E=this._sizeLods[s],G=3*E*(s>R-So?s-R+So:0),O=4*(this._cubeSize-E);Th(t,G,O,3*E,2*E),l.setRenderTarget(t),l.render(m,qd)}};function e1(i){let e=[],t=[],n=[],s=i,r=i-So+1+B0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-So?l=B0[a-i+So-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,m=1+u,p=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,y=6,S=3,x=2,g=1,U=new Float32Array(S*y*f),R=new Float32Array(x*y*f),E=new Float32Array(g*y*f);for(let O=0;O<f;O++){let H=O%3*2/3-1,K=O>2?0:-1,C=[H,K,0,H+2/3,K,0,H+2/3,K+1,0,H,K,0,H+2/3,K+1,0,H,K+1,0];U.set(C,S*y*O),R.set(p,x*y*O);let w=[O,O,O,O,O,O];E.set(w,g*y*O)}let G=new Gn;G.setAttribute("position",new Bt(U,S)),G.setAttribute("uv",new Bt(R,x)),G.setAttribute("faceIndex",new Bt(E,g)),e.push(G),s>So&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function k0(i,e,t){let n=new hi(i,e,t);return n.texture.mapping=Fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Th(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function t1(i,e,t){let n=new Float32Array(Ta),s=new W(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Ta,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rp(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function H0(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rp(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function V0(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function rp(){return`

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
	`}function n1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===Gu||l===Wu,h=l===xa||l===_a;if(u||h){let m=e.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Rh(i)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Rh(i)),m=u?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function i1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ma("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function s1(i,e,t,n){let s={},r=new WeakMap;function a(m){let p=m.target;p.index!==null&&e.remove(p.index);for(let y in p.attributes)e.remove(p.attributes[y]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(m,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(m){let p=m.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function u(m){let p=[],f=m.index,y=m.attributes.position,S=0;if(f!==null){let U=f.array;S=f.version;for(let R=0,E=U.length;R<E;R+=3){let G=U[R+0],O=U[R+1],H=U[R+2];p.push(G,O,O,H,H,G)}}else if(y!==void 0){let U=y.array;S=y.version;for(let R=0,E=U.length/3-1;R<E;R+=3){let G=R+0,O=R+1,H=R+2;p.push(G,O,O,H,H,G)}}else return;let x=new(zd(p)?pl:dl)(p,1);x.version=S;let g=r.get(m);g&&e.remove(g),r.set(m,x)}function h(m){let p=r.get(m);if(p){let f=m.index;f!==null&&p.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function r1(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function u(p,f,y){y!==0&&(i.drawElementsInstanced(n,f,r,p*a,y),t.update(f,n,y))}function h(p,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,y);let x=0;for(let g=0;g<y;g++)x+=f[g];t.update(x,n,1)}function m(p,f,y,S){if(y===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)u(p[g]/a,f[g],S[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,S,0,y);let g=0;for(let U=0;U<y;U++)g+=f[U]*S[U];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function a1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,e,t){let n=new WeakMap,s=new Un;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==m){let C=function(){H.dispose(),n.delete(o),o.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],U=o.morphAttributes.color||[],R=0;f===!0&&(R=1),y===!0&&(R=2),S===!0&&(R=3);let E=o.attributes.position.count*R,G=1;E>e.maxTextureSize&&(G=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let O=new Float32Array(E*G*4*m),H=new fl(O,E,G,m);H.type=xs,H.needsUpdate=!0;let K=R*4;for(let w=0;w<m;w++){let P=x[w],ge=g[w],re=U[w],oe=E*G*4*w;for(let _e=0;_e<P.count;_e++){let Y=_e*K;f===!0&&(s.fromBufferAttribute(P,_e),O[oe+Y+0]=s.x,O[oe+Y+1]=s.y,O[oe+Y+2]=s.z,O[oe+Y+3]=0),y===!0&&(s.fromBufferAttribute(ge,_e),O[oe+Y+4]=s.x,O[oe+Y+5]=s.y,O[oe+Y+6]=s.z,O[oe+Y+7]=0),S===!0&&(s.fromBufferAttribute(re,_e),O[oe+Y+8]=s.x,O[oe+Y+9]=s.y,O[oe+Y+10]=s.z,O[oe+Y+11]=re.itemSize===4?s.w:1)}}p={count:m,texture:H,size:new Oe(E,G)},n.set(o,p),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<u.length;S++)f+=u[S];let y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function l1(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,m=e.get(l,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return m}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var og=new Ci,G0=new yl(1,1),lg=new fl,cg=new iu,ug=new gl,W0=[],q0=[],X0=new Float32Array(16),Z0=new Float32Array(9),Y0=new Float32Array(4);function Eo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=W0[s];if(r===void 0&&(r=new Float32Array(s),W0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Mi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ph(i,e){let t=q0[e];t===void 0&&(t=new Int32Array(e),q0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function c1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mi(t,e))return;i.uniform2fv(this.addr,e),bi(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mi(t,e))return;i.uniform3fv(this.addr,e),bi(t,e)}}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mi(t,e))return;i.uniform4fv(this.addr,e),bi(t,e)}}function d1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bi(t,e)}else{if(Mi(t,n))return;Y0.set(n),i.uniformMatrix2fv(this.addr,!1,Y0),bi(t,n)}}function p1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bi(t,e)}else{if(Mi(t,n))return;Z0.set(n),i.uniformMatrix3fv(this.addr,!1,Z0),bi(t,n)}}function m1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bi(t,e)}else{if(Mi(t,n))return;X0.set(n),i.uniformMatrix4fv(this.addr,!1,X0),bi(t,n)}}function g1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mi(t,e))return;i.uniform2iv(this.addr,e),bi(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mi(t,e))return;i.uniform3iv(this.addr,e),bi(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mi(t,e))return;i.uniform4iv(this.addr,e),bi(t,e)}}function y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mi(t,e))return;i.uniform2uiv(this.addr,e),bi(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mi(t,e))return;i.uniform3uiv(this.addr,e),bi(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mi(t,e))return;i.uniform4uiv(this.addr,e),bi(t,e)}}function w1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(G0.compareFunction=Bd,r=G0):r=og,t.setTexture2D(e||r,s)}function E1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cg,s)}function T1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ug,s)}function A1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lg,s)}function R1(i){switch(i){case 5126:return c1;case 35664:return u1;case 35665:return h1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return v1;case 35668:case 35672:return x1;case 35669:case 35673:return _1;case 5125:return y1;case 36294:return M1;case 36295:return b1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(i,e){i.uniform1fv(this.addr,e)}function P1(i,e){let t=Eo(e,this.size,2);i.uniform2fv(this.addr,t)}function I1(i,e){let t=Eo(e,this.size,3);i.uniform3fv(this.addr,t)}function L1(i,e){let t=Eo(e,this.size,4);i.uniform4fv(this.addr,t)}function D1(i,e){let t=Eo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function U1(i,e){let t=Eo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F1(i,e){let t=Eo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function N1(i,e){i.uniform1iv(this.addr,e)}function B1(i,e){i.uniform2iv(this.addr,e)}function O1(i,e){i.uniform3iv(this.addr,e)}function z1(i,e){i.uniform4iv(this.addr,e)}function k1(i,e){i.uniform1uiv(this.addr,e)}function H1(i,e){i.uniform2uiv(this.addr,e)}function V1(i,e){i.uniform3uiv(this.addr,e)}function G1(i,e){i.uniform4uiv(this.addr,e)}function W1(i,e,t){let n=this.cache,s=e.length,r=Ph(t,s);Mi(n,r)||(i.uniform1iv(this.addr,r),bi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||og,r[a])}function q1(i,e,t){let n=this.cache,s=e.length,r=Ph(t,s);Mi(n,r)||(i.uniform1iv(this.addr,r),bi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cg,r[a])}function X1(i,e,t){let n=this.cache,s=e.length,r=Ph(t,s);Mi(n,r)||(i.uniform1iv(this.addr,r),bi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ug,r[a])}function Z1(i,e,t){let n=this.cache,s=e.length,r=Ph(t,s);Mi(n,r)||(i.uniform1iv(this.addr,r),bi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lg,r[a])}function Y1(i){switch(i){case 5126:return C1;case 35664:return P1;case 35665:return I1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return N1;case 35667:case 35671:return B1;case 35668:case 35672:return O1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return H1;case 36295:return V1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return Z1}}var Jd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}},Qd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y1(t.type)}},jd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$d=/(\w+)(\])?(\[|\.)?/g;function K0(i,e){i.seq.push(e),i.map[e.id]=e}function K1(i,e,t){let n=i.name,s=n.length;for($d.lastIndex=0;;){let r=$d.exec(n),a=$d.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){K0(t,u===void 0?new Jd(o,i,e):new Qd(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new jd(o),K0(t,m)),t=m}}}var wo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);K1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $1=37297,J1=0;function Q1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var J0=new tn;function j1(i){Mn._getMatrix(J0,Mn.workingColorSpace,i);let e=`mat3( ${J0.elements.map(t=>t.toFixed(4))} )`;switch(Mn.getTransfer(i)){case cl:return[e,"LinearTransferOETF"];case Pn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Q0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Q1(i.getShaderSource(e),a)}else return s}function eM(i,e){let t=j1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tM(i,e){let t;switch(e){case Ou:t="Linear";break;case zu:t="Reinhard";break;case ku:t="Cineon";break;case Hu:t="ACESFilmic";break;case Vu:t="AgX";break;case _o:t="Neutral";break;case m0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ah=new W;function nM(){Mn.getLuminanceCoefficients(Ah);let i=Ah.x.toFixed(4),e=Ah.y.toFixed(4),t=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vl).join(`
`)}function sM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Vl(i){return i!==""}function j0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ep(i){return i.replace(aM,lM)}var oM=new Map;function lM(i,e){let t=an[e];if(t===void 0){let n=oM.get(e);if(n!==void 0)t=an[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ep(t)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(i){return i.replace(cM,uM)}function uM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ng(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function hM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$m?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hs&&(e="SHADOWMAP_TYPE_VSM"),e}function fM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xa:case _a:e="ENVMAP_TYPE_CUBE";break;case Fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_a&&(e="ENVMAP_MODE_REFRACTION"),e}function pM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ed:e="ENVMAP_BLENDING_MULTIPLY";break;case d0:e="ENVMAP_BLENDING_MIX";break;case p0:e="ENVMAP_BLENDING_ADD";break}return e}function mM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=hM(t),u=fM(t),h=dM(t),m=pM(t),p=mM(t),f=iM(t),y=sM(r),S=s.createProgram(),x,g,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Vl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Vl).join(`
`),g.length>0&&(g+=`
`)):(x=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vl).join(`
`),g=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cr?"#define TONE_MAPPING":"",t.toneMapping!==cr?an.tonemapping_pars_fragment:"",t.toneMapping!==cr?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",an.colorspace_pars_fragment,eM("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vl).join(`
`)),a=ep(a),a=j0(a,t),a=eg(a,t),o=ep(o),o=j0(o,t),o=eg(o,t),a=tg(a),o=tg(o),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=U+x+a,E=U+g+o,G=$0(s,s.VERTEX_SHADER,R),O=$0(s,s.FRAGMENT_SHADER,E);s.attachShader(S,G),s.attachShader(S,O),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function H(P){if(i.debug.checkShaderErrors){let ge=s.getProgramInfoLog(S).trim(),re=s.getShaderInfoLog(G).trim(),oe=s.getShaderInfoLog(O).trim(),_e=!0,Y=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(_e=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,G,O);else{let Fe=Q0(s,G,"vertex"),ie=Q0(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+ge+`
`+Fe+`
`+ie)}else ge!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ge):(re===""||oe==="")&&(Y=!1);Y&&(P.diagnostics={runnable:_e,programLog:ge,vertexShader:{log:re,prefix:x},fragmentShader:{log:oe,prefix:g}})}s.deleteShader(G),s.deleteShader(O),K=new wo(s,S),C=rM(s,S)}let K;this.getUniforms=function(){return K===void 0&&H(this),K};let C;this.getAttributes=function(){return C===void 0&&H(this),C};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,$1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J1++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=G,this.fragmentShader=O,this}var vM=0,tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new np(e),t.set(e,n)),n}},np=class{constructor(e){this.id=vM++,this.code=e,this.usedTimes=0}};function xM(i,e,t,n,s,r,a){let o=new ho,l=new tp,u=new Set,h=[],m=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(C){return u.add(C),C===0?"uv":`uv${C}`}function x(C,w,P,ge,re){let oe=ge.fog,_e=re.geometry,Y=C.isMeshStandardMaterial?ge.environment:null,Fe=(C.isMeshStandardMaterial?t:e).get(C.envMap||Y),ie=Fe&&Fe.mapping===Fl?Fe.image.height:null,We=y[C.type];C.precision!==null&&(f=s.getMaxPrecision(C.precision),f!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",f,"instead."));let qe=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,ut=qe!==void 0?qe.length:0,Yt=0;_e.morphAttributes.position!==void 0&&(Yt=1),_e.morphAttributes.normal!==void 0&&(Yt=2),_e.morphAttributes.color!==void 0&&(Yt=3);let wn,ve,ke,vt;if(We){let En=Gs[We];wn=En.vertexShader,ve=En.fragmentShader}else wn=C.vertexShader,ve=C.fragmentShader,l.update(C),ke=l.getVertexShaderID(C),vt=l.getFragmentShaderID(C);let Re=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),_t=re.isInstancedMesh===!0,Ot=re.isBatchedMesh===!0,Vt=!!C.map,be=!!C.matcap,Pe=!!Fe,I=!!C.aoMap,Mt=!!C.lightMap,Ae=!!C.bumpMap,Xe=!!C.normalMap,ze=!!C.displacementMap,zt=!!C.emissiveMap,tt=!!C.metalnessMap,A=!!C.roughnessMap,M=C.anisotropy>0,$=C.clearcoat>0,de=C.dispersion>0,we=C.iridescence>0,me=C.sheen>0,pt=C.transmission>0,He=M&&!!C.anisotropyMap,lt=$&&!!C.clearcoatMap,rn=$&&!!C.clearcoatNormalMap,Ee=$&&!!C.clearcoatRoughnessMap,Ke=we&&!!C.iridescenceMap,Ze=we&&!!C.iridescenceThicknessMap,Dt=me&&!!C.sheenColorMap,at=me&&!!C.sheenRoughnessMap,gn=!!C.specularMap,Qt=!!C.specularColorMap,Fn=!!C.specularIntensityMap,k=pt&&!!C.transmissionMap,$e=pt&&!!C.thicknessMap,ce=!!C.gradientMap,xe=!!C.alphaMap,Je=C.alphaTest>0,Qe=!!C.alphaHash,Xt=!!C.extensions,On=cr;C.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(On=i.toneMapping);let oi={shaderID:We,shaderType:C.type,shaderName:C.name,vertexShader:wn,fragmentShader:ve,defines:C.defines,customVertexShaderID:ke,customFragmentShaderID:vt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&re._colorsTexture!==null,instancing:_t,instancingColor:_t&&re.instanceColor!==null,instancingMorph:_t&&re.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:fa,alphaToCoverage:!!C.alphaToCoverage,map:Vt,matcap:be,envMap:Pe,envMapMode:Pe&&Fe.mapping,envMapCubeUVHeight:ie,aoMap:I,lightMap:Mt,bumpMap:Ae,normalMap:Xe,displacementMap:p&&ze,emissiveMap:zt,normalMapObjectSpace:Xe&&C.normalMapType===y0,normalMapTangentSpace:Xe&&C.normalMapType===_0,metalnessMap:tt,roughnessMap:A,anisotropy:M,anisotropyMap:He,clearcoat:$,clearcoatMap:lt,clearcoatNormalMap:rn,clearcoatRoughnessMap:Ee,dispersion:de,iridescence:we,iridescenceMap:Ke,iridescenceThicknessMap:Ze,sheen:me,sheenColorMap:Dt,sheenRoughnessMap:at,specularMap:gn,specularColorMap:Qt,specularIntensityMap:Fn,transmission:pt,transmissionMap:k,thicknessMap:$e,gradientMap:ce,opaque:C.transparent===!1&&C.blending===ca&&C.alphaToCoverage===!1,alphaMap:xe,alphaTest:Je,alphaHash:Qe,combine:C.combine,mapUv:Vt&&S(C.map.channel),aoMapUv:I&&S(C.aoMap.channel),lightMapUv:Mt&&S(C.lightMap.channel),bumpMapUv:Ae&&S(C.bumpMap.channel),normalMapUv:Xe&&S(C.normalMap.channel),displacementMapUv:ze&&S(C.displacementMap.channel),emissiveMapUv:zt&&S(C.emissiveMap.channel),metalnessMapUv:tt&&S(C.metalnessMap.channel),roughnessMapUv:A&&S(C.roughnessMap.channel),anisotropyMapUv:He&&S(C.anisotropyMap.channel),clearcoatMapUv:lt&&S(C.clearcoatMap.channel),clearcoatNormalMapUv:rn&&S(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&S(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&S(C.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&S(C.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&S(C.sheenColorMap.channel),sheenRoughnessMapUv:at&&S(C.sheenRoughnessMap.channel),specularMapUv:gn&&S(C.specularMap.channel),specularColorMapUv:Qt&&S(C.specularColorMap.channel),specularIntensityMapUv:Fn&&S(C.specularIntensityMap.channel),transmissionMapUv:k&&S(C.transmissionMap.channel),thicknessMapUv:$e&&S(C.thicknessMap.channel),alphaMapUv:xe&&S(C.alphaMap.channel),vertexTangents:!!_e.attributes.tangent&&(Xe||M),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!_e.attributes.uv&&(Vt||xe),fog:!!oe,useFog:C.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:ct,skinning:re.isSkinnedMesh===!0,morphTargets:_e.morphAttributes.position!==void 0,morphNormals:_e.morphAttributes.normal!==void 0,morphColors:_e.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Yt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:On,decodeVideoTexture:Vt&&C.map.isVideoTexture===!0&&Mn.getTransfer(C.map.colorSpace)===Pn,decodeVideoTextureEmissive:zt&&C.emissiveMap.isVideoTexture===!0&&Mn.getTransfer(C.emissiveMap.colorSpace)===Pn,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===yi,flipSided:C.side===Pi,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Xt&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&C.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return oi.vertexUv1s=u.has(1),oi.vertexUv2s=u.has(2),oi.vertexUv3s=u.has(3),u.clear(),oi}function g(C){let w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(let P in C.defines)w.push(P),w.push(C.defines[P]);return C.isRawShaderMaterial===!1&&(U(w,C),R(w,C),w.push(i.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function U(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function R(C,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),C.push(o.mask)}function E(C){let w=y[C.type],P;if(w){let ge=Gs[w];P=hr.clone(ge.uniforms)}else P=C.uniforms;return P}function G(C,w){let P;for(let ge=0,re=h.length;ge<re;ge++){let oe=h[ge];if(oe.cacheKey===w){P=oe,++P.usedTimes;break}}return P===void 0&&(P=new gM(i,w,C,r),h.push(P)),P}function O(C){if(--C.usedTimes===0){let w=h.indexOf(C);h[w]=h[h.length-1],h.pop(),C.destroy()}}function H(C){l.remove(C)}function K(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:E,acquireProgram:G,releaseProgram:O,releaseShaderCache:H,programs:h,dispose:K}}function _M(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,p,f,y,S,x){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:p,material:f,groupOrder:y,renderOrder:m.renderOrder,z:S,group:x},i[e]=g):(g.id=m.id,g.object=m,g.geometry=p,g.material=f,g.groupOrder=y,g.renderOrder=m.renderOrder,g.z=S,g.group=x),e++,g}function o(m,p,f,y,S,x){let g=a(m,p,f,y,S,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(m,p,f,y,S,x){let g=a(m,p,f,y,S,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(m,p){t.length>1&&t.sort(m||yM),n.length>1&&n.sort(p||ig),s.length>1&&s.sort(p||ig)}function h(){for(let m=e,p=i.length;m<p;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function MM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sg,i.set(n,[a])):s>=r.length?(a=new sg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function bM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Kt};break;case"SpotLight":t={position:new W,direction:new W,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":t={color:new Kt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function SM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wM=0;function EM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function TM(i){let e=new bM,t=SM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new W);let s=new W,r=new $n,a=new $n;function o(u){let h=0,m=0,p=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,y=0,S=0,x=0,g=0,U=0,R=0,E=0,G=0,O=0,H=0;u.sort(EM);for(let C=0,w=u.length;C<w;C++){let P=u[C],ge=P.color,re=P.intensity,oe=P.distance,_e=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=ge.r*re,m+=ge.g*re,p+=ge.b*re;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],re);H++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Fe=P.shadow,ie=t.get(P);ie.shadowIntensity=Fe.intensity,ie.shadowBias=Fe.bias,ie.shadowNormalBias=Fe.normalBias,ie.shadowRadius=Fe.radius,ie.shadowMapSize=Fe.mapSize,n.directionalShadow[f]=ie,n.directionalShadowMap[f]=_e,n.directionalShadowMatrix[f]=P.shadow.matrix,U++}n.directional[f]=Y,f++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(ge).multiplyScalar(re),Y.distance=oe,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[S]=Y;let Fe=P.shadow;if(P.map&&(n.spotLightMap[G]=P.map,G++,Fe.updateMatrices(P),P.castShadow&&O++),n.spotLightMatrix[S]=Fe.matrix,P.castShadow){let ie=t.get(P);ie.shadowIntensity=Fe.intensity,ie.shadowBias=Fe.bias,ie.shadowNormalBias=Fe.normalBias,ie.shadowRadius=Fe.radius,ie.shadowMapSize=Fe.mapSize,n.spotShadow[S]=ie,n.spotShadowMap[S]=_e,E++}S++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(ge).multiplyScalar(re),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=Y,x++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let Fe=P.shadow,ie=t.get(P);ie.shadowIntensity=Fe.intensity,ie.shadowBias=Fe.bias,ie.shadowNormalBias=Fe.normalBias,ie.shadowRadius=Fe.radius,ie.shadowMapSize=Fe.mapSize,ie.shadowCameraNear=Fe.camera.near,ie.shadowCameraFar=Fe.camera.far,n.pointShadow[y]=ie,n.pointShadowMap[y]=_e,n.pointShadowMatrix[y]=P.shadow.matrix,R++}n.point[y]=Y,y++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(re),Y.groundColor.copy(P.groundColor).multiplyScalar(re),n.hemi[g]=Y,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=p;let K=n.hash;(K.directionalLength!==f||K.pointLength!==y||K.spotLength!==S||K.rectAreaLength!==x||K.hemiLength!==g||K.numDirectionalShadows!==U||K.numPointShadows!==R||K.numSpotShadows!==E||K.numSpotMaps!==G||K.numLightProbes!==H)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=x,n.point.length=y,n.hemi.length=g,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=U,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=E+G-O,n.spotLightMap.length=G,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=H,K.directionalLength=f,K.pointLength=y,K.spotLength=S,K.rectAreaLength=x,K.hemiLength=g,K.numDirectionalShadows=U,K.numPointShadows=R,K.numSpotShadows=E,K.numSpotMaps=G,K.numLightProbes=H,n.version=wM++)}function l(u,h){let m=0,p=0,f=0,y=0,S=0,x=h.matrixWorldInverse;for(let g=0,U=u.length;g<U;g++){let R=u[g];if(R.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(R.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(R.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(R.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(R.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(x),p++}else if(R.isHemisphereLight){let E=n.hemi[S];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(x),S++}}}return{setup:o,setupView:l,state:n}}function rg(i){let e=new TM(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function AM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rg(i),e.set(s,[o])):r>=a.length?(o=new rg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`;function PM(i,e,t){let n=new xl,s=new Oe,r=new Oe,a=new Un,o=new vu({depthPacking:x0}),l=new xu,u={},h=t.maxTextureSize,m={[Rs]:Pi,[Pi]:Rs,[yi]:yi},p=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let y=new Gn;y.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Rn(y,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let g=this.type;this.render=function(O,H,K){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||O.length===0)return;let C=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),ge=i.state;ge.setBlending(Cs),ge.buffers.color.setClear(1,1,1,1),ge.buffers.depth.setTest(!0),ge.setScissorTest(!1);let re=g!==Hs&&this.type===Hs,oe=g===Hs&&this.type!==Hs;for(let _e=0,Y=O.length;_e<Y;_e++){let Fe=O[_e],ie=Fe.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",Fe,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let We=ie.getFrameExtents();if(s.multiply(We),r.copy(ie.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/We.x),s.x=r.x*We.x,ie.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/We.y),s.y=r.y*We.y,ie.mapSize.y=r.y)),ie.map===null||re===!0||oe===!0){let ut=this.type!==Hs?{minFilter:zi,magFilter:zi}:{};ie.map!==null&&ie.map.dispose(),ie.map=new hi(s.x,s.y,ut),ie.map.texture.name=Fe.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();let qe=ie.getViewportCount();for(let ut=0;ut<qe;ut++){let Yt=ie.getViewport(ut);a.set(r.x*Yt.x,r.y*Yt.y,r.x*Yt.z,r.y*Yt.w),ge.viewport(a),ie.updateMatrices(Fe,ut),n=ie.getFrustum(),E(H,K,ie.camera,Fe,this.type)}ie.isPointLightShadow!==!0&&this.type===Hs&&U(ie,K),ie.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(C,w,P)};function U(O,H){let K=e.update(S);p.defines.VSM_SAMPLES!==O.blurSamples&&(p.defines.VSM_SAMPLES=O.blurSamples,f.defines.VSM_SAMPLES=O.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new hi(s.x,s.y)),p.uniforms.shadow_pass.value=O.map.texture,p.uniforms.resolution.value=O.mapSize,p.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(H,null,K,p,S,null),f.uniforms.shadow_pass.value=O.mapPass.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(H,null,K,f,S,null)}function R(O,H,K,C){let w=null,P=K.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(P!==void 0)w=P;else if(w=K.isPointLight===!0?l:o,i.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0){let ge=w.uuid,re=H.uuid,oe=u[ge];oe===void 0&&(oe={},u[ge]=oe);let _e=oe[re];_e===void 0&&(_e=w.clone(),oe[re]=_e,H.addEventListener("dispose",G)),w=_e}if(w.visible=H.visible,w.wireframe=H.wireframe,C===Hs?w.side=H.shadowSide!==null?H.shadowSide:H.side:w.side=H.shadowSide!==null?H.shadowSide:m[H.side],w.alphaMap=H.alphaMap,w.alphaTest=H.alphaTest,w.map=H.map,w.clipShadows=H.clipShadows,w.clippingPlanes=H.clippingPlanes,w.clipIntersection=H.clipIntersection,w.displacementMap=H.displacementMap,w.displacementScale=H.displacementScale,w.displacementBias=H.displacementBias,w.wireframeLinewidth=H.wireframeLinewidth,w.linewidth=H.linewidth,K.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let ge=i.properties.get(w);ge.light=K}return w}function E(O,H,K,C,w){if(O.visible===!1)return;if(O.layers.test(H.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&w===Hs)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,O.matrixWorld);let re=e.update(O),oe=O.material;if(Array.isArray(oe)){let _e=re.groups;for(let Y=0,Fe=_e.length;Y<Fe;Y++){let ie=_e[Y],We=oe[ie.materialIndex];if(We&&We.visible){let qe=R(O,We,C,w);O.onBeforeShadow(i,O,H,K,re,qe,ie),i.renderBufferDirect(K,null,re,qe,O,ie),O.onAfterShadow(i,O,H,K,re,qe,ie)}}}else if(oe.visible){let _e=R(O,oe,C,w);O.onBeforeShadow(i,O,H,K,re,_e,null),i.renderBufferDirect(K,null,re,_e,O,null),O.onAfterShadow(i,O,H,K,re,_e,null)}}let ge=O.children;for(let re=0,oe=ge.length;re<oe;re++)E(ge[re],H,K,C,w)}function G(O){O.target.removeEventListener("dispose",G);for(let K in u){let C=u[K],w=O.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}var IM={[Iu]:Lu,[Du]:Nu,[Uu]:Bu,[ua]:Fu,[Lu]:Iu,[Nu]:Du,[Bu]:Uu,[Fu]:ua};function LM(i,e){function t(){let k=!1,$e=new Un,ce=null,xe=new Un(0,0,0,0);return{setMask:function(Je){ce!==Je&&!k&&(i.colorMask(Je,Je,Je,Je),ce=Je)},setLocked:function(Je){k=Je},setClear:function(Je,Qe,Xt,On,oi){oi===!0&&(Je*=On,Qe*=On,Xt*=On),$e.set(Je,Qe,Xt,On),xe.equals($e)===!1&&(i.clearColor(Je,Qe,Xt,On),xe.copy($e))},reset:function(){k=!1,ce=null,xe.set(-1,0,0,0)}}}function n(){let k=!1,$e=!1,ce=null,xe=null,Je=null;return{setReversed:function(Qe){if($e!==Qe){let Xt=e.get("EXT_clip_control");$e?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let On=Je;Je=null,this.setClear(On)}$e=Qe},getReversed:function(){return $e},setTest:function(Qe){Qe?Re(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Qe){ce!==Qe&&!k&&(i.depthMask(Qe),ce=Qe)},setFunc:function(Qe){if($e&&(Qe=IM[Qe]),xe!==Qe){switch(Qe){case Iu:i.depthFunc(i.NEVER);break;case Lu:i.depthFunc(i.ALWAYS);break;case Du:i.depthFunc(i.LESS);break;case ua:i.depthFunc(i.LEQUAL);break;case Uu:i.depthFunc(i.EQUAL);break;case Fu:i.depthFunc(i.GEQUAL);break;case Nu:i.depthFunc(i.GREATER);break;case Bu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Qe}},setLocked:function(Qe){k=Qe},setClear:function(Qe){Je!==Qe&&($e&&(Qe=1-Qe),i.clearDepth(Qe),Je=Qe)},reset:function(){k=!1,ce=null,xe=null,Je=null,$e=!1}}}function s(){let k=!1,$e=null,ce=null,xe=null,Je=null,Qe=null,Xt=null,On=null,oi=null;return{setTest:function(En){k||(En?Re(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(En){$e!==En&&!k&&(i.stencilMask(En),$e=En)},setFunc:function(En,Vi,es){(ce!==En||xe!==Vi||Je!==es)&&(i.stencilFunc(En,Vi,es),ce=En,xe=Vi,Je=es)},setOp:function(En,Vi,es){(Qe!==En||Xt!==Vi||On!==es)&&(i.stencilOp(En,Vi,es),Qe=En,Xt=Vi,On=es)},setLocked:function(En){k=En},setClear:function(En){oi!==En&&(i.clearStencil(En),oi=En)},reset:function(){k=!1,$e=null,ce=null,xe=null,Je=null,Qe=null,Xt=null,On=null,oi=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},m={},p=new WeakMap,f=[],y=null,S=!1,x=null,g=null,U=null,R=null,E=null,G=null,O=null,H=new Kt(0,0,0),K=0,C=!1,w=null,P=null,ge=null,re=null,oe=null,_e=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,Fe=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(Fe=parseFloat(/^WebGL (\d)/.exec(ie)[1]),Y=Fe>=1):ie.indexOf("OpenGL ES")!==-1&&(Fe=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),Y=Fe>=2);let We=null,qe={},ut=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),wn=new Un().fromArray(ut),ve=new Un().fromArray(Yt);function ke(k,$e,ce,xe){let Je=new Uint8Array(4),Qe=i.createTexture();i.bindTexture(k,Qe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<ce;Xt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D($e,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Je):i.texImage2D($e+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Je);return Qe}let vt={};vt[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(ua),Ae(!1),Xe(Md),Re(i.CULL_FACE),I(Cs);function Re(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ct(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function _t(k,$e){return m[k]!==$e?(i.bindFramebuffer(k,$e),m[k]=$e,k===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=$e),k===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=$e),!0):!1}function Ot(k,$e){let ce=f,xe=!1;if(k){ce=p.get($e),ce===void 0&&(ce=[],p.set($e,ce));let Je=k.textures;if(ce.length!==Je.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Qe=0,Xt=Je.length;Qe<Xt;Qe++)ce[Qe]=i.COLOR_ATTACHMENT0+Qe;ce.length=Je.length,xe=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ce)}function Vt(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let be={[Ur]:i.FUNC_ADD,[Jm]:i.FUNC_SUBTRACT,[Qm]:i.FUNC_REVERSE_SUBTRACT};be[jm]=i.MIN,be[e0]=i.MAX;let Pe={[t0]:i.ZERO,[Pu]:i.ONE,[n0]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[l0]:i.SRC_ALPHA_SATURATE,[a0]:i.DST_COLOR,[s0]:i.DST_ALPHA,[i0]:i.ONE_MINUS_SRC_COLOR,[co]:i.ONE_MINUS_SRC_ALPHA,[o0]:i.ONE_MINUS_DST_COLOR,[r0]:i.ONE_MINUS_DST_ALPHA,[c0]:i.CONSTANT_COLOR,[u0]:i.ONE_MINUS_CONSTANT_COLOR,[h0]:i.CONSTANT_ALPHA,[f0]:i.ONE_MINUS_CONSTANT_ALPHA};function I(k,$e,ce,xe,Je,Qe,Xt,On,oi,En){if(k===Cs){S===!0&&(ct(i.BLEND),S=!1);return}if(S===!1&&(Re(i.BLEND),S=!0),k!==Cu){if(k!==x||En!==C){if((g!==Ur||E!==Ur)&&(i.blendEquation(i.FUNC_ADD),g=Ur,E=Ur),En)switch(k){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFunc(i.ONE,i.ONE);break;case Sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}U=null,R=null,G=null,O=null,H.set(0,0,0),K=0,x=k,C=En}return}Je=Je||$e,Qe=Qe||ce,Xt=Xt||xe,($e!==g||Je!==E)&&(i.blendEquationSeparate(be[$e],be[Je]),g=$e,E=Je),(ce!==U||xe!==R||Qe!==G||Xt!==O)&&(i.blendFuncSeparate(Pe[ce],Pe[xe],Pe[Qe],Pe[Xt]),U=ce,R=xe,G=Qe,O=Xt),(On.equals(H)===!1||oi!==K)&&(i.blendColor(On.r,On.g,On.b,oi),H.copy(On),K=oi),x=k,C=!1}function Mt(k,$e){k.side===yi?ct(i.CULL_FACE):Re(i.CULL_FACE);let ce=k.side===Pi;$e&&(ce=!ce),Ae(ce),k.blending===ca&&k.transparent===!1?I(Cs):I(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let xe=k.stencilWrite;o.setTest(xe),xe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function Xe(k){k!==Ym?(Re(i.CULL_FACE),k!==P&&(k===Md?i.cullFace(i.BACK):k===Km?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),P=k}function ze(k){k!==ge&&(Y&&i.lineWidth(k),ge=k)}function zt(k,$e,ce){k?(Re(i.POLYGON_OFFSET_FILL),(re!==$e||oe!==ce)&&(i.polygonOffset($e,ce),re=$e,oe=ce)):ct(i.POLYGON_OFFSET_FILL)}function tt(k){k?Re(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function A(k){k===void 0&&(k=i.TEXTURE0+_e-1),We!==k&&(i.activeTexture(k),We=k)}function M(k,$e,ce){ce===void 0&&(We===null?ce=i.TEXTURE0+_e-1:ce=We);let xe=qe[ce];xe===void 0&&(xe={type:void 0,texture:void 0},qe[ce]=xe),(xe.type!==k||xe.texture!==$e)&&(We!==ce&&(i.activeTexture(ce),We=ce),i.bindTexture(k,$e||vt[k]),xe.type=k,xe.texture=$e)}function $(){let k=qe[We];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function de(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function He(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rn(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ke(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ze(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(k){wn.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),wn.copy(k))}function at(k){ve.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ve.copy(k))}function gn(k,$e){let ce=u.get($e);ce===void 0&&(ce=new WeakMap,u.set($e,ce));let xe=ce.get(k);xe===void 0&&(xe=i.getUniformBlockIndex($e,k.name),ce.set(k,xe))}function Qt(k,$e){let xe=u.get($e).get(k);l.get($e)!==xe&&(i.uniformBlockBinding($e,xe,k.__bindingPointIndex),l.set($e,xe))}function Fn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},We=null,qe={},m={},p=new WeakMap,f=[],y=null,S=!1,x=null,g=null,U=null,R=null,E=null,G=null,O=null,H=new Kt(0,0,0),K=0,C=!1,w=null,P=null,ge=null,re=null,oe=null,wn.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:ct,bindFramebuffer:_t,drawBuffers:Ot,useProgram:Vt,setBlending:I,setMaterial:Mt,setFlipSided:Ae,setCullFace:Xe,setLineWidth:ze,setPolygonOffset:zt,setScissorTest:tt,activeTexture:A,bindTexture:M,unbindTexture:$,compressedTexImage2D:de,compressedTexImage3D:we,texImage2D:Ke,texImage3D:Ze,updateUBOMapping:gn,uniformBlockBinding:Qt,texStorage2D:rn,texStorage3D:Ee,texSubImage2D:me,texSubImage3D:pt,compressedTexSubImage2D:He,compressedTexSubImage3D:lt,scissor:Dt,viewport:at,reset:Fn}}function DM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Oe,h=new WeakMap,m,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(A,M){return f?new OffscreenCanvas(A,M):uo("canvas")}function S(A,M,$){let de=1,we=tt(A);if((we.width>$||we.height>$)&&(de=$/Math.max(we.width,we.height)),de<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let me=Math.floor(de*we.width),pt=Math.floor(de*we.height);m===void 0&&(m=y(me,pt));let He=M?y(me,pt):m;return He.width=me,He.height=pt,He.getContext("2d").drawImage(A,0,0,me,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+me+"x"+pt+")."),He}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),A;return A}function x(A){return A.generateMipmaps}function g(A){i.generateMipmap(A)}function U(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(A,M,$,de,we=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me=M;if(M===i.RED&&($===i.FLOAT&&(me=i.R32F),$===i.HALF_FLOAT&&(me=i.R16F),$===i.UNSIGNED_BYTE&&(me=i.R8)),M===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(me=i.R8UI),$===i.UNSIGNED_SHORT&&(me=i.R16UI),$===i.UNSIGNED_INT&&(me=i.R32UI),$===i.BYTE&&(me=i.R8I),$===i.SHORT&&(me=i.R16I),$===i.INT&&(me=i.R32I)),M===i.RG&&($===i.FLOAT&&(me=i.RG32F),$===i.HALF_FLOAT&&(me=i.RG16F),$===i.UNSIGNED_BYTE&&(me=i.RG8)),M===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(me=i.RG8UI),$===i.UNSIGNED_SHORT&&(me=i.RG16UI),$===i.UNSIGNED_INT&&(me=i.RG32UI),$===i.BYTE&&(me=i.RG8I),$===i.SHORT&&(me=i.RG16I),$===i.INT&&(me=i.RG32I)),M===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(me=i.RGB8UI),$===i.UNSIGNED_SHORT&&(me=i.RGB16UI),$===i.UNSIGNED_INT&&(me=i.RGB32UI),$===i.BYTE&&(me=i.RGB8I),$===i.SHORT&&(me=i.RGB16I),$===i.INT&&(me=i.RGB32I)),M===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),$===i.UNSIGNED_INT&&(me=i.RGBA32UI),$===i.BYTE&&(me=i.RGBA8I),$===i.SHORT&&(me=i.RGBA16I),$===i.INT&&(me=i.RGBA32I)),M===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),M===i.RGBA){let pt=we?cl:Mn.getTransfer(de);$===i.FLOAT&&(me=i.RGBA32F),$===i.HALF_FLOAT&&(me=i.RGBA16F),$===i.UNSIGNED_BYTE&&(me=pt===Pn?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function E(A,M){let $;return A?M===null||M===Vr||M===ya?$=i.DEPTH24_STENCIL8:M===xs?$=i.DEPTH32F_STENCIL8:M===yo&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vr||M===ya?$=i.DEPTH_COMPONENT24:M===xs?$=i.DEPTH_COMPONENT32F:M===yo&&($=i.DEPTH_COMPONENT16),$}function G(A,M){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==zi&&A.minFilter!==os?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function O(A){let M=A.target;M.removeEventListener("dispose",O),K(M),M.isVideoTexture&&h.delete(M)}function H(A){let M=A.target;M.removeEventListener("dispose",H),w(M)}function K(A){let M=n.get(A);if(M.__webglInit===void 0)return;let $=A.source,de=p.get($);if(de){let we=de[M.__cacheKey];we.usedTimes--,we.usedTimes===0&&C(A),Object.keys(de).length===0&&p.delete($)}n.remove(A)}function C(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let $=A.source,de=p.get($);delete de[M.__cacheKey],a.memory.textures--}function w(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(M.__webglFramebuffer[de]))for(let we=0;we<M.__webglFramebuffer[de].length;we++)i.deleteFramebuffer(M.__webglFramebuffer[de][we]);else i.deleteFramebuffer(M.__webglFramebuffer[de]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[de])}else{if(Array.isArray(M.__webglFramebuffer))for(let de=0;de<M.__webglFramebuffer.length;de++)i.deleteFramebuffer(M.__webglFramebuffer[de]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let de=0;de<M.__webglColorRenderbuffer.length;de++)M.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[de]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let $=A.textures;for(let de=0,we=$.length;de<we;de++){let me=n.get($[de]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove($[de])}n.remove(A)}let P=0;function ge(){P=0}function re(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function oe(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function _e(A,M){let $=n.get(A);if(A.isVideoTexture&&ze(A),A.isRenderTargetTexture===!1&&A.version>0&&$.__version!==A.version){let de=A.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve($,A,M);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+M)}function Y(A,M){let $=n.get(A);if(A.version>0&&$.__version!==A.version){ve($,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+M)}function Fe(A,M){let $=n.get(A);if(A.version>0&&$.__version!==A.version){ve($,A,M);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+M)}function ie(A,M){let $=n.get(A);if(A.version>0&&$.__version!==A.version){ke($,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+M)}let We={[Jc]:i.REPEAT,[Dr]:i.CLAMP_TO_EDGE,[Qc]:i.MIRRORED_REPEAT},qe={[zi]:i.NEAREST,[g0]:i.NEAREST_MIPMAP_NEAREST,[Nl]:i.NEAREST_MIPMAP_LINEAR,[os]:i.LINEAR,[qu]:i.LINEAR_MIPMAP_NEAREST,[Hr]:i.LINEAR_MIPMAP_LINEAR},ut={[M0]:i.NEVER,[A0]:i.ALWAYS,[b0]:i.LESS,[Bd]:i.LEQUAL,[S0]:i.EQUAL,[T0]:i.GEQUAL,[w0]:i.GREATER,[E0]:i.NOTEQUAL};function Yt(A,M){if(M.type===xs&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===os||M.magFilter===qu||M.magFilter===Nl||M.magFilter===Hr||M.minFilter===os||M.minFilter===qu||M.minFilter===Nl||M.minFilter===Hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,We[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,We[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,We[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,qe[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,qe[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===zi||M.minFilter!==Nl&&M.minFilter!==Hr||M.type===xs&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function wn(A,M){let $=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",O));let de=M.source,we=p.get(de);we===void 0&&(we={},p.set(de,we));let me=oe(M);if(me!==A.__cacheKey){we[me]===void 0&&(we[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),we[me].usedTimes++;let pt=we[A.__cacheKey];pt!==void 0&&(we[A.__cacheKey].usedTimes--,pt.usedTimes===0&&C(M)),A.__cacheKey=me,A.__webglTexture=we[me].texture}return $}function ve(A,M,$){let de=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(de=i.TEXTURE_3D);let we=wn(A,M),me=M.source;t.bindTexture(de,A.__webglTexture,i.TEXTURE0+$);let pt=n.get(me);if(me.version!==pt.__version||we===!0){t.activeTexture(i.TEXTURE0+$);let He=Mn.getPrimaries(Mn.workingColorSpace),lt=M.colorSpace===ur?null:Mn.getPrimaries(M.colorSpace),rn=M.colorSpace===ur||He===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rn);let Ee=S(M.image,!1,s.maxTextureSize);Ee=zt(M,Ee);let Ke=r.convert(M.format,M.colorSpace),Ze=r.convert(M.type),Dt=R(M.internalFormat,Ke,Ze,M.colorSpace,M.isVideoTexture);Yt(de,M);let at,gn=M.mipmaps,Qt=M.isVideoTexture!==!0,Fn=pt.__version===void 0||we===!0,k=me.dataReady,$e=G(M,Ee);if(M.isDepthTexture)Dt=E(M.format===ha,M.type),Fn&&(Qt?t.texStorage2D(i.TEXTURE_2D,1,Dt,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,Dt,Ee.width,Ee.height,0,Ke,Ze,null));else if(M.isDataTexture)if(gn.length>0){Qt&&Fn&&t.texStorage2D(i.TEXTURE_2D,$e,Dt,gn[0].width,gn[0].height);for(let ce=0,xe=gn.length;ce<xe;ce++)at=gn[ce],Qt?k&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,at.width,at.height,Ke,Ze,at.data):t.texImage2D(i.TEXTURE_2D,ce,Dt,at.width,at.height,0,Ke,Ze,at.data);M.generateMipmaps=!1}else Qt?(Fn&&t.texStorage2D(i.TEXTURE_2D,$e,Dt,Ee.width,Ee.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Ke,Ze,Ee.data)):t.texImage2D(i.TEXTURE_2D,0,Dt,Ee.width,Ee.height,0,Ke,Ze,Ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Qt&&Fn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,Dt,gn[0].width,gn[0].height,Ee.depth);for(let ce=0,xe=gn.length;ce<xe;ce++)if(at=gn[ce],M.format!==ji)if(Ke!==null)if(Qt){if(k)if(M.layerUpdates.size>0){let Je=Wd(at.width,at.height,M.format,M.type);for(let Qe of M.layerUpdates){let Xt=at.data.subarray(Qe*Je/at.data.BYTES_PER_ELEMENT,(Qe+1)*Je/at.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Qe,at.width,at.height,1,Ke,Xt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,at.width,at.height,Ee.depth,Ke,at.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Dt,at.width,at.height,Ee.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,at.width,at.height,Ee.depth,Ke,Ze,at.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Dt,at.width,at.height,Ee.depth,0,Ke,Ze,at.data)}else{Qt&&Fn&&t.texStorage2D(i.TEXTURE_2D,$e,Dt,gn[0].width,gn[0].height);for(let ce=0,xe=gn.length;ce<xe;ce++)at=gn[ce],M.format!==ji?Ke!==null?Qt?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,at.width,at.height,Ke,at.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Dt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?k&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,at.width,at.height,Ke,Ze,at.data):t.texImage2D(i.TEXTURE_2D,ce,Dt,at.width,at.height,0,Ke,Ze,at.data)}else if(M.isDataArrayTexture)if(Qt){if(Fn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,Dt,Ee.width,Ee.height,Ee.depth),k)if(M.layerUpdates.size>0){let ce=Wd(Ee.width,Ee.height,M.format,M.type);for(let xe of M.layerUpdates){let Je=Ee.data.subarray(xe*ce/Ee.data.BYTES_PER_ELEMENT,(xe+1)*ce/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Ee.width,Ee.height,1,Ke,Ze,Je)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ke,Ze,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,Ee.width,Ee.height,Ee.depth,0,Ke,Ze,Ee.data);else if(M.isData3DTexture)Qt?(Fn&&t.texStorage3D(i.TEXTURE_3D,$e,Dt,Ee.width,Ee.height,Ee.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ke,Ze,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,Dt,Ee.width,Ee.height,Ee.depth,0,Ke,Ze,Ee.data);else if(M.isFramebufferTexture){if(Fn)if(Qt)t.texStorage2D(i.TEXTURE_2D,$e,Dt,Ee.width,Ee.height);else{let ce=Ee.width,xe=Ee.height;for(let Je=0;Je<$e;Je++)t.texImage2D(i.TEXTURE_2D,Je,Dt,ce,xe,0,Ke,Ze,null),ce>>=1,xe>>=1}}else if(gn.length>0){if(Qt&&Fn){let ce=tt(gn[0]);t.texStorage2D(i.TEXTURE_2D,$e,Dt,ce.width,ce.height)}for(let ce=0,xe=gn.length;ce<xe;ce++)at=gn[ce],Qt?k&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Ke,Ze,at):t.texImage2D(i.TEXTURE_2D,ce,Dt,Ke,Ze,at);M.generateMipmaps=!1}else if(Qt){if(Fn){let ce=tt(Ee);t.texStorage2D(i.TEXTURE_2D,$e,Dt,ce.width,ce.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ke,Ze,Ee)}else t.texImage2D(i.TEXTURE_2D,0,Dt,Ke,Ze,Ee);x(M)&&g(de),pt.__version=me.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ke(A,M,$){if(M.image.length!==6)return;let de=wn(A,M),we=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+$);let me=n.get(we);if(we.version!==me.__version||de===!0){t.activeTexture(i.TEXTURE0+$);let pt=Mn.getPrimaries(Mn.workingColorSpace),He=M.colorSpace===ur?null:Mn.getPrimaries(M.colorSpace),lt=M.colorSpace===ur||pt===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let rn=M.isCompressedTexture||M.image[0].isCompressedTexture,Ee=M.image[0]&&M.image[0].isDataTexture,Ke=[];for(let xe=0;xe<6;xe++)!rn&&!Ee?Ke[xe]=S(M.image[xe],!0,s.maxCubemapSize):Ke[xe]=Ee?M.image[xe].image:M.image[xe],Ke[xe]=zt(M,Ke[xe]);let Ze=Ke[0],Dt=r.convert(M.format,M.colorSpace),at=r.convert(M.type),gn=R(M.internalFormat,Dt,at,M.colorSpace),Qt=M.isVideoTexture!==!0,Fn=me.__version===void 0||de===!0,k=we.dataReady,$e=G(M,Ze);Yt(i.TEXTURE_CUBE_MAP,M);let ce;if(rn){Qt&&Fn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,gn,Ze.width,Ze.height);for(let xe=0;xe<6;xe++){ce=Ke[xe].mipmaps;for(let Je=0;Je<ce.length;Je++){let Qe=ce[Je];M.format!==ji?Dt!==null?Qt?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,Qe.width,Qe.height,Dt,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,gn,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,Qe.width,Qe.height,Dt,at,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,gn,Qe.width,Qe.height,0,Dt,at,Qe.data)}}}else{if(ce=M.mipmaps,Qt&&Fn){ce.length>0&&$e++;let xe=tt(Ke[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,gn,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ee){Qt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ke[xe].width,Ke[xe].height,Dt,at,Ke[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gn,Ke[xe].width,Ke[xe].height,0,Dt,at,Ke[xe].data);for(let Je=0;Je<ce.length;Je++){let Xt=ce[Je].image[xe].image;Qt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,Xt.width,Xt.height,Dt,at,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,gn,Xt.width,Xt.height,0,Dt,at,Xt.data)}}else{Qt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Dt,at,Ke[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gn,Dt,at,Ke[xe]);for(let Je=0;Je<ce.length;Je++){let Qe=ce[Je];Qt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,Dt,at,Qe.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,gn,Dt,at,Qe.image[xe])}}}x(M)&&g(i.TEXTURE_CUBE_MAP),me.__version=we.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function vt(A,M,$,de,we,me){let pt=r.convert($.format,$.colorSpace),He=r.convert($.type),lt=R($.internalFormat,pt,He,$.colorSpace),rn=n.get(M),Ee=n.get($);if(Ee.__renderTarget=M,!rn.__hasExternalTextures){let Ke=Math.max(1,M.width>>me),Ze=Math.max(1,M.height>>me);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,me,lt,Ke,Ze,M.depth,0,pt,He,null):t.texImage2D(we,me,lt,Ke,Ze,0,pt,He,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,we,Ee.__webglTexture,0,Ae(M)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,we,Ee.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(A,M,$){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let de=M.depthTexture,we=de&&de.isDepthTexture?de.type:null,me=E(M.stencilBuffer,we),pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=Ae(M);Xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He,me,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,He,me,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,me,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,A)}else{let de=M.textures;for(let we=0;we<de.length;we++){let me=de[we],pt=r.convert(me.format,me.colorSpace),He=r.convert(me.type),lt=R(me.internalFormat,pt,He,me.colorSpace),rn=Ae(M);$&&Xe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rn,lt,M.width,M.height):Xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rn,lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let de=n.get(M.depthTexture);de.__renderTarget=M,(!de.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),_e(M.depthTexture,0);let we=de.__webglTexture,me=Ae(M);if(M.depthTexture.format===la)Xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0);else if(M.depthTexture.format===ha)Xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function _t(A){let M=n.get(A),$=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let de=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),de){let we=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,de.removeEventListener("dispose",we)};de.addEventListener("dispose",we),M.__depthDisposeCallback=we}M.__boundDepthTexture=de}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ct(M.__webglFramebuffer,A)}else if($){M.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[de]),M.__webglDepthbuffer[de]===void 0)M.__webglDepthbuffer[de]=i.createRenderbuffer(),Re(M.__webglDepthbuffer[de],A,!1);else{let we=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,me)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Re(M.__webglDepthbuffer,A,!1);else{let de=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(A,M,$){let de=n.get(A);M!==void 0&&vt(de.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&_t(A)}function Vt(A){let M=A.texture,$=n.get(A),de=n.get(M);A.addEventListener("dispose",H);let we=A.textures,me=A.isWebGLCubeRenderTarget===!0,pt=we.length>1;if(pt||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=M.version,a.memory.textures++),me){$.__webglFramebuffer=[];for(let He=0;He<6;He++)if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer[He]=[];for(let lt=0;lt<M.mipmaps.length;lt++)$.__webglFramebuffer[He][lt]=i.createFramebuffer()}else $.__webglFramebuffer[He]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer=[];for(let He=0;He<M.mipmaps.length;He++)$.__webglFramebuffer[He]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(pt)for(let He=0,lt=we.length;He<lt;He++){let rn=n.get(we[He]);rn.__webglTexture===void 0&&(rn.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Xe(A)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let He=0;He<we.length;He++){let lt=we[He];$.__webglColorRenderbuffer[He]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[He]);let rn=r.convert(lt.format,lt.colorSpace),Ee=r.convert(lt.type),Ke=R(lt.internalFormat,rn,Ee,lt.colorSpace,A.isXRRenderTarget===!0),Ze=Ae(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ke,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,$.__webglColorRenderbuffer[He])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Re($.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,M);for(let He=0;He<6;He++)if(M.mipmaps&&M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)vt($.__webglFramebuffer[He][lt],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+He,lt);else vt($.__webglFramebuffer[He],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0);x(M)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pt){for(let He=0,lt=we.length;He<lt;He++){let rn=we[He],Ee=n.get(rn);t.bindTexture(i.TEXTURE_2D,Ee.__webglTexture),Yt(i.TEXTURE_2D,rn),vt($.__webglFramebuffer,A,rn,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,0),x(rn)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let He=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(He=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(He,de.__webglTexture),Yt(He,M),M.mipmaps&&M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)vt($.__webglFramebuffer[lt],A,M,i.COLOR_ATTACHMENT0,He,lt);else vt($.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,He,0);x(M)&&g(He),t.unbindTexture()}A.depthBuffer&&_t(A)}function be(A){let M=A.textures;for(let $=0,de=M.length;$<de;$++){let we=M[$];if(x(we)){let me=U(A),pt=n.get(we).__webglTexture;t.bindTexture(me,pt),g(me),t.unbindTexture()}}}let Pe=[],I=[];function Mt(A){if(A.samples>0){if(Xe(A)===!1){let M=A.textures,$=A.width,de=A.height,we=i.COLOR_BUFFER_BIT,me=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(A),He=M.length>1;if(He)for(let lt=0;lt<M.length;lt++)t.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),He){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[lt]);let rn=n.get(M[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rn,0)}i.blitFramebuffer(0,0,$,de,0,0,$,de,we,i.NEAREST),l===!0&&(Pe.length=0,I.length=0,Pe.push(i.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Pe.push(me),I.push(me),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),He)for(let lt=0;lt<M.length;lt++){t.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[lt]);let rn=n.get(M[lt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,rn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ae(A){return Math.min(s.maxSamples,A.samples)}function Xe(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ze(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function zt(A,M){let $=A.colorSpace,de=A.format,we=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||$!==fa&&$!==ur&&(Mn.getTransfer($)===Pn?(de!==ji||we!==Vs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),M}function tt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ge,this.setTexture2D=_e,this.setTexture2DArray=Y,this.setTexture3D=Fe,this.setTextureCube=ie,this.rebindTextures=Ot,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Xe}function UM(i,e){function t(n,s=ur){let r,a=Mn.getTransfer(s);if(n===Vs)return i.UNSIGNED_BYTE;if(n===Zu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ad)return i.BYTE;if(n===Rd)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===Xu)return i.INT;if(n===Vr)return i.UNSIGNED_INT;if(n===xs)return i.FLOAT;if(n===ki)return i.HALF_FLOAT;if(n===Pd)return i.ALPHA;if(n===Id)return i.RGB;if(n===ji)return i.RGBA;if(n===Ld)return i.LUMINANCE;if(n===Dd)return i.LUMINANCE_ALPHA;if(n===la)return i.DEPTH_COMPONENT;if(n===ha)return i.DEPTH_STENCIL;if(n===Ud)return i.RED;if(n===Ku)return i.RED_INTEGER;if(n===Fd)return i.RG;if(n===$u)return i.RG_INTEGER;if(n===Ju)return i.RGBA_INTEGER;if(n===Bl||n===Ol||n===zl||n===kl)if(a===Pn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qu||n===ju||n===eh||n===th)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ju)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nh||n===ih||n===sh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nh||n===ih)return a===Pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rh||n===ah||n===oh||n===lh||n===ch||n===uh||n===hh||n===fh||n===dh||n===ph||n===mh||n===gh||n===vh||n===xh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ch)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ph)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xh)return a===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===_h||n===yh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===Pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nd||n===Mh||n===bh||n===Sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ya?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var FM={type:"move"},Gl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let x=t.getJointPose(S,n),g=this._getHandJoint(u,S);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=h.position.distanceTo(m.position),f=.02,y=.005;u.inputState.pinching&&p>f+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=f-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(FM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ks;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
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

}`,ip=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ci,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:NM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rn(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sp=class extends ar{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,m=null,p=null,f=null,y=null,S=new ip,x=t.getContextAttributes(),g=null,U=null,R=[],E=[],G=new Oe,O=null,H=new Oi;H.viewport=new Un;let K=new Oi;K.viewport=new Un;let C=[H,K],w=new Ru,P=null,ge=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ve){let ke=R[ve];return ke===void 0&&(ke=new Gl,R[ve]=ke),ke.getTargetRaySpace()},this.getControllerGrip=function(ve){let ke=R[ve];return ke===void 0&&(ke=new Gl,R[ve]=ke),ke.getGripSpace()},this.getHand=function(ve){let ke=R[ve];return ke===void 0&&(ke=new Gl,R[ve]=ke),ke.getHandSpace()};function re(ve){let ke=E.indexOf(ve.inputSource);if(ke===-1)return;let vt=R[ke];vt!==void 0&&(vt.update(ve.inputSource,ve.frame,u||a),vt.dispatchEvent({type:ve.type,data:ve.inputSource}))}function oe(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",oe),s.removeEventListener("inputsourceschange",_e);for(let ve=0;ve<R.length;ve++){let ke=E[ve];ke!==null&&(E[ve]=null,R[ve].disconnect(ke))}P=null,ge=null,S.reset(),e.setRenderTarget(g),f=null,p=null,m=null,s=null,U=null,wn.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(G.width,G.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ve){r=ve,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ve){o=ve,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ve){u=ve},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ve){if(s=ve,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",oe),s.addEventListener("inputsourceschange",_e),x.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(G),s.renderState.layers===void 0){let ke={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),U=new hi(f.framebufferWidth,f.framebufferHeight,{format:ji,type:Vs,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ke=null,vt=null,Re=null;x.depth&&(Re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=x.stencil?ha:la,vt=x.stencil?ya:Vr);let ct={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};m=new XRWebGLBinding(s,t),p=m.createProjectionLayer(ct),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),U=new hi(p.textureWidth,p.textureHeight,{format:ji,type:Vs,depthTexture:new yl(p.textureWidth,p.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),wn.setContext(s),wn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function _e(ve){for(let ke=0;ke<ve.removed.length;ke++){let vt=ve.removed[ke],Re=E.indexOf(vt);Re>=0&&(E[Re]=null,R[Re].disconnect(vt))}for(let ke=0;ke<ve.added.length;ke++){let vt=ve.added[ke],Re=E.indexOf(vt);if(Re===-1){for(let _t=0;_t<R.length;_t++)if(_t>=E.length){E.push(vt),Re=_t;break}else if(E[_t]===null){E[_t]=vt,Re=_t;break}if(Re===-1)break}let ct=R[Re];ct&&ct.connect(vt)}}let Y=new W,Fe=new W;function ie(ve,ke,vt){Y.setFromMatrixPosition(ke.matrixWorld),Fe.setFromMatrixPosition(vt.matrixWorld);let Re=Y.distanceTo(Fe),ct=ke.projectionMatrix.elements,_t=vt.projectionMatrix.elements,Ot=ct[14]/(ct[10]-1),Vt=ct[14]/(ct[10]+1),be=(ct[9]+1)/ct[5],Pe=(ct[9]-1)/ct[5],I=(ct[8]-1)/ct[0],Mt=(_t[8]+1)/_t[0],Ae=Ot*I,Xe=Ot*Mt,ze=Re/(-I+Mt),zt=ze*-I;if(ke.matrixWorld.decompose(ve.position,ve.quaternion,ve.scale),ve.translateX(zt),ve.translateZ(ze),ve.matrixWorld.compose(ve.position,ve.quaternion,ve.scale),ve.matrixWorldInverse.copy(ve.matrixWorld).invert(),ct[10]===-1)ve.projectionMatrix.copy(ke.projectionMatrix),ve.projectionMatrixInverse.copy(ke.projectionMatrixInverse);else{let tt=Ot+ze,A=Vt+ze,M=Ae-zt,$=Xe+(Re-zt),de=be*Vt/A*tt,we=Pe*Vt/A*tt;ve.projectionMatrix.makePerspective(M,$,de,we,tt,A),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert()}}function We(ve,ke){ke===null?ve.matrixWorld.copy(ve.matrix):ve.matrixWorld.multiplyMatrices(ke.matrixWorld,ve.matrix),ve.matrixWorldInverse.copy(ve.matrixWorld).invert()}this.updateCamera=function(ve){if(s===null)return;let ke=ve.near,vt=ve.far;S.texture!==null&&(S.depthNear>0&&(ke=S.depthNear),S.depthFar>0&&(vt=S.depthFar)),w.near=K.near=H.near=ke,w.far=K.far=H.far=vt,(P!==w.near||ge!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,ge=w.far),H.layers.mask=ve.layers.mask|2,K.layers.mask=ve.layers.mask|4,w.layers.mask=H.layers.mask|K.layers.mask;let Re=ve.parent,ct=w.cameras;We(w,Re);for(let _t=0;_t<ct.length;_t++)We(ct[_t],Re);ct.length===2?ie(w,H,K):w.projectionMatrix.copy(H.projectionMatrix),qe(ve,w,Re)};function qe(ve,ke,vt){vt===null?ve.matrix.copy(ke.matrixWorld):(ve.matrix.copy(vt.matrixWorld),ve.matrix.invert(),ve.matrix.multiply(ke.matrixWorld)),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.updateMatrixWorld(!0),ve.projectionMatrix.copy(ke.projectionMatrix),ve.projectionMatrixInverse.copy(ke.projectionMatrixInverse),ve.isPerspectiveCamera&&(ve.fov=eu*2*Math.atan(1/ve.projectionMatrix.elements[5]),ve.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(ve){l=ve,p!==null&&(p.fixedFoveation=ve),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ve)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let ut=null;function Yt(ve,ke){if(h=ke.getViewerPose(u||a),y=ke,h!==null){let vt=h.views;f!==null&&(e.setRenderTargetFramebuffer(U,f.framebuffer),e.setRenderTarget(U));let Re=!1;vt.length!==w.cameras.length&&(w.cameras.length=0,Re=!0);for(let _t=0;_t<vt.length;_t++){let Ot=vt[_t],Vt=null;if(f!==null)Vt=f.getViewport(Ot);else{let Pe=m.getViewSubImage(p,Ot);Vt=Pe.viewport,_t===0&&(e.setRenderTargetTextures(U,Pe.colorTexture,p.ignoreDepthValues?void 0:Pe.depthStencilTexture),e.setRenderTarget(U))}let be=C[_t];be===void 0&&(be=new Oi,be.layers.enable(_t),be.viewport=new Un,C[_t]=be),be.matrix.fromArray(Ot.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ot.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),_t===0&&(w.matrix.copy(be.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Re===!0&&w.cameras.push(be)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){let _t=m.getDepthInformation(vt[0]);_t&&_t.isValid&&_t.texture&&S.init(e,_t,s.renderState)}}for(let vt=0;vt<R.length;vt++){let Re=E[vt],ct=R[vt];Re!==null&&ct!==void 0&&ct.update(Re,ke,u||a)}ut&&ut(ve,ke),ke.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ke}),y=null}let wn=new ag;wn.setAnimationLoop(Yt),this.setAnimationLoop=function(ve){ut=ve},this.dispose=function(){}}},wa=new gs,OM=new $n;function zM(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,kd(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,U,R,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),m(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&f(x,g,E)):g.isMeshMatcapMaterial?(r(x,g),y(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),S(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,U,R):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Pi&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Pi&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let U=e.get(g),R=U.envMap,E=U.envMapRotation;R&&(x.envMap.value=R,wa.copy(E),wa.x*=-1,wa.y*=-1,wa.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(wa.y*=-1,wa.z*=-1),x.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(wa)),x.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,U,R){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*U,x.scale.value=R*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function m(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,U){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pi&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=U.texture,x.transmissionSamplerSize.value.set(U.width,U.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,g){g.matcap&&(x.matcap.value=g.matcap)}function S(x,g){let U=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(U.matrixWorld),x.nearDistance.value=U.shadow.camera.near,x.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(U,R){let E=R.program;n.uniformBlockBinding(U,E)}function u(U,R){let E=s[U.id];E===void 0&&(y(U),E=h(U),s[U.id]=E,U.addEventListener("dispose",x));let G=R.program;n.updateUBOMapping(U,G);let O=e.render.frame;r[U.id]!==O&&(p(U),r[U.id]=O)}function h(U){let R=m();U.__bindingPointIndex=R;let E=i.createBuffer(),G=U.__size,O=U.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,G,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,E),E}function m(){for(let U=0;U<o;U++)if(a.indexOf(U)===-1)return a.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(U){let R=s[U.id],E=U.uniforms,G=U.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let O=0,H=E.length;O<H;O++){let K=Array.isArray(E[O])?E[O]:[E[O]];for(let C=0,w=K.length;C<w;C++){let P=K[C];if(f(P,O,C,G)===!0){let ge=P.__offset,re=Array.isArray(P.value)?P.value:[P.value],oe=0;for(let _e=0;_e<re.length;_e++){let Y=re[_e],Fe=S(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,ge+oe,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,oe),oe+=Fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ge,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(U,R,E,G){let O=U.value,H=R+"_"+E;if(G[H]===void 0)return typeof O=="number"||typeof O=="boolean"?G[H]=O:G[H]=O.clone(),!0;{let K=G[H];if(typeof O=="number"||typeof O=="boolean"){if(K!==O)return G[H]=O,!0}else if(K.equals(O)===!1)return K.copy(O),!0}return!1}function y(U){let R=U.uniforms,E=0,G=16;for(let H=0,K=R.length;H<K;H++){let C=Array.isArray(R[H])?R[H]:[R[H]];for(let w=0,P=C.length;w<P;w++){let ge=C[w],re=Array.isArray(ge.value)?ge.value:[ge.value];for(let oe=0,_e=re.length;oe<_e;oe++){let Y=re[oe],Fe=S(Y),ie=E%G,We=ie%Fe.boundary,qe=ie+We;E+=We,qe!==0&&G-qe<Fe.storage&&(E+=G-qe),ge.__data=new Float32Array(Fe.storage/Float32Array.BYTES_PER_ELEMENT),ge.__offset=E,E+=Fe.storage}}}let O=E%G;return O>0&&(E+=G-O),U.__size=E,U.__cache={},this}function S(U){let R={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(R.boundary=4,R.storage=4):U.isVector2?(R.boundary=8,R.storage=8):U.isVector3||U.isColor?(R.boundary=16,R.storage=12):U.isVector4?(R.boundary=16,R.storage=16):U.isMatrix3?(R.boundary=48,R.storage=48):U.isMatrix4?(R.boundary=64,R.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),R}function x(U){let R=U.target;R.removeEventListener("dispose",x);let E=a.indexOf(R.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let U in s)i.deleteBuffer(s[U]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var Ch=class{constructor(e={}){let{canvas:t=R0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let y=new Uint32Array(4),S=new Int32Array(4),x=null,g=null,U=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ri,this.toneMapping=cr,this.toneMappingExposure=1;let E=this,G=!1,O=0,H=0,K=null,C=-1,w=null,P=new Un,ge=new Un,re=null,oe=new Kt(0),_e=0,Y=t.width,Fe=t.height,ie=1,We=null,qe=null,ut=new Un(0,0,Y,Fe),Yt=new Un(0,0,Y,Fe),wn=!1,ve=new xl,ke=!1,vt=!1,Re=new $n,ct=new $n,_t=new W,Ot=new Un,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Pe(){return K===null?ie:1}let I=n;function Mt(b,q){return t.getContext(b,q)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),I===null){let q="webgl2";if(I=Mt(q,b),I===null)throw Mt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ae,Xe,ze,zt,tt,A,M,$,de,we,me,pt,He,lt,rn,Ee,Ke,Ze,Dt,at,gn,Qt,Fn,k;function $e(){Ae=new i1(I),Ae.init(),Qt=new UM(I,Ae),Xe=new Jy(I,Ae,e,Qt),ze=new LM(I,Ae),Xe.reverseDepthBuffer&&p&&ze.buffers.depth.setReversed(!0),zt=new a1(I),tt=new _M,A=new DM(I,Ae,ze,tt,Xe,Qt,zt),M=new jy(E),$=new n1(E),de=new dx(I),Fn=new Ky(I,de),we=new s1(I,de,zt,Fn),me=new l1(I,we,de,zt),Dt=new o1(I,Xe,A),Ee=new Qy(tt),pt=new xM(E,M,$,Ae,Xe,Fn,Ee),He=new zM(E,tt),lt=new MM,rn=new AM(Ae),Ze=new Yy(E,M,$,ze,me,f,l),Ke=new PM(E,me,Xe),k=new kM(I,zt,Xe,ze),at=new $y(I,Ae,zt),gn=new r1(I,Ae,zt),zt.programs=pt.programs,E.capabilities=Xe,E.extensions=Ae,E.properties=tt,E.renderLists=lt,E.shadowMap=Ke,E.state=ze,E.info=zt}$e();let ce=new sp(E,I);this.xr=ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=Ae.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ae.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(b){b!==void 0&&(ie=b,this.setSize(Y,Fe,!1))},this.getSize=function(b){return b.set(Y,Fe)},this.setSize=function(b,q,te=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,Fe=q,t.width=Math.floor(b*ie),t.height=Math.floor(q*ie),te===!0&&(t.style.width=b+"px",t.style.height=q+"px"),this.setViewport(0,0,b,q)},this.getDrawingBufferSize=function(b){return b.set(Y*ie,Fe*ie).floor()},this.setDrawingBufferSize=function(b,q,te){Y=b,Fe=q,ie=te,t.width=Math.floor(b*te),t.height=Math.floor(q*te),this.setViewport(0,0,b,q)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(ut)},this.setViewport=function(b,q,te,ee){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,q,te,ee),ze.viewport(P.copy(ut).multiplyScalar(ie).round())},this.getScissor=function(b){return b.copy(Yt)},this.setScissor=function(b,q,te,ee){b.isVector4?Yt.set(b.x,b.y,b.z,b.w):Yt.set(b,q,te,ee),ze.scissor(ge.copy(Yt).multiplyScalar(ie).round())},this.getScissorTest=function(){return wn},this.setScissorTest=function(b){ze.setScissorTest(wn=b)},this.setOpaqueSort=function(b){We=b},this.setTransparentSort=function(b){qe=b},this.getClearColor=function(b){return b.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(b=!0,q=!0,te=!0){let ee=0;if(b){let X=!1;if(K!==null){let Ne=K.texture.format;X=Ne===Ju||Ne===$u||Ne===Ku}if(X){let Ne=K.texture.type,et=Ne===Vs||Ne===Vr||Ne===yo||Ne===ya||Ne===Zu||Ne===Yu,nt=Ze.getClearColor(),ht=Ze.getClearAlpha(),wt=nt.r,It=nt.g,mt=nt.b;et?(y[0]=wt,y[1]=It,y[2]=mt,y[3]=ht,I.clearBufferuiv(I.COLOR,0,y)):(S[0]=wt,S[1]=It,S[2]=mt,S[3]=ht,I.clearBufferiv(I.COLOR,0,S))}else ee|=I.COLOR_BUFFER_BIT}q&&(ee|=I.DEPTH_BUFFER_BIT),te&&(ee|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),Ze.dispose(),lt.dispose(),rn.dispose(),tt.dispose(),M.dispose(),$.dispose(),me.dispose(),Fn.dispose(),k.dispose(),pt.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ro),ce.removeEventListener("sessionend",ql),Zn.stop()};function xe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Je(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let b=zt.autoReset,q=Ke.enabled,te=Ke.autoUpdate,ee=Ke.needsUpdate,X=Ke.type;$e(),zt.autoReset=b,Ke.enabled=q,Ke.autoUpdate=te,Ke.needsUpdate=ee,Ke.type=X}function Qe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xt(b){let q=b.target;q.removeEventListener("dispose",Xt),On(q)}function On(b){oi(b),tt.remove(b)}function oi(b){let q=tt.get(b).programs;q!==void 0&&(q.forEach(function(te){pt.releaseProgram(te)}),b.isShaderMaterial&&pt.releaseShaderCache(b))}this.renderBufferDirect=function(b,q,te,ee,X,Ne){q===null&&(q=Vt);let et=X.isMesh&&X.matrixWorld.determinant()<0,nt=ys(b,q,te,ee,X);ze.setMaterial(ee,et);let ht=te.index,wt=1;if(ee.wireframe===!0){if(ht=we.getWireframeAttribute(te),ht===void 0)return;wt=2}let It=te.drawRange,mt=te.attributes.position,nn=It.start*wt,Tn=(It.start+It.count)*wt;Ne!==null&&(nn=Math.max(nn,Ne.start*wt),Tn=Math.min(Tn,(Ne.start+Ne.count)*wt)),ht!==null?(nn=Math.max(nn,0),Tn=Math.min(Tn,ht.count)):mt!=null&&(nn=Math.max(nn,0),Tn=Math.min(Tn,mt.count));let si=Tn-nn;if(si<0||si===1/0)return;Fn.setup(X,ee,nt,te,ht);let Yn,hn=at;if(ht!==null&&(Yn=de.get(ht),hn=gn,hn.setIndex(Yn)),X.isMesh)ee.wireframe===!0?(ze.setLineWidth(ee.wireframeLinewidth*Pe()),hn.setMode(I.LINES)):hn.setMode(I.TRIANGLES);else if(X.isLine){let Et=ee.linewidth;Et===void 0&&(Et=1),ze.setLineWidth(Et*Pe()),X.isLineSegments?hn.setMode(I.LINES):X.isLineLoop?hn.setMode(I.LINE_LOOP):hn.setMode(I.LINE_STRIP)}else X.isPoints?hn.setMode(I.POINTS):X.isSprite&&hn.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)hn.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))hn.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Et=X._multiDrawStarts,In=X._multiDrawCounts,fn=X._multiDrawCount,ns=ht?de.get(ht).bytesPerElement:1,qs=tt.get(ee).currentProgram.getUniforms();for(let Si=0;Si<fn;Si++)qs.setValue(I,"_gl_DrawID",Si),hn.render(Et[Si]/ns,In[Si])}else if(X.isInstancedMesh)hn.renderInstances(nn,si,X.count);else if(te.isInstancedBufferGeometry){let Et=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,In=Math.min(te.instanceCount,Et);hn.renderInstances(nn,si,In)}else hn.render(nn,si)};function En(b,q,te){b.transparent===!0&&b.side===yi&&b.forceSinglePass===!1?(b.side=Pi,b.needsUpdate=!0,Nn(b,q,te),b.side=Rs,b.needsUpdate=!0,Nn(b,q,te),b.side=yi):Nn(b,q,te)}this.compile=function(b,q,te=null){te===null&&(te=b),g=rn.get(te),g.init(q),R.push(g),te.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),b!==te&&b.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let ee=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ne=X.material;if(Ne)if(Array.isArray(Ne))for(let et=0;et<Ne.length;et++){let nt=Ne[et];En(nt,te,X),ee.add(nt)}else En(Ne,te,X),ee.add(Ne)}),R.pop(),g=null,ee},this.compileAsync=function(b,q,te=null){let ee=this.compile(b,q,te);return new Promise(X=>{function Ne(){if(ee.forEach(function(et){tt.get(et).currentProgram.isReady()&&ee.delete(et)}),ee.size===0){X(b);return}setTimeout(Ne,10)}Ae.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Vi=null;function es(b){Vi&&Vi(b)}function Ro(){Zn.stop()}function ql(){Zn.start()}let Zn=new ag;Zn.setAnimationLoop(es),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(b){Vi=b,ce.setAnimationLoop(b),b===null?Zn.stop():Zn.start()},ce.addEventListener("sessionstart",Ro),ce.addEventListener("sessionend",ql),this.render=function(b,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(q),q=ce.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,q,K),g=rn.get(b,R.length),g.init(q),R.push(g),ct.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ve.setFromProjectionMatrix(ct),vt=this.localClippingEnabled,ke=Ee.init(this.clippingPlanes,vt),x=lt.get(b,U.length),x.init(),U.push(x),ce.enabled===!0&&ce.isPresenting===!0){let Ne=E.xr.getDepthSensingMesh();Ne!==null&&Aa(Ne,q,-1/0,E.sortObjects)}Aa(b,q,0,E.sortObjects),x.finish(),E.sortObjects===!0&&x.sort(We,qe),be=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,be&&Ze.addToRenderList(x,b),this.info.render.frame++,ke===!0&&Ee.beginShadows();let te=g.state.shadowsArray;Ke.render(te,b,q),ke===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=x.opaque,X=x.transmissive;if(g.setupLights(),q.isArrayCamera){let Ne=q.cameras;if(X.length>0)for(let et=0,nt=Ne.length;et<nt;et++){let ht=Ne[et];Zl(ee,X,b,ht)}be&&Ze.render(b);for(let et=0,nt=Ne.length;et<nt;et++){let ht=Ne[et];Xl(x,b,ht,ht.viewport)}}else X.length>0&&Zl(ee,X,b,q),be&&Ze.render(b),Xl(x,b,q);K!==null&&(A.updateMultisampleRenderTarget(K),A.updateRenderTargetMipmap(K)),b.isScene===!0&&b.onAfterRender(E,b,q),Fn.resetDefaultState(),C=-1,w=null,R.pop(),R.length>0?(g=R[R.length-1],ke===!0&&Ee.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,U.pop(),U.length>0?x=U[U.length-1]:x=null};function Aa(b,q,te,ee){if(b.visible===!1)return;if(b.layers.test(q.layers)){if(b.isGroup)te=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(q);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ve.intersectsSprite(b)){ee&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ct);let et=me.update(b),nt=b.material;nt.visible&&x.push(b,et,nt,te,Ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ve.intersectsObject(b))){let et=me.update(b),nt=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),Ot.copy(et.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(ct)),Array.isArray(nt)){let ht=et.groups;for(let wt=0,It=ht.length;wt<It;wt++){let mt=ht[wt],nn=nt[mt.materialIndex];nn&&nn.visible&&x.push(b,et,nn,te,Ot.z,mt)}}else nt.visible&&x.push(b,et,nt,te,Ot.z,null)}}let Ne=b.children;for(let et=0,nt=Ne.length;et<nt;et++)Aa(Ne[et],q,te,ee)}function Xl(b,q,te,ee){let X=b.opaque,Ne=b.transmissive,et=b.transparent;g.setupLightsView(te),ke===!0&&Ee.setGlobalState(E.clippingPlanes,te),ee&&ze.viewport(P.copy(ee)),X.length>0&&ts(X,q,te),Ne.length>0&&ts(Ne,q,te),et.length>0&&ts(et,q,te),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Zl(b,q,te,ee){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ee.id]===void 0&&(g.state.transmissionRenderTarget[ee.id]=new hi(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?ki:Vs,minFilter:Hr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mn.workingColorSpace}));let Ne=g.state.transmissionRenderTarget[ee.id],et=ee.viewport||P;Ne.setSize(et.z,et.w);let nt=E.getRenderTarget();E.setRenderTarget(Ne),E.getClearColor(oe),_e=E.getClearAlpha(),_e<1&&E.setClearColor(16777215,.5),E.clear(),be&&Ze.render(te);let ht=E.toneMapping;E.toneMapping=cr;let wt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),g.setupLightsView(ee),ke===!0&&Ee.setGlobalState(E.clippingPlanes,ee),ts(b,te,ee),A.updateMultisampleRenderTarget(Ne),A.updateRenderTargetMipmap(Ne),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let mt=0,nn=q.length;mt<nn;mt++){let Tn=q[mt],si=Tn.object,Yn=Tn.geometry,hn=Tn.material,Et=Tn.group;if(hn.side===yi&&si.layers.test(ee.layers)){let In=hn.side;hn.side=Pi,hn.needsUpdate=!0,Ws(si,te,ee,Yn,hn,Et),hn.side=In,hn.needsUpdate=!0,It=!0}}It===!0&&(A.updateMultisampleRenderTarget(Ne),A.updateRenderTargetMipmap(Ne))}E.setRenderTarget(nt),E.setClearColor(oe,_e),wt!==void 0&&(ee.viewport=wt),E.toneMapping=ht}function ts(b,q,te){let ee=q.isScene===!0?q.overrideMaterial:null;for(let X=0,Ne=b.length;X<Ne;X++){let et=b[X],nt=et.object,ht=et.geometry,wt=ee===null?et.material:ee,It=et.group;nt.layers.test(te.layers)&&Ws(nt,q,te,ht,wt,It)}}function Ws(b,q,te,ee,X,Ne){b.onBeforeRender(E,q,te,ee,X,Ne),b.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(E,q,te,ee,b,Ne),X.transparent===!0&&X.side===yi&&X.forceSinglePass===!1?(X.side=Pi,X.needsUpdate=!0,E.renderBufferDirect(te,q,ee,X,b,Ne),X.side=Rs,X.needsUpdate=!0,E.renderBufferDirect(te,q,ee,X,b,Ne),X.side=yi):E.renderBufferDirect(te,q,ee,X,b,Ne),b.onAfterRender(E,q,te,ee,X,Ne)}function Nn(b,q,te){q.isScene!==!0&&(q=Vt);let ee=tt.get(b),X=g.state.lights,Ne=g.state.shadowsArray,et=X.state.version,nt=pt.getParameters(b,X.state,Ne,q,te),ht=pt.getProgramCacheKey(nt),wt=ee.programs;ee.environment=b.isMeshStandardMaterial?q.environment:null,ee.fog=q.fog,ee.envMap=(b.isMeshStandardMaterial?$:M).get(b.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&b.envMap===null?q.environmentRotation:b.envMapRotation,wt===void 0&&(b.addEventListener("dispose",Xt),wt=new Map,ee.programs=wt);let It=wt.get(ht);if(It!==void 0){if(ee.currentProgram===It&&ee.lightsStateVersion===et)return ot(b,nt),It}else nt.uniforms=pt.getUniforms(b),b.onBeforeCompile(nt,E),It=pt.acquireProgram(nt,ht),wt.set(ht,It),ee.uniforms=nt.uniforms;let mt=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(mt.clippingPlanes=Ee.uniform),ot(b,nt),ee.needsLights=Ii(b),ee.lightsStateVersion=et,ee.needsLights&&(mt.ambientLightColor.value=X.state.ambient,mt.lightProbe.value=X.state.probe,mt.directionalLights.value=X.state.directional,mt.directionalLightShadows.value=X.state.directionalShadow,mt.spotLights.value=X.state.spot,mt.spotLightShadows.value=X.state.spotShadow,mt.rectAreaLights.value=X.state.rectArea,mt.ltc_1.value=X.state.rectAreaLTC1,mt.ltc_2.value=X.state.rectAreaLTC2,mt.pointLights.value=X.state.point,mt.pointLightShadows.value=X.state.pointShadow,mt.hemisphereLights.value=X.state.hemi,mt.directionalShadowMap.value=X.state.directionalShadowMap,mt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,mt.spotShadowMap.value=X.state.spotShadowMap,mt.spotLightMatrix.value=X.state.spotLightMatrix,mt.spotLightMap.value=X.state.spotLightMap,mt.pointShadowMap.value=X.state.pointShadowMap,mt.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=It,ee.uniformsList=null,It}function kt(b){if(b.uniformsList===null){let q=b.currentProgram.getUniforms();b.uniformsList=wo.seqWithValue(q.seq,b.uniforms)}return b.uniformsList}function ot(b,q){let te=tt.get(b);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function ys(b,q,te,ee,X){q.isScene!==!0&&(q=Vt),A.resetTextureUnits();let Ne=q.fog,et=ee.isMeshStandardMaterial?q.environment:null,nt=K===null?E.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:fa,ht=(ee.isMeshStandardMaterial?$:M).get(ee.envMap||et),wt=ee.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,It=!!te.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),mt=!!te.morphAttributes.position,nn=!!te.morphAttributes.normal,Tn=!!te.morphAttributes.color,si=cr;ee.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(si=E.toneMapping);let Yn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,hn=Yn!==void 0?Yn.length:0,Et=tt.get(ee),In=g.state.lights;if(ke===!0&&(vt===!0||b!==w)){let di=b===w&&ee.id===C;Ee.setState(ee,b,di)}let fn=!1;ee.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==In.state.version||Et.outputColorSpace!==nt||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==ht||ee.fog===!0&&Et.fog!==Ne||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Ee.numPlanes||Et.numIntersection!==Ee.numIntersection)||Et.vertexAlphas!==wt||Et.vertexTangents!==It||Et.morphTargets!==mt||Et.morphNormals!==nn||Et.morphColors!==Tn||Et.toneMapping!==si||Et.morphTargetsCount!==hn)&&(fn=!0):(fn=!0,Et.__version=ee.version);let ns=Et.currentProgram;fn===!0&&(ns=Nn(ee,q,X));let qs=!1,Si=!1,Kn=!1,Ie=ns.getUniforms(),Wn=Et.uniforms;if(ze.useProgram(ns.program)&&(qs=!0,Si=!0,Kn=!0),ee.id!==C&&(C=ee.id,Si=!0),qs||w!==b){ze.buffers.depth.getReversed()?(Re.copy(b.projectionMatrix),P0(Re),I0(Re),Ie.setValue(I,"projectionMatrix",Re)):Ie.setValue(I,"projectionMatrix",b.projectionMatrix),Ie.setValue(I,"viewMatrix",b.matrixWorldInverse);let pi=Ie.map.cameraPosition;pi!==void 0&&pi.setValue(I,_t.setFromMatrixPosition(b.matrixWorld)),Xe.logarithmicDepthBuffer&&Ie.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ie.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,Si=!0,Kn=!0)}if(X.isSkinnedMesh){Ie.setOptional(I,X,"bindMatrix"),Ie.setOptional(I,X,"bindMatrixInverse");let di=X.skeleton;di&&(di.boneTexture===null&&di.computeBoneTexture(),Ie.setValue(I,"boneTexture",di.boneTexture,A))}X.isBatchedMesh&&(Ie.setOptional(I,X,"batchingTexture"),Ie.setValue(I,"batchingTexture",X._matricesTexture,A),Ie.setOptional(I,X,"batchingIdTexture"),Ie.setValue(I,"batchingIdTexture",X._indirectTexture,A),Ie.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&Ie.setValue(I,"batchingColorTexture",X._colorsTexture,A));let Gi=te.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&Dt.update(X,te,ns),(Si||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,Ie.setValue(I,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Wn.envMap.value=ht,Wn.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&q.environment!==null&&(Wn.envMapIntensity.value=q.environmentIntensity),Si&&(Ie.setValue(I,"toneMappingExposure",E.toneMappingExposure),Et.needsLights&&ii(Wn,Kn),Ne&&ee.fog===!0&&He.refreshFogUniforms(Wn,Ne),He.refreshMaterialUniforms(Wn,ee,ie,Fe,g.state.transmissionRenderTarget[b.id]),wo.upload(I,kt(Et),Wn,A)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(wo.upload(I,kt(Et),Wn,A),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ie.setValue(I,"center",X.center),Ie.setValue(I,"modelViewMatrix",X.modelViewMatrix),Ie.setValue(I,"normalMatrix",X.normalMatrix),Ie.setValue(I,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let di=ee.uniformsGroups;for(let pi=0,Ca=di.length;pi<Ca;pi++){let Ms=di[pi];k.update(Ms,ns),k.bind(Ms,ns)}}return ns}function ii(b,q){b.ambientLightColor.needsUpdate=q,b.lightProbe.needsUpdate=q,b.directionalLights.needsUpdate=q,b.directionalLightShadows.needsUpdate=q,b.pointLights.needsUpdate=q,b.pointLightShadows.needsUpdate=q,b.spotLights.needsUpdate=q,b.spotLightShadows.needsUpdate=q,b.rectAreaLights.needsUpdate=q,b.hemisphereLights.needsUpdate=q}function Ii(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(b,q,te){tt.get(b.texture).__webglTexture=q,tt.get(b.depthTexture).__webglTexture=te;let ee=tt.get(b);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=te===void 0,ee.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,q){let te=tt.get(b);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(b,q=0,te=0){K=b,O=q,H=te;let ee=!0,X=null,Ne=!1,et=!1;if(b){let ht=tt.get(b);if(ht.__useDefaultFramebuffer!==void 0)ze.bindFramebuffer(I.FRAMEBUFFER,null),ee=!1;else if(ht.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(ht.__hasExternalTextures)A.rebindTextures(b,tt.get(b.texture).__webglTexture,tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let mt=b.depthTexture;if(ht.__boundDepthTexture!==mt){if(mt!==null&&tt.has(mt)&&(b.width!==mt.image.width||b.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}let wt=b.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(et=!0);let It=tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(It[q])?X=It[q][te]:X=It[q],Ne=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?X=tt.get(b).__webglMultisampledFramebuffer:Array.isArray(It)?X=It[te]:X=It,P.copy(b.viewport),ge.copy(b.scissor),re=b.scissorTest}else P.copy(ut).multiplyScalar(ie).floor(),ge.copy(Yt).multiplyScalar(ie).floor(),re=wn;if(ze.bindFramebuffer(I.FRAMEBUFFER,X)&&ee&&ze.drawBuffers(b,X),ze.viewport(P),ze.scissor(ge),ze.setScissorTest(re),Ne){let ht=tt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,ht.__webglTexture,te)}else if(et){let ht=tt.get(b.texture),wt=q||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ht.__webglTexture,te||0,wt)}C=-1},this.readRenderTargetPixels=function(b,q,te,ee,X,Ne,et){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&et!==void 0&&(nt=nt[et]),nt){ze.bindFramebuffer(I.FRAMEBUFFER,nt);try{let ht=b.texture,wt=ht.format,It=ht.type;if(!Xe.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=b.width-ee&&te>=0&&te<=b.height-X&&I.readPixels(q,te,ee,X,Qt.convert(wt),Qt.convert(It),Ne)}finally{let ht=K!==null?tt.get(K).__webglFramebuffer:null;ze.bindFramebuffer(I.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(b,q,te,ee,X,Ne,et){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&et!==void 0&&(nt=nt[et]),nt){let ht=b.texture,wt=ht.format,It=ht.type;if(!Xe.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=b.width-ee&&te>=0&&te<=b.height-X){ze.bindFramebuffer(I.FRAMEBUFFER,nt);let mt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,mt),I.bufferData(I.PIXEL_PACK_BUFFER,Ne.byteLength,I.STREAM_READ),I.readPixels(q,te,ee,X,Qt.convert(wt),Qt.convert(It),0);let nn=K!==null?tt.get(K).__webglFramebuffer:null;ze.bindFramebuffer(I.FRAMEBUFFER,nn);let Tn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await C0(I,Tn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,mt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ne),I.deleteBuffer(mt),I.deleteSync(Tn),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,q=null,te=0){b.isTexture!==!0&&(Ma("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,b=arguments[1]);let ee=Math.pow(2,-te),X=Math.floor(b.image.width*ee),Ne=Math.floor(b.image.height*ee),et=q!==null?q.x:0,nt=q!==null?q.y:0;A.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,te,0,0,et,nt,X,Ne),ze.unbindTexture()};let Wr=I.createFramebuffer(),Ra=I.createFramebuffer();this.copyTextureToTexture=function(b,q,te=null,ee=null,X=0,Ne=null){b.isTexture!==!0&&(Ma("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,b=arguments[1],q=arguments[2],Ne=arguments[3]||0,te=null),Ne===null&&(X!==0?(Ma("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ne=X,X=0):Ne=0);let et,nt,ht,wt,It,mt,nn,Tn,si,Yn=b.isCompressedTexture?b.mipmaps[Ne]:b.image;if(te!==null)et=te.max.x-te.min.x,nt=te.max.y-te.min.y,ht=te.isBox3?te.max.z-te.min.z:1,wt=te.min.x,It=te.min.y,mt=te.isBox3?te.min.z:0;else{let Gi=Math.pow(2,-X);et=Math.floor(Yn.width*Gi),nt=Math.floor(Yn.height*Gi),b.isDataArrayTexture?ht=Yn.depth:b.isData3DTexture?ht=Math.floor(Yn.depth*Gi):ht=1,wt=0,It=0,mt=0}ee!==null?(nn=ee.x,Tn=ee.y,si=ee.z):(nn=0,Tn=0,si=0);let hn=Qt.convert(q.format),Et=Qt.convert(q.type),In;q.isData3DTexture?(A.setTexture3D(q,0),In=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(A.setTexture2DArray(q,0),In=I.TEXTURE_2D_ARRAY):(A.setTexture2D(q,0),In=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let fn=I.getParameter(I.UNPACK_ROW_LENGTH),ns=I.getParameter(I.UNPACK_IMAGE_HEIGHT),qs=I.getParameter(I.UNPACK_SKIP_PIXELS),Si=I.getParameter(I.UNPACK_SKIP_ROWS),Kn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Yn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Yn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,wt),I.pixelStorei(I.UNPACK_SKIP_ROWS,It),I.pixelStorei(I.UNPACK_SKIP_IMAGES,mt);let Ie=b.isDataArrayTexture||b.isData3DTexture,Wn=q.isDataArrayTexture||q.isData3DTexture;if(b.isDepthTexture){let Gi=tt.get(b),di=tt.get(q),pi=tt.get(Gi.__renderTarget),Ca=tt.get(di.__renderTarget);ze.bindFramebuffer(I.READ_FRAMEBUFFER,pi.__webglFramebuffer),ze.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ca.__webglFramebuffer);for(let Ms=0;Ms<ht;Ms++)Ie&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tt.get(b).__webglTexture,X,mt+Ms),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tt.get(q).__webglTexture,Ne,si+Ms)),I.blitFramebuffer(wt,It,et,nt,nn,Tn,et,nt,I.DEPTH_BUFFER_BIT,I.NEAREST);ze.bindFramebuffer(I.READ_FRAMEBUFFER,null),ze.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||tt.has(b)){let Gi=tt.get(b),di=tt.get(q);ze.bindFramebuffer(I.READ_FRAMEBUFFER,Wr),ze.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ra);for(let pi=0;pi<ht;pi++)Ie?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gi.__webglTexture,X,mt+pi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Gi.__webglTexture,X),Wn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,di.__webglTexture,Ne,si+pi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,di.__webglTexture,Ne),X!==0?I.blitFramebuffer(wt,It,et,nt,nn,Tn,et,nt,I.COLOR_BUFFER_BIT,I.NEAREST):Wn?I.copyTexSubImage3D(In,Ne,nn,Tn,si+pi,wt,It,et,nt):I.copyTexSubImage2D(In,Ne,nn,Tn,wt,It,et,nt);ze.bindFramebuffer(I.READ_FRAMEBUFFER,null),ze.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Wn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(In,Ne,nn,Tn,si,et,nt,ht,hn,Et,Yn.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(In,Ne,nn,Tn,si,et,nt,ht,hn,Yn.data):I.texSubImage3D(In,Ne,nn,Tn,si,et,nt,ht,hn,Et,Yn):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ne,nn,Tn,et,nt,hn,Et,Yn.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ne,nn,Tn,Yn.width,Yn.height,hn,Yn.data):I.texSubImage2D(I.TEXTURE_2D,Ne,nn,Tn,et,nt,hn,Et,Yn);I.pixelStorei(I.UNPACK_ROW_LENGTH,fn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ns),I.pixelStorei(I.UNPACK_SKIP_PIXELS,qs),I.pixelStorei(I.UNPACK_SKIP_ROWS,Si),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Kn),Ne===0&&q.generateMipmaps&&I.generateMipmap(In),ze.unbindTexture()},this.copyTextureToTexture3D=function(b,q,te=null,ee=null,X=0){return b.isTexture!==!0&&(Ma("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ee=arguments[1]||null,b=arguments[2],q=arguments[3],X=arguments[4]||0),Ma('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,q,te,ee,X)},this.initRenderTarget=function(b){tt.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),ze.unbindTexture()},this.resetState=function(){O=0,H=0,K=null,ze.reset(),Fn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mn._getUnpackColorSpace()}};var Ih={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var cs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},VM=new xo(-1,1,1,-1,0,1),ap=class extends Gn{constructor(){super(),this.setAttribute("position",new Xn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xn([0,2,0,0,2,0],2))}},GM=new ap,Gr=class{constructor(e){this._mesh=new Rn(GM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,VM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var To=class extends cs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hr.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Gr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Wl=class extends cs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Lh=class extends cs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Dh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Oe);this._width=n.width,this._height=n.height,t=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ki}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new To(Ih),this.copyPass.material.blending=Cs,this.clock=new va}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wl!==void 0&&(a instanceof Wl?n=!0:a instanceof Lh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Uh=class extends cs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Kt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var hg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ao=class i extends cs{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new Kt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hi(r,a,{type:ki}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let p=new hi(r,a,{type:ki});p.texture.name="UnrealBloomPass.h"+m,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new hi(r,a,{type:ki});f.texture.name="UnrealBloomPass.v"+m,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=hg;this.highPassUniforms=hr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new Oe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ih;this.copyUniforms=hr.clone(h.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:kr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Kt,this.oldClearAlpha=1,this.basic=new pa,this.fsQuad=new Gr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ao.BlurDirectionX=new Oe(1,0);Ao.BlurDirectionY=new Oe(0,1);var fg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Fh=class extends cs{constructor(){super();let e=fg;this.uniforms=hr.clone(e.uniforms),this.material=new Il({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Gr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Mn.getTransfer(this._outputColorSpace)===Pn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ou?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ku?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_o&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=W,h=(c,d,v)=>new u(c,d,v),m=Math.PI*2,p=(c,d,v)=>Math.min(v,Math.max(d,c)),f=(c,d,v)=>{let _=p((v-c)/(d-c),0,1);return _*_*(3-2*_)},y=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),S=()=>{let c=0;for(let d=0;d<4;d++)c+=y();return(c-2)*.87},x=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Kt().setRGB(c[0],c[1],c[2],Ri));function g(c,d){c=p(c,0,1)*6;let v=Math.min(5,Math.floor(c));return(d||new Kt).copy(x[v]).lerp(x[v+1],c-v)}let U=new Kt(1,.97,.92),R=c=>1.47+.15*c,E=1.05,G={x:0,z:.34};function O(c){let d=[];for(let v=0;v<3;v++){let _=c+v*m/3;d.push([G.x+E*Math.cos(_),G.z+E*Math.sin(_)])}return d}function H(c,d,v,_,T,B){let V=-(c*v+d*_),F=T/B,J=1-F*F*(1-V*V);if(J<0)return null;let j=F*V-Math.sqrt(J);return[F*c+j*v,F*d+j*_]}function K(c,d){let v=O(c),_=-50,T=0,B=1,V=0,F=!1,J=[];for(let j=0;j<6;j++){let ne=null;for(let pe=0;pe<3;pe++){let fe=v[pe],ye=v[(pe+1)%3],Be=ye[0]-fe[0],st=ye[1]-fe[1],bt=B*st-V*Be;if(Math.abs(bt)<1e-9)continue;let rt=((fe[0]-_)*st-(fe[1]-T)*Be)/bt,$t=((fe[0]-_)*V-(fe[1]-T)*B)/bt;if(rt>1e-6&&$t>=0&&$t<=1&&(!ne||rt<ne.t)){let it=st,Ht=-Be,Tt=Math.hypot(it,Ht);it/=Tt,Ht/=Tt;let _n=(fe[0]+ye[0])/2-G.x,on=(fe[1]+ye[1])/2-G.z;it*_n+Ht*on<0&&(it=-it,Ht=-Ht),ne={t:rt,nx:it,nz:Ht,s:$t,k:pe}}}if(!ne)return null;if(_+=B*ne.t,T+=V*ne.t,J.push([_,T,ne.s,ne.k]),F){let pe=H(B,V,-ne.nx,-ne.nz,d,1);if(pe)return{ein:J[0],aus:[_,T],d:pe};let fe=B*ne.nx+V*ne.nz;B-=2*fe*ne.nx,V-=2*fe*ne.nz}else{let pe=H(B,V,ne.nx,ne.nz,1,d);if(!pe)return null;B=pe[0],V=pe[1],F=!0}}return null}let C=0,w=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let d=K(c,R(.5));if(!d)continue;let v=Math.atan2(d.d[1],d.d[0]);v>.2&&v<w&&d.ein[2]>.3&&d.ein[2]<.7&&(w=v,C=c)}let P={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ge=c=>p((c-P.geburt[0])/(P.geburt[1]-P.geburt[0]),0,1),re=P.bruch,oe=P.ideen[1]+8e-4,_e={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},Y=7,Fe=l?.4:.25,ie=-22,We=[28,45],qe=60,ut=-18.5,Yt=-4.6,wn=-8.6,ve=3.6,ke=1.1,vt=c=>ve*(1-.93*f(wn,Yt,c)),Re=ie+.8,ct=ut-.75,_t=ct+.3,Ot=2.6,Vt=8,be=1.26,Pe=l?1.4:1.9,I=.55,Mt=_t+Ot+2.45,Ae=c=>Mt+c*be,Xe=8.6,ze=1,zt=.35,tt=1.5,A=9.4,M=1,$=A+(Y-1)*M,de=c=>Xe+(c-3)*ze,we=c=>tt*(c-3)*(c-3)/9,me=c=>2*tt*(c-3)/(9*ze),pt=c=>A+c*M,He=Math.ceil(qe/Fe)+1,lt=Math.ceil(($+2)/Fe)+1,rn=c=>c/(Y-1),Ee=[];for(let c=0;c<Y;c++)Ee.push(K(C,R(rn(c))));let Ke=Ee[0].ein[0],Ze=[{s:We[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:We[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ze.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let Dt=new Float32Array(Y),at=l?$+1.05:$+.15;function gn(c,d,v){let _=Ze[c];return d!==_.leit?0:c===Ze.length-1?1-f(_.unten_s+.6,_.unten_s+3,v):1}let Qt=h(),Fn=h(),k=[0,0,0,0];function $e(c,d,v){let _=d.d[1]/d.d[0],T=d.aus[1],B=d.aus[0],V=de(c),F=pt(c),J=2*(B+(V-T)/_)-F,j=Math.max(F-J,.5),ne=p((v-J)/j,0,1);return v<=J?(k[0]=T+_*(v-B),k[1]=_):v>=F?(k[0]=V,k[1]=0):(k[0]=T+_*(J-B)+_*(v-J-j*ne*ne*ne*(1-.5*ne)),k[1]=_*(1-ne*ne*(3-2*ne))),k[2]=ne,k[3]=we(c)*f(J,F+1.5,v),k}function ce(c,d,v,_,T){let B=v[c],V=f(1.5,6,d),F=(B.aus[0]+B.d[0]*d)*(1-V)+d*V,J=$e(c,B,F),j=J[0],ne=J[1],pe=J[2],fe=J[3],ye=c===3?0:fe/we(c);_.set(j,-F,fe),T.set(1,ne,me(c)*ye+.42*Math.sin(Math.PI*pe)).normalize();let Be=c<Y-1?c+1:c-1;J=$e(Be,v[Be],F);let st=Math.max(.012,Math.hypot(J[0]-j,J[3]-fe)/Math.sqrt(1+ne*ne)*.52),bt=Math.min(st,zt)*(1+(c===Ze[0].leit?.78:.55)*Dt[c]*f(A-1.2,A-.2,d)),rt=1-f(.8,1.15,st/zt);for(let Ht=0;Ht<Ze.length;Ht++){let Tt=Ze[Ht],_n=Ht===Ze.length-1;if(d<Tt.oben_s-7||!_n&&d>Tt.unten_s+6.4)continue;let on=f(Tt.oben_s-7,Tt.oben_s-.8,d)*(_n?1:1-f(Tt.unten_s+.8,Tt.unten_s+6.4,d)),Ye=0,yn=0;for(let Te=0;Te<Y;Te++){let At=1+1.4*gn(Ht,Te,d);Ye+=At,Te<c&&(yn+=At)}let sn=1+1.4*gn(Ht,c,d);Qt.set(Xe+((yn+sn/2)/Ye-.5)*Tt.b,-d,-.06),_.lerp(Qt,on),Fn.set(1,0,0),T.lerp(Fn,on).normalize(),bt+=(sn/Ye*Tt.b/2*1.02-bt)*on,rt=Math.max(rt,on)}let $t=Ze[1].unten_s+.8,it=p((d-$t)/(qe-.15-$t),0,1);return it>0&&(_.x+=(Xe-_.x)*it,_.z*=1-it,bt=Math.max(.012,bt*(1-it)*(1+1.8*it))),[bt,rt]}let xe=new Float32Array(He*Y*4),Je=new Float32Array(He*Y*4),Qe=h(),Xt=h(),On=Ee;function oi(c,d){On=c;for(let v=0;v<Y;v++)for(let _=0;_<d;_++){let T=ce(v,_*Fe,c,Qe,Xt),B=(v*He+_)*4;xe[B]=Qe.x,xe[B+1]=Qe.y,xe[B+2]=Qe.z,xe[B+3]=T[0],Je[B]=Xt.x,Je[B+1]=Xt.y,Je[B+2]=Xt.z,Je[B+3]=T[1]}}oi(Ee,He);function En(c){let d=new po(c,He,Y,ji,xs);return d.minFilter=d.magFilter=zi,d.needsUpdate=!0,d}let Vi=En(xe),es=En(Je),Ro=!1;function ql(c,d){let[v,_]=Ze,T=1-Math.exp(-d*7),B=[f(at,at+.6,c)*(1-f(v.unten_s+2,v.unten_s+4,c)),f(v.unten_s+5.15,v.unten_s+5.75,c)*(1-f(_.unten_s+2,_.unten_s+4,c))],V=!1;[v.leit,_.leit].forEach((F,J)=>{let j=Dt[F]+(B[J]-Dt[F])*T;Math.abs(B[J]-j)<.002&&(j=B[J]),j!==Dt[F]&&(Dt[F]=j,V=!0)}),ot.uLeitA.value=Dt[v.leit],ot.uLeitB.value=Dt[_.leit],(V||!Ro)&&(Ro=!0,oi(On,He),Vi.needsUpdate=!0,es.needsUpdate=!0)}let Zn=new Ch({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Aa=window.devicePixelRatio||1,Xl=Math.min(Aa,l?1.5:2),Zl=Math.min(Aa,l?1:1.25),ts=(function(){let c=[Xl];[1.5,1.25,1].forEach(_=>{_<c[c.length-1]-.01&&_>=Zl-.01&&c.push(_)});let d=c.map(_=>({pr:_,schein:1,menge:1})),v=c[c.length-1];return d.push({pr:v,schein:.62,menge:1},{pr:v,schein:.62,menge:.55}),d})(),Ws=1;Zn.setPixelRatio(ts[0].pr),Zn.setClearColor(0,1);let Nn=new vl,kt=new Oi(45,1,.05,300),ot={uFront:{value:ie},uZeit:{value:0},uMaus:{value:new Oe(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:x},tC:{value:Vi},tB:{value:es},uWelle0:{value:new Un(0,0,0,-99)},uWelle1:{value:new Un(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Un(0,22,0,0)},uStrahlL:{value:new Un(0,0,0,0)},uRingL:{value:new Un(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},ys=(c,d)=>{let v={};return c.forEach(_=>{v[_]=ot[_]}),Object.assign(v,d||{})},ii={blending:kr,depthWrite:!1,depthTest:!1,transparent:!0},Ii=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Wr=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Ra=`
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
      return mix(scharf, unscharf, w); }`,q=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${He}.0; const float NB = ${Y}.0; const float DS = ${Fe.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ze[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ze[1].leit}.0))) * uLeitB) * smoothstep(${(A-1.2).toFixed(2)}, ${(A-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(A-1.2).toFixed(2)}, ${(A-.2).toFixed(2)}, s); }`;(function(){let c=Y*He*2,d=new Float32Array(c),v=new Float32Array(c),_=new Float32Array(c),T=[];for(let it=0,Ht=0;it<Y;it++)for(let Tt=0;Tt<He;Tt++)for(let _n=0;_n<2;_n++,Ht++)d[Ht]=Tt*Fe,v[Ht]=_n?1:-1,_[Ht]=it;for(let it=0;it<Y;it++)for(let Ht=0;Ht<He-1;Ht++){let Tt=(it*He+Ht)*2;T.push(Tt,Tt+1,Tt+2,Tt+1,Tt+3,Tt+2)}let B=new Gn;B.setAttribute("position",new Bt(new Float32Array(c*3),3)),B.setAttribute("aS",new Bt(d,1)),B.setAttribute("aU",new Bt(v,1)),B.setAttribute("aI",new Bt(_,1)),B.setIndex(T);let V=new Rn(B,new en(Object.assign({side:yi,uniforms:ys(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Ii+Wr+q+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Ii+`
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
          gl_FragColor = vec4(c, 1.0); }`},ii)));V.frustumCulled=!1,V.renderOrder=3,Nn.add(V),ot.bandHell=V.material.uniforms.uHell;let F=l?900:2600,J=F*2,j=new Float32Array(J),ne=new Float32Array(J),pe=new Float32Array(J),fe=new Float32Array(J),ye=new Float32Array(J),Be=new Float32Array(J);for(let it=0;it<F;it++){let Ht=Math.floor(y()*Y),Tt=y()*qe,_n=(y()*2-1)*.95,on=1.6+y()*3.4,Ye=y()*100;for(let yn=0;yn<2;yn++){let sn=it*2+yn;j[sn]=Ht,ne[sn]=Tt,pe[sn]=_n,fe[sn]=on,ye[sn]=Ye,Be[sn]=yn}}let st=new Gn;st.setAttribute("position",new Bt(new Float32Array(J*3),3)),[["aI",j],["aS0",ne],["aU",pe],["aV",fe],["aK",ye],["aEnde",Be]].forEach(it=>st.setAttribute(it[0],new Bt(it[1],1)));let bt=it=>new en(Object.assign({uniforms:ys(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Ii+Wr+q+Ra+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${qe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${it?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:it?b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},ii)),rt=new lr(st,bt(!1)),$t=new Br(st,bt(!0));rt.frustumCulled=$t.frustumCulled=!1,rt.renderOrder=$t.renderOrder=4,Nn.add(rt,$t),ot.flussGroesse=$t.material.uniforms.uGroesse})();let te=(function(){let c=l?240:420,d=c*2,v=new Float32Array(d),_=new Float32Array(d),T=[],B=_t-.3,V=Ke+.02;for(let ne=0;ne<c;ne++)for(let pe=0;pe<2;pe++)v[ne*2+pe]=B+(V-B)*ne/(c-1),_[ne*2+pe]=pe?1:-1;for(let ne=0;ne<c-1;ne++){let pe=ne*2;T.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let F=new Gn;F.setAttribute("position",new Bt(new Float32Array(d*3),3)),F.setAttribute("aS",new Bt(v,1)),F.setAttribute("aSeite",new Bt(_,1)),F.setIndex(T);let J=[];for(let ne=0;ne<Vt;ne++)J.push(new Un(99,0,99,0));let j=new Rn(F,new en(Object.assign({side:yi,uniforms:ys(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:J}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Ii+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Vt}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Vt}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(_t-.06).toFixed(3)}, ${(_t+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},ii)));return j.frustumCulled=!1,j.renderOrder=6,j.visible=!1,Nn.add(j),j})(),ee=.46,X=h(1,0,0),Ne=h(0,Math.sin(ee),-Math.cos(ee)),et=h(0,Math.cos(ee),Math.sin(ee)),nt=l?.7:1.02,ht=.085,wt=new Rn(new Qi(2*nt+1.8,2*nt+1.8),new en(Object.assign({side:yi,uniforms:{uZeit:ot.uZeit,uR:{value:nt},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:nt+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ii+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},ii)));wt.rotation.x=-Math.PI/2+ee,wt.renderOrder=5,wt.frustumCulled=!1,wt.visible=!1,Nn.add(wt);let It=new Rn(new Qi(1,1),new en(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ii)));It.renderOrder=11,It.frustumCulled=!1,It.visible=!1,Nn.add(It);let mt=new Rn(new Qi(16,16),new en(Object.assign({side:yi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},ii)));mt.rotation.x=-Math.PI/2+ee,mt.renderOrder=8,mt.frustumCulled=!1,mt.visible=!1,Nn.add(mt);let nn=_e.linie.map((c,d)=>({text:c,j:d,seite:d%2?-1:1,p:[h(),h(),h(),h()],z:new Un,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Tn=(function(){let c=l?56:90,d=Vt*c*2,v=new Float32Array(d),_=new Float32Array(d),T=new Float32Array(d),B=[];for(let j=0,ne=0;j<Vt;j++)for(let pe=0;pe<c;pe++)for(let fe=0;fe<2;fe++,ne++)v[ne]=j,_[ne]=pe/(c-1),T[ne]=fe?1:-1;for(let j=0;j<Vt;j++)for(let ne=0;ne<c-1;ne++){let pe=(j*c+ne)*2;B.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let V=new Gn;V.setAttribute("position",new Bt(new Float32Array(d*3),3)),V.setAttribute("aJ",new Bt(v,1)),V.setAttribute("aT",new Bt(_,1)),V.setAttribute("aSeite",new Bt(T,1)),V.setIndex(B);let F=j=>nn.map(ne=>ne.p[j]),J=new Rn(V,new en(Object.assign({side:yi,uniforms:ys(["uFront","uZeit"],{uP0:{value:F(0)},uP1:{value:F(1)},uP2:{value:F(2)},uP3:{value:F(3)},uZ:{value:nn.map(j=>j.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${Vt}]; uniform vec3 uP1[${Vt}]; uniform vec3 uP2[${Vt}]; uniform vec3 uP3[${Vt}]; uniform vec4 uZ[${Vt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Ii+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},ii)));return J.frustumCulled=!1,J.renderOrder=6,J.visible=!1,Nn.add(J),J})();function si(c,d,v){let _=1-d,[T,B,V,F]=c.p;return v.set(_*_*_*T.x+3*_*_*d*B.x+3*_*d*d*V.x+d*d*d*F.x,_*_*_*T.y+3*_*_*d*B.y+3*_*d*d*V.y+d*d*d*F.y,_*_*_*T.z+3*_*_*d*B.z+3*_*d*d*V.z+d*d*d*F.z)}function Yn(c){nn.forEach(function(d,v){let _=Ae(v),T=(c?.98:1.5)+(c?.1:.2)*(v*7%3)/2,B=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][v]*(c?.45:1),V=(c?1.75:2.05)+.14*(v*5%3),[F,J,j,ne]=d.p;ne.set(0,-(_-I),0),F.set(d.seite*T,ne.y+V,B),J.set(F.x*.42,F.y-.22,F.z*.42),j.copy(ne),j.y+=.95})}let hn=Bh();hn.visible=!1;let Et=l?8:16,In=14,fn=(function(){let c=Et*(In+1)*2,d=new Float32Array(c*3),v=new Float32Array(c*3),_=new Float32Array(c),T=new Float32Array(c),B=new Float32Array(c),V=new Float32Array(c),F=[];for(let pe=0;pe<Et;pe++)for(let fe=0;fe<=In;fe++)for(let ye=0;ye<2;ye++){let Be=(pe*(In+1)+fe)*2+ye;_[Be]=ye?1:-1,T[Be]=fe/In}for(let pe=0;pe<Et;pe++)for(let fe=0;fe<In;fe++){let ye=(pe*(In+1)+fe)*2;F.push(ye,ye+1,ye+2,ye+1,ye+3,ye+2)}let J=new Gn;J.setAttribute("position",new Bt(d,3).setUsage(_s)),J.setAttribute("aTan",new Bt(v,3).setUsage(_s)),J.setAttribute("aSeite",new Bt(_,1)),J.setAttribute("aK",new Bt(T,1)),J.setAttribute("aA",new Bt(B,1).setUsage(_s)),J.setAttribute("aB",new Bt(V,1).setUsage(_s)),J.setIndex(F);let j=new Rn(J,new en(Object.assign({side:yi,uniforms:ys(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},ii)));j.frustumCulled=!1,j.renderOrder=7,j.visible=!1,Nn.add(j);let ne=[];for(let pe=Et-1;pe>=0;pe--)ne.push(pe);return{m:j,g:J,pos:d,tan:v,aa:B,bb:V,frei:ne}})();function ns(){return fn.frei.length?fn.frei.pop():-1}function qs(c){c.schweif>=0&&(fn.frei.push(c.schweif),c.schweif=-1)}let Si=[-1,-.9,1.5,1.6],Kn=l?88:156,Ie=[],Wn=new Gn,Gi=new Float32Array(Kn*6),di=new Float32Array(Kn*2),pi=new Float32Array(Kn*2),Ca=new Float32Array(Kn*2),Ms=new Float32Array(Kn*2);(function(){let c=_e.ideen,d=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],v=[.24,.36,.48,.9],_=0,T=0;for(let V=0;V<Kn;V++){let F=(V+y()*.8)/Kn,J=!1,j=F<.55?.26+.58*F/.55:.84+.145*(F-.55)/.45,ne,pe,fe;if(J)ne=d[V][0],pe=d[V][1],fe=d[V][2];else{let yn=y()*m,sn=(.55+.45*y())*(.85+.75*j);ne=Math.cos(yn)*sn*(l?1:1.3),pe=Math.sin(yn)*sn*(l?1.5:1),pe<.12&&(pe=.12+(.12-pe)*.7),fe=S()*1}let ye=j-.25*y()*y(),Be=y()*m,st=Math.acos(y()*2-1),bt=(l?1.3:1.75)+Math.pow(y(),.8)*(l?1.25:2.15),rt=h(Math.sin(st)*Math.cos(Be)*bt*(l?.85:1.25),Math.cos(st)*bt,Math.sin(st)*Math.sin(Be)*bt);rt.y<0?rt.y*=.4:l&&(rt.y*=1.4);let $t="",it=j>.84?.1+.04*y():.14+.04*y(),Ht=y()*100,Tt=y(),_n=Math.pow(y(),2.6),on=.62+.45*Tt+1*_n,Ye=.42+1.9*_n;Ie.push({g:j,auf:Math.max(0,j-ye),reise:it,ab:h(ne,pe,fe),heim:h(),weit:rt,k:Ht,gr:on,hell:Ye,text:$t,versteckt:!J,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Ca[V*2+1]=1}Ie.forEach(function(V){let F=V.k*.6180339%1;V.geb=p(Math.min(.74*F,.06+1.5*(V.g-V.reise)-.1),0,.74)}),Wn.setAttribute("position",new Bt(Gi,3).setUsage(_s)),Wn.setAttribute("aA",new Bt(di,1).setUsage(_s)),Wn.setAttribute("aG",new Bt(pi,1)),Wn.setAttribute("aEnde",new Bt(Ca,1)),Wn.setAttribute("aS",new Bt(Ms,1).setUsage(_s));for(let V=0;V<Kn;V++)pi[V*2]=pi[V*2+1]=Ie[V].gr;let B=new Float32Array(Kn*2);for(let V=0;V<Kn;V++)B[V*2]=B[V*2+1]=Ie[V].k;Wn.setAttribute("aK",new Bt(B,1))})();let Nh=(function(){let c=_=>new en(Object.assign({uniforms:ys(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Ii+Wr+Ra+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${_?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${_?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:_?b+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},ii)),d=new Br(Wn,c(!0)),v=new lr(Wn,c(!1));return d.frustumCulled=v.frustumCulled=!1,d.renderOrder=v.renderOrder=7,Nn.add(d,v),ot.ideenGroesse=d.material.uniforms.uGroesse,{punkte:d,striche:v}})(),Pa=(function(){let c=l?3200:8200,d=new Float32Array(c*3),v=new Float32Array(c),_=new Float32Array(c),T=new Float32Array(c);for(let ne=0;ne<c;ne++){let pe=ie-12+y()*(qe-ie+26),fe=pe<3,ye=(fe?5.2:5)+Math.pow(y(),.65)*17,Be=y()*m;fe&&Math.sin(Be)*ye>1.2&&(Be=-Be),d.set([Math.cos(Be)*ye+Xe*f(1,9,pe),-pe,Math.sin(Be)*ye],ne*3),v[ne]=y()*100,_[ne]=(.2+y()*.42)*(1+1.6*f(0,qe,pe)),T[ne]=pe<0?0:f(0,20,pe)*(y()<.55?1:0)}let B=new Gn;B.setAttribute("position",new Bt(d,3)),B.setAttribute("aK",new Bt(v,1)),B.setAttribute("aH",new Bt(_,1)),B.setAttribute("aF",new Bt(T,1));let V={value:1},F=()=>{let ne=new Br(B,new en(Object.assign({uniforms:ys(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:V,uDa:{value:1}}),vertexShader:Ii+Wr+Ra+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ii)));return ne.frustumCulled=!1,ne.renderOrder=1,Nn.add(ne),ne},J=F(),j=F();return j.visible=!1,ot.leereGroesse=V,{a:J,b:j}})(),Co=(function(){let c=l?1300:3400,d=l?8:20,v=l?260:620,_=c+d+v,T=new Float32Array(_*3),B=new Float32Array(_),V=new Float32Array(_),F=new Float32Array(_);for(let ye=0;ye<c;ye++){let Be=y()<.2,st=Be?ie-5+y()*(_t+5-ie+5):ie-3+y()*(Ke+.5-ie+3),bt=Be?3.8+y()*5.4:.3+3.3*y(),rt=y()*m,$t=Math.cos(rt)*bt,it=Math.sin(rt)*bt;it>.8&&Math.abs($t)<2.4&&(it=-it),T.set([$t,-st,it],ye*3),B[ye]=y()*100,V[ye]=.35+.9*Math.pow(y(),2.2)}{let ye=(st,bt)=>{let rt=Math.sin(st*12.9898+bt*78.233)*43758.5453;return rt-Math.floor(rt)},Be=(Re+ct)/2;for(let st=0;st<d;st++){let bt=c+st,rt=ye(st,1)*2-1,$t=ye(st,2)*m,it=Math.sqrt(1-rt*rt),Ht=4.3+1.2*ye(st,3),Tt=it*Math.cos($t),_n=it*Math.sin($t)*.8,on=rt;on>.55&&(on=-on),T.set([Tt*Ht,-Be+_n*Ht,on*Ht],bt*3),B[bt]=ye(st,4)*100,V[bt]=4+3*ye(st,5)}for(let st=0;st<v;st++){let bt=c+d+st,rt=ye(st,6)*m,$t=(ye(st,7)<.7?.17:.5)*Math.sqrt(ye(st,8)),it=_t+.2+ye(st,9)*(Ke+.1-_t-.2);T.set([Math.cos(rt)*$t,-it,Math.sin(rt)*$t],bt*3),B[bt]=ye(st,10)*100,V[bt]=1,F[bt]=1}}let J=new Gn;J.setAttribute("position",new Bt(T,3)),J.setAttribute("aK",new Bt(B,1)),J.setAttribute("aH",new Bt(V,1)),J.setAttribute("aT",new Bt(F,1));let j={value:1},ne=()=>{let ye=new Br(J,new en(Object.assign({uniforms:ys(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:j,uHell:{value:1}}),vertexShader:Ii+Wr+Ra+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(ee).toFixed(4)}, ${Math.sin(ee).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ii)));return ye.frustumCulled=!1,ye.renderOrder=2,Nn.add(ye),ye},pe=ne(),fe=ne();return fe.visible=!1,ot.staubGroesse=j,{a:pe,b:fe}})(),Ia=new Rn(new Pl(150,40,20),new en({side:Pi,depthWrite:!1,depthTest:!1,blending:kr,transparent:!0,uniforms:ys(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ii+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));Ia.renderOrder=0,Ia.frustumCulled=!1,Nn.add(Ia);function Bh(){let c=new Rn(new Qi(1,1),new en(Object.assign({uniforms:{uZeit:ot.uZeit,uSp:ot.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Oe(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Ii+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ii)));return c.frustumCulled=!1,c.renderOrder=9,Nn.add(c),c}function Oh(c,d,v,_,T){let B=c.material.uniforms,V=2*(_*3.2+36);B.uKern.value=v,B.uHof.value=_,B.uPx.value=V,c.position.copy(d),c.scale.setScalar(V*T)}let La=Bh(),Yl=Bh(),op=h(Xe,-qe,0),fr=1,Da=new ks;Da.position.set(G.z,-G.x,0);let Ua=O(C).map(c=>new Oe(c[1]-G.z,-(c[0]-G.x))),lp=(function(){let c=new go(Ua),d=new Cl(c,{depth:2*fr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return d.translate(0,0,-fr+.07),d.computeVertexNormals(),d})(),cp=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,zh=new hi(4,4,{type:ki,depthBuffer:!1}),qr=new en({transparent:!0,depthWrite:!1,depthTest:!1,side:Rs,uniforms:{tHinter:{value:zh.texture},uAufl:{value:new Oe(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new W},uZeit:ot.uZeit,uSp:ot.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ii+cp+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),up=new en(Object.assign({side:Pi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:cp+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},ii)),Po=new Rn(lp,qr),kh=new Rn(lp,up);Po.renderOrder=12,kh.renderOrder=8;let Io=(function(){let c=[],d=[],v=[];for(let F=0;F<3;F++){let J=Ua[F],j=Ua[(F+1)%3];v.push([J.x,J.y,fr,j.x,j.y,fr])}for(let F=0;F<3;F++){let J=Ua[F];v.push([J.x,J.y,fr,J.x,J.y,-fr])}for(let F=0;F<3;F++){let J=Ua[F],j=Ua[(F+1)%3];v.push([J.x,J.y,-fr,j.x,j.y,-fr])}let _=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],T=[.18,.36,.54,.7,.7,.7,.82,.91,1];v.forEach((F,J)=>{let j=J<3?_[J]:J<6?.54:[.7,.8,.9][J-6],ne=J<3?T[J]:J<6?.7:[.8,.9,1][J-6];c.push(...F),d.push(j,ne)});let B=new Gn;B.setAttribute("position",new Xn(c,3)),B.setAttribute("aL",new Xn(d,1));let V=new lr(B,new en(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},ii)));return V.renderOrder=13,V})();Da.add(kh,Po,Io),Nn.add(Da);let Fa=new Gn,Hh=new Float32Array((Y+1)*2*3),Vh=new Float32Array((Y+1)*2*3),Gh=new Float32Array((Y+1)*2),Kl=new Kt;{let c=[];for(let d=0;d<Y;d++){let v=d*2;c.push(v,v+1,v+2,v+1,v+3,v+2)}Fa.setIndex(c);for(let d=0;d<=Y;d++)g((d-.5)/(Y-1),Kl).lerp(U,.35),Vh.set([1,.97,.92],d*6),Vh.set([Kl.r,Kl.g,Kl.b],d*6+3),Gh[d*2]=0,Gh[d*2+1]=1}Fa.setAttribute("position",new Bt(Hh,3).setUsage(_s)),Fa.setAttribute("color",new Bt(Vh,3)),Fa.setAttribute("aD",new Bt(Gh,1));let Lo=new Rn(Fa,new en(Object.assign({side:yi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:ot.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},ii)));Lo.frustumCulled=!1,Lo.renderOrder=10,Nn.add(Lo);function hp(c){for(let v=0;v<=Y;v++){let _=c[Math.min(v,Y-1)],T=c[Math.max(v-1,0)],B=(v/Y-.5)*2*.07;Hh.set([_.ein[1]+B,-_.ein[0],0],v*6);let V=(_.aus[1]+T.aus[1])/2,F=-(_.aus[0]+T.aus[0])/2,J=v===0?_.aus[1]-(c[1].aus[1]-_.aus[1])*.5:v===Y?T.aus[1]+(T.aus[1]-c[Y-2].aus[1])*.5:V,j=v===0?-_.aus[0]+(c[1].aus[0]-_.aus[0])*.5:v===Y?-T.aus[0]-(T.aus[0]-c[Y-2].aus[0])*.5:F;Hh.set([J,j,0],v*6+3)}Fa.attributes.position.needsUpdate=!0}hp(Ee),qr.uniforms.uEin.value.set(Ee[0].ein[1],-Ee[0].ein[0],0);let dr=h((Ee[0].aus[1]+Ee[Y-1].aus[1])/2,-(Ee[0].aus[0]+Ee[Y-1].aus[0])/2,0),Xs=new Rn(new Qi(15,15),new en(Object.assign({uniforms:{uZeit:ot.uZeit,uSp:ot.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Ii+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},ii)));Xs.position.copy(dr),Xs.frustumCulled=!1,Xs.renderOrder=14,Nn.add(Xs);let Ps=new Rn(new Qi(56,56),new en(Object.assign({side:yi,uniforms:{uSp:ot.uSp,uZeit:ot.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ii+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},ii)));Ps.position.copy(dr),Ps.frustumCulled=!1,Ps.renderOrder=14,Nn.add(Ps);let fp=[Po,Xs,Ps];function dg(c){let d=[];for(let v=0;v<Y;v++)d.push(K(c,R(rn(v)))||Ee[v]);oi(d,lt),Vi.needsUpdate=!0,es.needsUpdate=!0,hp(d)}let pg=new Dl,$l=null;function mg(){return $l||($l=new Promise(function(c){try{let d=navigator.userAgent,v=/^((?!chrome|android).)*safari/i.test(d),_=v?+(d.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||v&&_<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(T){let B=document.createElement("canvas");B.width=1,B.height=2;let V=B.getContext("2d");V.drawImage(T,0,0);let F=V.getImageData(0,0,1,1).data;c(F[2]>200&&F[0]<50)},function(){c(!1)})}catch{c(!1)}}),$l)}function Jl(c,d){let v=new Ci;v.colorSpace=Ri,v.anisotropy=4;let _=function(){let V=function(){try{Zn.initTexture(v)}catch{}};window.requestIdleCallback?requestIdleCallback(V,{timeout:1500}):setTimeout(V,60)},T=function(){pg.load(c,function(V){v.image=V.image,v.flipY=!0,v.needsUpdate=!0,_()})},B=function(){mg().then(function(V){if(!V){T();return}fetch(c).then(function(F){if(!F.ok)throw new Error(F.status);return F.blob()}).then(function(F){return createImageBitmap(F,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(F){v.image=F,v.flipY=!1,v.needsUpdate=!0,_()}).catch(T)})};return d>0?setTimeout(B,d):B(),v}let Ql=new po(new Uint8Array([6,7,10,255]),1,1);Ql.needsUpdate=!0,Ze.forEach(function(c){let d=new ks;d.position.set(Xe,-c.s,0),Nn.add(d);let v=new Rn(new Qi(c.b,c.h),new en({transparent:!0,depthWrite:!1,depthTest:!1,blending:Cu,blendSrc:Pu,blendDst:co,uniforms:{uBild:{value:Ql},uBild2:{value:Ql},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:ot.uZeit,uSp:ot.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ii+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));v.renderOrder=15,v.frustumCulled=!1;let _=new Rn(new Qi(c.b+5,c.h+5),new en(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Oe(c.b/(c.b+5),c.h/(c.h+5))},uZeit:ot.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},ii)));_.position.z=-.08,_.renderOrder=2,_.frustumCulled=!1,d.add(_,v);let T=new Rn(Ps.geometry,Ps.material.clone());T.position.z=-.12,T.renderOrder=14,T.frustumCulled=!1,T.visible=!1,d.add(T),c.ring=T,c.moment=-99,c.gruppe=d,c.flaeche=v.material.uniforms,c.schein=_.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Wh=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),pr=[],jl=0,ec=0,gg=Jl(Wh[0]);Ze[0].flaeche.uBild.value=gg;let vg=Jl("/assets/img/ref-golf-film.webp");Ze[1].flaeche.uBild.value=vg;let Wi=null,Do=null;function xg(){Wi||(Wi=document.createElement("video"),Wi.muted=!0,Wi.loop=!0,Wi.playsInline=!0,Wi.setAttribute("playsinline",""),Wi.preload="auto",Wi.src="/assets/img/ref-golf-film.mp4",Wi.addEventListener("playing",function(){Do||(Do=new _l(Wi),Do.colorSpace=Ri,Ze[1].flaeche.uBild2.value=Do)}))}let _g=new hi(4,4,{type:ki,samples:l?0:4}),Xr=new Dh(Zn,_g);Xr.addPass(new Uh(Nn,kt));let is=new Ao(new Oe(256,256),.5,.6,.78);Xr.addPass(is),(function(){let c=[1.36,2.45,3.53,4.6,5.7];is.separableBlurMaterials.forEach(d=>d.dispose()),is.separableBlurMaterials=c.map(function(d){let v=Math.ceil(d*3)+1,_=is.getSeperableBlurMaterial(v),T=[];for(let B=0;B<v;B++)T.push(Math.exp(-.5*B*B/(d*d)));return _.uniforms.gaussianCoefficients.value=T,_}),is.threshold=.6,is.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=is.compositeMaterial;is.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Oe(1,1))};let d=(T,B)=>`bik(blurTexture${T}, vUv, uTexel[${B}])`,v=T=>`texture2D(blurTexture${T}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${v(1)} + bloomFactors[1] * ${l?v(2):d(2,1)} + bloomFactors[2] * ${d(3,2)}
        + bloomFactors[3] * ${d(4,3)} + bloomFactors[4] * ${d(5,4)}); }`,c.needsUpdate=!0;let _=is.setSize.bind(is);is.setSize=function(T,B){_(Math.max(8,Math.round(T*Ws)),Math.max(8,Math.round(B*Ws))),is.renderTargetsVertical.forEach((V,F)=>{c.uniforms.uTexel.value[F].set(1/V.width,1/V.height)})}})(),Zn.toneMapping=_o,Zn.toneMappingExposure=1,Xr.addPass(new Fh);let qh=new To({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Xr.addPass(qh);function yg(c){let d=c==="p",v=d?4:8,_=null,T,B,V,F,J,j,ne,pe,fe,ye,Be,st=[],bt=!1,rt=!1,$t=!1,it=0,Ht=0;try{bt=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Tt=d?.8:.5,_n=()=>bt||$t?0:Tt*(1-.8*it)*(1-.85*Ht),on=Le=>440*Math.pow(2,(Le-69)/12),Ye=0,yn=0,sn=0,Te=0,At=0,Ut=0,dn=0,bn=0,ln=0;function zn(Le,De){let Me=Math.floor(_.sampleRate*Le),Ge=_.createBuffer(2,Me,_.sampleRate);for(let Pt=0;Pt<2;Pt++){let he=Ge.getChannelData(Pt);for(let xt=0;xt<Me;xt++)he[xt]=(Math.random()*2-1)*(De?Math.pow(1-xt/Me,De):1)}return Ge}let kn={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},li=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],ri=["F","C","Dm","Bb"],Os={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Jt=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Qr=60/76/4,ei=0,Xi=0,Ln="Dm",hs=!0,jr=0,dt=0,Rt=0,Cn=[],Ti=[38,45,50,52,57,62,64,69],yt=[38,45,50,54,57,62,64,69],Dn=[38,45,50,54,57,62,66,69],Zt=[33,45,52,57,61,64,69,73],Hn=[Dn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Zt],Sn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],le=0,Ft=0,Vn=0,pn=2.5,ti=-1,xi=0,mn=0,_i=0,Ui=0,ai=0,cn=0,St=d?kn.Dm.pad:Ti;function un(){let Le=window.AudioContext||window.webkitAudioContext;if(!Le)return!1;_=(function(){try{return new Le(l?{latencyHint:"playback"}:{})}catch{return new Le}})(),T=_.createGain(),T.gain.value=0;let De=_.createDynamicsCompressor();De.threshold.value=-16,De.ratio.value=4,De.attack.value=.01,De.release.value=.3,V=_.createAnalyser(),V.fftSize=1024,T.connect(De),De.connect(V),V.connect(_.destination),B=_.createConvolver(),B.buffer=zn(4.2,2.4);let Me=_.createGain();Me.gain.value=.55,B.connect(Me),Me.connect(T),J=_.createBiquadFilter(),J.type="lowpass",J.frequency.value=220,J.Q.value=.4,J.connect(T),J.connect(B),F=_.createGain(),F.gain.value=1,F.connect(J),j=_.createOscillator(),j.frequency.value=5,ne=_.createGain(),ne.gain.value=0,j.connect(ne),ne.connect(F.gain),j.start();for(let he=0;he<v;he++){let xt=_.createGain();xt.gain.value=0,xt.connect(F);let An=[-6,7].map(function(Fi){let ni=_.createOscillator();return ni.type="sawtooth",ni.frequency.value=on(St[he]),ni.detune.value=Fi+(he-v/2)*1.3,ni.connect(xt),ni.start(),ni}),ci=_.createOscillator(),Bn=_.createGain();ci.frequency.value=.05+he*.021,Bn.gain.value=.008,ci.connect(Bn),Bn.connect(xt.gain),ci.start(),st.push({g:xt,os:An})}Be=zn(2,0);let Ge=_.createBufferSource();Ge.buffer=Be,Ge.loop=!0,fe=_.createBiquadFilter(),fe.type="bandpass",fe.frequency.value=500,fe.Q.value=.7,pe=_.createGain(),pe.gain.value=0,Ge.connect(fe),fe.connect(pe),pe.connect(T),pe.connect(B);let Pt=_.createBiquadFilter();return Pt.type="highpass",Pt.frequency.value=4200,ye=_.createGain(),ye.gain.value=0,Ge.connect(Pt),Pt.connect(ye),ye.connect(T),ye.connect(B),Ge.start(),!0}function Ct(Le,De,Me){St=Le,st.forEach((Ge,Pt)=>Ge.os.forEach(he=>he.frequency.setTargetAtTime(on(Le[Pt]),Me,De)))}function se(Le,De,Me){st.forEach((Ge,Pt)=>Ge.g.gain.setTargetAtTime(Le[Pt]||0,Me,De))}function ae(Le,De,Me,Ge,Pt,he,xt){if(!rt||bt||!(De>0))return;let An=Math.max(_.currentTime,Me||0),ci=on(Le),Bn=Ge||1.6,Fi=Pt||.006,ni=_.createGain();ni.gain.setValueAtTime(1e-4,An),ni.gain.exponentialRampToValueAtTime(De,An+Fi),ni.gain.exponentialRampToValueAtTime(1e-4,An+Fi+Bn);let Er=_.createBiquadFilter();Er.type="lowpass",Er.frequency.value=Math.min(9e3,ci*(he||4)),Er.Q.value=.3,Er.connect(ni);let js=_.createOscillator();js.type=xt||"triangle",js.frequency.value=ci,js.connect(Er);let ta=_.createOscillator(),Jo=_.createGain();ta.type="sine",ta.frequency.value=ci*2,Jo.gain.value=.16,ta.connect(Jo),Jo.connect(Er);let Qo=ni;if(_.createStereoPanner){let Za=_.createStereoPanner();Za.pan.value=Math.random()-.5,ni.connect(Za),Qo=Za}let Xa=_.createGain();Xa.gain.value=.55,Qo.connect(Xa),Xa.connect(T),Qo.connect(B),js.start(An),ta.start(An),js.stop(An+Fi+Bn+.1),ta.stop(An+Fi+Bn+.1)}function Ue(Le,De,Me,Ge){if(!rt||bt||!(De>0))return;let Pt=Math.max(_.currentTime,Me||0),he=_.createOscillator(),xt=_.createGain();he.type="sine",he.frequency.value=on(Le),xt.gain.setValueAtTime(1e-4,Pt),xt.gain.exponentialRampToValueAtTime(De,Pt+.012),xt.gain.exponentialRampToValueAtTime(1e-4,Pt+Ge),he.connect(xt),xt.connect(T),he.start(Pt),he.stop(Pt+Ge+.1)}function Nt(Le,De,Me,Ge,Pt,he,xt){if(!rt||bt||!(Le>0))return;let An=Math.max(_.currentTime,De||0),ci=xt||.01,Bn=_.createBufferSource(),Fi=_.createBiquadFilter(),ni=_.createGain();Bn.buffer=Be,Bn.loop=!0,Fi.type=Ge,Fi.frequency.value=Pt,Fi.Q.value=he||.7,ni.gain.setValueAtTime(1e-4,An),ni.gain.exponentialRampToValueAtTime(Le,An+ci),ni.gain.exponentialRampToValueAtTime(1e-4,An+ci+Me),Bn.connect(Fi),Fi.connect(ni),ni.connect(T),ni.connect(B),Bn.start(An),Bn.stop(An+ci+Me+.1)}function qt(){if(bt||!_&&!un())return!1;if(_.state==="suspended"&&_.resume(),!rt){rt=!0,T.gain.setTargetAtTime(_n(),_.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function gt(){return Ye<=1?"Dm":Ye===2?"As":Ye===3?li[sn]:Ye===4?"Cs":ri[Math.floor(Math.max(0,Rt-1)/2)%4]}function fs(Le){let De=Xi%16;De===0&&Ye===5&&Rt++;let Me=gt();(Me!==Ln||hs)&&(Ln=Me,hs=!1,Ct(kn[Ln].pad,.012,Le));let Ge=kn[Ln],Pt=1-Ut;if(Cn.length){let he=Cn.shift();ae(he[0],he[1],Le,he[2]),he[3]&&ae(he[3],he[1]*.5,Le+Qr,he[2])}else if(jr>0&&Ye<=2){jr--;let he=p(Math.floor(yn*Jt.length)+[0,1,0,2][dt++%4]-1,0,Jt.length-1);ae(Jt[he],.05+.04*yn,Le,1.1)}if(Ye===0)De%8===0&&Math.random()<.5&&ae(Ge.toene[Math.floor(Math.random()*4)],.04,Le,2.6);else if(Ye===1)De%8===0&&!jr&&Math.random()<.5&&ae(Ge.toene[Math.floor(Math.random()*3)]-12,.04,Le,2.4);else if(Ye===2)De%4===0&&ae(De%8?69:57,.03+.05*At,Le,.9),De%8===0&&Ue(33,.08+.1*At,Le,.8);else if(Ye===3||Ye===4){(De===0||De===8)&&Ue(Ge.pad[0]<34?Ge.pad[0]+12:Ge.pad[0],.12+.012*sn,Le,1.4);let he=Ye===4&&Te>.5&&dn>.2;if(dn>.06?he||De%2===0:De%4===0&&Math.random()<.6){let xt=dt++;ae(Ge.toene[[0,1,2,3,2,1][xt%6]]+(Ye===4&&xt%12>5?12:0),(.028+.03*dn)*(1+.5*Te),Le,1)}Ye===4&&De%4===0&&Ue(36,.05+.12*Te,Le,.5)}else{(De===0||De===8||De===14)&&Ue(Ge.pad[0]+12,(De===14?.1:.16)*(.4+.6*Pt),Le,1.3),(De===0||De===8)&&dn>.05&&Ue(31,.16*Math.min(1,dn*2)*Pt,Le,.22);let he=dt++;if((dn>.06?De%2===0:De%4===0)&&ae(Ge.toene[[0,2,1,3,2,1,3,2][he%8]]+(he%16>7?12:0),(.022+.03*dn)*(.3+.7*Pt),Le,1.1),De===0||De===8){let xt=Os[Ln];xt&&ae(xt[Math.max(0,Rt-1)%2*2+(De?1:0)],.05*(.5+.5*Pt),Le,2.6,.03,3)}}Xi++}function ea(Le,De){if(bn+=Le,bn>.15){bn=0;let Me=Ye===0?240:Ye===1?240+420*yn:Ye===2?700+500*At:Ye===3?900+150*sn:Ye===4?2100+1500*Te:500+2900*(1-.75*Ut),Ge=Ye<=1?.6+.3*yn:Ye===2?.95:Ye===3?.8+.04*sn:Ye===4?1.1+.2*Te:1.15-.45*Ut;J.frequency.setTargetAtTime(Me+2400*ln,De,.4),se([.1,.085,.075,.065].map(Pt=>Pt*Ge),.6,De)}for(ei<De-.5&&(ei=De+.02);ei<De+.14;)fs(ei),ei+=Qr}function ds(Le,De){let Me=Ye===4?f(.93,1,Te):0;if(cn-=Le,Ye===5){if(_i+=mn,_i>1e3&&cn<=0){_i=0,le=(le+1)%Hn.length;let Pt=1-.7*Ut;Ue(Hn[le][0]+12,.12*Pt,De,1.8),ae(Hn[le][7]+12,.04*Pt,De,3,.08,3),ln=Math.max(ln,.25*Pt)}}else _i=0;Ye===5||Ye===3?(Ui+=mn,Ui>130&&(Ui=0,ae(St[2+[0,2,1,3,2,4,3,5][ai++%8]]+12,(.018+.03*dn)*(1-.6*Ut)*(Ye===3?.7:1),De,1.8,.02,3))):Ui=0;let Ge=Ye<=2?Ti:Ye===3?sn>=5?Dn:sn>=2?yt:Ti:Ye===4?Zt:Hn[le];if(Ge!==St&&Ct(Ge,.015,De),bn+=Le,bn>.12){bn=0;let Pt=Ye===2||Ye===4?1:.72+.6*dn,he=[.085,.075,.07,.06,.055,.05,.045,.04],xt=he.map(function(ci,Bn){let Fi=Ye===0?Bn<2?.5:0:Ye===1?Bn<2?.5+.3*yn:p(yn*7-(Bn-2),0,1)*.9:Ye===2?1+.15*At:Ye===3?1+.05*sn:Ye===4?(1.25+.35*Te)*(1-.75*Me):(1.2-.6*Ut)*(Bn>5?.8:1);return ci*Fi*Pt});se(xt,Ye===4?.25:.4,De);let An=Ye===0?200:Ye===1?200+700*yn:Ye===2?950+400*At:Ye===3?1100+170*sn:Ye===4?(2400+2200*Te)*(1-.6*Me):600+2200*(1-.7*Ut);J.frequency.setTargetAtTime(An*.6*(.8+.55*dn)+1300*ln,De,Ye===4?.2:.35),ne.gain.setTargetAtTime(Ye===4?.3*Te*(1-Me):0,De,.2),j.frequency.setTargetAtTime(5+5*Te,De,.3),ye.gain.setTargetAtTime(Ye===4?.02*Te*(1-Me):Ye===5?.005*(1-Ut):0,De,.3)}Ye===4&&(Vn-=Le,Vn<=0&&(Vn=.62-.36*Te,Ue(33,(.06+.16*Te)*(1-Me),De,.28))),pn-=Le,pn<=0&&Ye!==4&&Ye!==2&&(pn=Ye===5?2+Math.random()*3:3.5+Math.random()*4,ae(St[3+Math.floor(Math.random()*5)]+12,(Ye===5?.028:.018)*(1-.5*Ut),De,3.2,.12,3))}return{start:qt,laeuft:()=>rt&&!bt,aus:()=>bt,schalte(){bt=!bt;try{sessionStorage.setItem("lw-ton",bt?"aus":"an")}catch{}return bt?(_&&T.gain.setTargetAtTime(0,_.currentTime,.15),rt=!1):qt(),!bt},takt(Le,De,Me,Ge,Pt){if(!rt||bt)return;let he=_.currentTime;Math.abs((Pt||0)-it)>.02&&(it=Pt||0,$t||T.gain.setTargetAtTime(_n(),he,2.2)),Ye=Ge?5:De<P.ideen[0]?0:De<P.ring[0]?1:De<P.zuend?2:De<P.linie?3:4,De<P.loesungen-.02?sn=0:De>=P.linie&&(sn=8),De<P.ideen[0]?yn=0:De>=P.ring[0]&&(yn=1),Te=f(P.linie,re,De),At=f(P.ring[0],P.zuend,De),Ut=f(.84,.97,De);let xt=Math.min(1,Math.abs(Me)*9);if(dn+=(xt-dn)*(1-Math.exp(-Le*4)),ln*=Math.exp(-Le*.55),pe.gain.setTargetAtTime(xt*(d?.06:.1),he,.12),fe.frequency.setTargetAtTime(350+xt*1500,he,.2),!xi){let An=document.querySelector(".lw-weg");xi=Math.max(4e3,(An?An.offsetHeight:0)-innerHeight)}mn=ti<0?0:Math.abs(De-ti)*xi,ti=De,d?ea(Le,he):ds(Le,he)},ereignis(Le,De){if(!rt||bt)return;let Me=_.currentTime;if(d)if(Le==="idee")yn=p(De,0,1);else if(Le==="wunsch"){let Ge=p(Math.floor(yn*Jt.length),0,Jt.length-1);Nt(.05,Me,.035,"bandpass",2600,1,.003),ae(Jt[Ge],.095,Me,2.2,.004),ae(Jt[Ge]+7,.045,Me+.09,2.2)}else if(Le==="ring")hs=!0,ae(69,.07,Me,3,.05),ae(76,.04,Me+.1,2.8,.05);else if(Le==="enger")Nt(.035,Me,1,"bandpass",1400,.8,2.2);else if(Le==="zuenden2")Ye=3,sn=0,Xi=0,ei=Me+.03,hs=!0,Ue(34,.42,Me,2.4),Ue(46,.2,Me,2),Nt(.1,Me,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((Ge,Pt)=>ae(Ge,.07,Me+.035*Pt,3.4)),ln=.4;else if(Le==="muendung"){sn=Math.max(sn,Math.min(8,De+1)),hs=!0;let Ge=kn[li[sn]];ae(Ge.toene[3]+12,.055,Me,2.6,.02),Ue(Ge.pad[0]<34?Ge.pad[0]+12:Ge.pad[0],.14,Me,1.6)}else if(Le==="bruch")Ye=5,Rt=0,Xi=0,ei=Me+.03,hs=!0,dt=0,Ue(29,.5,Me,3.2),Ue(41,.3,Me,2.8),Nt(.12,Me,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((Ge,Pt)=>ae(Ge,.075,Me+.03*Pt,4.2)),ln=1;else if(Le==="bahn")Cn.length<4&&Cn.push([[65,67,69,72,74,77,81][De%7],.06,2.2]);else if(Le==="werk"){let Ge=kn[Ln];Ue(Ge.pad[0]+12,.25,Me,2.2),Nt(.05,Me,2,"highpass",2500,.5,.25),Ge.toene.concat([Ge.toene[0]+12,Ge.toene[2]+12]).forEach((Pt,he)=>ae(Pt+12,.055,Me+.04*he,3.6)),ln=.5}else Le==="welle"?Cn.length<3&&Cn.push([kn[Ln].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Le==="zuenden"?(ae(74,.09,Me,2.6),ae(81,.05,Me+.12,2.4)):Le==="funke"?(ae(62,.08,Me,2.6),ae(69,.06,Me+.14,2.6),ae(74,.05,Me+.28,2.8)):Le==="feld"?(ae(77,.04,Me,2.4),ae(81,.03,Me+.12,2.4)):Le==="tipp"&&ae([72,74,77,79,81,84][De%6],.018,Me,.7);else if(Le==="idee")yn=p(De,0,1);else if(Le==="wunsch"){let Ge=Sn[p(Math.floor(yn*Sn.length),0,Sn.length-1)];Nt(.05,Me,.035,"bandpass",2600,1,.003),ae(Ge,.09,Me,2.6,.006,3),ae(Ge+7,.04,Me+.08,2.4,.01,3),F.gain.setTargetAtTime(1.18,Me,.03),F.gain.setTargetAtTime(1,Me+.09,.22)}else Le==="ring"?(ae(69,.05,Me,3.6,.45,2.5),ae(76,.03,Me+.1,3.4,.5,2.5)):Le==="enger"?Nt(.05,Me,1,"bandpass",1400,.8,2.2):Le==="zuenden2"?(Ue(26,.5,Me,2.6),Ue(38,.3,Me,2.2),Nt(.14,Me,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((Ge,Pt)=>ae(Ge,.05,Me+.02*Pt,4,.15,2.5)),ln=.5):Le==="muendung"?(sn=Math.max(sn,Math.min(8,De+1)),ae([62,64,66,69,71,74,76,78][De%8],.055,Me,3.2,.18,2.5),Ue(38,.1,Me,1.6)):Le==="bruch"?(Ye=5,le=0,Ft=0,Ue(26,.6,Me,3.6),Ue(38,.35,Me,3.2),Nt(.07,Me,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ge,Pt)=>ae(Ge,.05,Me+.015*Pt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(Ge=>ae(Ge[0],.075,Me+Ge[1],Ge[2],.07,3.5)),ln=1):Le==="bahn"?(le=[0,2,1,3,0,2,3][De%7],cn=2.5,_i=0,Ue(Hn[le][0]+12,.16,Me,2),Nt(.03,Me,1.2,"highpass",2200,.5,.15),ae([62,66,69,74,78,81,86][De%7],.06,Me,2.8,.05,3),ae(Hn[le][5]+12,.035,Me+.12,2.6,.05,3),ln=Math.max(ln,.4)):Le==="werk"?(le=0,cn=4,_i=0,Ue(26,.42,Me,3),Ue(38,.3,Me,2.6),Nt(.05,Me,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ge,Pt)=>ae(Ge,.045,Me+.015*Pt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(Ge=>ae(Ge[0],.06,Me+Ge[1],Ge[2],.07,3.5)),ln=.8):Le==="welle"?ae(St[4+Math.floor(Math.random()*4)]+12,.035,Me,2.6,.06,2.5):Le==="zuenden"?(ae(74,.06,Me,2.8,.02,3),ae(81,.03,Me+.1,2.6,.02,3)):Le==="funke"?(ae(62,.05,Me,3,.05,3),ae(69,.04,Me+.15,3,.05,3),ae(74,.035,Me+.3,3,.05,3)):Le==="feld"?(ae(74,.03,Me,2.4,.03,3),ae(81,.02,Me+.12,2.4,.03,3)):Le==="tipp"&&ae([74,76,78,81,83,86][De%6],.014,Me,.7,.02,2.5)},ducke(Le){$t=Le,_&&rt&&T.gain.setTargetAtTime(_n(),_.currentTime,Le?.25:.8)},pegel(){if(!V)return 0;let Le=new Float32Array(V.fftSize);V.getFloatTimeDomainData(Le);let De=0;for(let Me=0;Me<Le.length;Me++)De+=Le[Me]*Le[Me];return Math.sqrt(De/Le.length)},zustand(){return _?_.state:"keiner"},leiser(){return it},stille(Le){Math.abs(Le-Ht)<.01||(Ht=Le,_&&rt&&!$t&&T.gain.setTargetAtTime(_n(),_.currentTime,.6))},stilleWert(){return Ht}}}let jt=r==="p"||r==="q"?yg(r):(function(c){let d=null,v,_,T,B,V=[],F,J,j=!1,ne=!1,pe=!1,fe=0,ye=0,Be=0,st=0,bt=1.5;try{j=sessionStorage.getItem("lw-ton")==="aus"}catch{}let rt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],$t=c==="t"?[rt[2],rt[3],rt[0],rt[1]]:c==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:rt,it=c==="u"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Ht=c==="u"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Tt=c==="t"?41:38,_n=c==="u"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],on=0,Ye=null,yn=-1,sn=null,Te=null,At=0,Ut=c==="s"||c==="t"||c==="u",dn=c==="r"||Ut,bn=1,ln=.55,zn=0,kn=()=>j||pe?0:ln*(1-.8*fe)*(1-.85*zn)*(1-.75*At),li={};function ri(L,z){let D=L+"/"+(z||0);if(li[D])return li[D];let N=Math.floor(d.sampleRate*L),Q=li[D]=d.createBuffer(2,N,d.sampleRate);for(let Z=0;Z<2;Z++){let ue=Q.getChannelData(Z);for(let Se=0;Se<N;Se++)ue[Se]=(Math.random()*2-1)*(z?Math.pow(1-Se/N,z):1)}return Q}function Os(){let L=window.AudioContext||window.webkitAudioContext;if(!L)return!1;d=(function(){try{return new L(l?{latencyHint:"playback"}:{})}catch{return new L}})(),v=d.createGain(),v.gain.value=0;let z=d.createDynamicsCompressor();z.threshold.value=-16,z.ratio.value=4,z.attack.value=.01,z.release.value=.3,B=d.createAnalyser(),B.fftSize=1024,v.connect(z),z.connect(B),B.connect(d.destination),T=d.createConvolver(),T.buffer=ri(l?2.4:3.8,2.6);let D=d.createGain();D.gain.value=.6,T.connect(D),D.connect(v),_=d.createBiquadFilter(),_.type="lowpass",_.frequency.value=230,_.Q.value=.5,_.connect(v),_.connect(T),$t[0].forEach(function(Q,Z){let ue=d.createGain();ue.gain.value=0,ue.connect(_);let Se=[-7,6].map(function(Gt){let vn=d.createOscillator();return vn.type="sawtooth",vn.frequency.value=Q,vn.detune.value=Gt+(Z-2)*1.5,vn.connect(ue),vn.start(),vn}),Ce=d.createOscillator(),Ve=d.createGain();Ce.frequency.value=.05+Z*.023,Ve.gain.value=.012,Ce.connect(Ve),Ve.connect(ue.gain),Ce.start(),V.push({g:ue,os:Se})});let N=d.createBufferSource();return N.buffer=ri(2,0),N.loop=!0,J=d.createBiquadFilter(),J.type="bandpass",J.frequency.value=500,J.Q.value=.7,F=d.createGain(),F.gain.value=0,N.connect(J),J.connect(F),F.connect(v),F.connect(T),N.start(),Ye=ri(.05,1.5),dn&&(sn=ri(.3,2),Te=ri(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(Q=>ri(Q[0],Q[1])),!0}function Jt(L,z,D,N,Q){if(!ne||j)return;let Z=d.currentTime+(D||0),ue=N||2.4;L*=bn;let Se=d.createGain();Se.gain.setValueAtTime(0,Z),Se.gain.linearRampToValueAtTime(z,Z+.008),Se.gain.exponentialRampToValueAtTime(1e-4,Z+ue);let Ce=d.createOscillator();Ce.type="sine",Ce.frequency.value=L,Ce.connect(Se);let Ve=d.createOscillator(),Gt=d.createGain();Ve.type="sine",Ve.frequency.value=L*2.76,Gt.gain.value=.22,Ve.connect(Gt),Gt.connect(Se);let vn=Se;Q&&(vn=d.createGain(),Se.connect(vn),Q.push({g:vn,von:Z,bis:Z+ue}));let Li=vn;if(d.createStereoPanner){let Ki=d.createStereoPanner();Ki.pan.value=Math.random()*1.4-.7,vn.connect(Ki),Li=Ki}let ws=d.createGain();ws.gain.value=.45,Li.connect(ws),ws.connect(v),Li.connect(T),Ce.start(Z),Ve.start(Z),Ce.stop(Z+ue+.1),Ve.stop(Z+ue+.1)}function Qr(L,z){if(!ne||j)return;let D=d.currentTime;Jt(L,z,0,1.1),L<900&&Jt(L*2,z*.5,0,.8);let N=d.createBufferSource(),Q=d.createBiquadFilter(),Z=d.createGain();N.buffer=Ye,Q.type="bandpass",Q.frequency.value=2600,Q.Q.value=1,Z.gain.setValueAtTime(z*1.1,D),Z.gain.exponentialRampToValueAtTime(1e-4,D+.04),N.connect(Q),Q.connect(Z),Z.connect(v),N.start(D)}let ei=L=>440*Math.pow(2,(L-69)/12)*bn,Xi=L=>Math.max(d.currentTime,L||0),Ln=c==="t"?[41,36,38,34]:c==="u"?[38,36,43,45]:[38,34,41,36],hs=[38,41,43,45],jr=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],dt=60/(c==="u"?104:92)/2,Rt=0,Cn=0,Ti=0,yt=0,Dn=0,Zt=0,Hn=0,Sn=-1,le=0,Ft=0,Vn=0,pn=0,ti=0,xi=-1,mn=-1,_i=0,Ui=0,ai=0,cn=0,St=0,un=0,Ct=0,se=0,ae=0,Ue=[],Nt=!1;function qt(L,z){Be=L;let D=Xi(z);V.forEach((N,Q)=>N.os.forEach(function(Z){Z.frequency.cancelScheduledValues(D),Z.frequency.setTargetAtTime($t[L][Q]*bn,D,.04)}))}function gt(L,z,D,N,Q,Z){if(Ue.length>40){let Ki=d?d.currentTime:0;Ue=Ue.filter(na=>na.bis>Ki)}if(!ne||j||!(z>0))return;z*=2.8;let ue=Xi(D),Se=ei(L),Ce=Q||.07,Ve=Math.max(.2,N||1.2),Gt=d.createGain();Gt.gain.setValueAtTime(1e-4,ue),Gt.gain.linearRampToValueAtTime(z,ue+Ce),Gt.gain.setTargetAtTime(z*.7,ue+Ce,.35),Gt.gain.setTargetAtTime(1e-4,ue+Ve,.18);let vn=d.createBiquadFilter();vn.type="lowpass",vn.Q.value=.4,vn.frequency.value=Math.min(Z?3200:2400,Se*(Z||3.2)),vn.connect(Gt),[[Se,"sawtooth",.5],[Se,"triangle",.6],[Se/2,"triangle",.45]].forEach(function(Ki){let na=d.createOscillator(),Nf=d.createGain();na.type=Ki[1],na.frequency.value=Ki[0],Nf.gain.value=Ki[2],na.connect(Nf),Nf.connect(vn),na.start(ue),na.stop(ue+Ve+1.3)});let Li=d.createGain();Gt.connect(Li),Ue.push({g:Li,von:ue,bis:ue+Ve+1.4});let ws=d.createGain();ws.gain.value=.5,Li.connect(ws),ws.connect(v),Li.connect(T)}function fs(L){Ue.forEach(z=>{z.bis>L&&z.g.gain.setTargetAtTime(0,L,.045)}),Ue=[]}let ea=l?.45:.25,ds=[],Le=0,De=-9;function Me(L,z,D){if(!(z<d.currentTime+.03)&&(ds.push({g:L,von:z,bis:D}),ds.length>120)){let N=d.currentTime;ds=ds.filter(Q=>Q.von>N)}}function Ge(L){ds.forEach(function(z){z.von>L+.012&&(z.g.gain.cancelScheduledValues(L),z.g.gain.setValueAtTime(0,L))}),ds=[],Ue=Ue.filter(function(z){return z.von>L+.012?(z.g.gain.cancelScheduledValues(L),z.g.gain.setValueAtTime(0,L),!1):!0})}function Pt(L){for(cn<L-.5&&(cn=L+.02);cn<L-.06;)St%8===0&&(St>>3)%4===0&&un++,St++,cn+=dt;for(;cn<L+ea;)(c==="t"?av:c==="u"?lv:Er)(cn),cn+=dt}function he(L,z,D){if(!ne||j||!(z>0))return;z*=1.3;let N=Xi(D),Q=ei(L),Z=d.createOscillator(),ue=d.createOscillator(),Se=d.createGain(),Ce=d.createGain();Z.type="sine",Z.frequency.value=Q,ue.type="sine",ue.frequency.value=Q*2,Se.gain.value=.5,ue.connect(Se),Se.connect(Ce),Z.connect(Ce),Ce.gain.setValueAtTime(1e-4,N),Ce.gain.exponentialRampToValueAtTime(z,N+.005),Ce.gain.exponentialRampToValueAtTime(1e-4,N+1.1);let Ve=d.createGain();Ve.gain.value=.4,Ce.connect(v),Ce.connect(Ve),Ve.connect(T),Z.start(N),ue.start(N),Z.stop(N+1.2),ue.stop(N+1.2);let Gt=d.createBufferSource(),vn=d.createBiquadFilter(),Li=d.createGain();Gt.buffer=sn,vn.type="lowpass",vn.frequency.value=260,vn.Q.value=.7,Li.gain.setValueAtTime(z*1.2,N),Li.gain.exponentialRampToValueAtTime(1e-4,N+.22),Gt.connect(vn),vn.connect(Li),Li.connect(v),Gt.start(N),Me(Ce,N,N+1.2),Me(Li,N,N+.3)}function xt(L,z,D){if(!ne||j||!(z>0))return;z*=2.6;let N=Xi(D),Q=ei(L),Z=d.createGain(),ue=d.createBiquadFilter();Z.gain.setValueAtTime(1e-4,N),Z.gain.exponentialRampToValueAtTime(z,N+.01),Z.gain.exponentialRampToValueAtTime(1e-4,N+.24),ue.type="lowpass",ue.frequency.value=1e3,ue.Q.value=.5,ue.connect(Z),[[Q,.6],[Q*2,.3]].forEach(function(Ce){let Ve=d.createOscillator(),Gt=d.createGain();Ve.type="sawtooth",Ve.frequency.value=Ce[0],Gt.gain.value=Ce[1],Ve.connect(Gt),Gt.connect(ue),Ve.start(N),Ve.stop(N+.3)});let Se=d.createGain();Se.gain.value=.6,Z.connect(Se),Se.connect(v),Z.connect(T),Me(Z,N,N+.3)}function An(L,z){if(!ne||j||!(L>0))return;let D=Xi(z),N=d.createBufferSource(),Q=d.createBiquadFilter(),Z=d.createGain();N.buffer=Ye,Q.type="bandpass",Q.frequency.value=1500,Q.Q.value=.6,Z.gain.setValueAtTime(L,D),Z.gain.exponentialRampToValueAtTime(1e-4,D+.045),N.connect(Q),Q.connect(Z),Z.connect(v),Z.connect(T),N.start(D),Me(Z,D,D+.1)}function ci(L,z,D){if(!ne||j)return;let N=Xi(z),Q=d.createBufferSource(),Z=d.createBiquadFilter(),ue=d.createGain();Q.buffer=Te,Q.loop=!0,Z.type="bandpass",Z.frequency.value=2600,Z.Q.value=.4,ue.gain.setValueAtTime(1e-4,N),ue.gain.exponentialRampToValueAtTime(L,N+D),ue.gain.exponentialRampToValueAtTime(1e-4,N+D+.08),Q.connect(Z),Z.connect(ue),ue.connect(v),ue.connect(T),Q.start(N),Q.stop(N+D+.2)}function Bn(L,z,D,N,Q,Z,ue){(ue||jr)[L].forEach(function(Se){gt(Se[0],N,z+Se[1]*D,Se[2]*D*.95),Z&&gt(Se[0]-12,N*.55,z+Se[1]*D,Se[2]*D*.95,.06,4.2),Q&&Jt(ei(Se[0]+12)/bn,N*.5,Math.max(0,z+Se[1]*D-d.currentTime),2.2,Ue)})}function Fi(L,z,D,N,Q,Z){if(!le){let vn=document.querySelector(".lw-weg");le=Math.max(4e3,(vn?vn.offsetHeight:0)-innerHeight)}let ue=Sn<0?0:z-Sn,Se=Math.abs(ue)*le,Ce=ue>0;Sn=z,Hn=z,Rt=N?5:z<P.ideen[0]?0:z<P.ring[0]?1:z<P.zuend?2:z<P.linie?3:4,z<P.loesungen-.02?Cn=0:z>=P.linie&&(Cn=8),z<P.ideen[0]?on=0:z>=P.ring[0]&&(on=1),Ti=Rt===4?p((z-P.linie)/(re-P.linie),0,1):0,yt=f(.84,.97,z),Dn+=(Z-Dn)*(1-Math.exp(-L*4));let Ve=Math.min(1,Dn*1.6);Zt+=(Ve-Zt)*(1-Math.exp(-L*(Ve>Zt?5:.7))),Ut&&Q<Ct&&(Zt=Math.max(Zt,.7));let Gt=Rt===4&&!Ut?f(.93,.985,Ti):0;(Math.abs(Gt-At)>.03||Gt===0!=(At===0))&&(At=Gt,pe||v.gain.setTargetAtTime(kn(),Q,.08)),c==="r"?ni(Se,Ce,Q):Pt(Q)}function ni(L,z,D){if(Rt===0||Rt===2)Be!==0&&D>Ui&&qt(0),_i=0;else if(Rt===1){let Q=Math.min(3,Math.floor(on*4));Q!==_i&&(_i=Q,qt(Q),z&&(gt(Ln[Q]+12,.05,0,2.8,.25),he(Ln[Q],.12)))}let N=-1;if(Rt===4&&Ti<.93&&(N=Math.min(31,Math.floor(Ti/.93*32))),N!==xi){if(N>=0&&z&&D-ti>.05){ti=D;let Q=N>>3;Q!==mn&&(mn=Q,qt([0,2,1,0][Q]),gt([69,72,74,76][Q],.06+.012*Q,0,2.4,.12),he(hs[Q],.22+.06*Q)),xt(hs[Q]+(N%2?12:0),(.05+.05*Ti)*(N%4===0?1.3:1)),N%4===2&&he(hs[Q],.08+.12*Ti),N===26&&ci(.05,0,1.2)}xi=N}if(Rt!==4&&(mn=-1),(Rt===3||Rt===5)&&D>Ui){Ft+=L;let Q=Rt===3?115:95*(1+1.5*yt);if(Ft>=Q&&(Ft=0,D-ti>.07)){ti=D;let Z=Vn%16,ue=1-.65*yt;Rt===5&&Z===0&&Vn>0&&(pn=(pn+1)%4,qt(pn),he(Ln[pn],.2*ue),yt<.3&&D-ai>1.7&&(ai=D,Bn(pn,D+.02,.36,.06,!1))),xt(Ln[Be]+[0,12,7,12][Z%4],Rt===3?.03+.03*Dn:(.035+.045*Dn)*ue),Vn++}}else Ft=0}function Er(L){let z=St%8,D=(St>>3)%4;z===0&&D===0&&un++;let N=Rt===0||Rt===2||Rt===4&&Ti>.55,Q=N?0:D,Z=Ln[Q],ue=Zt,Se=1-.7*yt;if(z===0&&Q!==Be&&qt(Q,L),Rt===0)z===0&&he(38,.04,L);else if(Rt===1)z===0&&(he(Z,.07+.1*ue,L),gt(Z+12,.023+.016*on,L,dt*7,.3)),ue>.12&&xt(Z+(z%2?12:0),.02+.035*ue,L);else if(Rt===2){let Ce=f(P.ring[0],P.zuend,Hn);z%2===0&&he(z%4?45:38,.06+.2*Ce,L),xt(38+(z%2?12:0),.03+.05*Ce,L),z===0&&gt(57,.04+.03*Ce,L,dt*7,.2)}else if(Rt===3)z===0?he(Z,.16+.1*ue,L):z===4&&he(Z,.07+.06*ue,L),xt(Z+(z%2?12:0),.03+.04*ue,L),z===0&&Cn>=[1,3,5,7][D]&&Bn(D,L,dt*2,.05+.03*ue+.004*Cn,Cn>=7);else if(Rt===4){let Ce=Ti;if(At<.5){z===0||z===4||Ce>.5&&(z===3||z===6)?he(Z,(z===0?.2:.12)+.14*Ce,L):Ce>.72&&he(38,.05+.5*(Ce-.72),L),Ce>.84&&he(38,.04+.45*(Ce-.72),L+dt/2),xt(Z+(z%2?12:0),.045+.05*Ce,L),Ce>.3&&(An(.012+.035*Ce,L),An(.008+.025*Ce,L+dt/2));let Ve=Math.min(3,Math.floor(Ce*4));if(Ve!==mn||z===0&&L-ae>dt*3.5){let Gt=Ve!==mn;mn=Ve,ae=L,gt([69,72,74,76][Ve],.06+.04*Ce,L,dt*(Gt&&z?5:7.5),.1),Ve===3&&(gt(64,.05,L,dt*7.5,.12),gt(57,.05,L,dt*7.5,.12))}}}else{let Ce=(.25+.75*ue)*Se,Ve=[.4,0,0,.16,.28,0,.2,0][z],Gt=un===1&&Nt,vn=Math.abs(L-De)>.05;Ve&&vn&&(yt<.6||z===0)&&he(Z,Ve*Ce,L),Gt&&z===0&&he(Z-12,.19*Ce,L),yt<.6&&vn&&xt(Z+(z%2?12:0),(.03+.05*ue)*Se,L),z===0&&(un%2===1&&yt<.5?Bn(D,L,dt*2,(.05+.05*ue)*Se,!0,Gt):gt(Z+24,(.035+.02*ue)*Se,L,dt*7.5,.25)),un%2===0&&(z===2||z===5)&&yt<.6&&Jt(it[4+St*3%6],.03*Ce,Math.max(0,L-d.currentTime),2)}Rt!==4&&(mn=-1),St++}let js=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],ta=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Jo=[69,67,74,76],Qo=[[66,67,71,74],[69,72,74,76]],Xa=[0,7,12,0,7,12,0,7],Za=[1.4,.8,.85,1.25,.8,.85,1.25,.8],Sc=0;function jo(L,z,D,N,Q){xt(L+12+Xa[N],z*Za[N],D),Q&&xt(L+24+Xa[N],z*Za[N]*.45,D)}function mm(L){let z=Math.max(L,cn);for(;z-dt>L+.01;)z-=dt;z-se>dt*.9&&(se=z,he(Ln[Be],.14,z),xt(Ln[Be]+12,.07,z))}function gm(L,z){let D=d.createBufferSource(),N=d.createBiquadFilter(),Q=d.createGain();D.buffer=ri(1.3,1.8),N.type="highpass",N.frequency.value=3200,N.Q.value=.5,Q.gain.setValueAtTime(1e-4,L),Q.gain.exponentialRampToValueAtTime(z,L+.03),Q.gain.exponentialRampToValueAtTime(1e-4,L+1.25),D.connect(N),N.connect(Q),Q.connect(v),Q.connect(T),D.start(L)}function av(L){let z=St%8,D=(St>>3)%4;z===0&&D===0&&un++,bn!==1&&Rt!==5&&z===0&&(bn=1,Be=-1);let N=Rt===0||Rt===2?0:Rt===4&&Ti>.55?1:D,Q=Ln[N],Z=Zt,ue=1-.7*yt;if(z===0&&N!==Be&&qt(N,L),Rt===0)z===0&&he(41,.04,L);else if(Rt===1)z===0&&(he(Q,.07+.1*Z,L),gt(Q+12,.023+.016*on,L,dt*7,.3),gt(Q+19,.011+.01*on,L,dt*7,.4)),Z>.12&&xt(Q+(z%2?12:0),.02+.035*Z,L);else if(Rt===2){let Se=f(P.ring[0],P.zuend,Hn);z%2===0&&he(z%4?36:41,.06+.2*Se,L),xt(41+(z%2?12:0),.03+.05*Se,L),z===0&&gt(60,.04+.03*Se,L,dt*7,.2)}else if(Rt===3)z===0?he(Q,.16+.1*Z,L):z===4&&he(Q,.07+.06*Z,L),xt(Q+[0,12,7,12][z%4],.03+.04*Z,L),z===0&&Cn>=[1,3,5,7][D]&&Bn(D,L,dt*2,.05+.03*Z+.004*Cn,Cn>=7,!1,js);else if(Rt===4){let Se=Ti;z===0||z===4||Se>.5&&(z===3||z===6)?he(Q,(z===0?.2:.12)+.14*Se,L):Se>.72&&he(36,.05+.5*(Se-.72),L),Se>.84&&he(36,.04+.45*(Se-.72),L+dt/2),xt(Q+(z%2?12:0),.045+.05*Se,L),Se>.3&&(An(.012+.035*Se,L),An(.008+.025*Se,L+dt/2));let Ce=Math.min(3,Math.floor(Se*4));if(Ce!==mn||z===0&&L-ae>dt*3.5){let Ve=Ce!==mn;mn=Ce,ae=L,gt([67,72,74,76][Ce],.06+.04*Se,L,dt*(Ve&&z?5:7.5),.1),Ce===3&&(gt(72,.042,L,dt*7.5,.12),gt(67,.042,L,dt*7.5,.12),gt(60,.036,L,dt*7.5,.12))}}else{let Se=(.25+.75*Z)*ue,Ce=[.42,0,0,.14,.28,0,.2,.1][z],Ve=un===1&&Nt,Gt=un%2===1;Ce&&(yt<.6||z===0)&&he(Q,Ce*Se,L),Ve&&z===0&&he(Q-12,.19*Se,L),yt<.6&&xt(Q+[0,12,7,12][z%4],(.03+.05*Z)*ue,L),z===0&&(yt<.5?(gt(Q+12,(.026+.02*Z)*ue,L,dt*7.5,.2,4.5),Bn(D,L,dt*2,(.05+.05*Z)*ue,Gt||Ve,!Gt||Ve,Gt?js:ta)):gt(Q+24,(.035+.02*Z)*ue,L,dt*7.5,.25))}Rt!==4&&(mn=-1),St++}function ov(L,z,D){let N=dt*2;if(L==="ring")gt(48,.05,0,3.2,.3),gt(55,.04,0,3.2,.3),he(48,.22);else if(L==="muendung")Cn=Math.max(Cn,Math.min(8,z+1)),mm(D);else if(L==="zuenden2")bn=1,Ge(D),Cn=0,Rt=3,St=0,cn=D+.03,he(29,.28),Bn(0,D+.04,N,.08,!0,!1,js);else if(L==="bruch"){let Q=D+2*N;bn=1,Ge(D),fs(D),Rt=5,St=0,un=0,Nt=!0,cn=Q,Zt=Math.max(Zt,.8),Ct=Q+8*N,mn=-1,At=0,pe||v.gain.setTargetAtTime(kn(),D,.015),qt(0,D),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(Z=>gt(Z[0],Z[1],D+.015,N*2.3,.045,Z[2])),he(41,.3,D+.015),he(41,.15,D+N),xt(41,.07,D+N),he(48,.2,D+1.5*N),xt(48,.08,D+1.5*N),he(48,.25,D+1.75*N),xt(53,.09,D+1.75*N),ci(.035,D+.9*N,1.05*N)}else if(L==="werk"){let Q=D+2*N;Ge(D),fs(D),bn=z?Math.pow(2,2/12):1,St=0,un=0,Nt=!0,cn=Q,Zt=Math.max(Zt,.7),Ct=Q+8*N,qt(0,D),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(Z=>gt(Z[0],Z[1],D+.012,N*2.2,.04,Z[2])),he(41,.4,D+.012),he(29,.2,D+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(Z=>Jt(ei(Z[0])/bn,Z[1],.015,4.5)),gm(D,.06),he(36,.14,D+N),he(36,.19,D+1.5*N),xt(48,.07,D+1.5*N),he(36,.25,D+1.75*N),xt(48,.09,D+1.75*N),ci(.03,D+.9*N,1.05*N)}}function lv(L){let z=St%8,D=(St>>3)%4;z===0&&D===0&&un++;let N=Rt===0||Rt===2||Rt===4&&Ti>.55,Q=N?0:D,Z=Ln[Q],ue=Zt,Se=1-.7*yt,Ce=z===0||z===3||z===6;if(z===0&&Q!==Be&&qt(Q,L),Rt===0)z===0&&he(38,.04,L);else if(Rt===1)z===0&&(he(Z,.07+.1*ue,L),gt(Z+12,.022+.015*on,L,dt*7,.3),gt(Z+19,.013+.012*on,L,dt*7,.4)),ue>.12&&jo(Z,.018+.03*ue,L,z);else if(Rt===2){let Ve=f(P.ring[0],P.zuend,Hn);Ce&&he(38,.06+.2*Ve,L),jo(38,.03+.045*Ve,L,z),z===0&&(gt(57,.04+.03*Ve,L,dt*7,.2),gt(50,.03+.02*Ve,L,dt*7,.2))}else if(Rt===3){if(z===0?he(Z,.16+.1*ue,L):Ce&&he(Z,.06+.06*ue,L),jo(Z,.028+.038*ue,L,z,Cn>=5),z===0&&Cn>=[1,3,5,7][D]){let Ve=Jo[D];gt(Ve,.045+.03*ue+.004*Cn,L,dt*7.5,.2,4),gt(Ve-12,.03+.015*ue,L,dt*7.5,.25,4),Cn>=7&&Jt(ei(Ve+12)/bn,.03,Math.max(0,L-d.currentTime),2.6,Ue)}}else if(Rt===4){let Ve=Ti;Ce?he(Z,(z===0?.2:.11)+.14*Ve,L):Ve>.72&&he(38,.05+.5*(Ve-.72),L),Ve>.84&&he(38,.04+.45*(Ve-.72),L+dt/2),jo(Z,.04+.045*Ve,L,z,Ve>.4),Ve>.3&&(An(.012+.035*Ve,L),An(.008+.025*Ve,L+dt/2));let Gt=Math.min(3,Math.floor(Ve*4));if(Gt!==mn||z===0&&L-ae>dt*3.5){let vn=Gt!==mn;mn=Gt,ae=L,gt([69,71,74,76][Gt],.06+.04*Ve,L,dt*(vn&&z?5:7.5),.1),Gt===3&&(gt(69,.05,L,dt*7.5,.12),gt(62,.05,L,dt*7.5,.12))}}else{let Ve=(.25+.75*ue)*Se,Gt=[.44,0,0,.24,0,0,.3,0][z],vn=un===1&&Nt,Li=vn||Sc>0;if(Gt&&(yt<.6||z===0)&&he(Z,Gt*Ve,L),z===0&&(vn||ue>.5)&&he(Z-12,.17*Ve,L),yt<.6&&(jo(Z,(.03+.045*ue)*Se,L,z,Li||ue>.35),ue>.3&&z%2&&An(.008+.02*ue,L)),z===0){let ws=Qo[(un+1)%2][D],Ki=(.05+.045*ue)*Se;yt<.5?(gt(ws,Ki,L,dt*7.6,.16,4),gt(ws-12,Ki*.6,L,dt*7.6,.2,4.2),gt(Z+12,Ki*.5,L,dt*7.6,.25,4.5),(Li||un%2===0)&&Jt(ei(ws+12)/bn,Ki*.5,Math.max(0,L-d.currentTime),3,Ue)):gt(Z+24,(.035+.02*ue)*Se,L,dt*7.5,.25)}}Rt!==4&&(mn=-1),St++}function cv(L,z,D){let N=dt*2;if(L==="ring")gt(45,.05,0,3.2,.3),gt(52,.04,0,3.2,.3),he(45,.22);else if(L==="muendung")Cn=Math.max(Cn,Math.min(8,z+1)),mm(D);else if(L==="zuenden2")Ge(D),Cn=0,Rt=3,St=0,cn=D+.03,Sc=0,he(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(Q=>gt(Q[0],Q[1],D+.04,N*3.4,.08,4));else if(L==="bruch"){let Q=D+2*N;Ge(D),fs(D),Rt=5,St=0,un=0,Nt=!0,Sc=0,cn=Q,Zt=Math.max(Zt,.8),Ct=Q+8*N,mn=-1,At=0,pe||v.gain.setTargetAtTime(kn(),D,.015),qt(0,D),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(Z=>gt(Z[0],Z[1],D+.015,N*2.3,.045,Z[2])),he(38,.3,D+.015),xt(50,.06,D+N),xt(57,.075,D+1.5*N),xt(62,.09,D+1.75*N),An(.03,D+1.5*N),An(.04,D+1.75*N),ci(.035,D+.9*N,1.05*N)}else if(L==="werk"){let Q=D+2*N;Ge(D),fs(D),St=0,un=0,Nt=!0,Sc=z?1:0,cn=Q,Zt=Math.max(Zt,.7),Ct=Q+8*N,qt(0,D),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(Z=>gt(Z[0],Z[1],D+.012,N*2.6,.03,Z[2])),he(38,.42,D+.012),he(26,.24,D+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(Z=>Jt(ei(Z[0])/bn,Z[1],.015,5)),gm(D,.055),An(.025,D+1.5*N),An(.035,D+1.75*N),ci(.03,D+.8*N,1.15*N)}}function uv(L,z,D){if(c==="t"){ov(L,z,D);return}if(c==="u"){cv(L,z,D);return}if(L==="ring"?(gt(45,.05,0,3.2,.3),gt(52,.04,0,3.2,.3),he(45,.22)):L==="muendung"&&(Cn=Math.max(Cn,Math.min(8,z+1))),L==="werk"&&c==="r"&&(he(38,.45),he(26,.25),z===0?(qt(3),[48,55,64].forEach(N=>gt(N,.06,0,3,.1))):(qt(0),[50,57,62].forEach(N=>gt(N,.06,0,3,.1))),pn=Be,Vn=1,ai=D),c==="r"){if(L==="zuenden2")Cn=0,qt(0),he(38,.45),he(26,.28),Bn(0,D+.06,.3,.085,!0),ai=D;else if(L==="muendung"){let N=z%4;qt(N),he(Ln[N],z>=4?.3:.16),Bn(N,D+.03,.27,z>=4?.08:.06,z>=4),ai=D,Vn=0}else if(L==="bruch"){Rt=5,Vn=0,pn=0,Ft=0;let N=.7,Q=4*N,Z=D+.3;Ui=Z+4*Q+2.5;for(let Se=0;Se<4;Se++){let Ce=Z+Se*Q;qt(Se,Ce),Bn(Se,Ce,N,.1,!0),he(Ln[Se],.42,Ce),he(Ln[Se],.2,Ce+2*N),he(Ln[Se],.14,Ce+3.5*N);for(let Ve=0;Ve<8;Ve++)xt(Ln[Se]+(Ve%2?12:0),.05,Ce+Ve*N/2)}let ue=Z+4*Q;qt(0,ue),gt(74,.11,ue,3.2),gt(62,.08,ue,3.2),he(38,.5,ue),he(26,.3,ue),Jt(ei(86),.06,ue-d.currentTime,4)}}else if(L==="zuenden2")Ge(D),Cn=0,Rt=3,St=0,cn=D+.03,he(26,.28),Bn(0,D+.04,dt*2,.08,!0);else if(L==="muendung"){let N=Math.max(D,cn);for(;N-dt>D+.01;)N-=dt;N-se>dt*.9&&(se=N,he(Ln[Be],.14,N),xt(Ln[Be]+12,.07,N))}else if(L==="bruch"){let N=dt*2,Q=D+2*N;Ge(D),Rt=5,St=0,un=0,Nt=!0,cn=Q,Zt=Math.max(Zt,.8),Ct=Q+8*N,mn=-1,fs(D),At=0,pe||v.gain.setTargetAtTime(kn(),D,.015),qt(0,D),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(Z=>gt(Z[0],Z[1],D+.015,N*2.3,.045,Z[2])),he(38,.3,D+.015),he(38,.15,D+N),xt(38,.07,D+N),he(45,.2,D+1.5*N),xt(45,.08,D+1.5*N),he(45,.25,D+1.75*N),xt(50,.09,D+1.75*N),ci(.035,D+.9*N,1.05*N)}else if(L==="werk"){let N=dt*2,Q=Ln[Be]||38,Z=0;for(let ue=cn-dt;ue>D+.012;ue-=dt)Z++;Ge(D),fs(D);for(let ue=1;ue<=Z;ue++)(St-ue)%32===0&&un--;St=Math.max(0,St-Z),cn=D+.012,De=cn,Nt=!1,Zt=Math.max(Zt,.6),Ct=D+4*N,[[Q,.05,5.5],[Q+12,.06,5],[Q+19,.05,5],[Q+24,.06,4],[Q+31,.045,3.4],[Q+36,.05,3.2]].forEach(ue=>gt(ue[0],ue[1],D+.012,N*2.1,.04,ue[2])),he(Q,.4,D+.012),he(Q-12,.2,D+.012),[[Q+36,.085],[Q+43,.07],[Q+48,.055]].forEach((ue,Se)=>Jt(ei(ue[0]),ue[1],.015+Se*.012,4.2));{let ue=d.createBufferSource(),Se=d.createBiquadFilter(),Ce=d.createGain();ue.buffer=ri(1.3,1.8),Se.type="highpass",Se.frequency.value=2600,Se.Q.value=.5,Ce.gain.setValueAtTime(1e-4,D),Ce.gain.exponentialRampToValueAtTime(.055,D+.03),Ce.gain.exponentialRampToValueAtTime(1e-4,D+1.2),ue.connect(Se),Se.connect(Ce),Ce.connect(v),Ce.connect(T),ue.start(D)}}}function Ff(){if(!d)return;let L=d.currentTime,z=[.17,.13,.1*ye,.085*ye,.07*ye];V.forEach((D,N)=>{D.g.gain.setTargetAtTime(z[N],L,1.4)}),_.frequency.setTargetAtTime(230+2500*Math.pow(ye,1.4),L,1)}function vm(){if(j||!d&&!Os())return!1;if(d.state==="suspended"&&d.resume(),!ne){ne=!0,v.gain.setTargetAtTime(kn(),d.currentTime,.9),Ff();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Ut&&!Le&&(Le=setInterval(function(){ne&&!j&&!pe&&!document.hidden&&d.state==="running"&&Sn>=0&&Pt(d.currentTime)},90)),!0}return{start:vm,laeuft:()=>ne&&!j,aus:()=>j,voraus:()=>d&&Ut?+(cn-d.currentTime).toFixed(3):null,schalte(){j=!j;try{sessionStorage.setItem("lw-ton",j?"aus":"an")}catch{}return j?(d&&v.gain.setTargetAtTime(0,d.currentTime,.15),ne=!1):vm(),!j},takt(L,z,D,N,Q){if(!ne||j)return;let Z=d.currentTime;Math.abs((Q||0)-fe)>.02&&(fe=Q||0,pe||v.gain.setTargetAtTime(kn(),Z,2.2));let ue=N?(.35+.65*f(re+.005,.62,z))*(1-.72*f(.84,.97,z)):0;Math.abs(ue-ye)>.02&&(ye=ue,Ff());let Se=Math.min(1,Math.abs(D)*9);F.gain.setTargetAtTime(Se*.16,Z,.12),J.frequency.setTargetAtTime(350+Se*1500,Z,.2),dn&&Fi(L,z,D,N,Z,Se);{let Ce=z>=P.eng[0]&&z<P.zuend?Math.floor((z-P.eng[0])/(P.zuend-P.eng[0])*6):-1;Ce>yn&&Ce>=0&&D>0&&(Jt(Ht[Ce],.03+.006*Ce,0,1.3),dn&&he(Ce%2?Tt+7:Tt,.1+.035*Ce)),yn=Ce}if(st+=L,!dn&&st>13&&(st=0,Be=(Be+1)%$t.length,V.forEach((Ce,Ve)=>Ce.os.forEach(Gt=>Gt.frequency.setTargetAtTime($t[Be][Ve],Z,1.3)))),bt-=L*(1+Se*2),bt<=0){bt=((N?.7:1.8)+Math.random()*(N?1.9:3.2))*(1+2.5*fe);let Ce=N?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);Jt(it[Ce]*(Be===1&&!dn?.943874:1),(N?.05:.035)*(1-.5*fe),0,3)}},ereignis(L,z){if(!ne||j)return;let D=d.currentTime;if(dn&&uv(L,z,D),L==="bruch"){let N=d.createOscillator(),Q=d.createGain();N.type="sine",N.frequency.setValueAtTime(96,D),N.frequency.exponentialRampToValueAtTime(30,D+1.5);let Z=Ut?.6:1;Q.gain.setValueAtTime(.9*Z,D),Q.gain.exponentialRampToValueAtTime(1e-4,D+2),N.connect(Q),Q.connect(v),N.start(D),N.stop(D+2.1);let ue=d.createBufferSource(),Se=d.createBiquadFilter(),Ce=d.createGain();ue.buffer=ri(1.6,1.5),Se.type="lowpass",Se.frequency.setValueAtTime(8e3,D),Se.frequency.exponentialRampToValueAtTime(160,D+1.4),Ce.gain.value=.4*Z,ue.connect(Se),Se.connect(Ce),Ce.connect(v),Ce.connect(T),ue.start(D),(c==="u"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((Ve,Gt)=>Jt(Ve,.11*(Z<1?.7:1),.03+Gt*.07,4.5)),ye=.5,Ff()}else if(L==="werk"&&!Ut){let N=d.createOscillator(),Q=d.createGain();N.type="sine",N.frequency.setValueAtTime(110,D),N.frequency.exponentialRampToValueAtTime(41,D+1.2),Q.gain.setValueAtTime(.55,D),Q.gain.exponentialRampToValueAtTime(1e-4,D+1.6),N.connect(Q),Q.connect(v),N.start(D),N.stop(D+1.7);let Z=d.createBufferSource(),ue=d.createBiquadFilter(),Se=d.createGain();Z.buffer=ri(1.3,1.8),ue.type="lowpass",ue.frequency.setValueAtTime(400,D),ue.frequency.exponentialRampToValueAtTime(5200,D+.5),Se.gain.value=.16,Z.connect(ue),ue.connect(Se),Se.connect(v),Se.connect(T),Z.start(D),(c==="s"?z?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:z?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Ce,Ve)=>Jt(Ce,.1-Ve*.012,.04+Ve*.09,4.2))}else if(L==="ring"){Jt(1174.66,.075,0,3.6),Jt(2349.32,.04,.02,3),Jt(1760,.035,.09,3.2);let N=d.createBufferSource(),Q=d.createBiquadFilter(),Z=d.createGain();N.buffer=ri(1.1,1.6),Q.type="bandpass",Q.Q.value=1.1,Q.frequency.value=1500,Z.gain.setValueAtTime(1e-4,D),Z.gain.exponentialRampToValueAtTime(.04,D+.12),Z.gain.exponentialRampToValueAtTime(1e-4,D+1),N.connect(Q),Q.connect(Z),Z.connect(v),Z.connect(T),N.start(D)}else if(L==="enger")Jt(587.33,.03,.1,2);else if(L==="zuenden2"){let N=d.createOscillator(),Q=d.createOscillator(),Z=d.createGain();N.type="sine",Q.type="sine",N.frequency.value=65.41,Q.frequency.value=130.81;let ue=d.createGain();ue.gain.value=.3,Q.connect(ue),ue.connect(Z),Z.gain.setValueAtTime(1e-4,D),Z.gain.exponentialRampToValueAtTime(.4,D+.02),Z.gain.exponentialRampToValueAtTime(1e-4,D+1.4),N.connect(Z),Z.connect(v),Z.connect(T),N.start(D),Q.start(D),N.stop(D+1.5),Q.stop(D+1.5);let Se=d.createBufferSource(),Ce=d.createBiquadFilter(),Ve=d.createGain();Se.buffer=ri(.7,3),Ce.type="lowpass",Ce.frequency.value=1500,Ce.Q.value=.5,Ve.gain.value=.13,Se.connect(Ce),Ce.connect(Ve),Ve.connect(v),Ve.connect(T),Se.start(D),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((Gt,vn)=>Jt(Gt[0],Gt[1],.02+vn*.045,4.2))}else if(L==="muendung"){let N=it[2+z%8];Jt(N,.05,0,3.4),Jt(N*1.5,.018,.06,2.6);let Q=d.createOscillator(),Z=d.createGain();Q.type="sine",Q.frequency.value=N/4,Z.gain.setValueAtTime(1e-4,D),Z.gain.exponentialRampToValueAtTime(.07,D+.12),Z.gain.exponentialRampToValueAtTime(1e-4,D+1.6),Q.connect(Z),Z.connect(v),Q.start(D),Q.stop(D+1.7)}else if(L==="zuenden")Jt(1174.66,.11,0,3.6),Jt(2349.32,.035,.015,2.2),Jt(1760,.045,.11,3.2);else if(L==="welle")Jt(it[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(L==="tipp")Jt(it[4+z%9],.016,0,.8);else if(L==="funke")Jt(1174.66,.09,0,3),Jt(1760,.06,.12,3.4);else if(L==="feld")Jt(1174.66,.045,0,2.6),Jt(1760,.03,.12,2.8);else if(L==="bahn")Jt(it[2+z%7],.04,0,2.2);else if(L==="idee")on=p(z,0,1);else if(L==="wunsch"){let N=_n[Math.min(_n.length-1,Math.floor(on*_n.length))];Qr(N,.13),Jt(N*1.5,.04,.07,2.2)}},ducke(L){pe=L,d&&ne&&v.gain.setTargetAtTime(kn(),d.currentTime,L?Ut?.7:.25:.8)},pegel(){if(!B)return 0;let L=new Float32Array(B.fftSize);B.getFloatTimeDomainData(L);let z=0;for(let D=0;D<L.length;D++)z+=L[D]*L[D];return Math.sqrt(z/L.length)},zustand(){return d?d.state:"keiner"},messer(){return B},leiser(){return fe},stille(L){Math.abs(L-zn)<.01||(zn=L,d&&ne&&!pe&&v.gain.setTargetAtTime(kn(),d.currentTime,.6))},stilleWert(){return zn}}})(r);function Zs(c){let d=c.length,v=[];for(let _=0;_<d;_++){let T=c[Math.max(0,_-1)],B=c[Math.min(d-1,_+1)],V=(B[1]-T[1])/(B[0]-T[0]);if(_>0&&_<d-1){let F=(c[_][1]-T[1])/(c[_][0]-T[0]),J=(B[1]-c[_][1])/(B[0]-c[_][0]);V=F*J<=0?0:Math.sign(F)*Math.min(Math.abs(V),3*Math.abs(F),3*Math.abs(J))}v.push(V)}return function(_){let T=0;for(;T<d-2&&_>c[T+1][0];)T++;let B=c[T],V=c[T+1],F=V[0]-B[0],J=p((_-B[0])/F,0,1),j=J*J,ne=j*J;return(2*ne-3*j+1)*B[1]+(ne-2*j+J)*F*v[T]+(-2*ne+3*j)*V[1]+(ne-j)*F*v[T+1]}}let Mg=1.35,dp=.25,Xh=[5,5],Zh=null,Uo=null,pp=null,mp=null,gp=null,vp=null,xp=null,_p=null,yp=null,Na=45,bg=112;function Sg(){let c=kt.aspect,d=Math.tan(Na*Math.PI/360),v=c<.8;Xh=Ze.map(Be=>Math.max(Be.b/((v?.94:.7)*2*d*c),Be.h/(.62*2*d)));let[_,T]=Ze,B=Xh,V=qe,F=P,J=v?1.25:1;Uo=Zs([[0,ie],[F.auftakt,ie+.1],[F.ideen[0],Re],[.106,Re+(ct-Re)*.205],[.13,Re+(ct-Re)*.494],[.152,Re+(ct-Re)*.759],[F.ideen[1],ct],[F.zuend,_t],[F.schuss,_t+Ot],[F.loesungen,_t+Ot+.55],[F.linie,Ae(Vt-1)+.35],[.32,-2.3],[.347,-1.15],[F.eintritt,Ke-.05],[F.bruch,0],[.378,3.4],[.392,5.2],[F.faecher,7.6],[F.lenken[0],A],[F.lenken[1],$],[F.bahnen,$+2.2],[.62,_.oben_s-2.8],[F.werk1[0],_.oben_s],[F.werk1[1],_.unten_s+.4],[F.werk1[2],_.unten_s+1.3],[F.andere,_.unten_s+4.8],[.762,T.oben_s-3.85],[F.werk2[0],T.oben_s],[F.werk2[1],T.unten_s+.4],[F.werk2[2],T.unten_s+1.3],[.875,T.unten_s+5],[.915,V-2.5],[F.schluss,V],[.945,V+1.5],[1,V+3]]);let j=v?.74:1,ne=[[0,.05,4.4],[F.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[F.ideen[1],.03,6.4],[.1815,-.02,5.95],[F.zuend,-.06,5],[F.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Be=>[Be[0],Uo(Be[0])-Be[1]*2*Be[2]*j*d,Be[2]*j]),pe=Be=>[Be,Uo(Be)-Mg];Zh=Zs(ne.map(Be=>[Be[0],Be[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],pe(.408),pe(F.faecher),pe(F.lenken[0]),pe(F.lenken[1]),pe(F.bahnen),pe(.62),[.638,_.s-2.9],[F.werk1[1],_.s-.12],[F.werk1[2],_.s+.45],pe(F.andere),pe(.762),[.779,T.s-3],[F.werk2[1],T.s-.12],[F.werk2[2],T.s+.45],pe(.875),[.915,V-3.2],[.935,V-.1],[1,V]]));let fe=v?(6*ze+1.6)/(2*d*c):Math.max(p(innerHeight/(224*d)*.93,6.4,9.2),4.9/(d*c)),ye=6.2;bg=v?0:112,pp=Zs(ne.map(Be=>[Be[1],Be[2]]).concat([[-3.3,6.3*j],[-1.6,(v?5.3:6)*J],[-.4,(v?5.35:5.45)*J],[1.5,5.6*J],[4.2,fe*.94],[6.5,fe],[_.s-6.2,fe],[_.s-1.6,B[0]],[_.s+.8,B[0]],[_.s+5.5,fe],[T.s-6.5,fe],[T.s-1.6,B[1]],[T.s+.8,B[1]],[V-2,ye],[V,ye]])),mp=Zs([[ie-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[V,0]]),gp=Zs([[ie-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[_.s-5.5,.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,.5],[T.s-5.5,.5],[T.s-1.2,0],[T.s+.8,0],[T.s+4.5,.5],[V-6,.5],[V-1,0],[V,0]]),vp=Zs([[ie-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[_.s-5.5,1.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,1.5],[T.s-5.5,1.5],[T.s-1.2,0],[T.s+.8,0],[T.s+4.5,1.5],[V-6,1.5],[V-1,0],[V,0]]),xc=dm(),xp=Zs([[ie-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Xe],[V,Xe]]),_p=Zs([[ie-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Xe],[V,Xe]]),yp=Zs([[ie-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[_.s-4,.42],[_.s-1.2,.24],[_.s+.8,.24],[_.s+5,.42],[T.s-4,.42],[T.s-1.2,.24],[T.s+.8,.24],[T.s+5,.42],[V-3,.4],[V-.5,.17],[V,.17]]),dp=.04*2*4.5*j*d*c,ot.uRadK.value=v?.85:1,Yn(v),Bg()}let Di=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let d=c.getAttribute("data-lw-st").split(",");return{el:c,von:+d[0],bis:+d[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(v=>({el:v,ab:+v.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),Mp=Di.find(c=>c.ort==="anfrage"),tc=Mp?Mp.von:.935;function bp(c){let d=Di.length?Di[0].ort:"";return Di.forEach(v=>{v.ort&&c>=v.von-.004&&(d=v.ort)}),d}l&&Di.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let Sp=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),nc=e.querySelector(".lw-weg"),Ba=0;function wp(){return Ba||(Ba=Math.max(1,(nc?nc.offsetHeight:i.scrollHeight)-innerHeight)),Ba}window.addEventListener("resize",function(){Ba=0}),window.addEventListener("load",function(){Ba=0});let Fo=1,wg=0;function Eg(){if(Fo>Di.length||wg++%3)return;let c=Fo>1?Di[Fo-1]:null,d=Di[Fo]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),d&&!(d.sicht>0)&&(d.el.style.visibility="visible",d.el.style.opacity=".012"),Fo++}let Ep=-9,Tp=-9,Ap=0;function Tg(c,d){let v=innerHeight;Math.abs(c-Ep)<1e-6&&Math.abs(d-Tp)<.004&&v===Ap||(Ep=c,Tp=d,Ap=v,Di.forEach((_,T)=>{let B=_.dv||(_.dv=1/nf(_.von)),V=_.db||(_.db=1/nf(_.bis)),F=_.von<=0?1:f(_.von-.004*B,_.von+.012*B,c),J=_.bis>=1?1:1-f(_.bis-.012*V,_.bis+.004*V,c),j=Math.min(F,J);if(j<=0&&_.sicht===0&&!(_.bleibt&&c>_.bis&&c<_.bis+.06))return;let ne=j;if(_.bleibt){let fe=1-f(_.bis+.03*V,_.bis+.044*V,c),ye=Math.min(F,fe);ne=Math.max(j,ye);let Be=ne>.001?j/ne:0;_.el.style.setProperty("--lw-rest",Be.toFixed(3)),_.el.style.setProperty("--lw-glanz",p((ye-j)*1.4,0,1).toFixed(3))}if(_.sicht=ne,_.el.style.opacity=ne.toFixed(3),l){let fe=ne>.001;fe!==_.daV&&(_.daV=fe,_.el.style.visibility=fe?"":"hidden")}let pe=T===0?-f(0,P.auftakt*1.12,c)*.12*v:(J-F)*.07*v+((_.von+_.bis)/2-c)*60;_.el.style.transform="translate3d("+(_.ort==="anfrage"?0:-d*9).toFixed(1)+"px,"+pe.toFixed(1)+"px,0)",_.el.classList.toggle("lw-da",j>.6),_.spaet.forEach(fe=>{fe.el.style.opacity=(f(fe.ab,fe.ab+.014/nf(fe.ab),c)*(_.bleibt&&ne>.001?j/ne:1)).toFixed(3)})}),Sp.forEach(_=>{let T=+_.getAttribute("data-lw-sprung");_.setAttribute("aria-current",Math.abs(c-T)<.06?"true":"false")}))}function ic(c,d){window.scrollTo({top:sf(c)*wp(),behavior:d?"auto":"smooth"})}Di.forEach((c,d)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||ic(d===0?0:(c.von+c.bis)/2,!0)})}),Sp.forEach(c=>{c.addEventListener("click",function(){ic(+c.getAttribute("data-lw-sprung"))})});let Rp=document.querySelector("#menue [data-kontakt]");Rp&&Rp.addEventListener("click",function(c){c.preventDefault(),ic(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let d=bp(Math.max(0,Wt));d==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(d="linie"),c.href=c.getAttribute("href").split("#")[0]+(d&&d!=="anfang"?"#zu="+d:"")})});let No=e.querySelector(".lw-weiter"),Yh=No?No.querySelector("span"):null,Cp=performance.now(),Kh=!1,$h=0,WM=e.querySelector(".lw-start"),Is=null;function mr(){let c=jt.laeuft();i.classList.toggle("lw-ton-an",c),Is&&(Is.setAttribute("aria-pressed",c?"true":"false"),Is.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),Is.title=c?"Musik aus":"Musik an")}function Jh(){i.classList.add("lw-gewaehlt"),$h=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(Is=document.createElement("button"),Is.type="button",Is.className="rund lw-ton",Is.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(Is,c.firstChild),Is.addEventListener("click",function(){jt.laeuft()||jt.aus()?jt.schalte():jt.start(),mr(),Jh()}));let d=e.querySelector("[data-lw-los]"),v=e.querySelector("[data-lw-leise]");d&&d.addEventListener("click",function(){jt.aus()?jt.schalte():jt.start(),mr(),Jh(),jt.ereignis("funke"),ot.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),v&&v.addEventListener("click",function(){jt.aus()||jt.schalte(),mr(),Jh()});let _="";try{_=sessionStorage.getItem("lw-ton")||""}catch{}if(_&&i.classList.add("lw-gewaehlt"),_==="an"){jt.start();let T=function(){jt.start(),mr(),window.removeEventListener("pointerdown",T,!0),window.removeEventListener("keydown",T,!0)};window.addEventListener("pointerdown",T,!0),window.addEventListener("keydown",T,!0)}mr()})();let Qh=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),mi=e.querySelector(".lw-live"),jh=mi?mi.querySelector("iframe"):null,Ag=mi?mi.querySelector("[data-lw-live-name]"):null,Rg=mi?mi.querySelector("[data-lw-live-neu]"):null,us=!1;function Pp(c){let d=Ze[c],v=Qh[c];if(!mi||us)return;let _=v.getBoundingClientRect();mi.style.setProperty("--x",_.left+"px"),mi.style.setProperty("--y",_.top+"px"),mi.style.setProperty("--w",_.width+"px"),mi.style.setProperty("--h",_.height+"px"),Ag.textContent=d.name,Rg.href=d.url.split("?")[0],jh.title="Website "+d.name,jh.src=d.url,mi.hidden=!1,mi.offsetWidth,mi.classList.add("lw-auf"),i.classList.add("lw-fest"),us=!0,jt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+d.name);let T=mi.querySelector("[data-lw-live-zu]");T&&T.focus()}function sc(c){if(us){if(us=!1,mi.classList.remove("lw-auf"),i.classList.remove("lw-fest"),jt.ducke(!1),setTimeout(function(){us||(mi.hidden=!0,jh.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Ef.getDelta(),$h=performance.now()+7e3}}if(Qh.forEach((c,d)=>{c.addEventListener("click",function(){jt.start(),mr(),Pp(d)})}),mi){let c=mi.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){sc(!1)})}window.addEventListener("popstate",function(){sc(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&us&&sc(!1)});let gr=e.querySelector("form"),Oa=0,Cg=0;function Pg(){if(!gr)return;let c=v=>{let _=gr.querySelector('[name="'+v+'"]');return _&&_.value.trim()?1:0},d=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");d>Oa&&jt.ereignis("feld"),Oa=d,gr.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}gr&&(gr.addEventListener("input",function(){ot.uPuls.value=Math.min(1,ot.uPuls.value+.5),jt.ereignis("tipp",Cg++),Pg()}),gr.addEventListener("focusin",function(){ot.uPuls.value=Math.max(ot.uPuls.value,.6),jt.start(),mr()}));let ef=!1,vr=0,Wt=-1,Bo=0,gi=0,xr=0,_r=0,Ys=0,yr=0,Mr=!1,Ls=null,Ip=0,Zr=0,br=0,Oo=0;window.addEventListener("wheel",function(c){!us&&c.deltaX&&(br=p(br+c.deltaX*.0018,-1,1)),!us&&Wt>.985&&c.deltaY&&(Ds=p(Ds+c.deltaY*.0011,0,1))},{passive:!0});let Ds=0,rc=null;window.addEventListener("touchstart",function(c){rc=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(rc===null||!c.touches[0]||Wt<.985)return;let d=c.touches[0].clientY;Ds=p(Ds+(rc-d)*.0025,0,1),rc=d},{passive:!0}),document.addEventListener("keydown",function(c){Wt<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Ds=p(Ds+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Ds=p(Ds-.15,0,1)))}),document.addEventListener("keydown",function(c){us||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?br=p(br-.55,-1,1):c.key==="ArrowRight"&&(br=p(br+.55,-1,1)))});let Lp=1960,Dp=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Ig=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Up=c=>d=>{let v=0;for(;v<c.length-2&&d>c[v+1][0];)v++;let _=c[v],T=c[v+1];return _[1]+(T[1]-_[1])*f(_[0],T[0],d)},tf=Up(l?Ig:Dp),Us={r:Lp/1400},Ks=4e3,Fs=new Float64Array(Ks+1);{let c=1/Ks,d=T=>{let B=0,V=T(0);for(let F=1;F<=Ks;F++){let J=T(F*c);B+=(V+J)*c/2,V=J}return B};Us.f=1+(Us.r-1)/d(Up(Dp));let v=0,_=tf(0);for(let T=1;T<=Ks;T++){let B=tf(T*c);v+=(_+B)*c/2,_=B,Fs[T]=v}if(l){Us.r=1+(Us.f-1)*v;let T=Us.r*1400-Lp;if(nc&&T>.5){let B=document.createElement("div");B.style.height=T.toFixed(1)+"vh",nc.appendChild(B),Ba=0}}for(let T=0;T<=Ks;T++)Fs[T]=T*c+(Us.f-1)*Fs[T]}function nf(c){return 1+(Us.f-1)*tf(c)}function sf(c){let d=p(c,0,1)*Ks,v=Math.min(Ks-1,Math.floor(d));return p((Fs[v]+(Fs[v+1]-Fs[v])*(d-v))/Us.r,0,1)}function Lg(c){let d=p(c,0,1)*Us.r,v=0,_=Ks;for(;_-v>1;){let T=v+_>>1;Fs[T]<=d?v=T:_=T}return p((v+(d-Fs[v])/Math.max(1e-12,Fs[_]-Fs[v]))/Ks,0,1)}function ac(){vr=Ls!==null?Ls:Lg(p((window.scrollY||i.scrollTop)/wp(),0,1))}window.addEventListener("scroll",function(){ac(),Cp=performance.now(),(window.scrollY||0)>30&&(Kh=!0,vr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let $s=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let d=c.clientX/innerWidth*2-1,v=c.clientY/innerHeight*2-1;if(Ip+=Math.hypot(d-xr,v-_r),xr=d,_r=v,Mr=!0,ef=c.pointerType==="mouse",$s&&c.pointerType==="mouse"){$s.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",$s.classList.add("lw-an");let _=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;$s.classList.toggle("lw-tauchen",!!(_&&_.hasAttribute("data-lw-tauch"))),$s.classList.toggle("lw-klick",!!(_&&!_.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Mr=!1,$s&&$s.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Mr=!1)});let oc=new Ul,qM=h(),bs=h(),Fp=new ms,za=h();function Dg(c,d,v){return oc.setFromCamera({x:c,y:-d},kt),kt.getWorldDirection(bs),Fp.setFromNormalAndCoplanarPoint(bs,za),oc.ray.intersectPlane(Fp,v)}window.addEventListener("pointerdown",function(c){if(us)return;let d=c.target;if(d&&d.closest&&d.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let v=Dg(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());v&&(ot.uWelle1.value.set(v.x,v.y,v.z,ot.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!jt.aus()&&(jt.start(),mr()),jt.ereignis("welle"))});let Np=e.querySelector(".lw-buehne"),Zi={w:0,h:0,pr:0,sch:0};function rf(){let c=Np.clientWidth||innerWidth,d=Np.clientHeight||innerHeight,v=c/d,_=Zn.getPixelRatio(),T=d;l&&Zi.w===c&&Zi.pr===_&&Zi.sch===Ws&&Math.abs(d-Zi.h)<Zi.h*.22&&(T=Zi.h),(Zi.w!==c||Zi.h!==T||Zi.pr!==_||Zi.sch!==Ws)&&(Zi.w=c,Zi.h=T,Zi.pr=_,Zi.sch=Ws,Zn.setSize(c,T,!1),Xr.setPixelRatio(_),Xr.setSize(c,T),zh.setSize(Math.max(2,Math.round(c*_*(l?.5:.75))),Math.max(2,Math.round(T*_*(l?.5:.75))))),qr.uniforms.uAufl.value.set(c*_,T*_),kt.aspect=v,Na=v>=1.25?45:p(2*Math.atan(Math.tan(27*Math.PI/180)/v)*180/Math.PI,45,92),kt.fov=Na,kt.updateProjectionMatrix();let B=T*_;ot.uSeit.value=v,ot.uTanH.value=Math.tan(Na*Math.PI/360),ot.uBildPx.value=B,ot.leereGroesse.value=B*.012,ot.staubGroesse.value=B*.014,ot.ideenGroesse.value=B*.028,ot.flussGroesse.value=B*.01,Sg(),Wt=-1,ka.forEach(V=>{V.breit=0})}let Bp=e.querySelector(".lw-schilder"),ka=[],zo=h();function lc(c,d){let v=document.createElement("span");v.className="lw-schild"+(d?" "+d:""),v.innerHTML=c,Bp&&Bp.appendChild(v);let _={el:v,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(T,B,V){let F=p(T||0,0,1),J=1;if(_.k=1,F>.004){zo.copy(_.ort).applyMatrix4(kt.matrixWorldInverse);let j=-zo.z;if(j<.3)F=0;else{F*=f(_.nah*.5,_.nah,j)*(1-f(_.fern*.7,_.fern,j)),J=_.fest?1:p(5.5/j,_.kMin||.55,_.kMax||1.3),_.zug&&(J*=1-.3*_.zug),_.k=J,zo.applyMatrix4(kt.projectionMatrix),_.breit||(_.breit=Math.max(v.offsetWidth,_.platz?_.platz.offsetWidth:0)||1);let ne=_.breit*J/2;_.x=_.randX?_.randX>0?innerWidth-16-ne:16+ne:p((zo.x*.5+.5)*innerWidth+(B||0)+_.seite*(ne+_.luft),ne+10,innerWidth-ne-10),_.y=(-zo.y*.5+.5)*innerHeight+(V||0)+_.hoch,F*=f(l?112:64,l?150:104,_.y)}}if(F<=.004){_.da&&(_.da=!1,v.style.opacity="0",v.style.visibility="hidden");return}_.da||(_.da=!0,v.style.visibility="visible"),v.style.opacity=F.toFixed(3),v.style.transform="translate3d("+_.x.toFixed(1)+"px,"+_.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+J.toFixed(3)+")"}};return ka.push(_),_}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){ka.forEach(c=>{c.breit=0})});let cc=e.querySelector(".lw-satzpunkt"),Ha=Di.length?Di[0].el:null,Qn=h(),ko=h(),XM=h(),wi=h(),Yr=0,ZM=0,YM=0,KM=0,Ug=-1,Kr=0,$M=0,Op=0,zp=0,kp=0,Sr=h(),Hp=h(),JM=h(),Yi=h(),Vp=h(),Va=new fi,Gp=new fi;function QM(c,d){if(Yr<.3)return-1;let v=-1,_=l?38:26;for(let T=0;T<Kn;T++){let B=Ie[T];if(B.sx<-900)continue;let V=Math.hypot(B.sx-c,B.sy-d);V<_&&(_=V,v=T)}return v}let Fg=null,jM=6,uc=-9,af=.5,of=2.2,hc=-1,Wp=0,lf=!1,qp=0,Xp=0,eb=null,Ga=-9,cf=-99,uf=0,Zp=.8,Ng=.02,Yp=.095,Ei=0,Ss=0,$r=0,fc=nt,Jr=null,Ns=-99,hf=-99,ff=null,Kp=new fi,$p=new fi,df=h(),Jp=new fi,Ho=0,Wa=0,pf=-9,Qp=!1,Vo=h(0,-_t,0),Go=0,Wo=0;function jp(c,d){let v=f(ie+.05,ie+.7,c)*(1-f(Re+.9,ct-.45,c));return d.set(Math.sin((c-ie)*1.9)*dp*v,-c,0)}function tb(c,d,v){oc.setFromCamera({x:c/innerWidth*2-1,y:-(d/innerHeight*2-1)},kt);let _=oc.ray;return Math.abs(_.direction.z)<1e-5?null:v.copy(_.direction).multiplyScalar(-_.origin.z/_.direction.z).add(_.origin)}function Bg(){Ie.forEach(function(c){jp(Re+(ct-Re)*c.g,c.heim).add(c.ab)})}let qo=lc(_e.funke,l?"lw-marke lw-mittig":"lw-marke");l?qo.hoch=30:(qo.seite=1,qo.luft=20),qo.wo=function(){return qo.ort.copy(Qn),f(P.funke[0]+.001,P.funke[0]+.012,Wt)*(1-f(P.funke[1]-.01,P.funke[1]+.001,Wt))};function dc(c,d){let v=lc(c,"lw-wunsch");return v.kMin=.98,l?(v.seite=d?1:-1,v.luft=-22,v.hoch=-19,v.kMax=1):(v.seite=d?1:-1,v.luft=13,v.el.classList.add(d?"lw-nach-rechts":"lw-nach-links")),v}let em=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',Og=_e.fest.slice(),pc=[];function zg(){let c=Og.shift();if(!c){let d=_e.versteckt.filter(v=>pc.indexOf(v)<0);c=d[Math.floor(Math.random()*d.length)]||_e.versteckt[0]}return pc.push(c),pc.length>10&&pc.shift(),c}let kg=[];for(let c=0;c<6;c++){let d=dc("",!0);d.el.classList.add("lw-versteckt"),d.pt=-1,d.a=0,d.ziel=0,d.rechts=null,d.wo=function(){if(d.pt<0||d.a<.004)return 0;let v=Ie[d.pt];d.ort.copy(v.ort);let _=v.sx>=innerWidth/2;return _!==d.rechts&&(d.rechts=_,d.seite=_?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",_),d.el.classList.toggle("lw-nach-links",!_))),d.a},kg.push(d)}let vi=Ie.map((c,d)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,d)),mf=(function(){let c=_e.versteckt.slice();for(let d=c.length-1;d>0;d--){let v=Math.floor(y()*(d+1)),_=c[d];c[d]=c[v],c[v]=_}return _e.fest.concat(c).map(function(d){let v=dc(em(d),!0);v.el.classList.add("lw-versteckt"),v.text=d,v.id=null,v.hoch0=v.hoch;let _=null;return v.wo=function(){let T=v.id;return!T||T.lbl<.004?(_=null,v.zug=0,0):(v.ort.copy(T.ort),_===null&&(_=T.sx>=qi||T.sx<-900,v.seite=l?0:_?1:-1,v.breit=0,l||(v.el.classList.toggle("lw-nach-rechts",_),v.el.classList.toggle("lw-nach-links",!_)),v.el.classList.remove("lw-plopp"),v.el.offsetWidth,v.el.classList.add("lw-plopp")),v.hoch=v.hoch0+(T.schieb||0),v.zug=T.zug||0,T.lbl*(T.dimm===void 0?1:T.dimm)*f(ss-8,ss-34,T.sy+v.hoch+12))},v})})(),mc=()=>mf.find(c=>!c.id)||mf.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||mf.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,d)=>(c.id.seit||0)-(d.id.seit||0))[0];function Hg(c){if(c.schild)return!0;let d=mc();return d?(d.id&&(d.id.schild=null,d.id.spruch=null),d.id=c,c.schild=d,c.spruch=d.text,!0):!1}Ie.forEach(function(c){if(!c.text)return;let d=dc(c.text,c.ab.x>0);if(!c.versteckt){d.wo=function(){return d.ort.copy(c.ort),c.sicht};return}d.el.classList.add("lw-versteckt");let v=null,_=!1;d.wo=function(){if(c.sicht<.004)return _=!1,0;_||(_=!0,d.el.innerHTML=em(zg()),d.breit=0),d.ort.copy(c.ort);let T=c.sx>=innerWidth/2;return T!==v&&(v=T,d.seite=T?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",T),d.el.classList.toggle("lw-nach-links",!T))),c.sicht}});let qi=0,Js=0,gf=Di.find(c=>c.ort==="ideen")||null,tm=gf?gf.el.querySelector("h2"):null,ss=600,Vg=["funke","linie","loesungen"].map(c=>Di.find(d=>d.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function Gg(){let c=tm?tm.getBoundingClientRect().top-(gf.sicht<.5?innerHeight*.075:0):innerHeight*.74;Vg.forEach(d=>{d.s.sicht>.03&&(c=Math.min(c,d.h2.getBoundingClientRect().top))}),ss=c}function vf(c,d){let v=innerWidth,_=innerHeight;if(c.sx<-900)return!1;let T=c.schild||mc(),B=(T&&(T.breit||T.el.offsetWidth)||230)*p(5.5/Math.max(.5,ot.uFokus.value-c.nah),.98,1.3);if(l)return(d?c.vz<.3||c.nah<.35||c.sy<172||c.sy>ss-60:c.vz<.1||c.sy<120||c.sy>ss-26)?!1:!(Math.abs(c.sy-19-Js)<32&&Math.abs(p(c.sx,B/2+10,v-B/2-10)-qi)<B/2+22);if(d){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(_*.69,ss-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>ss-30||c.sx<8||c.sx>v-8)return!1;let V=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=qi;if((V?v-c.sx:c.sx)<13+B+(d?18:0))return!1;let F=V?c.sx:c.sx-13-B,J=V?c.sx+13+B:c.sx;return!(Math.abs(c.sy-Js)<34&&qi>F-26&&qi<J+26)}function Wg(c){let d=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=ss-26&&c.sx>20&&c.sx<d-20;if(c.sy<80||c.sy>ss-30||c.sx<8||c.sx>d-8)return!1;let v=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?d-c.sx:c.sx)>=13+v*.9}let nm=new fi,xf=h(),im=h(),Xo=h();function qg(c){let d=Kr;if(d<.05)return 1.5;im.set(Yi.x/d,Yi.y/d,0),xf.copy(c.weit).applyQuaternion(Va);let v=innerHeight/(2*Math.tan(kt.fov*Math.PI/360)),_=ot.uFokus.value,T=Math.max(.01,xf.length()),B=0;for(let V=1;V<=6;V++){let F=V*.25;nm.setFromAxisAngle(im,d*F),Xo.copy(xf).applyQuaternion(nm);let J=v/Math.max(1,_-Xo.z),j=qi+Xo.x*J,ne=Js-Xo.y*J;if(Xo.z/T<.06||ne<96||ne>ss-36||j<40||j>innerWidth-40)break;B=F}return B}function Xg(c){let d=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>ss-56)return!1;if(l)return!0;let v=c.schild||mc(),_=(v&&(v.breit||v.el.offsetWidth)||230)*1.06,T=c.sx>=qi;if((T?d-c.sx:c.sx)<13+_+10)return!1;let B=T?c.sx:c.sx-13-_,V=T?c.sx+13+_:c.sx;return!(Math.abs(c.sy-Js)<34&&qi>B-26&&qi<V+26)}function Zg(c){let d=c.schild||mc(),v=(d&&d.breit||230)*1.1,_=c.sx>=qi,T=l?p(c.sx,v/2+10,innerWidth-v/2-10)-v/2:_?c.sx:c.sx-15-v,B=T+v+(l?0:15),V=c.sy+(l?-19:0);for(let F=0;F<vi.length;F++){let J=Ie[vi[F]];if(J===c||!(J.zeigen&&J.t===0||J.lbl>.02)||J.sx<-900)continue;if(Math.abs(J.sy-c.sy)<26&&Math.abs(J.sx-c.sx)<70)return!1;let j=J.schild;if(!j)continue;let ne=(j.breit||230)*(j.k||1)/2,pe=j.da?j.x:J.sx+(j.seite||0)*(ne+13),fe=j.da?j.y:J.sy;if(Math.abs(fe-V)<42&&T<pe+ne+16&&B>pe-ne-16)return!1}return!0}function sm(c){let d=c.schild;if(!d||c.sx<-900)return 0;let v=(d.breit||230)*(d.k||1)/2,_=(d.seite||0)*(v+(d.luft||13));for(let T=0;T<vi.length;T++){let B=Ie[vi[T]];if(B===c||!(B.lbl>.03)||!B.schild||!B.schild.da)continue;let V=B.schild,F=V.breit*(V.k||1)/2;for(let J=1;J<=5;J++){let j=J/6,ne=c.sx+(qi-c.sx)*j+_,pe=c.sy+(Js-c.sy)*j+(d.hoch||0);if(Math.abs(ne-V.x)<v+F+10&&Math.abs(pe-V.y)<30)return 0}}return 1}nn.forEach(function(c,d){let v=dc(c.text,c.seite>0),_=Ae(d),T=d===0,B=d===Vt-1;v.el.classList.add("lw-antwort","lw-zufluss"),c.schild=v,l?(v.randX=c.seite,v.hoch=-34,v.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(v.luft=6,v.hoch=2),v.wo=function(){let V=ot.uFront.value,F=V-_;return!(Wt>P.zuend)||F<-Pe-be||F>1.6?0:(v.ort.copy(c.p[0]),l?(T?f(-Pe+.05,-Pe+.3,F):f(-be-.02,-be+.08,F))*(1-(B?f(.25,.5,F):f(-.08,.02,F))):f(-Pe,-Pe+.28,F)*(1-f(.9,1.3,F)))}});let Yg=1.9,rm=.14,Kg=.96,$g=2.2,am=.995,_f=c=>am-Yp-c*Ng,om=-9,lm=0;function Jg(c,d,v){let _=Math.tan(kt.fov*Math.PI/360),T=p(v,ie,Ke);jp(T,ko),kt.getWorldDirection(bs);let B=2*Math.max(.5,wi.copy(ko).sub(kt.position).dot(bs))*_/innerHeight,V=1-f(Re+.9,ct-.45,T);ko.x+=Ys*20*B*V*Zr,ko.y-=yr*12*B*V*Zr,Qn.copy(ko),jn.copy(Qn).project(kt),qi=(jn.x*.5+.5)*innerWidth,Js=(-jn.y*.5+.5)*innerHeight;let F=La.material.uniforms,J=1,j=0,ne=2.4,pe=d*.045/P.auftakt,fe=Math.exp(-Math.pow((pe-.036)/.0055,2));Xp<.034&&pe>=.034&&pe<.05&&gi>0&&(jt.ereignis("zuenden"),uc=ft,af=ft*7.31%1),Xp=pe,pe<.05?(J=f(.031,.037,pe),j=0,ne=2.4,cc&&(cc.style.opacity=(1-f(.016,.025,pe)).toFixed(3)),Ha&&(Ha.style.setProperty("--lw-weg",f(.004,.026,pe).toFixed(3)),Ha.style.setProperty("--lw-fort",f(.002,.012,pe).toFixed(3))),lf=!1):lf||(lf=!0,cc&&(cc.style.opacity="0"),Ha&&(Ha.style.setProperty("--lw-weg","1"),Ha.style.setProperty("--lw-fort","1")));let ye=(v-Re)/(ct-Re),Be=ge(d),st=Be>0&&d<oe;uf=ye;let bt=!st&&d>=oe?Kn:0,rt=0,$t=0,it=0,Ht=!1;{let yt=p((d-P.ring[0])/(P.ring[1]-P.ring[0]),0,1);$r=1-(1-yt)*(1-yt)*(1-yt)}{let yt=p((d-P.eng[0])/(P.zuend-P.eng[0]),0,1);Ei=yt*yt*(.55+.45*yt)}if(Ss=f(P.zuend-.003,P.zuend+.0015,d),fc=(ht+(nt-ht)*Math.pow(1-Ei,1.25))*(.1+.9*$r),st){let yt=ot.uZug.value*.18/(ct-Re),Dn=f(.03,.4,Math.abs(ot.uZug.value)),Zt=f(.3,1,Be)*(1-f(oe-.0035,oe-4e-4,d));Yr=f(Si[0],Si[1],ye)*(1-f(Si[2],Si[3],ye));{let Sn=Mr?xr-Op:0,le=Mr?_r-zp:0;Op=xr,zp=_r;let Ft=Math.abs(Sn)<.4&&Math.abs(le)<.4?1:0,Vn=1-Math.exp(-c*5),pn=Math.max(c,.008),ti=1-Math.exp(-c*9);Go+=(xr-Go)*ti,Wo+=(_r-Wo)*ti;let xi=Math.max(Math.abs(Go),Math.abs(Wo)),mn=Math.hypot(Go,Wo)||1,_i=Yg*Math.pow(p((xi-rm)/(Kg-rm),0,1),$g)*Zr*(ef?1:0),Ui=(-(Sn/pn)*1.35*Ft-Go/mn*_i-Oo*1+(l?.3:.03))*Zt,ai=(-(le/pn)*1.35*Ft-Wo/mn*_i-p(gi*22,-.5,.5)*Zt*(1-f(.45,.62,ye)))*Zt;Yi.x+=(ai-Yi.x)*Vn,Yi.y+=(Ui-Yi.y)*Vn;{let St=Math.hypot(Yi.x,Yi.y);St>3.4&&Yi.multiplyScalar(3.4/St)}let cn=Math.hypot(Yi.x,Yi.y);cn>1e-5&&(Vp.set(Yi.x/cn,Yi.y/cn,0),Gp.setFromAxisAngle(Vp,cn*c),Va.premultiply(Gp).normalize(),kp+=cn*c),Kr=cn}kt.getWorldDirection(bs),Hp.copy(kt.position).sub(Qn).normalize(),df.set(0,-v,0),Kp.copy(Jp).invert().premultiply(wr),Jp.copy(wr);let Hn=fn;for(let Sn=0;Sn<Kn;Sn++){let le=Ie[Sn],Ft=p((ye-(le.g-le.reise))/le.reise,0,1);Ft>0&&!le.los&&(le.flugMit=!!(le.zeigen&&le.schild));let Vn=Ft>0&&le.flugMit,pn=Vn?Ft*(.55+.45*Ft):Ft*Ft*(.3+.7*Ft);if(le.eFlug=pn,Ft>0&&Ft<1){(le.eAlt===null||le.eAlt===void 0)&&(le.eAlt=pn,le.ev=0,le.bew=0);let St=(pn-le.eAlt)/Math.max(c,.001),un=Math.sign(le.ev)*f(.05,.25,Math.abs(le.ev));le.eAlt=pn,le.ev+=(St-le.ev)*(1-Math.exp(-c*6)),le.bew+=(un-le.bew)*(1-Math.exp(-c*(un*le.bew>=0&&Math.abs(un)>Math.abs(le.bew)?7:4.5)))}else le.eAlt=null,le.ev=0,le.bew=0;let ti=f(le.geb,le.geb+.26,Be);le.eb=ti;let xi=.8+.2*Math.sin(ft*(.45+le.k%.9)+le.k)+.55*Math.pow(Math.max(0,Math.sin(ft*(.11+le.k*7.7%.09)+le.k*3.1)),60),mn=ti*(1-f(.88,1,Ft)),_i=.024*(1-pn);if(Sr.copy(le.heim),!le.text||le.versteckt){jn.copy(Qn).addScaledVector(le.weit,1+.6*(1-ti)*(1-ti)),Sr.lerp(jn,Yr);let St=le.weit.dot(Hp),un=St/Math.max(.01,le.weit.length());le.dvz=(le.dvz||0)+((un-(le.vz||0))/Math.max(c,.001)-(le.dvz||0))*(1-Math.exp(-c*4)),le.vz=un,le.nah=St}if(Ft>0){if(le.los||(le.los=h().copy(Sr),le.tVor=Ft,le.tBew=ft,Ft<.7&&(le.flugMit||le.hell>1.2)&&(le.schweif=ns())),Ft>le.tVor+1e-6&&(le.tBew=ft),Vn){let St=f(0,.4,Ft)*p((Ft-le.tVor)/Math.max(c,.001)/.25,0,1);St>.001&&($p.identity().slerp(Kp,St),le.los.sub(df).applyQuaternion($p).add(df))}le.tVor=Ft,Sr.copy(le.los)}else le.los=null,le.flugMit=!1;if((Ft<=0||Ft>=1)&&le.schweif>=0){let St=le.schweif*(In+1)*2;for(let un=0;un<(In+1)*2;un++)Hn.aa[St+un]=0;qs(le)}le.t=Ft;let Ui=Math.exp(-Math.max(0,ft-le.klick)*1.6),ai=p(Ft-yt/le.reise,0,1);le.ort.set(Sr.x+Math.sin(ft*.33+le.k)*_i,Sr.y+Math.sin(ft*.29+le.k*1.7)*_i,Sr.z).lerp(Qn,pn);{let St=Vn?ai*(.55+.45*ai):ai*ai*(.3+.7*ai);wi.copy(Sr).lerp(Qn,St)}if(le.schweif>=0&&le.los){let St=Math.abs(le.bew||0),un=(le.bew||0)<0,Ct=(Vn?.24:.17)*f(0,.7,St),se=mn*f(0,.09,Ft)*(1-f(.8,.97,Ft))*(Vn?.62:.2*Math.min(1.5,le.hell))*f(0,.45,St),ae=(Vn?7.5:4.2)*(l?.8:1);Qs.copy(Qn).sub(le.los).normalize();for(let Ue=0;Ue<=In;Ue++){let Nt=(le.schweif*(In+1)+Ue)*2,qt=Ue*Ct/In,gt=un?Math.min(1,pn+qt):Math.max(0,pn-qt);jn.copy(le.los).lerp(Qn,gt),Hn.pos.set([jn.x,jn.y,jn.z,jn.x,jn.y,jn.z],Nt*3),Hn.tan.set([Qs.x,Qs.y,Qs.z,Qs.x,Qs.y,Qs.z],Nt*3),Hn.aa[Nt]=Hn.aa[Nt+1]=(un?pn+qt<1:pn>qt)?se:0,Hn.bb[Nt]=Hn.bb[Nt+1]=ae*(1-.82*Ue/In)}Ht=!0}mn>.05?(jn.copy(le.ort).project(kt),le.sx=(jn.x*.5+.5)*innerWidth,le.sy=(-jn.y*.5+.5)*innerHeight):le.sx=-999,le.hov=le.lbl,Gi.set([le.ort.x,le.ort.y,le.ort.z,wi.x,wi.y,wi.z],Sn*6);let cn=le.schweif>=0&&Ft>0?f(0,.12,Ft)*f(0,.5,Math.abs(le.bew||0)):0;di[Sn*2]=mn*le.hell*(xi+1.3*pn)*(1+1.4*le.hov+2.2*Ui+(Vn?.9:.5)*cn),di[Sn*2+1]=mn*le.hell*(Ft>0&&Ft<1?1:0)*Dn*(le.schweif>=0?.35:1),pi[Sn*2]=le.gr*(1+.6*le.hov+.9*Ui+(Vn?.35:.15)*cn),Ms[Sn*2]=Ms[Sn*2+1]=Math.min(1,le.hov*1.6+(Vn?1:0)),le.sicht=le.versteckt?le.hov*mn:f(le.auf,le.auf+.07,ye)*(1-f(.55,.92,Ft)),bt+=f(0,.028,ye-le.g);{let St=(ye-le.g)/.06;St>0&&St<1&&(rt+=Math.sin(St*Math.PI)*(1-St))}ye>=le.g&&$t++,Ft>=.94&&it++}rt=Math.min(rt,1.1),Wa+=(rt-Wa)*(1-Math.exp(-c*5)),rt=Wa;{let Sn=l?2:6,le=1-Math.exp(-c*7),Ft=ye>Zp,Vn=innerWidth,pn=Kr<.5,ti=pn?1.5:.7;Gg(),ye<Zp-.02&&Ie.forEach(Ct=>{Ct.fin=!1}),vi.forEach(Ct=>{let se=Ie[Ct];se.t>=.985?se.zeigen&&(se.zeigen=!1,se.sperre=ft+2):se.t>0&&se.t<.9&&gi<0&&se.flugMit&&!se.zeigen&&se.schild&&se.schild.id===se?(se.zeigen=!0,se.seit=ft,se.dimm=1):se.zeigen&&se.t===0&&!(Ft&&se.fin?se.sx>0&&se.sx<Vn&&se.sy>60&&se.sy<ss-24&&se.vz>-.3:ft-se.seit<ti?Wg(se):vf(se,!1))&&(se.zeigen=!1,se.fin=!1,se.sperre=ft+1.2)}),ye<Ga-.02&&(Ga=-9);let xi=-1,mn=9;for(let Ct=0;Ct<Kn;Ct++){let se=Ie[Ct],ae=se.g-se.reise;se.t===0&&ae>ye&&ae<mn&&(mn=ae,xi=Ct)}let _i=(Ct,se)=>sm(Ie[se])-sm(Ie[Ct])||Ie[Ct].seit-Ie[se].seit,Ui=Ct=>!vi.some(se=>Ie[se].fin&&Ie[se].finPlatz===Ct&&(Ie[se].zeigen||Ie[se].t>0&&Ie[se].t<1));if(Ft){let Ct=vi.filter(se=>{let ae=Ie[se];return ae.zeigen&&ae.t===0&&!ae.fin}).sort(_i);for(let se=Ct.length-1;se>=0;se--){let ae=Ie[Ct[se]],Ue=0;for(;Ue<Sn&&!(Ui(Ue)&&_f(Ue)>=ye+.003);)Ue++;let Nt=Ue<Sn?_f(Ue):ye+.003,qt=Math.min(Yp,am-Nt);if(qt<.03){ae.zeigen=!1;continue}ae.g=Nt+qt,ae.reise=qt,ae.fin=!0,ae.finPlatz=Ue<Sn?Ue:-1}}else if(xi>=0&&!Ie[xi].zeigen&&mn-ye<.03&&gi>0&&mn-Ga>.055){let Ct=vi.filter(ae=>Ie[ae].t>0&&Ie[ae].t<.985&&Ie[ae].flugMit&&Ie[ae].schild).map(ae=>Ie[ae].schild.seite),se=vi.filter(ae=>{let Ue=Ie[ae];return Ue.zeigen&&Ue.t===0&&Ue.lbl>.5&&ft-Ue.seit>.9&&(l?!Ct.length:Ct.indexOf(Ue.schild.seite)<0)}).sort(_i)[0];if(se!==void 0){let ae=Ie[xi],Ue=Ie[se];[ae.g,Ue.g]=[Ue.g,ae.g],[ae.reise,Ue.reise]=[Ue.reise,ae.reise],Ue.reise=.17,Ue.g=mn+.17,Ga=mn}}let ai=vi.filter(Ct=>{let se=Ie[Ct];return se.zeigen&&se.t===0||se.lbl>.02&&(!l||se.t===0)}).length,cn=pn?Be<.95?.4:.22:.14,St=!Ft;if(Ft)for(let Ct=0;Ct<Sn;Ct++)Ui(Ct)&&_f(Ct)>=ye+.03&&(St=!0);let un=Ft&&!St&&ai<2;if(un&&(St=!0),ai<Sn&&St&&Be>.2&&ft-pf>cn){let Ct=vi.filter(se=>{let ae=Ie[se];return!ae.zeigen&&ae.t===0&&ae.eb>.55&&!(ae.sperre>ft)&&(Ft&&!un||ae.g-ae.reise-ye>(un?.015:.035))&&(pn?vf(ae,!0):Xg(ae)&&(ae.dauer=qg(ae))>=(ai<2?.5:.75))}).sort((se,ae)=>pn?Ie[ae].nah-Ie[se].nah:Ie[ae].dauer-Ie[se].dauer||Ie[ae].nah-Ie[se].nah);for(let se=0;se<Ct.length&&ai<Sn&&ft-pf>cn;se++){let ae=Ie[Ct[se]];if(Zg(ae)&&Hg(ae)&&(ae.zeigen=!0,ae.seit=ft,ae.schieb=0,ae.dimm=1,ae.fin=un,ae.finPlatz=-1,ae.vzMin=pn?.1:-.02,ai++,pf=ft,Kr>.2&&ft-om>.28&&(om=ft,jt.ereignis("tipp",Ct[se])),!Ft)){let Ue=null;for(let Nt=0;Nt<Kn;Nt++){let qt=Ie[Nt];!qt.zeigen&&qt.t===0&&(!Ue||qt.g-qt.reise>Ue.g-Ue.reise)&&(Ue=qt)}Ue&&Ue.g-Ue.reise>ae.g-ae.reise&&([ae.g,Ue.g]=[Ue.g,ae.g],[ae.reise,Ue.reise]=[Ue.reise,ae.reise])}}}Ie.forEach(Ct=>{Ct.vorn=0}),vi.forEach(Ct=>{let se=Ie[Ct];se.dimmZ=1,se.schiebZ=0});{let Ct=vi.filter(se=>Ie[se].lbl>.03&&Ie[se].schild&&Ie[se].schild.da);Ct.forEach(se=>{let ae=Ie[se],Ue=ae.schild,Nt=Ue.breit*(Ue.k||1)/2+14,qt=11*(Ue.k||1)+14;Math.abs(qi-Ue.x)<Nt&&Math.abs(Js-Ue.y)<qt&&(ae.dimmZ=0,ae.t>0&&(ae.wegF=!0))});for(let se=0;se<Ct.length;se++)for(let ae=se+1;ae<Ct.length;ae++){let Ue=Ie[Ct[se]],Nt=Ie[Ct[ae]],qt=Ue.schild,gt=Nt.schild,fs=qt.y-(Ue.schieb||0),ea=gt.y-(Nt.schieb||0),ds=Ue.t>0&&ft-(Ue.tBew||-9)<.4,Le=Nt.t>0&&ft-(Nt.tBew||-9)<.4,De=ds||Le;if(Math.abs(qt.x-gt.x)>(qt.breit*(qt.k||1)+gt.breit*(gt.k||1))/2+(De?34:12)||Math.abs(fs-ea)>=(De?62:44))continue;if(De){(ds&&Le?Ue.t>Nt.t?Ue:Nt:ds?Nt:Ue).dimmZ=0;continue}let Me=(44-Math.abs(fs-ea))/2,Ge=fs<=ea?Ue:Nt,Pt=Ge===Ue?Nt:Ue;if(Ge.schiebZ-=Me,Pt.schiebZ+=Me,Math.abs(qt.y-gt.y)<(pn?21:34)&&Math.abs(qt.x-gt.x)<(qt.breit*(qt.k||1)+gt.breit*(gt.k||1))/2+(pn?-4:10)){let he=Ue.seit>Nt.seit?Ue:Nt;he.dimmZ=0,pn||(he.dimm=Math.min(he.dimm===void 0?1:he.dimm,.5))}}vi.forEach(se=>{let ae=Ie[se];ae.t>0&&ae.wegF?ae.dimmZ=0:ae.t===0&&(ae.wegF=!1)})}Ho=0,vi.forEach(Ct=>{let se=Ie[Ct];se.dimm=(se.dimm===void 0?1:se.dimm)+(se.dimmZ-(se.dimm===void 0?1:se.dimm))*(1-Math.exp(-c*(se.dimmZ<se.dimm?15:9))),se.schieb=(se.schieb||0)+(se.schiebZ-(se.schieb||0))*(1-Math.exp(-c*5));let ae=se.zeigen?(se.t>0?1:se.fin?f(-.35,-.05,se.vz):f(se.vzMin===void 0?.1:se.vzMin,(se.vzMin===void 0?.1:se.vzMin)+.2,se.vz))*f(.3,.7,Yr):0;if(se.lbl+=(ae-se.lbl)*le,se.t>0){let Ue=se.sx>-900?Math.hypot(se.sx-qi,se.sy-Js):0;(se.d0===null||se.d0===void 0)&&(se.d0=Math.max(Ue,40));let Nt=Math.min(f(.08,.26,Ue/se.d0),f(22,58,Ue))*(1-f(.9,.975,se.t));Nt*=1-f(.15,.5,wi.copy(se.ort).distanceTo(kt.position)-Qn.distanceTo(kt.position)),se.lbl=Math.min(se.lbl,Nt),se.zug=1-Nt}else se.d0=null,se.zug=0;se.vorn=se.lbl,se.zeigen&&se.t>0&&(se.mit=!0),se.mit&&se.t<.985&&(Ho=Math.max(Ho,f(.8,.985,se.t))),se.mit&&se.t>=.95?(se.mit=!1,gi>0&&!se.wTon&&(se.wTon=!0,cf=ft,jt.ereignis("wunsch",Ct))):se.t===0&&(se.mit=!1,se.wTon=!1)})}Wn.attributes.position.needsUpdate=!0,Wn.attributes.aA.needsUpdate=!0,Wn.attributes.aG.needsUpdate=!0,Wn.attributes.aS.needsUpdate=!0,Nh.striche.material.uniforms.uStrich.value=Dn,(Ht||Hn.m.visible)&&["position","aTan","aA","aB"].forEach(Sn=>{Hn.g.attributes[Sn].needsUpdate=!0}),Hn.m.visible=Ht,it>hc&&hc>=0&&gi>0&&ft-Wp>.075&&(Wp=ft,jt.ereignis("idee",it/Kn)),hc=it}else hc=ye<=-.02?0:Kn,Yr=0,Ug=-1,Ga=-9,Ho=0,Kr=0,Yi.set(0,0,0),Wa*=Math.exp(-c*1.6),d<oe&&(Wa=0),rt=Wa,fn.m.visible&&(fn.m.visible=!1,fn.aa.fill(0),Ie.forEach(qs)),vi.forEach(yt=>{let Dn=Ie[yt];Dn.zeigen=!1,Dn.lbl=0,Dn.mit=!1,Dn.zug=0});Nh.punkte.visible=Nh.striche.visible=st;{let yt=st&&Yr>.5&&!l;yt!==Qp&&(Qp=yt,i.classList.toggle("lw-o-wolke",yt))}Jr!==null&&Jr<P.ring[0]&&d>=P.ring[0]&&d<P.eng[0]&&gi>0&&(hf=ft,jt.ereignis("ring")),Jr!==null&&Jr<P.eng[0]+.003&&d>=P.eng[0]+.003&&gi>0&&jt.ereignis("enger"),Jr!==null&&Jr<P.zuend&&d>=P.zuend&&gi>0&&(Ns=ft,ot.uWelle0.value.set(Vo.x,Vo.y,Vo.z,ft),jt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Jr=d;let Tt=ft-Ns,_n=Ns>0&&Tt>=0&&Tt<4,on=_n?(1-Math.exp(-Tt*30))*Math.exp(-Tt*3):0,Ye=ft-hf,yn=hf>0&&Ye>=0&&Ye<3&&d<P.zuend?(1-Math.exp(-Ye*20))*Math.exp(-Ye*2.4):0,sn=wt.material.uniforms;wt.visible=$r>.002&&Ss<1&&d<P.zuend+.004,wt.visible&&(wt.position.copy(Qn),sn.uR.value=fc,sn.uB.value=(l?.019:.0165)*(1-.4*Ei)+.005,sn.uA.value=f(0,.22,$r)*(.8+2*Ei*Ei+.55*yn)*(1-Ss),sn.uEng.value=Ei,sn.uInnen.value=.1*$r+1.25*Math.pow(Ei,1.5));let Te=It.material.uniforms;if(It.visible=_n||Ei>.02&&Ss<1,It.visible){let yt=_n?Vo:Qn,Dn=2*Math.max(.5,wi.copy(yt).sub(kt.position).dot(bs))*_/innerHeight;It.position.copy(yt),Te.uPx.value=l?620:900,It.scale.setScalar(Te.uPx.value*Dn),Te.uA.value=_n?Tt:-1,Te.uEng.value=Ei*Ei*(1-Ss)}if(mt.visible=_n&&Tt<1,mt.visible){let yt=mt.material.uniforms;mt.position.copy(Vo),yt.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-Tt*4.5)),yt.uB.value=.012+.03*Tt,yt.uA.value=Math.exp(-Tt*5.5)*.55*(1-Math.exp(-Tt*40))}let At=te.material.uniforms,Ut=d>P.zuend,dn=0,bn=-1,ln=0,zn=0;if(nn.forEach(function(yt,Dn){let Zt=Ae(Dn),Hn=Ut?p((v-(Zt-Pe))/Pe,0,1):0;yt.z.set(Hn*Hn*(3-2*Hn)*.55+Hn*.45,f(Zt+.05,Zt+1.05,v),f(Zt-Pe+.3,Zt-.2,v)*(1-f(Zt+.9,Zt+2.7,v)),Ut?f(Zt-Pe,Zt-Pe+.32,v):0);let Sn=Ut?f(Zt,Zt+.32,v):0;dn+=Sn,ff!==null&&ff<Zt&&v>=Zt&&gi>0&&Ut?(yt.blitzZeit=ft,yt.tAn=-99,jt.ereignis("muendung",Dn)):v<Zt-.05&&(yt.blitzZeit=-99,yt.tAn=-99);let le=ft-yt.blitzZeit,Ft=yt.blitzZeit>0&&le>=0&&le<4,Vn=Ft?Math.exp(-le*2.1)*(1-Math.exp(-le*16)):0,pn=Zt-I,ti=Ft?pn+le*2.6:99;if(yt.blitz=Ut?.45*Math.exp(-Math.pow((v-Zt)/.38,2))+.9*Vn:0,Ft&&ti>=v-.05&&yt.tAn<0&&(yt.tAn=ft),At.uKom.value[Dn].set(pn,Sn,ti,Ft?Math.exp(-le*.9)*(1-Math.exp(-le*25))*(1-f(v-.1,v+.3,ti))*1.1:0),yt.tAn>0){let xi=ft-yt.tAn;xi<2.5&&(zn=Math.max(zn,(1-Math.exp(-xi*14))*Math.exp(-xi*2.4)))}yt.blitz>ln&&(ln=yt.blitz,bn=Dn)}),ff=v,Tn.visible=Ut&&v>Ae(0)-Pe-.05&&v<Ae(Vt-1)+2.8,hn.visible=ln>.01,hn.visible){let yt=nn[bn],Dn=hn.material.uniforms,Zt=2*Math.max(.5,wi.copy(yt.p[3]).sub(kt.position).dot(bs))*_/innerHeight;Dn.uStark.value=Math.min(.9,.75*ln),Dn.uUnruhe.value=.15,Dn.uGlimm.value=0,Dn.uSplit.value.set(9,0),Dn.uBunt.value=0,Dn.uWeich.value=1,Oh(hn,yt.p[3],1.4+1.4*ln,(15+26*ln)*(l?.7:1),Zt)}let kn=2*Math.max(.5,Math.hypot(kt.position.x,kt.position.z))*_/innerHeight;te.visible=d>=P.zuend-.001&&v>_t+.005&&v<30,te.visible&&(At.uKern.value=(l?1.3:1.55)*kn,At.uEnde.value=v,At.uAn.value=1,At.uZuend.value=_n?Math.exp(-Tt*5)*.6:0,At.uBreit.value=Math.min(1.8,((At.uKern.value*(1+Vt*At.uSchritt.value)*2.7+2*kn)*2+4*kn)*2.8*3.4));let li=bt/Kn,ri=f(_t,Yt,v),Os=1-f(.5,.9,li),Jt=Math.abs(gi);of-=c,(of<=0||Jt>.02&&qp<=.02&&ft-uc>.7)&&Os>0&&J>.9&&(uc=ft,af=ft*7.31%1,of=3+ft*3.7%1*1.4),qp=Jt;let Qr=ft-uc;F.uSplit.value.set(Os>0?Qr:9,af);let ei=ft-cf,Xi=Math.max(Ho,ei>=0&&ei<3.5?Math.exp(-ei*2.3):0)*1.45;F.uGlimm.value=(Math.exp(-Qr*5)*.55+Math.min(.6,Jt*7))*(.35+.65*Os)+rt*.7+ot.uPuls.value*.5+fe*1.4+Xi*1.05+yn*.9+Ei*Ei*(1-Ss)*.8+on*1.2+zn*.9,F.uGlimm.value+=.7*f(.92,1,li)*(1-Ss),F.uUnruhe.value=(1-.62*li)*(1-.5*ri)+Ei*(1-Ss)*.5,F.uFlach.value=j,F.uStark.value=J*(1-f(-.2,4,v)*.85);let Ln=f(P.zuend-.0015,P.zuend+.0025,d),hs=1-.5*Math.pow(Ei,1.4),jr=f(.92,1,li)*(1-Ln),dt=(pe<.05?ne:2.4+4.6*li+.6*ri+rt*.9)*(1+.9*fe+.36*Xi+.3*yn+.25*zn),Rt=(13+37*li+14*ri)*(1+rt*.12+1.5*fe+.42*Xi+.3*yn+.18*zn)*(l?.65:1)*hs*(1+.3*jr),Cn=(2.2+.22*dn)*(1+.35*zn)*(l?.85:1),Ti=(13+1.6*dn)*(1+.45*zn+.35*on)*(l?.75:1);Oh(La,Qn,dt+(Cn-dt)*Ln,Rt+(Ti-Rt)*Ln,B),La.visible=F.uStark.value>.002,F.uWarm.value=f(0,.3,li)*(1-Ln)*(1-.6*Ei),ot.uFunkeL.value.set(Qn.x,Qn.y,Qn.z,F.uStark.value*(.6+.9*li+.5*yn+.5*Ei*(1-Ss)+1.6*on+.6*zn)),ot.uRingL.value.set(Qn.x,Qn.y,Qn.z,fc),ot.uRingHell.value=wt.visible?f(0,.5,$r)*(.35+2*Ei)*(1-Ss):0,ot.uStrahlL.value.set(_t,v,te.visible?(.42+.085*dn)*(1+1.5*on):0,At.uKern.value*(1+At.uSchritt.value*dn)*2.7+2*kn),lm=dn}Ze.forEach(function(c){let d=c.b/2+.04,v=c.h/2+.04,_=[],T=[];[[0,v,d,v,0,.25],[d,v,d,-v,.25,.7],[d,-v,0,-v,.7,1]].forEach(F=>{[1,-1].forEach(J=>{_.push(F[0]*J,F[1],0,F[2]*J,F[3],0),T.push(F[4],F[5])})});let B=new Gn;B.setAttribute("position",new Xn(_,3)),B.setAttribute("aL",new Xn(T,1));let V=new lr(B,Io.material.clone());V.renderOrder=16,V.frustumCulled=!1,c.gruppe.add(V),c.rahmen=V.material.uniforms});let cm=_e.farben.map(function(c,d){let v=lc("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");v.fest=!0,v.platz=v.el.querySelector("i"),v.platzA=-1,v.sicht=0;let _={};return g(rn(d)).getRGB(_,Ri),v.el.style.setProperty("--lw-f","rgb("+[_.r,_.g,_.b].map(T=>Math.round((T*.42+.58)*255)).join(",")+")"),v.wo=function(){return v.sicht},v}),qa=[],yf=[],um=new Float32Array(Y),Mf=new Float32Array(Y),bf=h(),gc=h(),jn=h(),Qs=h();for(let c=0;c<Y;c++)qa.push(h()),yf.push({x:0,y:0,w:0});let Zo=new Gn,hm=new Float32Array(Y*6),Sf=new Float32Array(Y*2);Zo.setAttribute("position",new Bt(hm,3).setUsage(_s)),Zo.setAttribute("aA",new Bt(Sf,1).setUsage(_s));let vc=new lr(Zo,new en(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},ii)));vc.frustumCulled=!1,vc.renderOrder=5,Nn.add(vc);let wf=-1,fm=0,xc=1.4,_c=null;function dm(){let c=Math.tan(Na*Math.PI/360),d=kt.aspect<.8;!_c&&gr&&(_c=gr.closest(".lw-text"));let v=_c?_c.offsetTop:0;return(v>20?1-2*Math.max(d?120:96,v-(d?26:58))/innerHeight:d?.7:.53)*6.2*c}function Qg(c,d){let v=Math.tan(kt.fov*Math.PI/360),[_,T]=Ze;if(d>4.7&&d<T.oben_s-3){kt.getWorldDirection(bs),bf.setFromMatrixColumn(kt.matrixWorld,0),gc.setFromMatrixColumn(kt.matrixWorld,1);let j=0;for(let fe=0;fe<Y;fe++){let ye=yf[fe];ce(fe,d,On,qa[fe],Qs),ye.w=2*Math.max(.5,wi.copy(qa[fe]).sub(kt.position).dot(bs))*v/innerHeight,wi.copy(qa[fe]).project(kt),ye.x=(wi.x*.5+.5)*innerWidth,ye.y=(-wi.y*.5+.5)*innerHeight,j=Math.max(j,ye.y),ce(fe,d+.85,On,jn,Qs),jn.project(kt),um[fe]=(jn.x*.5+.5)*innerWidth}let ne=j+(l?46:70);for(let fe=0;fe<Y;fe++)Mf[fe]=p(um[fe],70,innerWidth-70);let pe=1-f($+2.6,$+4.2,d);for(let fe=0;fe<Y;fe++){let ye=cm[fe],Be=yf[fe],st=pt(fe),bt=l?4.9+.5*fe:5+.29*fe,rt,$t;if(l)rt=f(st-.83,st-.63,d)*(fe<Y-1?1-f(st-.05,st+.13,d):1-f(st+.35,st+.7,d)),$t=f(st-.83,st-.63,d);else{rt=f(st-.95,st-.45,d)*pe,$t=f(st-.4,st-.15,d)*(fe<Y-1?1-f(st+M-.65,st+M-.42,d):1)*(1-f($+1.6,$+2.6,d));let Tt=p(Math.round((d-A)/M),0,Y-1),_n=f(A-1.2,A-.7,d)*(1-f($+.4,$+1.2,d));fe!==Tt&&(rt*=1-.55*_n)}let it=fe===_.leit?f(at+.05,at+1.05,d)*(1-f(_.oben_s-3.9,_.oben_s-2.7,d)):fe===T.leit?f(_.unten_s+5.2,_.unten_s+6.2,d)*(1-f(T.oben_s-3.9,T.oben_s-2.7,d)):0;rt=Math.max(rt,it),$t=Math.max($t,f(.5,1,it));{let Tt=it>.02?fe===_.leit?_.leitText:T.leitText:_e.farben[fe][1];ye.platz.textContent!==Tt&&(ye.el.classList.toggle("lw-leit",it>.02),ye.platz.textContent=Tt,ye.breit=Math.max(ye.el.offsetWidth,ye.platz.offsetWidth)+8||0)}ye.sicht=rt,ye.ort.copy(qa[fe]).addScaledVector(bf,(Mf[fe]-Be.x)*Be.w).addScaledVector(gc,(Be.y-ne)*Be.w),Math.abs($t-ye.platzA)>.004&&(ye.platzA=$t,ye.platz.style.opacity=$t.toFixed(3));let Ht=(ne-15-Be.y-10)/Math.max(1,ne-Be.y);wi.copy(qa[fe]).addScaledVector(gc,-10*Be.w),jn.copy(wi).addScaledVector(bf,(Mf[fe]-Be.x)*Be.w*Ht).addScaledVector(gc,-(ne-15-Be.y-10)*Be.w),hm.set([wi.x,wi.y,wi.z,jn.x,jn.y,jn.z],fe*6),Sf[fe*2]=rt*.22,Sf[fe*2+1]=rt*.8}Zo.attributes.position.needsUpdate=!0,Zo.attributes.aA.needsUpdate=!0}else for(let j=0;j<Y;j++)cm[j].sicht=0;vc.visible=!1;let V=p(Math.floor((d-A)/M)+1,0,Y);V>wf&&wf>=0&&gi>0&&ft-fm>.09&&(fm=ft,jt.ereignis("bahn",V-1)),wf=V;let F=f(qe-1.5,qe+1.2,d),J=Yl.material.uniforms;if(Yl.visible=F>.001,Yl.visible){kt.getWorldDirection(bs);let j=2*Math.max(.5,wi.copy(op).sub(kt.position).dot(bs))*v/innerHeight;xc+=(dm()-xc)*(1-Math.exp(-c*5)),J.uStark.value=F,J.uGlimm.value=ot.uPuls.value*.7,J.uUnruhe.value=.8-.1*Oa,J.uBunt.value=.6+.1*Oa,Oh(Yl,op,3.2+Oa*1.5+ot.uPuls.value*1.2,(24+Oa*13)*(l?.7:1),j)}}window.addEventListener("resize",rf),rf(),ac();let Ef=new va,Yo=C,Tf=!0,Af=!document.hidden,ft=0,Ko=null,yc=-99,Rf=null,Mc=0,pm=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Af=!document.hidden,Af&&(Ef.getDelta(),bc(1500),Lt.letzt=0,requestAnimationFrame(Lf))}),window.addEventListener("resize",function(){bc(1500)});let Cf=h(),Bs=h(),$o=h(),Pf=h(),wr=new fi,jg=new fi,ev=new fi,tv=new gs,If=h(),nv=new fi;function iv(c,d){let v=1-f(-1.5,1.5,c),_=d&&Wt<P.zuend?1-f(oe+.0015,P.zuend-.005,Wt):0,T=d?1-_:1;Pa.a.material.uniforms.uDa.value=T,Pa.b.visible=_>.002,Pa.b.material.uniforms.uDa.value=_,Co.a.visible=v*T>.001,Co.a.material.uniforms.uHell.value=v*T,Co.b.visible=v*_>.002,Co.b.material.uniforms.uHell.value=v*_,_>.002&&(If.set(0,-c,0),[Pa.b,Co.b].forEach(function(B){B.quaternion.copy(Va),B.position.copy(If).applyQuaternion(Va).negate().add(If)})),Ia.quaternion.copy(d?Va:nv)}function Lf(){if(!Af)return;requestAnimationFrame(Lf);let c=Math.min(Ef.getDelta(),.05);if(us)return;ft+=c,Wt<0?(Wt=vr,Bo=Wt):Wt+=(vr-Wt)*(1-Math.exp(-c*6.5)),Math.abs(vr-Wt)<2e-5&&(Wt=vr),gi+=((Wt-Bo)/Math.max(c,.001)-gi)*(1-Math.exp(-c*8)),Bo=Wt;let d=Zh(Wt),v=Uo(Wt);ql(v,Tf?9:c),Mc+=((v-(Rf===null?v:Rf))/Math.max(c,.001)-Mc)*(1-Math.exp(-c*10)),Rf=v,ot.uZug.value=p(Mc*.11,-1.3,1.3),ot.uFront.value=v,ot.uZeit.value=ft,qh.uniforms.uZeit.value=ft%10,ot.uPuls.value*=Math.exp(-c*2.2),ot.uFluss.value+=c*(.85+1.25*Math.max(0,Mc)),ot.uNebel.value=1-f(-3,2,v),Ia.visible=ot.uNebel.value>.001,Ys+=(xr-Ys)*(1-Math.exp(-c*3.5)),yr+=(_r-yr)*(1-Math.exp(-c*3.5)),Zr+=((Mr?1:0)-Zr)*(1-Math.exp(-c*5)),ot.uMausAn.value=Zr,Mr&&ot.uMaus.value.set(xr,-_r),br*=Math.exp(-c*1.4),Oo+=(br-Oo)*(1-Math.exp(-c*5));let _=p(Ys+Oo,-1.4,1.4);Tg(Wt,_),Eg(),Ko===null?v>=0&&i.classList.add("lw-gebrochen"):Ko<0&&v>=0?(yc=ft,i.classList.add("lw-gebrochen"),ot.uWelle0.value.set(dr.x,dr.y,dr.z,ft),jt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):v<-.3&&Ko>=-.3&&i.classList.remove("lw-gebrochen"),Ko=v,pm!==null&&(yc=ft-pm,ot.uWelle0.value.set(dr.x,dr.y,dr.z,yc));let T=ft-yc,B=T<6?Math.exp(-T*1.7):0,V=T<2?Math.exp(-T*11):0,F=T<3?Math.exp(-T*2.4)*(1-Math.exp(-T*22)):0,J=f(-2,-1.3,v),j=f(-1.5,-1,v)*(1-f(14,22,v)),ne=.44*(1-f(-1.6,-.9,v)),pe=Math.exp(-Math.pow((v+.86)/.1,2));Io.material.uniforms.uZeichne.value=J,Io.material.uniforms.uAn.value=1-f(12,20,v)*.9+pe*1.5,Io.visible=J>0&&v<24,qr.uniforms.uLicht.value=j,up.uniforms.uLicht.value=j,qr.uniforms.uBruch.value=B,qr.uniforms.uGlut.value=f(Ke-2.5,Ke+.1,v)*(1-f(10,20,v)*.7)+B*1.2,qr.uniforms.uFarbig.value=f(-.1,.3,v),Po.visible=kh.visible=j>.002,Lo.material.uniforms.uInnen.value=p((v-Ke)/-Ke,0,1)*1.15,Lo.visible=v>Ke&&v<26;let fe=f(-2,-1.3,v)*(1-f(.6,3.5,v)),ye=C+(Math.sin(ft*.5)*.012+Ys*.13)*fe;Math.abs(ye-Yo)>1e-5&&(Yo+=(ye-Yo)*(1-Math.exp(-c*7)),dg(Yo)),Da.rotation.z=Yo-C+ne,Da.rotation.x=yr*.1*fe,Da.rotation.y=Math.sin(ft*.3)*.03+Ys*.06*fe,Xs.material.uniforms.uBruch.value=B,Xs.material.uniforms.uGrell.value=V,Xs.material.uniforms.uRest.value=f(-.05,.4,v)*(1-f(3,7,v)),Xs.visible=v>-.1&&v<8,Ps.material.uniforms.uR.value=T*.16,Ps.material.uniforms.uA.value=T<5?Math.exp(-T*1.1)*1.4:0,Ps.visible=T<5,ot.bandHell.value=1+B*.9;let Be=-1,st=-1,bt=0,rt=0;if(Ze.forEach((Te,At)=>{let Ut=p((v-Te.oben_s)/(Te.unten_s+.4-Te.oben_s),0,1),dn=f(Te.s+1,Te.s+2.6,d),bn=f(Te.oben_s-2.2,Te.oben_s-.3,v);Te.auf=Ut,Te.fern=dn,Te.flaeche.uAuf.value=Ut,Te.schein.uAn.value=f(.1,1,Ut),Te.rahmen.uZeichne.value=bn,Te.rahmen.uAn.value=1-.8*f(.05,.9,Ut),Te.gruppe.visible=bn>0&&d<Te.s+9,Ut>.985&&dn<.03&&(Be=At),Ut>.3&&dn<.6&&(st=At),Ut>.805&&!Te.fertig?(Te.fertig=!0,Ko!==null&&gi>1e-5&&(Te.moment=ft,ot.uWelle0.value.set(Xe,-Te.s,0,ft),ot.uWelle1.value.set(Xe,-Te.s,0,ft),jt.ereignis("werk",At))):Ut<.5&&(Te.fertig=!1);let ln=ft-Te.moment,zn=ln<3?Math.exp(-ln*3.2)*(1-Math.exp(-ln*30)):0;Te.flaeche.uBlitz.value=zn,Te.schein.uAn.value*=1+2.6*zn,Te.ring.visible=ln<4.5,Te.ring.visible&&(Te.ring.material.uniforms.uR.value=ln*.2+.12,Te.ring.material.uniforms.uA.value=Math.exp(-ln*1.2)*1.1),bt=Math.max(bt,zn),rt=Math.max(rt,ln<3?Math.exp(-ln*2.6)*(1-Math.exp(-ln*22)):0);let kn=Be===At?1:0;Te.gruppe.rotation.y+=(Ys*.09*kn-Te.gruppe.rotation.y)*(1-Math.exp(-c*4)),Te.gruppe.rotation.x+=(yr*.06*kn-Te.gruppe.rotation.x)*(1-Math.exp(-c*4))}),v>We[0]-9&&!pr.length&&(pr=Wh.map(Te=>Jl(Te,0))),Be===0&&pr.length){ec+=c;let Te=Ze[0].flaeche;ec>4.2?(Te.uBild.value=pr[jl],jl=(jl+1)%pr.length,Te.uBild2.value=pr[jl],Te.uMisch.value=0,ec=0):Te.uBild2.value!==Ql&&(Te.uMisch.value=f(3,4.2,ec))}if(v>We[1]-12&&xg(),Wi){let Te=Ze[1].auf>.5&&Ze[1].fern<.6;if(Te&&Wi.paused){let Ut=Wi.play();Ut&&Ut.catch&&Ut.catch(function(){})}else!Te&&!Wi.paused&&Wi.pause();let At=Ze[1].flaeche;At.uMisch.value+=((Do&&Te?1:0)-At.uMisch.value)*(1-Math.exp(-c*3))}let $t=Ns>0&&ft-Ns>=0&&ft-Ns<2?Math.exp(-(ft-Ns)*9)*.6:0;is.strength=.5+.22*f(.3,1,Wt)+V*.9+B*.2+bt*.45+$t*.5,qh.uniforms.uSaum.value=7e-4*f(-.5,.5,v)+B*.012+Math.min(.004,Math.abs(gi)*.02)*f(-.6,.4,v);let it=yp(d),Ht=ft-Ns,Tt=Ns>0&&Ht>=0&&Ht<3?Math.exp(-Ht*2.6)*(1-Math.exp(-Ht*22)):0,_n=pp(d)+F*1.3+rt*.55+Tt*.45,on=mp(d)+_*.3*it+Math.sin(ft*.17)*.015*it,Ye=gp(d)-yr*.5*it+Math.sin(ft*.23)*.03*it;if(Bs.set(_p(d)+Math.sin(on)*_n,-d+Ye,Math.cos(on)*_n),za.set(xp(d)+_*.42*it,-d-vp(d)-f(qe-6,qe-1,d)*xc-yr*.2*it,0),F>.001&&(Bs.x+=Math.sin(T*41)*.05*F,Bs.y+=Math.cos(T*53)*.05*F),Tt>.001&&(Bs.x+=Math.sin(Ht*37)*.025*Tt,Bs.y+=Math.cos(Ht*47)*.03*Tt),l){let Te=Ze[0],At=f(at-.2,at+1.3,v)*(1-f(Te.oben_s-7,Te.oben_s-3.2,v))*1.05;Bs.x-=At,za.x-=At}{let Te=f(.15,.85,ge(Wt)),At=Wt>=oe,Ut=Te*Zr*(1-f(P.eng[0],P.zuend-.002,Wt));wr.identity(),Pf.set(0,1,0),Te>.001&&Wt<P.zuend&&($o.set(0,-v,0),At||wr.slerp(jg.copy(Va).invert(),Te),wr.multiply(ev.setFromEuler(tv.set(yr*.05*Ut,Ys*.07*Ut,0))),Bs.sub($o).applyQuaternion(wr).add($o),za.sub($o).applyQuaternion(wr).add($o),Pf.applyQuaternion(wr)),iv(v,At)}kt.position.copy(Bs),kt.up.copy(Pf),kt.lookAt(za),Ia.position.copy(Bs),ot.uFokus.value=Bs.distanceTo(za);let yn=f(P.zuend-.004,P.zuend+.004,Wt)*(1-f(re-.01,re+.02,Wt));kt.rotateZ(p(gi*1.4,-.07,.07)*(1-.7*f(1,6,d))*(1-yn)-_*.055*it*(1-.6*yn));let sn=Na+p(Math.abs(gi)*70,0,7)+F*6+rt*3.5+Tt*2.5;Math.abs(kt.fov-sn)>.01&&(kt.fov+=(sn-kt.fov)*(1-Math.exp(-c*6)),kt.updateProjectionMatrix()),kt.updateMatrixWorld(),Jg(c,Wt,v),Qg(c,v);for(let Te=0;Te<ka.length;Te++){let At=ka[Te];At.wo&&At.zeige(At.wo())}if(Qh.forEach((Te,At)=>{let Ut=Ze[At],dn=st===At;if(dn){Ut.gruppe.updateMatrixWorld();let bn=1e9,ln=1e9,zn=-1e9,kn=-1e9;for(let li=0;li<4;li++){Cf.set((li%2?.5:-.5)*Ut.b,(li<2?.5:-.5)*Ut.h,0).applyMatrix4(Ut.gruppe.matrixWorld).project(kt);let ri=(Cf.x*.5+.5)*innerWidth,Os=(-Cf.y*.5+.5)*innerHeight;bn=Math.min(bn,ri),ln=Math.min(ln,Os),zn=Math.max(zn,ri),kn=Math.max(kn,Os)}Te.style.left=bn+"px",Te.style.top=ln+"px",Te.style.width=zn-bn+"px",Te.style.height=kn-ln+"px"}Te.hidden===dn&&(Te.hidden=!dn,!dn&&$s&&$s.classList.remove("lw-tauchen"))}),No){let Te=performance.now(),At=Te-Cp,Ut=!Kh&&Wt<.02,dn=Te<$h&&At>250,bn=Yr>.5&&Wt<oe,ln=(Ut||dn||At>(bn?900:1800)&&Wt<tc-.04)&&!us&&Wt<tc-.005;if(No.classList.toggle("lw-an",ln),No.classList.toggle("lw-gross",Ut||dn||bn&&At>2600),Yh){let zn=Ut?"Nach unten scrollen":st>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Yh.textContent!==zn&&(Yh.textContent=zn)}}Wt<tc-.01&&(Ds*=Math.exp(-c*.8)),jt.stille(Ds),jt.takt(c,Wt,gi,v>=0,f(.86,tc+.02,Wt)),Po.visible&&(fp.forEach(Te=>{Te.userData.s=Te.visible,Te.visible=!1}),Zn.setRenderTarget(zh),Zn.clear(),Zn.render(Nn,kt),Zn.setRenderTarget(null),fp.forEach(Te=>{Te.visible=Te.userData.s})),Xr.render(c),Tf&&(Tf=!1,i.classList.add("lw-bereit"),bc(l?5e3:3500),setTimeout(function(){pr.length||(pr=Wh.map((At,Ut)=>Jl(At,Ut*450)))},3200)),sv()}let Lt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function bc(c){Lt.ruhBis=Math.max(Lt.ruhBis,performance.now()+c),Lt.t=0,Lt.n=0}function Df(c){let d=Lt.stufe,v=ts[d],_=ts[c],T=performance.now();if(c>d&&T-Lt.hochZeit<2e4&&(Lt.gesperrt[d]=!0),c<d&&(Lt.hochZeit=T),Lt.stufe=c,Lt.gut=0,Lt.schlecht=0,Lt.wechsel++,i.setAttribute("data-lw-stufe",c),ot.uMenge.value=_.menge,_.pr!==v.pr||_.schein!==v.schein){Ws=_.schein,Zn.setPixelRatio(_.pr);let B=Wt;rf(),Wt=B,Bo=B}bc(1500)}function sv(){let c=performance.now(),d=Lt.letzt?(c-Lt.letzt)/1e3:0;if(Lt.letzt=c,!d||c<Lt.ruhBis){Lt.t=0,Lt.n=0;return}if(d>.2){Lt.t=0,Lt.n=0;return}if(Lt.t+=d,Lt.n++,Lt.t<2)return;let v=Lt.n/Lt.t;Lt.bps=v,Lt.t=0,Lt.n=0,Lt.pruef&&(v<Lt.pruef*1.1&&(Lt.fest=!0),Lt.pruef=0),v<(l?42:30)?(Lt.gut=0,++Lt.schlecht>=(l?2:3)&&Lt.stufe<ts.length-1&&!Lt.fest&&(Df(Lt.stufe+1),Lt.pruef=v)):v>50?(Lt.schlecht=0,++Lt.gut>=(l?8:5)&&Lt.stufe>0&&!Lt.gesperrt[Lt.stufe-1]&&(Lt.fest=!1,Df(Lt.stufe-1))):(Lt.schlecht=0,Lt.gut=0)}n.has("p")&&(Ls=p(parseFloat(n.get("p"))||0,0,1),vr=Ls);let Uf=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),rv={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Uf&&Ls===null){let c=Di.find(d=>d.ort===Uf[1])||Di.find(d=>d.ort===rv[Uf[1]]);c&&c.von>0&&(ic((c.von+c.bis)/2,!0),ac(),Kh=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Wt,ort:bp(Math.max(0,Wt)),tau:Zh(Math.max(0,Wt)),front:ot.uFront.value,leicht:l,abstand:Xh,ton:jt.zustand(),pegel:jt.pegel(),voraus:jt.voraus?jt.voraus():null,tonAn:jt.laeuft(),leiser:jt.leiser(),neigung:Ys+Oo,sEin:Ke,funke:[Qn.x,Qn.y,Qn.z],punktOk:Fg}},wolke:function(){return Ie.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return vi.map(c=>[+Ie[c].vz.toFixed(2),+(Ie[c].g-Ie[c].reise).toFixed(3),+Ie[c].t.toFixed(2),Math.round(Ie[c].sx),Math.round(Ie[c].sy),Ie[c].zeigen?1:0,+Ie[c].lbl.toFixed(2),+(Ie[c].nah||0).toFixed(2),(Ie[c].spruch||"").replace(/<[^>]+>/g,""),+(Ie[c].bew||0).toFixed(2),Ie[c].schweif])},wolkeStand:function(){return{g:(Uo(Math.max(0,Wt))-Re)/(ct-Re),geburt:ge(Math.max(0,Wt)),wunschLetzt:Ga,wunschAb:cf,zeit:ft,roh:sf(Math.max(0,Wt)),dehnF:Us.f}},roh:function(c){return sf(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Kr.toFixed(2)};return vi.forEach(d=>{let v=Ie[d];if(v.zeigen){c.zeigen++;return}if(v.t>0){c.fliegt++;return}if(v.sperre>ft){c.sperre++;return}if(!(v.g-v.reise-uf>.035)){c.baldLos++;return}if(!vf(v,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return vi.forEach(d=>{let v=Ie[d],_=v.schild;if(!_||!_.da)return;let T=+_.el.style.opacity;if(!(T>.05))return;let B=_.el.getBoundingClientRect();c.push({text:(v.spruch||"").replace(/<[^>]+>/g,""),a:+T.toFixed(2),x0:Math.round(B.left),y0:Math.round(B.top),x1:Math.round(B.right),y1:Math.round(B.bottom),t:+v.t.toFixed(2),vz:+v.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(ss),funke:[Math.round(qi),Math.round(Js)],tempo:+Kr.toFixed(3),g:+uf.toFixed(3),winkel:+kp.toFixed(3),punkte:Ie.filter(d=>d.sx>-900).length}},zuendung:function(){return{ringDa:+$r.toFixed(3),kEng:+Ei.toFixed(3),koll:+Ss.toFixed(3),rRing:+fc.toFixed(3),ring:wt.visible,front:+ot.uFront.value.toFixed(3),sZuend:_t,zuendZeit:Ns,strahl:te.visible,eingemuendet:+lm.toFixed(2),funke:[La.visible,+La.material.uniforms.uStark.value.toFixed(3),+La.scale.x.toFixed(4)],zufluesse:nn.map(c=>[+Ae(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:te.material.uniforms.uKom.value.map(c=>c.toArray().map(d=>+d.toFixed(2))),hand:Wt>=oe,umweltGedreht:Pa.b.visible?+Pa.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=ts[Lt.stufe];return{stufe:Lt.stufe,von:ts.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Lt.bps),wechsel:Lt.wechsel,gesperrt:Object.keys(Lt.gesperrt).join(",")}},stufe:function(c){return Df(p(c|0,0,ts.length-1)),ts[Lt.stufe]},szene:Nn,oeffne:Pp,zu:sc,klang:jt,schild:lc,schilder:ka,kamera:kt,zeiger:function(c,d){xr=c,_r=d,Mr=!0,ef=!0,Ip+=.05},setze:function(c,d){if(c===null){Ls=null,ac();return}Ls=p(+c||0,0,1),vr=Ls,d&&(Wt=Ls,Bo=Ls)}},(function(){let d=[],v=[],_=null;try{Nn.traverse(function(T){T.visible||(d.push(T),T.visible=!0),T.frustumCulled&&(v.push(T),T.frustumCulled=!1)}),_=new hi(32,32,{type:ki}),Zn.setRenderTarget(_),Zn.render(Nn,kt)}catch(T){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",T)}finally{try{Zn.setRenderTarget(null),_&&_.dispose()}catch{}d.forEach(function(T){T.visible=!1}),v.forEach(function(T){T.frustumCulled=!0})}})(),requestAnimationFrame(Lf)})();
