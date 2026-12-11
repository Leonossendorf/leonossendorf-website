/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var k1=0,J0=1,O1=2;var Q0=1,td=2,Ea=3,ia=0,ls=1,Qi=2,aa=0,gl=1,zr=2,j0=3,em=4,nd=5,Fo=100,H1=101,V1=102,G1=103,W1=104,q1=200,id=201,X1=202,Z1=203,Sf=204,yc=205,Y1=206,K1=207,$1=208,J1=209,Q1=210,j1=211,ev=212,tv=213,nv=214,sd=0,rd=1,ad=2,vl=3,od=4,ld=5,cd=6,ud=7,tm=0,iv=1,sv=2,oo=0,hd=1,fd=2,dd=3,pd=4,rv=5,md=6,Uc=7;var nm=300,Al=301,Rl=302,gd=303,vd=304,nh=306,Ef=1e3,Uo=1001,Mc=1002,Vs=1003,av=1004;var ih=1005;var Rr=1006,xd=1007;var Vo=1008;var wa=1009,im=1010,sm=1011,Fc=1012,_d=1013,Go=1014,kr=1015,Gs=1016,yd=1017,Md=1018,Cl=1020,rm=35902,am=1021,om=1022,gr=1023,lm=1024,cm=1025,ml=1026,xl=1027,um=1028,bd=1029,hm=1030,Sd=1031;var Ed=1033,sh=33776,rh=33777,ah=33778,oh=33779,wd=35840,Td=35841,Ad=35842,Rd=35843,Cd=36196,Pd=37492,Id=37496,Ld=37808,Dd=37809,Ud=37810,Fd=37811,Nd=37812,Bd=37813,zd=37814,kd=37815,Od=37816,Hd=37817,Vd=37818,Gd=37819,Wd=37820,qd=37821,lh=36492,Xd=36494,Zd=36495,fm=36283,Yd=36284,Kd=36285,$d=36286;var wu=2300,wf=2301,bf=2302,k0=2400,O0=2401,H0=2402;var ov=3200,lv=3201;var dm=0,cv=1,lo="",Oi="srgb",_l="srgb-linear",Tu="linear",yi="srgb";var pl=7680;var V0=519,uv=512,hv=513,fv=514,pm=515,dv=516,pv=517,mv=518,gv=519,Tf=35044,Or=35048;var mm="300 es",ba=2e3,Au=2001,no=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Os=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var u0=Math.PI/180,Af=180/Math.PI;function eo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Os[i&255]+Os[i>>8&255]+Os[i>>16&255]+Os[i>>24&255]+"-"+Os[e&255]+Os[e>>8&255]+"-"+Os[e>>16&15|64]+Os[e>>24&255]+"-"+Os[t&63|128]+Os[t>>8&255]+"-"+Os[t>>16&255]+Os[t>>24&255]+Os[n&255]+Os[n>>8&255]+Os[n>>16&255]+Os[n>>24&255]).toLowerCase()}function Qn(i,e,t){return Math.max(e,Math.min(t,i))}function L_(i,e){return(i%e+e)%e}function h0(i,e,t){return(1-t)*i+t*e}function Ma(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qn(this.x,e.x,t.x),this.y=Qn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qn(this.x,e,t),this.y=Qn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let p=this.elements;return p[0]=e,p[1]=s,p[2]=o,p[3]=t,p[4]=r,p[5]=c,p[6]=n,p[7]=a,p[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],p=n[4],g=n[7],_=n[2],v=n[5],x=n[8],T=s[0],S=s[3],y=s[6],V=s[1],U=s[4],I=s[7],j=s[2],G=s[5],Q=s[8];return r[0]=a*T+o*V+c*j,r[3]=a*S+o*U+c*G,r[6]=a*y+o*I+c*Q,r[1]=l*T+p*V+g*j,r[4]=l*S+p*U+g*G,r[7]=l*y+p*I+g*Q,r[2]=_*T+v*V+x*j,r[5]=_*S+v*U+x*G,r[8]=_*y+v*I+x*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],p=e[8];return t*a*p-t*o*l-n*r*p+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],p=e[8],g=p*a-o*l,_=o*c-p*r,v=l*r-a*c,x=t*g+n*_+s*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return e[0]=g*T,e[1]=(s*l-p*n)*T,e[2]=(o*n-s*a)*T,e[3]=_*T,e[4]=(p*t-s*c)*T,e[5]=(s*r-o*t)*T,e[6]=v*T,e[7]=(n*c-l*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(f0.makeScale(e,t)),this}rotate(e){return this.premultiply(f0.makeRotation(-e)),this}translate(e,t){return this.premultiply(f0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},f0=new Gn;function gm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vv(){let i=bc("canvas");return i.style.display="block",i}var s1={};function Pl(i){i in s1||(s1[i]=!0,console.warn(i))}function xv(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _v(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yv(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var r1=new Gn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),a1=new Gn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D_(){let i={enabled:!0,workingColorSpace:_l,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yi&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yi&&(s.r=xc(s.r),s.g=xc(s.g),s.b=xc(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===lo?Tu:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_l]:{primaries:e,whitePoint:n,transfer:Tu,toXYZ:r1,fromXYZ:a1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Oi},outputColorSpaceConfig:{drawingBufferColorSpace:Oi}},[Oi]:{primaries:e,whitePoint:n,transfer:yi,toXYZ:r1,fromXYZ:a1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Oi}}}),i}var oi=D_();function to(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tc,Rf=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{tc===void 0&&(tc=bc("canvas")),tc.width=e.width,tc.height=e.height;let n=tc.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=tc}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=to(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(to(t[n]/255)*255):t[n]=to(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U_=0,Ru=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=eo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(d0(s[a].image)):r.push(d0(s[a]))}else r=d0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function d0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F_=0,gs=class i extends no{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Uo,s=Uo,r=Rr,a=Vo,o=gr,c=wa,l=i.DEFAULT_ANISOTROPY,p=lo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=eo(),this.name="",this.source=new Ru(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ef:e.x=e.x-Math.floor(e.x);break;case Uo:e.x=e.x<0?0:1;break;case Mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ef:e.y=e.y-Math.floor(e.y);break;case Uo:e.y=e.y<0?0:1;break;case Mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gs.DEFAULT_IMAGE=null;gs.DEFAULT_MAPPING=nm;gs.DEFAULT_ANISOTROPY=1;var jn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],p=c[4],g=c[8],_=c[1],v=c[5],x=c[9],T=c[2],S=c[6],y=c[10];if(Math.abs(p-_)<.01&&Math.abs(g-T)<.01&&Math.abs(x-S)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+T)<.1&&Math.abs(x+S)<.1&&Math.abs(l+v+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let U=(l+1)/2,I=(v+1)/2,j=(y+1)/2,G=(p+_)/4,Q=(g+T)/4,ee=(x+S)/4;return U>I&&U>j?U<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(U),s=G/n,r=Q/n):I>j?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=G/s,r=ee/s):j<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(j),n=Q/r,s=ee/r),this.set(n,s,r,t),this}let V=Math.sqrt((S-x)*(S-x)+(g-T)*(g-T)+(_-p)*(_-p));return Math.abs(V)<.001&&(V=1),this.x=(S-x)/V,this.y=(g-T)/V,this.z=(_-p)/V,this.w=Math.acos((l+v+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qn(this.x,e.x,t.x),this.y=Qn(this.y,e.y,t.y),this.z=Qn(this.z,e.z,t.z),this.w=Qn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qn(this.x,e,t),this.y=Qn(this.y,e,t),this.z=Qn(this.z,e,t),this.w=Qn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cf=class extends no{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jn(0,0,e,t),this.scissorTest=!1,this.viewport=new jn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gs(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ru(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},as=class extends Cf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cu=class extends gs{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vs,this.minFilter=Vs,this.wrapR=Uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pf=class extends gs{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vs,this.minFilter=Vs,this.wrapR=Uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],p=n[s+2],g=n[s+3],_=r[a+0],v=r[a+1],x=r[a+2],T=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=p,e[t+3]=g;return}if(o===1){e[t+0]=_,e[t+1]=v,e[t+2]=x,e[t+3]=T;return}if(g!==T||c!==_||l!==v||p!==x){let S=1-o,y=c*_+l*v+p*x+g*T,V=y>=0?1:-1,U=1-y*y;if(U>Number.EPSILON){let j=Math.sqrt(U),G=Math.atan2(j,y*V);S=Math.sin(S*G)/j,o=Math.sin(o*G)/j}let I=o*V;if(c=c*S+_*I,l=l*S+v*I,p=p*S+x*I,g=g*S+T*I,S===1-o){let j=1/Math.sqrt(c*c+l*l+p*p+g*g);c*=j,l*=j,p*=j,g*=j}}e[t]=c,e[t+1]=l,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],p=n[s+3],g=r[a],_=r[a+1],v=r[a+2],x=r[a+3];return e[t]=o*x+p*g+c*v-l*_,e[t+1]=c*x+p*_+l*g-o*v,e[t+2]=l*x+p*v+o*_-c*g,e[t+3]=p*x-o*g-c*_-l*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),p=o(s/2),g=o(r/2),_=c(n/2),v=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=_*p*g+l*v*x,this._y=l*v*g-_*p*x,this._z=l*p*x+_*v*g,this._w=l*p*g-_*v*x;break;case"YXZ":this._x=_*p*g+l*v*x,this._y=l*v*g-_*p*x,this._z=l*p*x-_*v*g,this._w=l*p*g+_*v*x;break;case"ZXY":this._x=_*p*g-l*v*x,this._y=l*v*g+_*p*x,this._z=l*p*x+_*v*g,this._w=l*p*g-_*v*x;break;case"ZYX":this._x=_*p*g-l*v*x,this._y=l*v*g+_*p*x,this._z=l*p*x-_*v*g,this._w=l*p*g+_*v*x;break;case"YZX":this._x=_*p*g+l*v*x,this._y=l*v*g+_*p*x,this._z=l*p*x-_*v*g,this._w=l*p*g-_*v*x;break;case"XZY":this._x=_*p*g-l*v*x,this._y=l*v*g-_*p*x,this._z=l*p*x+_*v*g,this._w=l*p*g+_*v*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],p=t[6],g=t[10],_=n+o+g;if(_>0){let v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(p-c)*v,this._y=(r-l)*v,this._z=(a-s)*v}else if(n>o&&n>g){let v=2*Math.sqrt(1+n-o-g);this._w=(p-c)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+l)/v}else if(o>g){let v=2*Math.sqrt(1+o-n-g);this._w=(r-l)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(c+p)/v}else{let v=2*Math.sqrt(1+g-n-o);this._w=(a-s)/v,this._x=(r+l)/v,this._y=(c+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,p=t._w;return this._x=n*p+a*o+s*l-r*c,this._y=s*p+a*c+r*o-n*l,this._z=r*p+a*l+n*c-s*o,this._w=a*p-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let v=1-t;return this._w=v*a+t*this._w,this._x=v*n+t*this._x,this._y=v*s+t*this._y,this._z=v*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),p=Math.atan2(l,o),g=Math.sin((1-t)*p)/l,_=Math.sin(t*p)/l;return this._w=a*g+this._w*_,this._x=n*g+this._x*_,this._y=s*g+this._y*_,this._z=r*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(o1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(o1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),p=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+c*l+a*g-o*p,this.y=n+c*p+o*l-r*g,this.z=s+c*g+r*p-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qn(this.x,e.x,t.x),this.y=Qn(this.y,e.y,t.y),this.z=Qn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qn(this.x,e,t),this.y=Qn(this.y,e,t),this.z=Qn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return p0.copy(this).projectOnVector(e),this.sub(p0)}reflect(e){return this.sub(p0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},p0=new X,o1=new Hi,No=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ea):ea.fromBufferAttribute(r,a),ea.applyMatrix4(e.matrixWorld),this.expandByPoint(ea);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zh.copy(n.boundingBox)),Zh.applyMatrix4(e.matrixWorld),this.union(Zh)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ea),ea.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pu),Yh.subVectors(this.max,pu),nc.subVectors(e.a,pu),ic.subVectors(e.b,pu),sc.subVectors(e.c,pu),Ro.subVectors(ic,nc),Co.subVectors(sc,ic),ul.subVectors(nc,sc);let t=[0,-Ro.z,Ro.y,0,-Co.z,Co.y,0,-ul.z,ul.y,Ro.z,0,-Ro.x,Co.z,0,-Co.x,ul.z,0,-ul.x,-Ro.y,Ro.x,0,-Co.y,Co.x,0,-ul.y,ul.x,0];return!m0(t,nc,ic,sc,Yh)||(t=[1,0,0,0,1,0,0,0,1],!m0(t,nc,ic,sc,Yh))?!1:(Kh.crossVectors(Ro,Co),t=[Kh.x,Kh.y,Kh.z],m0(t,nc,ic,sc,Yh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ya),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ya=[new X,new X,new X,new X,new X,new X,new X,new X],ea=new X,Zh=new No,nc=new X,ic=new X,sc=new X,Ro=new X,Co=new X,ul=new X,pu=new X,Yh=new X,Kh=new X,hl=new X;function m0(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hl.fromArray(i,r);let o=s.x*Math.abs(hl.x)+s.y*Math.abs(hl.y)+s.z*Math.abs(hl.z),c=e.dot(hl),l=t.dot(hl),p=n.dot(hl);if(Math.max(-Math.max(c,l,p),Math.min(c,l,p))>o)return!1}return!0}var N_=new No,mu=new X,g0=new X,Bo=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mu.subVectors(e,this.center);let t=mu.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mu,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(g0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mu.copy(e.center).add(g0)),this.expandByPoint(mu.copy(e.center).sub(g0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ka=new X,v0=new X,$h=new X,Po=new X,x0=new X,Jh=new X,_0=new X,yl=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ka)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ka.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ka.copy(this.origin).addScaledVector(this.direction,t),Ka.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){v0.copy(e).add(t).multiplyScalar(.5),$h.copy(t).sub(e).normalize(),Po.copy(this.origin).sub(v0);let r=e.distanceTo(t)*.5,a=-this.direction.dot($h),o=Po.dot(this.direction),c=-Po.dot($h),l=Po.lengthSq(),p=Math.abs(1-a*a),g,_,v,x;if(p>0)if(g=a*c-o,_=a*o-c,x=r*p,g>=0)if(_>=-x)if(_<=x){let T=1/p;g*=T,_*=T,v=g*(g+a*_+2*o)+_*(a*g+_+2*c)+l}else _=r,g=Math.max(0,-(a*_+o)),v=-g*g+_*(_+2*c)+l;else _=-r,g=Math.max(0,-(a*_+o)),v=-g*g+_*(_+2*c)+l;else _<=-x?(g=Math.max(0,-(-a*r+o)),_=g>0?-r:Math.min(Math.max(-r,-c),r),v=-g*g+_*(_+2*c)+l):_<=x?(g=0,_=Math.min(Math.max(-r,-c),r),v=_*(_+2*c)+l):(g=Math.max(0,-(a*r+o)),_=g>0?r:Math.min(Math.max(-r,-c),r),v=-g*g+_*(_+2*c)+l);else _=a>0?-r:r,g=Math.max(0,-(a*_+o)),v=-g*g+_*(_+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(v0).addScaledVector($h,_),v}intersectSphere(e,t){Ka.subVectors(e.center,this.origin);let n=Ka.dot(this.direction),s=Ka.dot(Ka)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return l>=0?(n=(e.min.x-_.x)*l,s=(e.max.x-_.x)*l):(n=(e.max.x-_.x)*l,s=(e.min.x-_.x)*l),p>=0?(r=(e.min.y-_.y)*p,a=(e.max.y-_.y)*p):(r=(e.max.y-_.y)*p,a=(e.min.y-_.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-_.z)*g,c=(e.max.z-_.z)*g):(o=(e.max.z-_.z)*g,c=(e.min.z-_.z)*g),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ka)!==null}intersectTriangle(e,t,n,s,r){x0.subVectors(t,e),Jh.subVectors(n,e),_0.crossVectors(x0,Jh);let a=this.direction.dot(_0),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Po.subVectors(this.origin,e);let c=o*this.direction.dot(Jh.crossVectors(Po,Jh));if(c<0)return null;let l=o*this.direction.dot(x0.cross(Po));if(l<0||c+l>a)return null;let p=-o*Po.dot(_0);return p<0?null:this.at(p/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class i{constructor(e,t,n,s,r,a,o,c,l,p,g,_,v,x,T,S){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,p,g,_,v,x,T,S)}set(e,t,n,s,r,a,o,c,l,p,g,_,v,x,T,S){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=c,y[2]=l,y[6]=p,y[10]=g,y[14]=_,y[3]=v,y[7]=x,y[11]=T,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rc.setFromMatrixColumn(e,0).length(),r=1/rc.setFromMatrixColumn(e,1).length(),a=1/rc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),p=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let _=a*p,v=a*g,x=o*p,T=o*g;t[0]=c*p,t[4]=-c*g,t[8]=l,t[1]=v+x*l,t[5]=_-T*l,t[9]=-o*c,t[2]=T-_*l,t[6]=x+v*l,t[10]=a*c}else if(e.order==="YXZ"){let _=c*p,v=c*g,x=l*p,T=l*g;t[0]=_+T*o,t[4]=x*o-v,t[8]=a*l,t[1]=a*g,t[5]=a*p,t[9]=-o,t[2]=v*o-x,t[6]=T+_*o,t[10]=a*c}else if(e.order==="ZXY"){let _=c*p,v=c*g,x=l*p,T=l*g;t[0]=_-T*o,t[4]=-a*g,t[8]=x+v*o,t[1]=v+x*o,t[5]=a*p,t[9]=T-_*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let _=a*p,v=a*g,x=o*p,T=o*g;t[0]=c*p,t[4]=x*l-v,t[8]=_*l+T,t[1]=c*g,t[5]=T*l+_,t[9]=v*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let _=a*c,v=a*l,x=o*c,T=o*l;t[0]=c*p,t[4]=T-_*g,t[8]=x*g+v,t[1]=g,t[5]=a*p,t[9]=-o*p,t[2]=-l*p,t[6]=v*g+x,t[10]=_-T*g}else if(e.order==="XZY"){let _=a*c,v=a*l,x=o*c,T=o*l;t[0]=c*p,t[4]=-g,t[8]=l*p,t[1]=_*g+T,t[5]=a*p,t[9]=v*g-x,t[2]=x*g-v,t[6]=o*p,t[10]=T*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B_,e,z_)}lookAt(e,t,n){let s=this.elements;return Tr.subVectors(e,t),Tr.lengthSq()===0&&(Tr.z=1),Tr.normalize(),Io.crossVectors(n,Tr),Io.lengthSq()===0&&(Math.abs(n.z)===1?Tr.x+=1e-4:Tr.z+=1e-4,Tr.normalize(),Io.crossVectors(n,Tr)),Io.normalize(),Qh.crossVectors(Tr,Io),s[0]=Io.x,s[4]=Qh.x,s[8]=Tr.x,s[1]=Io.y,s[5]=Qh.y,s[9]=Tr.y,s[2]=Io.z,s[6]=Qh.z,s[10]=Tr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],p=n[1],g=n[5],_=n[9],v=n[13],x=n[2],T=n[6],S=n[10],y=n[14],V=n[3],U=n[7],I=n[11],j=n[15],G=s[0],Q=s[4],ee=s[8],B=s[12],P=s[1],Z=s[5],q=s[9],me=s[13],pe=s[2],Oe=s[6],ye=s[10],tt=s[14],ue=s[3],Mt=s[7],ht=s[11],Et=s[15];return r[0]=a*G+o*P+c*pe+l*ue,r[4]=a*Q+o*Z+c*Oe+l*Mt,r[8]=a*ee+o*q+c*ye+l*ht,r[12]=a*B+o*me+c*tt+l*Et,r[1]=p*G+g*P+_*pe+v*ue,r[5]=p*Q+g*Z+_*Oe+v*Mt,r[9]=p*ee+g*q+_*ye+v*ht,r[13]=p*B+g*me+_*tt+v*Et,r[2]=x*G+T*P+S*pe+y*ue,r[6]=x*Q+T*Z+S*Oe+y*Mt,r[10]=x*ee+T*q+S*ye+y*ht,r[14]=x*B+T*me+S*tt+y*Et,r[3]=V*G+U*P+I*pe+j*ue,r[7]=V*Q+U*Z+I*Oe+j*Mt,r[11]=V*ee+U*q+I*ye+j*ht,r[15]=V*B+U*me+I*tt+j*Et,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],p=e[2],g=e[6],_=e[10],v=e[14],x=e[3],T=e[7],S=e[11],y=e[15];return x*(+r*c*g-s*l*g-r*o*_+n*l*_+s*o*v-n*c*v)+T*(+t*c*v-t*l*_+r*a*_-s*a*v+s*l*p-r*c*p)+S*(+t*l*g-t*o*v-r*a*g+n*a*v+r*o*p-n*l*p)+y*(-s*o*p-t*c*g+t*o*_+s*a*g-n*a*_+n*c*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],p=e[8],g=e[9],_=e[10],v=e[11],x=e[12],T=e[13],S=e[14],y=e[15],V=g*S*l-T*_*l+T*c*v-o*S*v-g*c*y+o*_*y,U=x*_*l-p*S*l-x*c*v+a*S*v+p*c*y-a*_*y,I=p*T*l-x*g*l+x*o*v-a*T*v-p*o*y+a*g*y,j=x*g*c-p*T*c-x*o*_+a*T*_+p*o*S-a*g*S,G=t*V+n*U+s*I+r*j;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/G;return e[0]=V*Q,e[1]=(T*_*r-g*S*r-T*s*v+n*S*v+g*s*y-n*_*y)*Q,e[2]=(o*S*r-T*c*r+T*s*l-n*S*l-o*s*y+n*c*y)*Q,e[3]=(g*c*r-o*_*r-g*s*l+n*_*l+o*s*v-n*c*v)*Q,e[4]=U*Q,e[5]=(p*S*r-x*_*r+x*s*v-t*S*v-p*s*y+t*_*y)*Q,e[6]=(x*c*r-a*S*r-x*s*l+t*S*l+a*s*y-t*c*y)*Q,e[7]=(a*_*r-p*c*r+p*s*l-t*_*l-a*s*v+t*c*v)*Q,e[8]=I*Q,e[9]=(x*g*r-p*T*r-x*n*v+t*T*v+p*n*y-t*g*y)*Q,e[10]=(a*T*r-x*o*r+x*n*l-t*T*l-a*n*y+t*o*y)*Q,e[11]=(p*o*r-a*g*r-p*n*l+t*g*l+a*n*v-t*o*v)*Q,e[12]=j*Q,e[13]=(p*T*s-x*g*s+x*n*_-t*T*_-p*n*S+t*g*S)*Q,e[14]=(x*o*s-a*T*s-x*n*c+t*T*c+a*n*S-t*o*S)*Q,e[15]=(a*g*s-p*o*s+p*n*c-t*g*c-a*n*_+t*o*_)*Q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,p=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,p*o+n,p*c-s*a,0,l*c-s*o,p*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,p=a+a,g=o+o,_=r*l,v=r*p,x=r*g,T=a*p,S=a*g,y=o*g,V=c*l,U=c*p,I=c*g,j=n.x,G=n.y,Q=n.z;return s[0]=(1-(T+y))*j,s[1]=(v+I)*j,s[2]=(x-U)*j,s[3]=0,s[4]=(v-I)*G,s[5]=(1-(_+y))*G,s[6]=(S+V)*G,s[7]=0,s[8]=(x+U)*Q,s[9]=(S-V)*Q,s[10]=(1-(_+T))*Q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rc.set(s[0],s[1],s[2]).length(),a=rc.set(s[4],s[5],s[6]).length(),o=rc.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ta.copy(this);let l=1/r,p=1/a,g=1/o;return ta.elements[0]*=l,ta.elements[1]*=l,ta.elements[2]*=l,ta.elements[4]*=p,ta.elements[5]*=p,ta.elements[6]*=p,ta.elements[8]*=g,ta.elements[9]*=g,ta.elements[10]*=g,t.setFromRotationMatrix(ta),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ba){let c=this.elements,l=2*r/(t-e),p=2*r/(n-s),g=(t+e)/(t-e),_=(n+s)/(n-s),v,x;if(o===ba)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Au)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=p,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ba){let c=this.elements,l=1/(t-e),p=1/(n-s),g=1/(a-r),_=(t+e)*l,v=(n+s)*p,x,T;if(o===ba)x=(a+r)*g,T=-2*g;else if(o===Au)x=r*g,T=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-_,c[1]=0,c[5]=2*p,c[9]=0,c[13]=-v,c[2]=0,c[6]=0,c[10]=T,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rc=new X,ta=new li,B_=new X(0,0,0),z_=new X(1,1,1),Io=new X,Qh=new X,Tr=new X,l1=new li,c1=new Hi,sr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],p=s[9],g=s[2],_=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(_,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,v),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,l),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return l1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(l1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return c1.setFromEuler(this),this.setFromQuaternion(c1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sr.DEFAULT_ORDER="XYZ";var Sc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k_=0,u1=new X,ac=new Hi,$a=new li,jh=new X,gu=new X,O_=new X,H_=new Hi,h1=new X(1,0,0),f1=new X(0,1,0),d1=new X(0,0,1),p1={type:"added"},V_={type:"removed"},oc={type:"childadded",child:null},y0={type:"childremoved",child:null},vs=class i extends no{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new sr,n=new Hi,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new li},normalMatrix:{value:new Gn}}),this.matrix=new li,this.matrixWorld=new li,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ac.setFromAxisAngle(e,t),this.quaternion.multiply(ac),this}rotateOnWorldAxis(e,t){return ac.setFromAxisAngle(e,t),this.quaternion.premultiply(ac),this}rotateX(e){return this.rotateOnAxis(h1,e)}rotateY(e){return this.rotateOnAxis(f1,e)}rotateZ(e){return this.rotateOnAxis(d1,e)}translateOnAxis(e,t){return u1.copy(e).applyQuaternion(this.quaternion),this.position.add(u1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(h1,e)}translateY(e){return this.translateOnAxis(f1,e)}translateZ(e){return this.translateOnAxis(d1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($a.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jh.copy(e):jh.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$a.lookAt(gu,jh,this.up):$a.lookAt(jh,gu,this.up),this.quaternion.setFromRotationMatrix($a),s&&($a.extractRotation(s.matrixWorld),ac.setFromRotationMatrix($a),this.quaternion.premultiply(ac.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(p1),oc.child=e,this.dispatchEvent(oc),oc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V_),y0.child=e,this.dispatchEvent(y0),y0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$a.multiply(e.parent.matrixWorld)),e.applyMatrix4($a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(p1),oc.child=e,this.dispatchEvent(oc),oc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gu,e,O_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gu,H_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,p=c.length;l<p;l++){let g=c[l];r(e.shapes,g)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),p=a(e.images),g=a(e.shapes),_=a(e.skeletons),v=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let p=o[l];delete p.metadata,c.push(p)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vs.DEFAULT_UP=new X(0,1,0);vs.DEFAULT_MATRIX_AUTO_UPDATE=!0;vs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var na=new X,Ja=new X,M0=new X,Qa=new X,lc=new X,cc=new X,m1=new X,b0=new X,S0=new X,E0=new X,w0=new jn,T0=new jn,A0=new jn,ja=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),na.subVectors(e,t),s.cross(na);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){na.subVectors(s,t),Ja.subVectors(n,t),M0.subVectors(e,t);let a=na.dot(na),o=na.dot(Ja),c=na.dot(M0),l=Ja.dot(Ja),p=Ja.dot(M0),g=a*l-o*o;if(g===0)return r.set(0,0,0),null;let _=1/g,v=(l*c-o*p)*_,x=(a*p-o*c)*_;return r.set(1-v-x,x,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qa)===null?!1:Qa.x>=0&&Qa.y>=0&&Qa.x+Qa.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Qa)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qa.x),c.addScaledVector(a,Qa.y),c.addScaledVector(o,Qa.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return w0.setScalar(0),T0.setScalar(0),A0.setScalar(0),w0.fromBufferAttribute(e,t),T0.fromBufferAttribute(e,n),A0.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(w0,r.x),a.addScaledVector(T0,r.y),a.addScaledVector(A0,r.z),a}static isFrontFacing(e,t,n,s){return na.subVectors(n,t),Ja.subVectors(e,t),na.cross(Ja).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return na.subVectors(this.c,this.b),Ja.subVectors(this.a,this.b),na.cross(Ja).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;lc.subVectors(s,n),cc.subVectors(r,n),b0.subVectors(e,n);let c=lc.dot(b0),l=cc.dot(b0);if(c<=0&&l<=0)return t.copy(n);S0.subVectors(e,s);let p=lc.dot(S0),g=cc.dot(S0);if(p>=0&&g<=p)return t.copy(s);let _=c*g-p*l;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(lc,a);E0.subVectors(e,r);let v=lc.dot(E0),x=cc.dot(E0);if(x>=0&&v<=x)return t.copy(r);let T=v*l-c*x;if(T<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(cc,o);let S=p*x-v*g;if(S<=0&&g-p>=0&&v-x>=0)return m1.subVectors(r,s),o=(g-p)/(g-p+(v-x)),t.copy(s).addScaledVector(m1,o);let y=1/(S+T+_);return a=T*y,o=_*y,t.copy(n).addScaledVector(lc,a).addScaledVector(cc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lo={h:0,s:0,l:0},ef={h:0,s:0,l:0};function R0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var on=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,oi.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=oi.workingColorSpace){return this.r=e,this.g=t,this.b=n,oi.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=oi.workingColorSpace){if(e=L_(e,1),t=Qn(t,0,1),n=Qn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=R0(a,r,e+1/3),this.g=R0(a,r,e),this.b=R0(a,r,e-1/3)}return oi.toWorkingColorSpace(this,s),this}setStyle(e,t=Oi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Oi){let n=Mv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}copyLinearToSRGB(e){return this.r=xc(e.r),this.g=xc(e.g),this.b=xc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Oi){return oi.fromWorkingColorSpace(Hs.copy(this),e),Math.round(Qn(Hs.r*255,0,255))*65536+Math.round(Qn(Hs.g*255,0,255))*256+Math.round(Qn(Hs.b*255,0,255))}getHexString(e=Oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=oi.workingColorSpace){oi.fromWorkingColorSpace(Hs.copy(this),t);let n=Hs.r,s=Hs.g,r=Hs.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,p=(o+a)/2;if(o===a)c=0,l=0;else{let g=a-o;switch(l=p<=.5?g/(a+o):g/(2-a-o),a){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return e.h=c,e.s=l,e.l=p,e}getRGB(e,t=oi.workingColorSpace){return oi.fromWorkingColorSpace(Hs.copy(this),t),e.r=Hs.r,e.g=Hs.g,e.b=Hs.b,e}getStyle(e=Oi){oi.fromWorkingColorSpace(Hs.copy(this),e);let t=Hs.r,n=Hs.g,s=Hs.b;return e!==Oi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Lo),this.setHSL(Lo.h+e,Lo.s+t,Lo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Lo),e.getHSL(ef);let n=h0(Lo.h,ef.h,t),s=h0(Lo.s,ef.s,t),r=h0(Lo.l,ef.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hs=new on;on.NAMES=Mv;var G_=0,sa=class extends no{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=eo(),this.name="",this.type="Material",this.blending=gl,this.side=ia,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sf,this.blendDst=yc,this.blendEquation=Fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new on(0,0,0),this.blendAlpha=0,this.depthFunc=vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=V0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gl&&(n.blending=this.blending),this.side!==ia&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sf&&(n.blendSrc=this.blendSrc),this.blendDst!==yc&&(n.blendDst=this.blendDst),this.blendEquation!==Fo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==V0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pl&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pl&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pl&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pr=class extends sa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new on(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.combine=tm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var rs=new X,tf=new Je,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tf,this.updateRanges=[],this.gpuType=kr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tf.fromBufferAttribute(this,t),tf.applyMatrix3(e),this.setXY(t,tf.x,tf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix3(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix4(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyNormalMatrix(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.transformDirection(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ma(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ri(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ma(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ri(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ma(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ri(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ma(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ri(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ma(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ri(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ri(t,this.array),n=Ri(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ri(t,this.array),n=Ri(n,this.array),s=Ri(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ri(t,this.array),n=Ri(n,this.array),s=Ri(s,this.array),r=Ri(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tf&&(e.usage=this.usage),e}};var Pu=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Iu=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vn=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},W_=0,Fr=new li,C0=new vs,uc=new X,Ar=new No,vu=new No,Ps=new X,ei=class i extends no{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gm(e)?Iu:Pu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fr.makeRotationFromQuaternion(e),this.applyMatrix4(Fr),this}rotateX(e){return Fr.makeRotationX(e),this.applyMatrix4(Fr),this}rotateY(e){return Fr.makeRotationY(e),this.applyMatrix4(Fr),this}rotateZ(e){return Fr.makeRotationZ(e),this.applyMatrix4(Fr),this}translate(e,t,n){return Fr.makeTranslation(e,t,n),this.applyMatrix4(Fr),this}scale(e,t,n){return Fr.makeScale(e,t,n),this.applyMatrix4(Fr),this}lookAt(e){return C0.lookAt(e),C0.updateMatrix(),this.applyMatrix4(C0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uc).negate(),this.translate(uc.x,uc.y,uc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new No);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ar.setFromBufferAttribute(r),this.morphTargetsRelative?(Ps.addVectors(this.boundingBox.min,Ar.min),this.boundingBox.expandByPoint(Ps),Ps.addVectors(this.boundingBox.max,Ar.max),this.boundingBox.expandByPoint(Ps)):(this.boundingBox.expandByPoint(Ar.min),this.boundingBox.expandByPoint(Ar.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Ar.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vu.setFromBufferAttribute(o),this.morphTargetsRelative?(Ps.addVectors(Ar.min,vu.min),Ar.expandByPoint(Ps),Ps.addVectors(Ar.max,vu.max),Ar.expandByPoint(Ps)):(Ar.expandByPoint(vu.min),Ar.expandByPoint(vu.max))}Ar.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ps.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ps));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,p=o.count;l<p;l++)Ps.fromBufferAttribute(o,l),c&&(uc.fromBufferAttribute(e,l),Ps.add(uc)),s=Math.max(s,n.distanceToSquared(Ps))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let ee=0;ee<n.count;ee++)o[ee]=new X,c[ee]=new X;let l=new X,p=new X,g=new X,_=new Je,v=new Je,x=new Je,T=new X,S=new X;function y(ee,B,P){l.fromBufferAttribute(n,ee),p.fromBufferAttribute(n,B),g.fromBufferAttribute(n,P),_.fromBufferAttribute(r,ee),v.fromBufferAttribute(r,B),x.fromBufferAttribute(r,P),p.sub(l),g.sub(l),v.sub(_),x.sub(_);let Z=1/(v.x*x.y-x.x*v.y);isFinite(Z)&&(T.copy(p).multiplyScalar(x.y).addScaledVector(g,-v.y).multiplyScalar(Z),S.copy(g).multiplyScalar(v.x).addScaledVector(p,-x.x).multiplyScalar(Z),o[ee].add(T),o[B].add(T),o[P].add(T),c[ee].add(S),c[B].add(S),c[P].add(S))}let V=this.groups;V.length===0&&(V=[{start:0,count:e.count}]);for(let ee=0,B=V.length;ee<B;++ee){let P=V[ee],Z=P.start,q=P.count;for(let me=Z,pe=Z+q;me<pe;me+=3)y(e.getX(me+0),e.getX(me+1),e.getX(me+2))}let U=new X,I=new X,j=new X,G=new X;function Q(ee){j.fromBufferAttribute(s,ee),G.copy(j);let B=o[ee];U.copy(B),U.sub(j.multiplyScalar(j.dot(B))).normalize(),I.crossVectors(G,B);let Z=I.dot(c[ee])<0?-1:1;a.setXYZW(ee,U.x,U.y,U.z,Z)}for(let ee=0,B=V.length;ee<B;++ee){let P=V[ee],Z=P.start,q=P.count;for(let me=Z,pe=Z+q;me<pe;me+=3)Q(e.getX(me+0)),Q(e.getX(me+1)),Q(e.getX(me+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,v=n.count;_<v;_++)n.setXYZ(_,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,l=new X,p=new X,g=new X;if(e)for(let _=0,v=e.count;_<v;_+=3){let x=e.getX(_+0),T=e.getX(_+1),S=e.getX(_+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,S),p.subVectors(a,r),g.subVectors(s,r),p.cross(g),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,S),o.add(p),c.add(p),l.add(p),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let _=0,v=t.count;_<v;_+=3)s.fromBufferAttribute(t,_+0),r.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),p.subVectors(a,r),g.subVectors(s,r),p.cross(g),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ps.fromBufferAttribute(e,t),Ps.normalize(),e.setXYZ(t,Ps.x,Ps.y,Ps.z)}toNonIndexed(){function e(o,c){let l=o.array,p=o.itemSize,g=o.normalized,_=new l.constructor(c.length*p),v=0,x=0;for(let T=0,S=c.length;T<S;T++){o.isInterleavedBufferAttribute?v=c[T]*o.data.stride+o.offset:v=c[T]*p;for(let y=0;y<p;y++)_[x++]=l[v++]}return new Kt(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let p=0,g=l.length;p<g;p++){let _=l[p],v=e(_,n);c.push(v)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],p=[];for(let g=0,_=l.length;g<_;g++){let v=l[g];p.push(v.toJSON(e.data))}p.length>0&&(s[c]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let p=s[l];this.setAttribute(l,p.clone(t))}let r=e.morphAttributes;for(let l in r){let p=[],g=r[l];for(let _=0,v=g.length;_<v;_++)p.push(g[_].clone(t));this.morphAttributes[l]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,p=a.length;l<p;l++){let g=a[l];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},g1=new li,fl=new yl,nf=new Bo,v1=new X,sf=new X,rf=new X,af=new X,P0=new X,of=new X,x1=new X,lf=new X,Pn=class extends vs{constructor(e=new ei,t=new pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){of.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let p=o[c],g=r[c];p!==0&&(P0.fromBufferAttribute(g,e),a?of.addScaledVector(P0,p):of.addScaledVector(P0.sub(t),p))}t.add(of)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nf.copy(n.boundingSphere),nf.applyMatrix4(r),fl.copy(e.ray).recast(e.near),!(nf.containsPoint(fl.origin)===!1&&(fl.intersectSphere(nf,v1)===null||fl.origin.distanceToSquared(v1)>(e.far-e.near)**2))&&(g1.copy(r).invert(),fl.copy(e.ray).applyMatrix4(g1),!(n.boundingBox!==null&&fl.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fl)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,p=r.attributes.uv1,g=r.attributes.normal,_=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,T=_.length;x<T;x++){let S=_[x],y=a[S.materialIndex],V=Math.max(S.start,v.start),U=Math.min(o.count,Math.min(S.start+S.count,v.start+v.count));for(let I=V,j=U;I<j;I+=3){let G=o.getX(I),Q=o.getX(I+1),ee=o.getX(I+2);s=cf(this,y,e,n,l,p,g,G,Q,ee),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),T=Math.min(o.count,v.start+v.count);for(let S=x,y=T;S<y;S+=3){let V=o.getX(S),U=o.getX(S+1),I=o.getX(S+2);s=cf(this,a,e,n,l,p,g,V,U,I),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,T=_.length;x<T;x++){let S=_[x],y=a[S.materialIndex],V=Math.max(S.start,v.start),U=Math.min(c.count,Math.min(S.start+S.count,v.start+v.count));for(let I=V,j=U;I<j;I+=3){let G=I,Q=I+1,ee=I+2;s=cf(this,y,e,n,l,p,g,G,Q,ee),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),T=Math.min(c.count,v.start+v.count);for(let S=x,y=T;S<y;S+=3){let V=S,U=S+1,I=S+2;s=cf(this,a,e,n,l,p,g,V,U,I),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}};function q_(i,e,t,n,s,r,a,o){let c;if(e.side===ls?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ia,o),c===null)return null;lf.copy(o),lf.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(lf);return l<t.near||l>t.far?null:{distance:l,point:lf.clone(),object:i}}function cf(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,sf),i.getVertexPosition(c,rf),i.getVertexPosition(l,af);let p=q_(i,e,t,n,sf,rf,af,x1);if(p){let g=new X;ja.getBarycoord(x1,sf,rf,af,g),s&&(p.uv=ja.getInterpolatedAttribute(s,o,c,l,g,new Je)),r&&(p.uv1=ja.getInterpolatedAttribute(r,o,c,l,g,new Je)),a&&(p.normal=ja.getInterpolatedAttribute(a,o,c,l,g,new X),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let _={a:o,b:c,c:l,normal:new X,materialIndex:0};ja.getNormal(sf,rf,af,_.normal),p.face=_,p.barycoord=g}return p}var Sa=class i extends ei{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],p=[],g=[],_=0,v=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vn(l,3)),this.setAttribute("normal",new Vn(p,3)),this.setAttribute("uv",new Vn(g,2));function x(T,S,y,V,U,I,j,G,Q,ee,B){let P=I/Q,Z=j/ee,q=I/2,me=j/2,pe=G/2,Oe=Q+1,ye=ee+1,tt=0,ue=0,Mt=new X;for(let ht=0;ht<ye;ht++){let Et=ht*Z-me;for(let $t=0;$t<Oe;$t++){let On=$t*P-q;Mt[T]=On*V,Mt[S]=Et*U,Mt[y]=pe,l.push(Mt.x,Mt.y,Mt.z),Mt[T]=0,Mt[S]=0,Mt[y]=G>0?1:-1,p.push(Mt.x,Mt.y,Mt.z),g.push($t/Q),g.push(1-ht/ee),tt+=1}}for(let ht=0;ht<ee;ht++)for(let Et=0;Et<Q;Et++){let $t=_+Et+Oe*ht,On=_+Et+Oe*(ht+1),ze=_+(Et+1)+Oe*(ht+1),et=_+(Et+1)+Oe*ht;c.push($t,On,et),c.push(On,ze,et),ue+=6}o.addGroup(v,ue,B),v+=ue,_+=tt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Il(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ws(i){let e={};for(let t=0;t<i.length;t++){let n=Il(i[t]);for(let s in n)e[s]=n[s]}return e}function X_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:oi.workingColorSpace}var co={clone:Il,merge:Ws},Z_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends sa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z_,this.fragmentShader=Y_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Il(e.uniforms),this.uniformsGroups=X_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Lu=class extends vs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new li,this.projectionMatrix=new li,this.projectionMatrixInverse=new li,this.coordinateSystem=ba}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Do=new X,_1=new Je,y1=new Je,Us=class extends Lu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Af*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(u0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Af*2*Math.atan(Math.tan(u0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Do.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Do.x,Do.y).multiplyScalar(-e/Do.z),Do.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Do.x,Do.y).multiplyScalar(-e/Do.z)}getViewSize(e,t){return this.getViewBounds(e,_1,y1),t.subVectors(y1,_1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(u0*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hc=-90,fc=1,If=class extends vs{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Us(hc,fc,e,t);s.layers=this.layers,this.add(s);let r=new Us(hc,fc,e,t);r.layers=this.layers,this.add(r);let a=new Us(hc,fc,e,t);a.layers=this.layers,this.add(a);let o=new Us(hc,fc,e,t);o.layers=this.layers,this.add(o);let c=new Us(hc,fc,e,t);c.layers=this.layers,this.add(c);let l=new Us(hc,fc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ba)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Au)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=T,e.setRenderTarget(n,5,s),e.render(t,p),e.setRenderTarget(g,_,v),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Du=class extends gs{constructor(e,t,n,s,r,a,o,c,l,p){e=e!==void 0?e:[],t=t!==void 0?t:Al,super(e,t,n,s,r,a,o,c,l,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lf=class extends as{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Du(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rr}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sa(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Il(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ls,blending:aa});r.uniforms.tEquirect.value=t;let a=new Pn(s,r),o=t.minFilter;return t.minFilter===Vo&&(t.minFilter=Rr),new If(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Ml=class extends vs{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sr,this.environmentIntensity=1,this.environmentRotation=new sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Uu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tf,this.updateRanges=[],this.version=0,this.uuid=eo()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=eo()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=eo()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ir=new X,Ec=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix4(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyNormalMatrix(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.transformDirection(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ma(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ri(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ri(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ri(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ri(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ri(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ma(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ma(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ma(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ma(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ri(t,this.array),n=Ri(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ri(t,this.array),n=Ri(n,this.array),s=Ri(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ri(t,this.array),n=Ri(n,this.array),s=Ri(s,this.array),r=Ri(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wc=class extends sa{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new on(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dc,xu=new X,pc=new X,mc=new X,gc=new Je,_u=new Je,bv=new li,uf=new X,yu=new X,hf=new X,M1=new Je,I0=new Je,b1=new Je,Fu=class extends vs{constructor(e=new wc){if(super(),this.isSprite=!0,this.type="Sprite",dc===void 0){dc=new ei;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uu(t,5);dc.setIndex([0,1,2,0,2,3]),dc.setAttribute("position",new Ec(n,3,0,!1)),dc.setAttribute("uv",new Ec(n,2,3,!1))}this.geometry=dc,this.material=e,this.center=new Je(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pc.setFromMatrixScale(this.matrixWorld),bv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pc.multiplyScalar(-mc.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ff(uf.set(-.5,-.5,0),mc,a,pc,s,r),ff(yu.set(.5,-.5,0),mc,a,pc,s,r),ff(hf.set(.5,.5,0),mc,a,pc,s,r),M1.set(0,0),I0.set(1,0),b1.set(1,1);let o=e.ray.intersectTriangle(uf,yu,hf,!1,xu);if(o===null&&(ff(yu.set(-.5,.5,0),mc,a,pc,s,r),I0.set(0,1),o=e.ray.intersectTriangle(uf,hf,yu,!1,xu),o===null))return;let c=e.ray.origin.distanceTo(xu);c<e.near||c>e.far||t.push({distance:c,point:xu.clone(),uv:ja.getInterpolation(xu,uf,yu,hf,M1,I0,b1,new Je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ff(i,e,t,n,s,r){gc.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_u.x=r*gc.x-s*gc.y,_u.y=s*gc.x+r*gc.y):_u.copy(gc),i.copy(e),i.x+=_u.x,i.y+=_u.y,i.applyMatrix4(bv)}var Tc=class extends gs{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Vs,p=Vs,g,_){super(null,a,o,c,l,p,s,r,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var L0=new X,K_=new X,$_=new Gn,Nr=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=L0.subVectors(n,t).cross(K_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(L0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$_.getNormalMatrix(e),s=this.coplanarPoint(L0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dl=new Bo,df=new X,Ac=class{constructor(e=new Nr,t=new Nr,n=new Nr,s=new Nr,r=new Nr,a=new Nr){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ba){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],p=s[5],g=s[6],_=s[7],v=s[8],x=s[9],T=s[10],S=s[11],y=s[12],V=s[13],U=s[14],I=s[15];if(n[0].setComponents(c-r,_-l,S-v,I-y).normalize(),n[1].setComponents(c+r,_+l,S+v,I+y).normalize(),n[2].setComponents(c+a,_+p,S+x,I+V).normalize(),n[3].setComponents(c-a,_-p,S-x,I-V).normalize(),n[4].setComponents(c-o,_-g,S-T,I-U).normalize(),t===ba)n[5].setComponents(c+o,_+g,S+T,I+U).normalize();else if(t===Au)n[5].setComponents(o,g,T,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dl)}intersectsSprite(e){return dl.center.set(0,0,0),dl.radius=.7071067811865476,dl.applyMatrix4(e.matrixWorld),this.intersectsSphere(dl)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(df.x=s.normal.x>0?e.max.x:e.min.x,df.y=s.normal.y>0?e.max.y:e.min.y,df.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(df)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bl=class extends sa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new on(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Df=new X,Uf=new X,S1=new li,Mu=new yl,pf=new Bo,D0=new X,E1=new X,Ff=class extends vs{constructor(e=new ei,t=new bl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Df.fromBufferAttribute(t,s-1),Uf.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Df.distanceTo(Uf);e.setAttribute("lineDistance",new Vn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pf.copy(n.boundingSphere),pf.applyMatrix4(s),pf.radius+=r,e.ray.intersectsSphere(pf)===!1)return;S1.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(S1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,p=n.index,_=n.attributes.position;if(p!==null){let v=Math.max(0,a.start),x=Math.min(p.count,a.start+a.count);for(let T=v,S=x-1;T<S;T+=l){let y=p.getX(T),V=p.getX(T+1),U=mf(this,e,Mu,c,y,V);U&&t.push(U)}if(this.isLineLoop){let T=p.getX(x-1),S=p.getX(v),y=mf(this,e,Mu,c,T,S);y&&t.push(y)}}else{let v=Math.max(0,a.start),x=Math.min(_.count,a.start+a.count);for(let T=v,S=x-1;T<S;T+=l){let y=mf(this,e,Mu,c,T,T+1);y&&t.push(y)}if(this.isLineLoop){let T=mf(this,e,Mu,c,x-1,v);T&&t.push(T)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mf(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Df.fromBufferAttribute(a,s),Uf.fromBufferAttribute(a,r),t.distanceSqToSegment(Df,Uf,D0,E1)>n)return;D0.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(D0);if(!(c<e.near||c>e.far))return{distance:c,point:E1.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var w1=new X,T1=new X,Cr=class extends Ff{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)w1.fromBufferAttribute(t,s),T1.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+w1.distanceTo(T1);e.setAttribute("lineDistance",new Vn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nf=class extends sa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new on(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},A1=new li,G0=new yl,gf=new Bo,vf=new X,zo=class extends vs{constructor(e=new ei,t=new Nf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gf.copy(n.boundingSphere),gf.applyMatrix4(s),gf.radius+=r,e.ray.intersectsSphere(gf)===!1)return;A1.copy(s).invert(),G0.copy(e.ray).applyMatrix4(A1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,g=n.attributes.position;if(l!==null){let _=Math.max(0,a.start),v=Math.min(l.count,a.start+a.count);for(let x=_,T=v;x<T;x++){let S=l.getX(x);vf.fromBufferAttribute(g,S),R1(vf,S,c,s,e,t,this)}}else{let _=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let x=_,T=v;x<T;x++)vf.fromBufferAttribute(g,x),R1(vf,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function R1(i,e,t,n,s,r,a){let o=G0.distanceSqToPoint(i);if(o<t){let c=new X;G0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var mr=class extends vs{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nu=class extends gs{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Rr,this.magFilter=r!==void 0?r:Rr,this.generateMipmaps=!1;let p=this;function g(){p.needsUpdate=!0,e.requestVideoFrameCallback(g)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(g)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Rc=class extends gs{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bu=class extends gs{constructor(e,t,n,s,r,a,o,c,l,p=ml){if(p!==ml&&p!==xl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===ml&&(n=Go),n===void 0&&p===xl&&(n=Cl),super(null,s,r,a,o,c,p,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vs,this.minFilter=c!==void 0?c:Vs,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let p=n[s],_=n[s+1]-p,v=(a-p)/_;return(s+v)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Je:new X);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new X,s=[],r=[],a=[],o=new X,c=new li;for(let v=0;v<=e;v++){let x=v/e;s[v]=this.getTangentAt(x,new X)}r[0]=new X,a[0]=new X;let l=Number.MAX_VALUE,p=Math.abs(s[0].x),g=Math.abs(s[0].y),_=Math.abs(s[0].z);p<=l&&(l=p,n.set(1,0,0)),g<=l&&(l=g,n.set(0,1,0)),_<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let v=1;v<=e;v++){if(r[v]=r[v-1].clone(),a[v]=a[v-1].clone(),o.crossVectors(s[v-1],s[v]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Qn(s[v-1].dot(s[v]),-1,1));r[v].applyMatrix4(c.makeRotationAxis(o,x))}a[v].crossVectors(s[v],r[v])}if(t===!0){let v=Math.acos(Qn(r[0].dot(r[e]),-1,1));v/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(v=-v);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],v*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cc=class extends Pr{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Je){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=c-this.aX,v=l-this.aY;c=_*p-v*g+this.aX,l=_*g+v*p+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bf=class extends Cc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xm(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,p,g){let _=(a-r)/l-(o-r)/(l+p)+(o-a)/p,v=(o-a)/p-(c-a)/(p+g)+(c-o)/g;_*=p,v*=p,s(a,o,_,v)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xf=new X,U0=new xm,F0=new xm,N0=new xm,Pc=class extends Pr{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,p;this.closed||o>0?l=s[(o-1)%r]:(xf.subVectors(s[0],s[1]).add(s[0]),l=xf);let g=s[o%r],_=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=xf),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(g),v),T=Math.pow(g.distanceToSquared(_),v),S=Math.pow(_.distanceToSquared(p),v);T<1e-4&&(T=1),x<1e-4&&(x=T),S<1e-4&&(S=T),U0.initNonuniformCatmullRom(l.x,g.x,_.x,p.x,x,T,S),F0.initNonuniformCatmullRom(l.y,g.y,_.y,p.y,x,T,S),N0.initNonuniformCatmullRom(l.z,g.z,_.z,p.z,x,T,S)}else this.curveType==="catmullrom"&&(U0.initCatmullRom(l.x,g.x,_.x,p.x,this.tension),F0.initCatmullRom(l.y,g.y,_.y,p.y,this.tension),N0.initCatmullRom(l.z,g.z,_.z,p.z,this.tension));return n.set(U0.calc(c),F0.calc(c),N0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function C1(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function J_(i,e){let t=1-i;return t*t*e}function Q_(i,e){return 2*(1-i)*i*e}function j_(i,e){return i*i*e}function Su(i,e,t,n){return J_(i,e)+Q_(i,t)+j_(i,n)}function ey(i,e){let t=1-i;return t*t*t*e}function ty(i,e){let t=1-i;return 3*t*t*i*e}function ny(i,e){return 3*(1-i)*i*i*e}function iy(i,e){return i*i*i*e}function Eu(i,e,t,n,s){return ey(i,e)+ty(i,t)+ny(i,n)+iy(i,s)}var zu=class extends Pr{constructor(e=new Je,t=new Je,n=new Je,s=new Je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Je){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Eu(e,s.x,r.x,a.x,o.x),Eu(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zf=class extends Pr{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Eu(e,s.x,r.x,a.x,o.x),Eu(e,s.y,r.y,a.y,o.y),Eu(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ku=class extends Pr{constructor(e=new Je,t=new Je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Je){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kf=class extends Pr{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ou=class extends Pr{constructor(e=new Je,t=new Je,n=new Je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Je){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Su(e,s.x,r.x,a.x),Su(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hu=class extends Pr{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Su(e,s.x,r.x,a.x),Su(e,s.y,r.y,a.y),Su(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vu=class extends Pr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Je){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],p=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(C1(o,c.x,l.x,p.x,g.x),C1(o,c.y,l.y,p.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Je().fromArray(s))}return this}},Of=Object.freeze({__proto__:null,ArcCurve:Bf,CatmullRomCurve3:Pc,CubicBezierCurve:zu,CubicBezierCurve3:zf,EllipseCurve:Cc,LineCurve:ku,LineCurve3:kf,QuadraticBezierCurve:Ou,QuadraticBezierCurve3:Hu,SplineCurve:Vu}),Hf=class extends Pr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Of[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let p=c[l];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Of[s.type]().fromJSON(s))}return this}},Gu=class extends Hf{constructor(e){super(),this.type="Path",this.currentPoint=new Je,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ku(this.currentPoint.clone(),new Je(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ou(this.currentPoint.clone(),new Je(e,t),new Je(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new zu(this.currentPoint.clone(),new Je(e,t),new Je(n,s),new Je(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+l,t+p,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Cc(e,t,n,s,r,a,o,c);if(this.curves.length>0){let g=l.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(l);let p=l.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ic=class i extends ei{constructor(e=[new Je(0,-.5),new Je(.5,0),new Je(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qn(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],p=1/t,g=new X,_=new Je,v=new X,x=new X,T=new X,S=0,y=0;for(let V=0;V<=e.length-1;V++)switch(V){case 0:S=e[V+1].x-e[V].x,y=e[V+1].y-e[V].y,v.x=y*1,v.y=-S,v.z=y*0,T.copy(v),v.normalize(),c.push(v.x,v.y,v.z);break;case e.length-1:c.push(T.x,T.y,T.z);break;default:S=e[V+1].x-e[V].x,y=e[V+1].y-e[V].y,v.x=y*1,v.y=-S,v.z=y*0,x.copy(v),v.x+=T.x,v.y+=T.y,v.z+=T.z,v.normalize(),c.push(v.x,v.y,v.z),T.copy(x)}for(let V=0;V<=t;V++){let U=n+V*p*s,I=Math.sin(U),j=Math.cos(U);for(let G=0;G<=e.length-1;G++){g.x=e[G].x*I,g.y=e[G].y,g.z=e[G].x*j,a.push(g.x,g.y,g.z),_.x=V/t,_.y=G/(e.length-1),o.push(_.x,_.y);let Q=c[3*G+0]*I,ee=c[3*G+1],B=c[3*G+0]*j;l.push(Q,ee,B)}}for(let V=0;V<t;V++)for(let U=0;U<e.length-1;U++){let I=U+V*e.length,j=I,G=I+e.length,Q=I+e.length+1,ee=I+1;r.push(j,G,ee),r.push(Q,ee,G)}this.setIndex(r),this.setAttribute("position",new Vn(a,3)),this.setAttribute("uv",new Vn(o,2)),this.setAttribute("normal",new Vn(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ko=class i extends ei{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let p=[],g=[],_=[],v=[],x=0,T=[],S=n/2,y=0;V(),a===!1&&(e>0&&U(!0),t>0&&U(!1)),this.setIndex(p),this.setAttribute("position",new Vn(g,3)),this.setAttribute("normal",new Vn(_,3)),this.setAttribute("uv",new Vn(v,2));function V(){let I=new X,j=new X,G=0,Q=(t-e)/n;for(let ee=0;ee<=r;ee++){let B=[],P=ee/r,Z=P*(t-e)+e;for(let q=0;q<=s;q++){let me=q/s,pe=me*c+o,Oe=Math.sin(pe),ye=Math.cos(pe);j.x=Z*Oe,j.y=-P*n+S,j.z=Z*ye,g.push(j.x,j.y,j.z),I.set(Oe,Q,ye).normalize(),_.push(I.x,I.y,I.z),v.push(me,1-P),B.push(x++)}T.push(B)}for(let ee=0;ee<s;ee++)for(let B=0;B<r;B++){let P=T[B][ee],Z=T[B+1][ee],q=T[B+1][ee+1],me=T[B][ee+1];(e>0||B!==0)&&(p.push(P,Z,me),G+=3),(t>0||B!==r-1)&&(p.push(Z,q,me),G+=3)}l.addGroup(y,G,0),y+=G}function U(I){let j=x,G=new Je,Q=new X,ee=0,B=I===!0?e:t,P=I===!0?1:-1;for(let q=1;q<=s;q++)g.push(0,S*P,0),_.push(0,P,0),v.push(.5,.5),x++;let Z=x;for(let q=0;q<=s;q++){let pe=q/s*c+o,Oe=Math.cos(pe),ye=Math.sin(pe);Q.x=B*ye,Q.y=S*P,Q.z=B*Oe,g.push(Q.x,Q.y,Q.z),_.push(0,P,0),G.x=Oe*.5+.5,G.y=ye*.5*P+.5,v.push(G.x,G.y),x++}for(let q=0;q<s;q++){let me=j+q,pe=Z+q;I===!0?p.push(pe,pe+1,me):p.push(pe+1,pe,me),ee+=3}l.addGroup(y,ee,I===!0?1:2),y+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ra=class extends Gu{constructor(e){super(e),this.uuid=eo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Gu().fromJSON(s))}return this}},sy={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Sv(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,p,g,_,v;if(n&&(r=cy(i,e,r,t)),i.length>80*t){o=l=i[0],c=p=i[1];for(let x=t;x<s;x+=t)g=i[x],_=i[x+1],g<o&&(o=g),_<c&&(c=_),g>l&&(l=g),_>p&&(p=_);v=Math.max(l-o,p-c),v=v!==0?32767/v:0}return Wu(r,a,t,o,c,v,0),a}};function Sv(i,e,t,n,s){let r,a;if(s===yy(i,e,t,n)>0)for(r=e;r<t;r+=n)a=P1(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=P1(r,i[r],i[r+1],a);return a&&Jd(a,a.next)&&(Xu(a),a=a.next),a}function Sl(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jd(t,t.next)||qi(t.prev,t,t.next)===0)){if(Xu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wu(i,e,t,n,s,r,a){if(!i)return;!a&&r&&py(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?ay(i,n,s,r):ry(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Xu(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=oy(Sl(i),e,t),Wu(i,e,t,n,s,r,2)):a===2&&ly(i,e,t,n,s,r):Wu(Sl(i),e,t,n,s,r,1);break}}}function ry(i){let e=i.prev,t=i,n=i.next;if(qi(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,p=s<r?s<a?s:a:r<a?r:a,g=o<c?o<l?o:l:c<l?c:l,_=s>r?s>a?s:a:r>a?r:a,v=o>c?o>l?o:l:c>l?c:l,x=n.next;for(;x!==e;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=v&&vc(s,o,r,c,a,l,x.x,x.y)&&qi(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ay(i,e,t,n){let s=i.prev,r=i,a=i.next;if(qi(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,p=s.y,g=r.y,_=a.y,v=o<c?o<l?o:l:c<l?c:l,x=p<g?p<_?p:_:g<_?g:_,T=o>c?o>l?o:l:c>l?c:l,S=p>g?p>_?p:_:g>_?g:_,y=W0(v,x,e,t,n),V=W0(T,S,e,t,n),U=i.prevZ,I=i.nextZ;for(;U&&U.z>=y&&I&&I.z<=V;){if(U.x>=v&&U.x<=T&&U.y>=x&&U.y<=S&&U!==s&&U!==a&&vc(o,p,c,g,l,_,U.x,U.y)&&qi(U.prev,U,U.next)>=0||(U=U.prevZ,I.x>=v&&I.x<=T&&I.y>=x&&I.y<=S&&I!==s&&I!==a&&vc(o,p,c,g,l,_,I.x,I.y)&&qi(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;U&&U.z>=y;){if(U.x>=v&&U.x<=T&&U.y>=x&&U.y<=S&&U!==s&&U!==a&&vc(o,p,c,g,l,_,U.x,U.y)&&qi(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;I&&I.z<=V;){if(I.x>=v&&I.x<=T&&I.y>=x&&I.y<=S&&I!==s&&I!==a&&vc(o,p,c,g,l,_,I.x,I.y)&&qi(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function oy(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Jd(s,r)&&Ev(s,n,n.next,r)&&qu(s,r)&&qu(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Xu(n),Xu(n.next),n=i=r),n=n.next}while(n!==i);return Sl(n)}function ly(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vy(a,o)){let c=wv(a,o);a=Sl(a,a.next),c=Sl(c,c.next),Wu(a,e,t,n,s,r,0),Wu(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cy(i,e,t,n){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Sv(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(gy(l));for(s.sort(uy),r=0;r<s.length;r++)t=hy(s[r],t);return t}function uy(i,e){return i.x-e.x}function hy(i,e){let t=fy(i,e);if(!t)return e;let n=wv(t,i);return Sl(n,n.next),Sl(t,t.next)}function fy(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>n&&(n=_,s=t.x<t.next.x?t:t.next,_===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,p=1/0,g;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&vc(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(g=Math.abs(a-t.y)/(r-t.x),qu(t,i)&&(g<p||g===p&&(t.x>s.x||t.x===s.x&&dy(s,t)))&&(s=t,p=g)),t=t.next;while(t!==o);return s}function dy(i,e){return qi(i.prev,i,e.prev)<0&&qi(e.next,i,i.next)<0}function py(i,e,t,n){let s=i;do s.z===0&&(s.z=W0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,my(s)}function my(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function W0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vc(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function vy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xy(i,e)&&(qu(i,e)&&qu(e,i)&&_y(i,e)&&(qi(i.prev,i,e.prev)||qi(i,e.prev,e))||Jd(i,e)&&qi(i.prev,i,i.next)>0&&qi(e.prev,e,e.next)>0)}function qi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jd(i,e){return i.x===e.x&&i.y===e.y}function Ev(i,e,t,n){let s=yf(qi(i,e,t)),r=yf(qi(i,e,n)),a=yf(qi(t,n,i)),o=yf(qi(t,n,e));return!!(s!==r&&a!==o||s===0&&_f(i,t,e)||r===0&&_f(i,n,e)||a===0&&_f(t,i,n)||o===0&&_f(t,e,n))}function _f(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yf(i){return i>0?1:i<0?-1:0}function xy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ev(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qu(i,e){return qi(i.prev,i,i.next)<0?qi(i,e,i.next)>=0&&qi(i,i.prev,e)>=0:qi(i,e,i.prev)<0||qi(i,i.next,e)<0}function _y(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wv(i,e){let t=new q0(i.i,i.x,i.y),n=new q0(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function P1(i,e,t,n){let s=new q0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function q0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yy(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _c=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];I1(e),L1(n,e);let a=e.length;t.forEach(I1);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,L1(n,t[c]);let o=sy.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function I1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function L1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var io=class i extends ei{constructor(e=new ra([new Je(.5,.5),new Je(-.5,.5),new Je(-.5,-.5),new Je(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Vn(s,3)),this.setAttribute("uv",new Vn(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,v=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:v-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,V=t.UVGenerator!==void 0?t.UVGenerator:My,U,I=!1,j,G,Q,ee;y&&(U=y.getSpacedPoints(p),I=!0,_=!1,j=y.computeFrenetFrames(p,!1),G=new X,Q=new X,ee=new X),_||(S=0,v=0,x=0,T=0);let B=o.extractPoints(l),P=B.shape,Z=B.holes;if(!_c.isClockWise(P)){P=P.reverse();for(let we=0,lt=Z.length;we<lt;we++){let O=Z[we];_c.isClockWise(O)&&(Z[we]=O.reverse())}}let me=_c.triangulateShape(P,Z),pe=P;for(let we=0,lt=Z.length;we<lt;we++){let O=Z[we];P=P.concat(O)}function Oe(we,lt,O){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),we.clone().addScaledVector(lt,O)}let ye=P.length,tt=me.length;function ue(we,lt,O){let Jt,at,zt,mt=we.x-lt.x,Ht=we.y-lt.y,yt=O.x-we.x,z=O.y-we.y,C=mt*mt+Ht*Ht,fe=mt*z-Ht*yt;if(Math.abs(fe)>Number.EPSILON){let Le=Math.sqrt(C),He=Math.sqrt(yt*yt+z*z),ke=lt.x-Ht/Le,Qt=lt.y+mt/Le,wt=O.x-z/He,At=O.y+yt/He,Hn=((wt-ke)*z-(At-Qt)*yt)/(mt*z-Ht*yt);Jt=ke+mt*Hn-we.x,at=Qt+Ht*Hn-we.y;let it=Jt*Jt+at*at;if(it<=2)return new Je(Jt,at);zt=Math.sqrt(it/2)}else{let Le=!1;mt>Number.EPSILON?yt>Number.EPSILON&&(Le=!0):mt<-Number.EPSILON?yt<-Number.EPSILON&&(Le=!0):Math.sign(Ht)===Math.sign(z)&&(Le=!0),Le?(Jt=-Ht,at=mt,zt=Math.sqrt(C)):(Jt=mt,at=Ht,zt=Math.sqrt(C/2))}return new Je(Jt/zt,at/zt)}let Mt=[];for(let we=0,lt=pe.length,O=lt-1,Jt=we+1;we<lt;we++,O++,Jt++)O===lt&&(O=0),Jt===lt&&(Jt=0),Mt[we]=ue(pe[we],pe[O],pe[Jt]);let ht=[],Et,$t=Mt.concat();for(let we=0,lt=Z.length;we<lt;we++){let O=Z[we];Et=[];for(let Jt=0,at=O.length,zt=at-1,mt=Jt+1;Jt<at;Jt++,zt++,mt++)zt===at&&(zt=0),mt===at&&(mt=0),Et[Jt]=ue(O[Jt],O[zt],O[mt]);ht.push(Et),$t=$t.concat(Et)}for(let we=0;we<S;we++){let lt=we/S,O=v*Math.cos(lt*Math.PI/2),Jt=x*Math.sin(lt*Math.PI/2)+T;for(let at=0,zt=pe.length;at<zt;at++){let mt=Oe(pe[at],Mt[at],Jt);Ye(mt.x,mt.y,-O)}for(let at=0,zt=Z.length;at<zt;at++){let mt=Z[at];Et=ht[at];for(let Ht=0,yt=mt.length;Ht<yt;Ht++){let z=Oe(mt[Ht],Et[Ht],Jt);Ye(z.x,z.y,-O)}}}let On=x+T;for(let we=0;we<ye;we++){let lt=_?Oe(P[we],$t[we],On):P[we];I?(Q.copy(j.normals[0]).multiplyScalar(lt.x),G.copy(j.binormals[0]).multiplyScalar(lt.y),ee.copy(U[0]).add(Q).add(G),Ye(ee.x,ee.y,ee.z)):Ye(lt.x,lt.y,0)}for(let we=1;we<=p;we++)for(let lt=0;lt<ye;lt++){let O=_?Oe(P[lt],$t[lt],On):P[lt];I?(Q.copy(j.normals[we]).multiplyScalar(O.x),G.copy(j.binormals[we]).multiplyScalar(O.y),ee.copy(U[we]).add(Q).add(G),Ye(ee.x,ee.y,ee.z)):Ye(O.x,O.y,g/p*we)}for(let we=S-1;we>=0;we--){let lt=we/S,O=v*Math.cos(lt*Math.PI/2),Jt=x*Math.sin(lt*Math.PI/2)+T;for(let at=0,zt=pe.length;at<zt;at++){let mt=Oe(pe[at],Mt[at],Jt);Ye(mt.x,mt.y,g+O)}for(let at=0,zt=Z.length;at<zt;at++){let mt=Z[at];Et=ht[at];for(let Ht=0,yt=mt.length;Ht<yt;Ht++){let z=Oe(mt[Ht],Et[Ht],Jt);I?Ye(z.x,z.y+U[p-1].y,U[p-1].x+O):Ye(z.x,z.y,g+O)}}}ze(),et();function ze(){let we=s.length/3;if(_){let lt=0,O=ye*lt;for(let Jt=0;Jt<tt;Jt++){let at=me[Jt];Ut(at[2]+O,at[1]+O,at[0]+O)}lt=p+S*2,O=ye*lt;for(let Jt=0;Jt<tt;Jt++){let at=me[Jt];Ut(at[0]+O,at[1]+O,at[2]+O)}}else{for(let lt=0;lt<tt;lt++){let O=me[lt];Ut(O[2],O[1],O[0])}for(let lt=0;lt<tt;lt++){let O=me[lt];Ut(O[0]+ye*p,O[1]+ye*p,O[2]+ye*p)}}n.addGroup(we,s.length/3-we,0)}function et(){let we=s.length/3,lt=0;Gt(pe,lt),lt+=pe.length;for(let O=0,Jt=Z.length;O<Jt;O++){let at=Z[O];Gt(at,lt),lt+=at.length}n.addGroup(we,s.length/3-we,1)}function Gt(we,lt){let O=we.length;for(;--O>=0;){let Jt=O,at=O-1;at<0&&(at=we.length-1);for(let zt=0,mt=p+S*2;zt<mt;zt++){let Ht=ye*zt,yt=ye*(zt+1),z=lt+Jt+Ht,C=lt+at+Ht,fe=lt+at+yt,Le=lt+Jt+yt;bn(z,C,fe,Le)}}}function Ye(we,lt,O){c.push(we),c.push(lt),c.push(O)}function Ut(we,lt,O){Dt(we),Dt(lt),Dt(O);let Jt=s.length/3,at=V.generateTopUV(n,s,Jt-3,Jt-2,Jt-1);Wn(at[0]),Wn(at[1]),Wn(at[2])}function bn(we,lt,O,Jt){Dt(we),Dt(lt),Dt(Jt),Dt(lt),Dt(O),Dt(Jt);let at=s.length/3,zt=V.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Wn(zt[0]),Wn(zt[1]),Wn(zt[3]),Wn(zt[1]),Wn(zt[2]),Wn(zt[3])}function Dt(we){s.push(c[we*3+0]),s.push(c[we*3+1]),s.push(c[we*3+2])}function Wn(we){r.push(we.x),r.push(we.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return by(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Of[s.type]().fromJSON(s)),new i(n,e.options)}},My={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],p=e[s*3+1];return[new Je(r,a),new Je(o,c),new Je(l,p)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],p=e[n*3+1],g=e[n*3+2],_=e[s*3],v=e[s*3+1],x=e[s*3+2],T=e[r*3],S=e[r*3+1],y=e[r*3+2];return Math.abs(o-p)<Math.abs(a-l)?[new Je(a,1-c),new Je(l,1-g),new Je(_,1-x),new Je(T,1-y)]:[new Je(o,1-c),new Je(p,1-g),new Je(v,1-x),new Je(S,1-y)]}};function by(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var os=class i extends ei{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,p=c+1,g=e/o,_=t/c,v=[],x=[],T=[],S=[];for(let y=0;y<p;y++){let V=y*_-a;for(let U=0;U<l;U++){let I=U*g-r;x.push(I,-V,0),T.push(0,0,1),S.push(U/o),S.push(1-y/c)}}for(let y=0;y<c;y++)for(let V=0;V<o;V++){let U=V+l*y,I=V+l*(y+1),j=V+1+l*(y+1),G=V+1+l*y;v.push(U,I,G),v.push(I,j,G)}this.setIndex(v),this.setAttribute("position",new Vn(x,3)),this.setAttribute("normal",new Vn(T,3)),this.setAttribute("uv",new Vn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var so=class i extends ei{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,p=[],g=new X,_=new X,v=[],x=[],T=[],S=[];for(let y=0;y<=n;y++){let V=[],U=y/n,I=0;y===0&&a===0?I=.5/t:y===n&&c===Math.PI&&(I=-.5/t);for(let j=0;j<=t;j++){let G=j/t;g.x=-e*Math.cos(s+G*r)*Math.sin(a+U*o),g.y=e*Math.cos(a+U*o),g.z=e*Math.sin(s+G*r)*Math.sin(a+U*o),x.push(g.x,g.y,g.z),_.copy(g).normalize(),T.push(_.x,_.y,_.z),S.push(G+I,1-U),V.push(l++)}p.push(V)}for(let y=0;y<n;y++)for(let V=0;V<t;V++){let U=p[y][V+1],I=p[y][V],j=p[y+1][V],G=p[y+1][V+1];(y!==0||a>0)&&v.push(U,I,G),(y!==n-1||c<Math.PI)&&v.push(I,j,G)}this.setIndex(v),this.setAttribute("position",new Vn(x,3)),this.setAttribute("normal",new Vn(T,3)),this.setAttribute("uv",new Vn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zu=class i extends ei{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],p=new X,g=new X,_=new X;for(let v=0;v<=n;v++)for(let x=0;x<=s;x++){let T=x/s*r,S=v/n*Math.PI*2;g.x=(e+t*Math.cos(S))*Math.cos(T),g.y=(e+t*Math.cos(S))*Math.sin(T),g.z=t*Math.sin(S),o.push(g.x,g.y,g.z),p.x=e*Math.cos(T),p.y=e*Math.sin(T),_.subVectors(g,p).normalize(),c.push(_.x,_.y,_.z),l.push(x/s),l.push(v/n)}for(let v=1;v<=n;v++)for(let x=1;x<=s;x++){let T=(s+1)*v+x-1,S=(s+1)*(v-1)+x-1,y=(s+1)*(v-1)+x,V=(s+1)*v+x;a.push(T,S,V),a.push(S,y,V)}this.setIndex(a),this.setAttribute("position",new Vn(o,3)),this.setAttribute("normal",new Vn(c,3)),this.setAttribute("uv",new Vn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yu=class i extends ei{constructor(e=new Hu(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,c=new X,l=new Je,p=new X,g=[],_=[],v=[],x=[];T(),this.setIndex(x),this.setAttribute("position",new Vn(g,3)),this.setAttribute("normal",new Vn(_,3)),this.setAttribute("uv",new Vn(v,2));function T(){for(let U=0;U<t;U++)S(U);S(r===!1?t:0),V(),y()}function S(U){p=e.getPointAt(U/t,p);let I=a.normals[U],j=a.binormals[U];for(let G=0;G<=s;G++){let Q=G/s*Math.PI*2,ee=Math.sin(Q),B=-Math.cos(Q);c.x=B*I.x+ee*j.x,c.y=B*I.y+ee*j.y,c.z=B*I.z+ee*j.z,c.normalize(),_.push(c.x,c.y,c.z),o.x=p.x+n*c.x,o.y=p.y+n*c.y,o.z=p.z+n*c.z,g.push(o.x,o.y,o.z)}}function y(){for(let U=1;U<=t;U++)for(let I=1;I<=s;I++){let j=(s+1)*(U-1)+(I-1),G=(s+1)*U+(I-1),Q=(s+1)*U+I,ee=(s+1)*(U-1)+I;x.push(j,G,ee),x.push(G,Q,ee)}}function V(){for(let U=0;U<=t;U++)for(let I=0;I<=s;I++)l.x=U/t,l.y=I/s,v.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Of[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ku=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ro=class extends sa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new on(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new on(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dm,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$u=class extends ro{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new on(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new on(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new on(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vf=class extends sa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gf=class extends sa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mf(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var El=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wf=class extends El{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:k0,endingEnd:k0}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case O0:r=e,o=2*t-n;break;case H0:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case O0:a=e,c=2*n-t;break;case H0:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,p=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,v=this._weightNext,x=(n-t)/(s-t),T=x*x,S=T*x,y=-_*S+2*_*T-_*x,V=(1+_)*S+(-1.5-2*_)*T+(-.5+_)*x+1,U=(-1-v)*S+(1.5+v)*T+.5*x,I=v*S-v*T;for(let j=0;j!==o;++j)r[j]=y*a[p+j]+V*a[l+j]+U*a[c+j]+I*a[g+j];return r}},qf=class extends El{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,p=(n-t)/(s-t),g=1-p;for(let _=0;_!==o;++_)r[_]=a[l+_]*g+a[c+_]*p;return r}},Xf=class extends El{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Br=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mf(t,this.TimeBufferType),this.values=Mf(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mf(e.times,Array),values:Mf(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wu:t=this.InterpolantFactoryMethodDiscrete;break;case wf:t=this.InterpolantFactoryMethodLinear;break;case bf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wu;case this.InterpolantFactoryMethodLinear:return wf;case this.InterpolantFactoryMethodSmooth:return bf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Sy(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bf,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],p=e[o+1];if(l!==p&&(o!==1||l!==e[0]))if(s)c=!0;else{let g=o*n,_=g-n,v=g+n;for(let x=0;x!==n;++x){let T=t[g+x];if(T!==t[_+x]||T!==t[v+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let g=o*n,_=a*n;for(let v=0;v!==n;++v)t[_+v]=t[g+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Br.prototype.TimeBufferType=Float32Array;Br.prototype.ValueBufferType=Float32Array;Br.prototype.DefaultInterpolation=wf;var Oo=class extends Br{constructor(e,t,n){super(e,t,n)}};Oo.prototype.ValueTypeName="bool";Oo.prototype.ValueBufferType=Array;Oo.prototype.DefaultInterpolation=wu;Oo.prototype.InterpolantFactoryMethodLinear=void 0;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zf=class extends Br{};Zf.prototype.ValueTypeName="color";var Yf=class extends Br{};Yf.prototype.ValueTypeName="number";var Kf=class extends El{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let p=l+o;l!==p;l+=4)Hi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ju=class extends Br{InterpolantFactoryMethodLinear(e){return new Kf(this.times,this.values,this.getValueSize(),e)}};Ju.prototype.ValueTypeName="quaternion";Ju.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Br{constructor(e,t,n){super(e,t,n)}};Ho.prototype.ValueTypeName="string";Ho.prototype.ValueBufferType=Array;Ho.prototype.DefaultInterpolation=wu;Ho.prototype.InterpolantFactoryMethodLinear=void 0;Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var $f=class extends Br{};$f.prototype.ValueTypeName="vector";var X0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Jf=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,g){return l.push(p,g),this},this.removeHandler=function(p){let g=l.indexOf(p);return g!==-1&&l.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=l.length;g<_;g+=2){let v=l[g],x=l[g+1];if(v.global&&(v.lastIndex=0),v.test(p))return x}return null}}},Tv=new Jf,Lc=class{constructor(e){this.manager=e!==void 0?e:Tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qf=class extends Lc{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=X0.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=bc("img");function c(){p(),X0.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(g){p(),s&&s(g),r.manager.itemError(e),r.manager.itemEnd(e)}function p(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Qu=class extends Lc{constructor(e){super(e)}load(e,t,n,s){let r=new gs,a=new Qf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Dc=class extends vs{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new on(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ju=class extends Dc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vs.DEFAULT_UP),this.updateMatrix(),this.groundColor=new on(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},B0=new li,D1=new X,U1=new X,jf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.map=null,this.mapPass=null,this.matrix=new li,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ac,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new jn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;D1.setFromMatrixPosition(e.matrixWorld),t.position.copy(D1),U1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(U1),t.updateMatrixWorld(),B0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(B0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(B0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var F1=new li,bu=new X,z0=new X,Z0=class extends jf{constructor(){super(new Us(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new jn(2,1,1,1),new jn(0,1,1,1),new jn(3,1,1,1),new jn(1,1,1,1),new jn(3,0,1,1),new jn(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bu.setFromMatrixPosition(e.matrixWorld),n.position.copy(bu),z0.copy(n.position),z0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(z0),n.updateMatrixWorld(),s.makeTranslation(-bu.x,-bu.y,-bu.z),F1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F1)}},eh=class extends Dc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Z0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wl=class extends Lu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=p*this.view.offsetY,c=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Y0=class extends jf{constructor(){super(new wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends Dc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vs.DEFAULT_UP),this.updateMatrix(),this.target=new vs,this.shadow=new Y0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ed=class extends Us{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Tl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=N1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=N1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function N1(){return performance.now()}var _m="\\[\\]\\.:\\/",Ey=new RegExp("["+_m+"]","g"),ym="[^"+_m+"]",wy="[^"+_m.replace("\\.","")+"]",Ty=/((?:WC+[\/:])*)/.source.replace("WC",ym),Ay=/(WCOD+)?/.source.replace("WCOD",wy),Ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ym),Cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ym),Py=new RegExp("^"+Ty+Ay+Ry+Cy+"$"),Iy=["material","materials","bones","map"],K0=class{constructor(e,t,n){let s=n||Bi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ey,"")}static parseTrackName(e){let t=Py.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Iy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===l){l=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bi.Composite=K0;Bi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bi.prototype.GetterByBindingType=[Bi.prototype._getValue_direct,Bi.prototype._getValue_array,Bi.prototype._getValue_arrayElement,Bi.prototype._getValue_toArray];Bi.prototype.SetterByBindingTypeAndVersioning=[[Bi.prototype._setValue_direct,Bi.prototype._setValue_direct_setNeedsUpdate,Bi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bi.prototype._setValue_array,Bi.prototype._setValue_array_setNeedsUpdate,Bi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bi.prototype._setValue_arrayElement,Bi.prototype._setValue_arrayElement_setNeedsUpdate,Bi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bi.prototype._setValue_fromArray,Bi.prototype._setValue_fromArray_setNeedsUpdate,Bi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RE=new Float32Array(1);var B1=new li,th=class{constructor(e,t,n=0,s=1/0){this.ray=new yl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Sc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return B1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(B1),this}intersectObject(e,t=!0,n=[]){return $0(e,this,n,t),n.sort(z1),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$0(e[s],this,n,t);return n.sort(z1),n}};function z1(i,e){return i.distance-e.distance}function $0(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)$0(r[a],e,t,!0)}}function Mm(i,e,t,n){let s=Ly(n);switch(t){case am:return i*e;case lm:return i*e;case cm:return i*e*2;case um:return i*e/s.components*s.byteLength;case bd:return i*e/s.components*s.byteLength;case hm:return i*e*2/s.components*s.byteLength;case Sd:return i*e*2/s.components*s.byteLength;case om:return i*e*3/s.components*s.byteLength;case gr:return i*e*4/s.components*s.byteLength;case Ed:return i*e*4/s.components*s.byteLength;case sh:case rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ah:case oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Td:case Rd:return Math.max(i,16)*Math.max(e,8)/4;case wd:case Ad:return Math.max(i,8)*Math.max(e,8)/2;case Cd:case Pd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Id:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Od:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lh:case Xd:case Zd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fm:case Yd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kd:case $d:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ly(i){switch(i){case wa:case im:return{byteLength:1,components:1};case Fc:case sm:case Gs:return{byteLength:2,components:1};case yd:case Md:return{byteLength:2,components:4};case Go:case _d:case kr:return{byteLength:4,components:1};case rm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function $v(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zy(i){let e=new WeakMap;function t(o,c){let l=o.array,p=o.usage,g=l.byteLength,_=i.createBuffer();i.bindBuffer(c,_),i.bufferData(c,l,p),o.onUploadCallback();let v;if(l instanceof Float32Array)v=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)v=i.SHORT;else if(l instanceof Uint32Array)v=i.UNSIGNED_INT;else if(l instanceof Int32Array)v=i.INT;else if(l instanceof Int8Array)v=i.BYTE;else if(l instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:_,type:v,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,c,l){let p=c.array,g=c.updateRanges;if(i.bindBuffer(l,o),g.length===0)i.bufferSubData(l,0,p);else{g.sort((v,x)=>v.start-x.start);let _=0;for(let v=1;v<g.length;v++){let x=g[_],T=g[v];T.start<=x.start+x.count+1?x.count=Math.max(x.count,T.start+T.count-x.start):(++_,g[_]=T)}g.length=_+1;for(let v=0,x=g.length;v<x;v++){let T=g[v];i.bufferSubData(l,T.start*p.BYTES_PER_ELEMENT,p,T.start,T.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ky=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oy=`#ifdef USE_ALPHAHASH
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
#endif`,Hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qy=`#ifdef USE_AOMAP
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
#endif`,Xy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zy=`#ifdef USE_BATCHING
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
#endif`,Yy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ky=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$y=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qy=`#ifdef USE_IRIDESCENCE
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
#endif`,jy=`#ifdef USE_BUMPMAP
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
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l2=`#define PI 3.141592653589793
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
} // validated`,c2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u2=`vec3 transformedNormal = objectNormal;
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
#endif`,h2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m2="gl_FragColor = linearToOutputTexel( gl_FragColor );",g2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v2=`#ifdef USE_ENVMAP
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
#endif`,x2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_2=`#ifdef USE_ENVMAP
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
#endif`,y2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M2=`#ifdef USE_ENVMAP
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
#endif`,b2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T2=`#ifdef USE_GRADIENTMAP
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
}`,A2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P2=`uniform bool receiveShadow;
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
#endif`,I2=`#ifdef USE_ENVMAP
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
#endif`,L2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N2=`PhysicalMaterial material;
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
#endif`,B2=`struct PhysicalMaterial {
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
}`,z2=`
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
#endif`,k2=`#if defined( RE_IndirectDiffuse )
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
#endif`,O2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y2=`#if defined( USE_POINTS_UV )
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
#endif`,K2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eM=`#ifdef USE_MORPHTARGETS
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
#endif`,tM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sM=`#ifndef FLAT_SHADED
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
#endif`,aM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,oM=`#ifdef USE_NORMALMAP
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
#endif`,lM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_M=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SM=`float getShadowMask() {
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
}`,EM=`#ifdef USE_SKINNING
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
#endif`,TM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AM=`#ifdef USE_SKINNING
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
#endif`,RM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,PM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IM=`#ifndef saturate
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
#endif`,DM=`#ifdef USE_TRANSMISSION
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
#endif`,UM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kM=`uniform sampler2D t2D;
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
}`,OM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,VM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WM=`#include <common>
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
}`,qM=`#if DEPTH_PACKING == 3200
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
}`,XM=`#define DISTANCE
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
}`,ZM=`#define DISTANCE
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
}`,YM=`varying vec3 vWorldDirection;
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
}`,$M=`uniform float scale;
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
}`,JM=`uniform vec3 diffuse;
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
}`,QM=`#include <common>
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
}`,jM=`uniform vec3 diffuse;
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
}`,eb=`#define LAMBERT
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
}`,tb=`#define LAMBERT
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
}`,nb=`#define MATCAP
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
}`,ib=`#define MATCAP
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
}`,sb=`#define NORMAL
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
}`,ab=`#define PHONG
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
}`,ob=`#define PHONG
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
}`,lb=`#define STANDARD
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
}`,cb=`#define STANDARD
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
}`,ub=`#define TOON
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
}`,hb=`#define TOON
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
}`,fb=`uniform float size;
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
}`,db=`uniform vec3 diffuse;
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
}`,pb=`#include <common>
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
}`,mb=`uniform vec3 color;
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
}`,gb=`uniform float rotation;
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
}`,vb=`uniform vec3 diffuse;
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
}`,Yn={alphahash_fragment:ky,alphahash_pars_fragment:Oy,alphamap_fragment:Hy,alphamap_pars_fragment:Vy,alphatest_fragment:Gy,alphatest_pars_fragment:Wy,aomap_fragment:qy,aomap_pars_fragment:Xy,batching_pars_vertex:Zy,batching_vertex:Yy,begin_vertex:Ky,beginnormal_vertex:$y,bsdfs:Jy,iridescence_fragment:Qy,bumpmap_pars_fragment:jy,clipping_planes_fragment:e2,clipping_planes_pars_fragment:t2,clipping_planes_pars_vertex:n2,clipping_planes_vertex:i2,color_fragment:s2,color_pars_fragment:r2,color_pars_vertex:a2,color_vertex:o2,common:l2,cube_uv_reflection_fragment:c2,defaultnormal_vertex:u2,displacementmap_pars_vertex:h2,displacementmap_vertex:f2,emissivemap_fragment:d2,emissivemap_pars_fragment:p2,colorspace_fragment:m2,colorspace_pars_fragment:g2,envmap_fragment:v2,envmap_common_pars_fragment:x2,envmap_pars_fragment:_2,envmap_pars_vertex:y2,envmap_physical_pars_fragment:I2,envmap_vertex:M2,fog_vertex:b2,fog_pars_vertex:S2,fog_fragment:E2,fog_pars_fragment:w2,gradientmap_pars_fragment:T2,lightmap_pars_fragment:A2,lights_lambert_fragment:R2,lights_lambert_pars_fragment:C2,lights_pars_begin:P2,lights_toon_fragment:L2,lights_toon_pars_fragment:D2,lights_phong_fragment:U2,lights_phong_pars_fragment:F2,lights_physical_fragment:N2,lights_physical_pars_fragment:B2,lights_fragment_begin:z2,lights_fragment_maps:k2,lights_fragment_end:O2,logdepthbuf_fragment:H2,logdepthbuf_pars_fragment:V2,logdepthbuf_pars_vertex:G2,logdepthbuf_vertex:W2,map_fragment:q2,map_pars_fragment:X2,map_particle_fragment:Z2,map_particle_pars_fragment:Y2,metalnessmap_fragment:K2,metalnessmap_pars_fragment:$2,morphinstance_vertex:J2,morphcolor_vertex:Q2,morphnormal_vertex:j2,morphtarget_pars_vertex:eM,morphtarget_vertex:tM,normal_fragment_begin:nM,normal_fragment_maps:iM,normal_pars_fragment:sM,normal_pars_vertex:rM,normal_vertex:aM,normalmap_pars_fragment:oM,clearcoat_normal_fragment_begin:lM,clearcoat_normal_fragment_maps:cM,clearcoat_pars_fragment:uM,iridescence_pars_fragment:hM,opaque_fragment:fM,packing:dM,premultiplied_alpha_fragment:pM,project_vertex:mM,dithering_fragment:gM,dithering_pars_fragment:vM,roughnessmap_fragment:xM,roughnessmap_pars_fragment:_M,shadowmap_pars_fragment:yM,shadowmap_pars_vertex:MM,shadowmap_vertex:bM,shadowmask_pars_fragment:SM,skinbase_vertex:EM,skinning_pars_vertex:wM,skinning_vertex:TM,skinnormal_vertex:AM,specularmap_fragment:RM,specularmap_pars_fragment:CM,tonemapping_fragment:PM,tonemapping_pars_fragment:IM,transmission_fragment:LM,transmission_pars_fragment:DM,uv_pars_fragment:UM,uv_pars_vertex:FM,uv_vertex:NM,worldpos_vertex:BM,background_vert:zM,background_frag:kM,backgroundCube_vert:OM,backgroundCube_frag:HM,cube_vert:VM,cube_frag:GM,depth_vert:WM,depth_frag:qM,distanceRGBA_vert:XM,distanceRGBA_frag:ZM,equirect_vert:YM,equirect_frag:KM,linedashed_vert:$M,linedashed_frag:JM,meshbasic_vert:QM,meshbasic_frag:jM,meshlambert_vert:eb,meshlambert_frag:tb,meshmatcap_vert:nb,meshmatcap_frag:ib,meshnormal_vert:sb,meshnormal_frag:rb,meshphong_vert:ab,meshphong_frag:ob,meshphysical_vert:lb,meshphysical_frag:cb,meshtoon_vert:ub,meshtoon_frag:hb,points_vert:fb,points_frag:db,shadow_vert:pb,shadow_frag:mb,sprite_vert:gb,sprite_frag:vb},Bt={common:{diffuse:{value:new on(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gn},alphaMap:{value:null},alphaMapTransform:{value:new Gn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gn}},envmap:{envMap:{value:null},envMapRotation:{value:new Gn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gn},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new on(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new on(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gn},alphaTest:{value:0},uvTransform:{value:new Gn}},sprite:{diffuse:{value:new on(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gn},alphaMap:{value:null},alphaMapTransform:{value:new Gn},alphaTest:{value:0}}},Ta={basic:{uniforms:Ws([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Yn.meshbasic_vert,fragmentShader:Yn.meshbasic_frag},lambert:{uniforms:Ws([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new on(0)}}]),vertexShader:Yn.meshlambert_vert,fragmentShader:Yn.meshlambert_frag},phong:{uniforms:Ws([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new on(0)},specular:{value:new on(1118481)},shininess:{value:30}}]),vertexShader:Yn.meshphong_vert,fragmentShader:Yn.meshphong_frag},standard:{uniforms:Ws([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new on(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yn.meshphysical_vert,fragmentShader:Yn.meshphysical_frag},toon:{uniforms:Ws([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new on(0)}}]),vertexShader:Yn.meshtoon_vert,fragmentShader:Yn.meshtoon_frag},matcap:{uniforms:Ws([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Yn.meshmatcap_vert,fragmentShader:Yn.meshmatcap_frag},points:{uniforms:Ws([Bt.points,Bt.fog]),vertexShader:Yn.points_vert,fragmentShader:Yn.points_frag},dashed:{uniforms:Ws([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yn.linedashed_vert,fragmentShader:Yn.linedashed_frag},depth:{uniforms:Ws([Bt.common,Bt.displacementmap]),vertexShader:Yn.depth_vert,fragmentShader:Yn.depth_frag},normal:{uniforms:Ws([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Yn.meshnormal_vert,fragmentShader:Yn.meshnormal_frag},sprite:{uniforms:Ws([Bt.sprite,Bt.fog]),vertexShader:Yn.sprite_vert,fragmentShader:Yn.sprite_frag},background:{uniforms:{uvTransform:{value:new Gn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yn.background_vert,fragmentShader:Yn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gn}},vertexShader:Yn.backgroundCube_vert,fragmentShader:Yn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yn.cube_vert,fragmentShader:Yn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yn.equirect_vert,fragmentShader:Yn.equirect_frag},distanceRGBA:{uniforms:Ws([Bt.common,Bt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yn.distanceRGBA_vert,fragmentShader:Yn.distanceRGBA_frag},shadow:{uniforms:Ws([Bt.lights,Bt.fog,{color:{value:new on(0)},opacity:{value:1}}]),vertexShader:Yn.shadow_vert,fragmentShader:Yn.shadow_frag}};Ta.physical={uniforms:Ws([Ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gn},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gn},sheen:{value:0},sheenColor:{value:new on(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gn},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gn},attenuationDistance:{value:0},attenuationColor:{value:new on(0)},specularColor:{value:new on(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gn},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gn}}]),vertexShader:Yn.meshphysical_vert,fragmentShader:Yn.meshphysical_frag};var Qd={r:0,b:0,g:0},Ll=new sr,xb=new li;function _b(i,e,t,n,s,r,a){let o=new on(0),c=r===!0?0:1,l,p,g=null,_=0,v=null;function x(U){let I=U.isScene===!0?U.background:null;return I&&I.isTexture&&(I=(U.backgroundBlurriness>0?t:e).get(I)),I}function T(U){let I=!1,j=x(U);j===null?y(o,c):j&&j.isColor&&(y(j,1),I=!0);let G=i.xr.getEnvironmentBlendMode();G==="additive"?n.buffers.color.setClear(0,0,0,1,a):G==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||I)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(U,I){let j=x(I);j&&(j.isCubeTexture||j.mapping===nh)?(p===void 0&&(p=new Pn(new Sa(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Il(Ta.backgroundCube.uniforms),vertexShader:Ta.backgroundCube.vertexShader,fragmentShader:Ta.backgroundCube.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(G,Q,ee){this.matrixWorld.copyPosition(ee.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),Ll.copy(I.backgroundRotation),Ll.x*=-1,Ll.y*=-1,Ll.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Ll.y*=-1,Ll.z*=-1),p.material.uniforms.envMap.value=j,p.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(xb.makeRotationFromEuler(Ll)),p.material.toneMapped=oi.getTransfer(j.colorSpace)!==yi,(g!==j||_!==j.version||v!==i.toneMapping)&&(p.material.needsUpdate=!0,g=j,_=j.version,v=i.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null)):j&&j.isTexture&&(l===void 0&&(l=new Pn(new os(2,2),new In({name:"BackgroundMaterial",uniforms:Il(Ta.background.uniforms),vertexShader:Ta.background.vertexShader,fragmentShader:Ta.background.fragmentShader,side:ia,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=j,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=oi.getTransfer(j.colorSpace)!==yi,j.matrixAutoUpdate===!0&&j.updateMatrix(),l.material.uniforms.uvTransform.value.copy(j.matrix),(g!==j||_!==j.version||v!==i.toneMapping)&&(l.material.needsUpdate=!0,g=j,_=j.version,v=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null))}function y(U,I){U.getRGB(Qd,vm(i)),n.buffers.color.setClear(Qd.r,Qd.g,Qd.b,I,a)}function V(){p!==void 0&&(p.geometry.dispose(),p.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(U,I=1){o.set(U),c=I,y(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(U){c=U,y(o,c)},render:T,addToRenderList:S,dispose:V}}function yb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=_(null),r=s,a=!1;function o(P,Z,q,me,pe){let Oe=!1,ye=g(me,q,Z);r!==ye&&(r=ye,l(r.object)),Oe=v(P,me,q,pe),Oe&&x(P,me,q,pe),pe!==null&&e.update(pe,i.ELEMENT_ARRAY_BUFFER),(Oe||a)&&(a=!1,I(P,Z,q,me),pe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(pe).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function p(P){return i.deleteVertexArray(P)}function g(P,Z,q){let me=q.wireframe===!0,pe=n[P.id];pe===void 0&&(pe={},n[P.id]=pe);let Oe=pe[Z.id];Oe===void 0&&(Oe={},pe[Z.id]=Oe);let ye=Oe[me];return ye===void 0&&(ye=_(c()),Oe[me]=ye),ye}function _(P){let Z=[],q=[],me=[];for(let pe=0;pe<t;pe++)Z[pe]=0,q[pe]=0,me[pe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:q,attributeDivisors:me,object:P,attributes:{},index:null}}function v(P,Z,q,me){let pe=r.attributes,Oe=Z.attributes,ye=0,tt=q.getAttributes();for(let ue in tt)if(tt[ue].location>=0){let ht=pe[ue],Et=Oe[ue];if(Et===void 0&&(ue==="instanceMatrix"&&P.instanceMatrix&&(Et=P.instanceMatrix),ue==="instanceColor"&&P.instanceColor&&(Et=P.instanceColor)),ht===void 0||ht.attribute!==Et||Et&&ht.data!==Et.data)return!0;ye++}return r.attributesNum!==ye||r.index!==me}function x(P,Z,q,me){let pe={},Oe=Z.attributes,ye=0,tt=q.getAttributes();for(let ue in tt)if(tt[ue].location>=0){let ht=Oe[ue];ht===void 0&&(ue==="instanceMatrix"&&P.instanceMatrix&&(ht=P.instanceMatrix),ue==="instanceColor"&&P.instanceColor&&(ht=P.instanceColor));let Et={};Et.attribute=ht,ht&&ht.data&&(Et.data=ht.data),pe[ue]=Et,ye++}r.attributes=pe,r.attributesNum=ye,r.index=me}function T(){let P=r.newAttributes;for(let Z=0,q=P.length;Z<q;Z++)P[Z]=0}function S(P){y(P,0)}function y(P,Z){let q=r.newAttributes,me=r.enabledAttributes,pe=r.attributeDivisors;q[P]=1,me[P]===0&&(i.enableVertexAttribArray(P),me[P]=1),pe[P]!==Z&&(i.vertexAttribDivisor(P,Z),pe[P]=Z)}function V(){let P=r.newAttributes,Z=r.enabledAttributes;for(let q=0,me=Z.length;q<me;q++)Z[q]!==P[q]&&(i.disableVertexAttribArray(q),Z[q]=0)}function U(P,Z,q,me,pe,Oe,ye){ye===!0?i.vertexAttribIPointer(P,Z,q,pe,Oe):i.vertexAttribPointer(P,Z,q,me,pe,Oe)}function I(P,Z,q,me){T();let pe=me.attributes,Oe=q.getAttributes(),ye=Z.defaultAttributeValues;for(let tt in Oe){let ue=Oe[tt];if(ue.location>=0){let Mt=pe[tt];if(Mt===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(Mt=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(Mt=P.instanceColor)),Mt!==void 0){let ht=Mt.normalized,Et=Mt.itemSize,$t=e.get(Mt);if($t===void 0)continue;let On=$t.buffer,ze=$t.type,et=$t.bytesPerElement,Gt=ze===i.INT||ze===i.UNSIGNED_INT||Mt.gpuType===_d;if(Mt.isInterleavedBufferAttribute){let Ye=Mt.data,Ut=Ye.stride,bn=Mt.offset;if(Ye.isInstancedInterleavedBuffer){for(let Dt=0;Dt<ue.locationSize;Dt++)y(ue.location+Dt,Ye.meshPerAttribute);P.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let Dt=0;Dt<ue.locationSize;Dt++)S(ue.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,On);for(let Dt=0;Dt<ue.locationSize;Dt++)U(ue.location+Dt,Et/ue.locationSize,ze,ht,Ut*et,(bn+Et/ue.locationSize*Dt)*et,Gt)}else{if(Mt.isInstancedBufferAttribute){for(let Ye=0;Ye<ue.locationSize;Ye++)y(ue.location+Ye,Mt.meshPerAttribute);P.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ye=0;Ye<ue.locationSize;Ye++)S(ue.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,On);for(let Ye=0;Ye<ue.locationSize;Ye++)U(ue.location+Ye,Et/ue.locationSize,ze,ht,Et*et,Et/ue.locationSize*Ye*et,Gt)}}else if(ye!==void 0){let ht=ye[tt];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(ue.location,ht);break;case 3:i.vertexAttrib3fv(ue.location,ht);break;case 4:i.vertexAttrib4fv(ue.location,ht);break;default:i.vertexAttrib1fv(ue.location,ht)}}}}V()}function j(){ee();for(let P in n){let Z=n[P];for(let q in Z){let me=Z[q];for(let pe in me)p(me[pe].object),delete me[pe];delete Z[q]}delete n[P]}}function G(P){if(n[P.id]===void 0)return;let Z=n[P.id];for(let q in Z){let me=Z[q];for(let pe in me)p(me[pe].object),delete me[pe];delete Z[q]}delete n[P.id]}function Q(P){for(let Z in n){let q=n[Z];if(q[P.id]===void 0)continue;let me=q[P.id];for(let pe in me)p(me[pe].object),delete me[pe];delete q[P.id]}}function ee(){B(),a=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:ee,resetDefaultState:B,dispose:j,releaseStatesOfGeometry:G,releaseStatesOfProgram:Q,initAttributes:T,enableAttribute:S,disableUnusedAttributes:V}}function Mb(i,e,t){let n;function s(l){n=l}function r(l,p){i.drawArrays(n,l,p),t.update(p,n,1)}function a(l,p,g){g!==0&&(i.drawArraysInstanced(n,l,p,g),t.update(p,n,g))}function o(l,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,p,0,g);let v=0;for(let x=0;x<g;x++)v+=p[x];t.update(v,n,1)}function c(l,p,g,_){if(g===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<l.length;x++)a(l[x],p[x],_[x]);else{v.multiDrawArraysInstancedWEBGL(n,l,0,p,0,_,0,g);let x=0;for(let T=0;T<g;T++)x+=p[T]*_[T];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function bb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(Q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(Q){return!(Q!==gr&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Q){let ee=Q===Gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Q!==wa&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Q!==kr&&!ee)}function c(Q){if(Q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Q="mediump"}return Q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",p=c(l);p!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",p,"instead."),l=p);let g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),V=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),j=x>0,G=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:v,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:V,maxVaryings:U,maxFragmentUniforms:I,vertexTextures:j,maxSamples:G}}function Sb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nr,o=new Gn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let v=g.length!==0||_||n!==0||s;return s=_,n=g.length,v},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,v){let x=g.clippingPlanes,T=g.clipIntersection,S=g.clipShadows,y=i.get(g);if(!s||x===null||x.length===0||r&&!S)r?p(null):l();else{let V=r?0:n,U=V*4,I=y.clippingState||null;c.value=I,I=p(x,_,U,v);for(let j=0;j!==U;++j)I[j]=t[j];y.clippingState=I,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=V}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,_,v,x){let T=g!==null?g.length:0,S=null;if(T!==0){if(S=c.value,x!==!0||S===null){let y=v+T*4,V=_.matrixWorldInverse;o.getNormalMatrix(V),(S===null||S.length<y)&&(S=new Float32Array(y));for(let U=0,I=v;U!==T;++U,I+=4)a.copy(g[U]).applyMatrix4(V,o),a.normal.toArray(S,I),S[I+3]=a.constant}c.value=S,c.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}function Eb(i){let e=new WeakMap;function t(a,o){return o===gd?a.mapping=Al:o===vd&&(a.mapping=Rl),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===gd||o===vd)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Lf(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Bc=4,Av=[.125,.215,.35,.446,.526,.582],Fl=20,bm=new wl,Rv=new on,Sm=null,Em=0,wm=0,Tm=!1,Ul=(1+Math.sqrt(5))/2,Nc=1/Ul,Cv=[new X(-Ul,Nc,0),new X(Ul,Nc,0),new X(-Nc,0,Ul),new X(Nc,0,Ul),new X(0,Ul,-Nc),new X(0,Ul,Nc),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],kc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Sm=this._renderer.getRenderTarget(),Em=this._renderer.getActiveCubeFace(),wm=this._renderer.getActiveMipmapLevel(),Tm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sm,Em,wm),this._renderer.xr.enabled=Tm,e.scissorTest=!1,jd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Al||e.mapping===Rl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sm=this._renderer.getRenderTarget(),Em=this._renderer.getActiveCubeFace(),wm=this._renderer.getActiveMipmapLevel(),Tm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rr,minFilter:Rr,generateMipmaps:!1,type:Gs,format:gr,colorSpace:_l,depthBuffer:!1},s=Pv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pv(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wb(r)),this._blurMaterial=Tb(r,e,t)}return s}_compileMaterial(e){let t=new Pn(this._lodPlanes[0],e);this._renderer.compile(t,bm)}_sceneToCubeUV(e,t,n,s){let o=new Us(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor(Rv),p.toneMapping=oo,p.autoClear=!1;let v=new pr({name:"PMREM.Background",side:ls,depthWrite:!1,depthTest:!1}),x=new Pn(new Sa,v),T=!1,S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,T=!0):(v.color.copy(Rv),T=!0);for(let y=0;y<6;y++){let V=y%3;V===0?(o.up.set(0,c[y],0),o.lookAt(l[y],0,0)):V===1?(o.up.set(0,0,c[y]),o.lookAt(0,l[y],0)):(o.up.set(0,c[y],0),o.lookAt(0,0,l[y]));let U=this._cubeSize;jd(s,V*U,y>2?U:0,U,U),p.setRenderTarget(s),T&&p.render(x,o),p.render(e,o)}x.geometry.dispose(),x.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Al||e.mapping===Rl;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iv());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;jd(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,bm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cv[(s-r-1)%Cv.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,g=new Pn(this._lodPlanes[s],l),_=l.uniforms,v=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*v):2*Math.PI/(2*Fl-1),T=r/x,S=isFinite(r)?1+Math.floor(p*T):Fl;S>Fl&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Fl}`);let y=[],V=0;for(let Q=0;Q<Fl;++Q){let ee=Q/T,B=Math.exp(-ee*ee/2);y.push(B),Q===0?V+=B:Q<S&&(V+=2*B)}for(let Q=0;Q<y.length;Q++)y[Q]=y[Q]/V;_.envMap.value=e.texture,_.samples.value=S,_.weights.value=y,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:U}=this;_.dTheta.value=x,_.mipInt.value=U-n;let I=this._sizeLods[s],j=3*I*(s>U-Bc?s-U+Bc:0),G=4*(this._cubeSize-I);jd(t,j,G,3*I,2*I),c.setRenderTarget(t),c.render(g,bm)}};function wb(i){let e=[],t=[],n=[],s=i,r=i-Bc+1+Av.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Bc?c=Av[a-i+Bc-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),p=-l,g=1+l,_=[p,p,g,p,g,g,p,p,g,g,p,g],v=6,x=6,T=3,S=2,y=1,V=new Float32Array(T*x*v),U=new Float32Array(S*x*v),I=new Float32Array(y*x*v);for(let G=0;G<v;G++){let Q=G%3*2/3-1,ee=G>2?0:-1,B=[Q,ee,0,Q+2/3,ee,0,Q+2/3,ee+1,0,Q,ee,0,Q+2/3,ee+1,0,Q,ee+1,0];V.set(B,T*x*G),U.set(_,S*x*G);let P=[G,G,G,G,G,G];I.set(P,y*x*G)}let j=new ei;j.setAttribute("position",new Kt(V,T)),j.setAttribute("uv",new Kt(U,S)),j.setAttribute("faceIndex",new Kt(I,y)),e.push(j),s>Bc&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pv(i,e,t){let n=new as(i,e,t);return n.texture.mapping=nh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jd(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Tb(i,e,t){let n=new Float32Array(Fl),s=new X(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Fl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nm(),fragmentShader:`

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
		`,blending:aa,depthTest:!1,depthWrite:!1})}function Iv(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nm(),fragmentShader:`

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
		`,blending:aa,depthTest:!1,depthWrite:!1})}function Lv(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:aa,depthTest:!1,depthWrite:!1})}function Nm(){return`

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
	`}function Ab(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===gd||c===vd,p=c===Al||c===Rl;if(l||p){let g=e.get(o),_=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new kc(i)),g=l?t.fromEquirectangular(o,g):t.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),g.texture;if(g!==void 0)return g.texture;{let v=o.image;return l&&v&&v.height>0||p&&v&&s(v)?(t===null&&(t=new kc(i)),g=l?t.fromEquirectangular(o):t.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),o.addEventListener("dispose",r),g.texture):null}}}return o}function s(o){let c=0,l=6;for(let p=0;p<l;p++)o[p]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Rb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pl("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cb(i,e,t,n){let s={},r=new WeakMap;function a(g){let _=g.target;_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",a),delete s[_.id];let v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(g,_){return s[_.id]===!0||(_.addEventListener("dispose",a),s[_.id]=!0,t.memory.geometries++),_}function c(g){let _=g.attributes;for(let v in _)e.update(_[v],i.ARRAY_BUFFER)}function l(g){let _=[],v=g.index,x=g.attributes.position,T=0;if(v!==null){let V=v.array;T=v.version;for(let U=0,I=V.length;U<I;U+=3){let j=V[U+0],G=V[U+1],Q=V[U+2];_.push(j,G,G,Q,Q,j)}}else if(x!==void 0){let V=x.array;T=x.version;for(let U=0,I=V.length/3-1;U<I;U+=3){let j=U+0,G=U+1,Q=U+2;_.push(j,G,G,Q,Q,j)}}else return;let S=new(gm(_)?Iu:Pu)(_,1);S.version=T;let y=r.get(g);y&&e.remove(y),r.set(g,S)}function p(g){let _=r.get(g);if(_){let v=g.index;v!==null&&_.version<v.version&&l(g)}else l(g);return r.get(g)}return{get:o,update:c,getWireframeAttribute:p}}function Pb(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function c(_,v){i.drawElements(n,v,r,_*a),t.update(v,n,1)}function l(_,v,x){x!==0&&(i.drawElementsInstanced(n,v,r,_*a,x),t.update(v,n,x))}function p(_,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,r,_,0,x);let S=0;for(let y=0;y<x;y++)S+=v[y];t.update(S,n,1)}function g(_,v,x,T){if(x===0)return;let S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<_.length;y++)l(_[y]/a,v[y],T[y]);else{S.multiDrawElementsInstancedWEBGL(n,v,0,r,_,0,T,0,x);let y=0;for(let V=0;V<x;V++)y+=v[V]*T[V];t.update(y,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function Ib(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lb(i,e,t){let n=new WeakMap,s=new jn;function r(a,o,c){let l=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=p!==void 0?p.length:0,_=n.get(o);if(_===void 0||_.count!==g){let B=function(){Q.dispose(),n.delete(o),o.removeEventListener("dispose",B)};_!==void 0&&_.texture.dispose();let v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,S=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],V=o.morphAttributes.color||[],U=0;v===!0&&(U=1),x===!0&&(U=2),T===!0&&(U=3);let I=o.attributes.position.count*U,j=1;I>e.maxTextureSize&&(j=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let G=new Float32Array(I*j*4*g),Q=new Cu(G,I,j,g);Q.type=kr,Q.needsUpdate=!0;let ee=U*4;for(let P=0;P<g;P++){let Z=S[P],q=y[P],me=V[P],pe=I*j*4*P;for(let Oe=0;Oe<Z.count;Oe++){let ye=Oe*ee;v===!0&&(s.fromBufferAttribute(Z,Oe),G[pe+ye+0]=s.x,G[pe+ye+1]=s.y,G[pe+ye+2]=s.z,G[pe+ye+3]=0),x===!0&&(s.fromBufferAttribute(q,Oe),G[pe+ye+4]=s.x,G[pe+ye+5]=s.y,G[pe+ye+6]=s.z,G[pe+ye+7]=0),T===!0&&(s.fromBufferAttribute(me,Oe),G[pe+ye+8]=s.x,G[pe+ye+9]=s.y,G[pe+ye+10]=s.z,G[pe+ye+11]=me.itemSize===4?s.w:1)}}_={count:g,texture:Q,size:new Je(I,j)},n.set(o,_),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let T=0;T<l.length;T++)v+=l[T];let x=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:r}}function Db(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,p=c.geometry,g=e.get(c,p);if(s.get(g)!==l&&(e.update(g),s.set(g,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let _=c.skeleton;s.get(_)!==l&&(_.update(),s.set(_,l))}return g}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Jv=new gs,Dv=new Bu(1,1),Qv=new Cu,jv=new Pf,ex=new Du,Uv=[],Fv=[],Nv=new Float32Array(16),Bv=new Float32Array(9),zv=new Float32Array(4);function Oc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Uv[s];if(r===void 0&&(r=new Float32Array(s),Uv[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xs(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _s(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function np(i,e){let t=Fv[e];t===void 0&&(t=new Int32Array(e),Fv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ub(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xs(t,e))return;i.uniform2fv(this.addr,e),_s(t,e)}}function Nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xs(t,e))return;i.uniform3fv(this.addr,e),_s(t,e)}}function Bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xs(t,e))return;i.uniform4fv(this.addr,e),_s(t,e)}}function zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xs(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_s(t,e)}else{if(xs(t,n))return;zv.set(n),i.uniformMatrix2fv(this.addr,!1,zv),_s(t,n)}}function kb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xs(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_s(t,e)}else{if(xs(t,n))return;Bv.set(n),i.uniformMatrix3fv(this.addr,!1,Bv),_s(t,n)}}function Ob(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xs(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_s(t,e)}else{if(xs(t,n))return;Nv.set(n),i.uniformMatrix4fv(this.addr,!1,Nv),_s(t,n)}}function Hb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xs(t,e))return;i.uniform2iv(this.addr,e),_s(t,e)}}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xs(t,e))return;i.uniform3iv(this.addr,e),_s(t,e)}}function Wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xs(t,e))return;i.uniform4iv(this.addr,e),_s(t,e)}}function qb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xs(t,e))return;i.uniform2uiv(this.addr,e),_s(t,e)}}function Zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xs(t,e))return;i.uniform3uiv(this.addr,e),_s(t,e)}}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xs(t,e))return;i.uniform4uiv(this.addr,e),_s(t,e)}}function Kb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dv.compareFunction=pm,r=Dv):r=Jv,t.setTexture2D(e||r,s)}function $b(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jv,s)}function Jb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ex,s)}function Qb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qv,s)}function jb(i){switch(i){case 5126:return Ub;case 35664:return Fb;case 35665:return Nb;case 35666:return Bb;case 35674:return zb;case 35675:return kb;case 35676:return Ob;case 5124:case 35670:return Hb;case 35667:case 35671:return Vb;case 35668:case 35672:return Gb;case 35669:case 35673:return Wb;case 5125:return qb;case 36294:return Xb;case 36295:return Zb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Qb}}function eS(i,e){i.uniform1fv(this.addr,e)}function tS(i,e){let t=Oc(e,this.size,2);i.uniform2fv(this.addr,t)}function nS(i,e){let t=Oc(e,this.size,3);i.uniform3fv(this.addr,t)}function iS(i,e){let t=Oc(e,this.size,4);i.uniform4fv(this.addr,t)}function sS(i,e){let t=Oc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rS(i,e){let t=Oc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function aS(i,e){let t=Oc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function oS(i,e){i.uniform1iv(this.addr,e)}function lS(i,e){i.uniform2iv(this.addr,e)}function cS(i,e){i.uniform3iv(this.addr,e)}function uS(i,e){i.uniform4iv(this.addr,e)}function hS(i,e){i.uniform1uiv(this.addr,e)}function fS(i,e){i.uniform2uiv(this.addr,e)}function dS(i,e){i.uniform3uiv(this.addr,e)}function pS(i,e){i.uniform4uiv(this.addr,e)}function mS(i,e,t){let n=this.cache,s=e.length,r=np(t,s);xs(n,r)||(i.uniform1iv(this.addr,r),_s(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Jv,r[a])}function gS(i,e,t){let n=this.cache,s=e.length,r=np(t,s);xs(n,r)||(i.uniform1iv(this.addr,r),_s(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jv,r[a])}function vS(i,e,t){let n=this.cache,s=e.length,r=np(t,s);xs(n,r)||(i.uniform1iv(this.addr,r),_s(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ex,r[a])}function xS(i,e,t){let n=this.cache,s=e.length,r=np(t,s);xs(n,r)||(i.uniform1iv(this.addr,r),_s(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qv,r[a])}function _S(i){switch(i){case 5126:return eS;case 35664:return tS;case 35665:return nS;case 35666:return iS;case 35674:return sS;case 35675:return rS;case 35676:return aS;case 5124:case 35670:return oS;case 35667:case 35671:return lS;case 35668:case 35672:return cS;case 35669:case 35673:return uS;case 5125:return hS;case 36294:return fS;case 36295:return dS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return vS;case 36289:case 36303:case 36311:case 36292:return xS}}var Rm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jb(t.type)}},Cm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_S(t.type)}},Pm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Am=/(\w+)(\])?(\[|\.)?/g;function kv(i,e){i.seq.push(e),i.map[e.id]=e}function yS(i,e,t){let n=i.name,s=n.length;for(Am.lastIndex=0;;){let r=Am.exec(n),a=Am.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kv(t,l===void 0?new Rm(o,i,e):new Cm(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new Pm(o),kv(t,g)),t=g}}}var zc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);yS(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ov(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var MS=37297,bS=0;function SS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Hv=new Gn;function ES(i){oi._getMatrix(Hv,oi.workingColorSpace,i);let e=`mat3( ${Hv.elements.map(t=>t.toFixed(4))} )`;switch(oi.getTransfer(i)){case Tu:return[e,"LinearTransferOETF"];case yi:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+SS(i.getShaderSource(e),a)}else return s}function wS(i,e){let t=ES(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function TS(i,e){let t;switch(e){case hd:t="Linear";break;case fd:t="Reinhard";break;case dd:t="Cineon";break;case pd:t="ACESFilmic";break;case md:t="AgX";break;case Uc:t="Neutral";break;case rv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ep=new X;function AS(){oi.getLuminanceCoefficients(ep);let i=ep.x.toFixed(4),e=ep.y.toFixed(4),t=ep.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ch).join(`
`)}function CS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function PS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ch(i){return i!==""}function Gv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Im(i){return i.replace(IS,DS)}var LS=new Map;function DS(i,e){let t=Yn[e];if(t===void 0){let n=LS.get(e);if(n!==void 0)t=Yn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Im(t)}var US=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qv(i){return i.replace(US,FS)}function FS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function NS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Q0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===td?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ea&&(e="SHADOWMAP_TYPE_VSM"),e}function BS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Al:case Rl:e="ENVMAP_TYPE_CUBE";break;case nh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zS(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rl&&(e="ENVMAP_MODE_REFRACTION"),e}function kS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tm:e="ENVMAP_BLENDING_MULTIPLY";break;case iv:e="ENVMAP_BLENDING_MIX";break;case sv:e="ENVMAP_BLENDING_ADD";break}return e}function OS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function HS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=NS(t),l=BS(t),p=zS(t),g=kS(t),_=OS(t),v=RS(t),x=CS(r),T=s.createProgram(),S,y,V=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ch).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ch).join(`
`),y.length>0&&(y+=`
`)):(S=[Xv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ch).join(`
`),y=[Xv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oo?"#define TONE_MAPPING":"",t.toneMapping!==oo?Yn.tonemapping_pars_fragment:"",t.toneMapping!==oo?TS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Yn.colorspace_pars_fragment,wS("linearToOutputTexel",t.outputColorSpace),AS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ch).join(`
`)),a=Im(a),a=Gv(a,t),a=Wv(a,t),o=Im(o),o=Gv(o,t),o=Wv(o,t),a=qv(a),o=qv(o),t.isRawShaderMaterial!==!0&&(V=`#version 300 es
`,S=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",t.glslVersion===mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let U=V+S+a,I=V+y+o,j=Ov(s,s.VERTEX_SHADER,U),G=Ov(s,s.FRAGMENT_SHADER,I);s.attachShader(T,j),s.attachShader(T,G),t.index0AttributeName!==void 0?s.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function Q(Z){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(T).trim(),me=s.getShaderInfoLog(j).trim(),pe=s.getShaderInfoLog(G).trim(),Oe=!0,ye=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(Oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,T,j,G);else{let tt=Vv(s,j,"vertex"),ue=Vv(s,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+q+`
`+tt+`
`+ue)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(me===""||pe==="")&&(ye=!1);ye&&(Z.diagnostics={runnable:Oe,programLog:q,vertexShader:{log:me,prefix:S},fragmentShader:{log:pe,prefix:y}})}s.deleteShader(j),s.deleteShader(G),ee=new zc(s,T),B=PS(s,T)}let ee;this.getUniforms=function(){return ee===void 0&&Q(this),ee};let B;this.getAttributes=function(){return B===void 0&&Q(this),B};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(T,MS)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bS++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=j,this.fragmentShader=G,this}var VS=0,Lm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dm(e),t.set(e,n)),n}},Dm=class{constructor(e){this.id=VS++,this.code=e,this.usedTimes=0}};function GS(i,e,t,n,s,r,a){let o=new Sc,c=new Lm,l=new Set,p=[],g=s.logarithmicDepthBuffer,_=s.vertexTextures,v=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(B){return l.add(B),B===0?"uv":`uv${B}`}function S(B,P,Z,q,me){let pe=q.fog,Oe=me.geometry,ye=B.isMeshStandardMaterial?q.environment:null,tt=(B.isMeshStandardMaterial?t:e).get(B.envMap||ye),ue=tt&&tt.mapping===nh?tt.image.height:null,Mt=x[B.type];B.precision!==null&&(v=s.getMaxPrecision(B.precision),v!==B.precision&&console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",v,"instead."));let ht=Oe.morphAttributes.position||Oe.morphAttributes.normal||Oe.morphAttributes.color,Et=ht!==void 0?ht.length:0,$t=0;Oe.morphAttributes.position!==void 0&&($t=1),Oe.morphAttributes.normal!==void 0&&($t=2),Oe.morphAttributes.color!==void 0&&($t=3);let On,ze,et,Gt;if(Mt){let Nn=Ta[Mt];On=Nn.vertexShader,ze=Nn.fragmentShader}else On=B.vertexShader,ze=B.fragmentShader,c.update(B),et=c.getVertexShaderID(B),Gt=c.getFragmentShaderID(B);let Ye=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),bn=me.isInstancedMesh===!0,Dt=me.isBatchedMesh===!0,Wn=!!B.map,we=!!B.matcap,lt=!!tt,O=!!B.aoMap,Jt=!!B.lightMap,at=!!B.bumpMap,zt=!!B.normalMap,mt=!!B.displacementMap,Ht=!!B.emissiveMap,yt=!!B.metalnessMap,z=!!B.roughnessMap,C=B.anisotropy>0,fe=B.clearcoat>0,Le=B.dispersion>0,He=B.iridescence>0,ke=B.sheen>0,Qt=B.transmission>0,wt=C&&!!B.anisotropyMap,At=fe&&!!B.clearcoatMap,Hn=fe&&!!B.clearcoatNormalMap,it=fe&&!!B.clearcoatRoughnessMap,he=He&&!!B.iridescenceMap,Zt=He&&!!B.iridescenceThicknessMap,cn=ke&&!!B.sheenColorMap,Te=ke&&!!B.sheenRoughnessMap,un=!!B.specularMap,gn=!!B.specularColorMap,si=!!B.specularIntensityMap,oe=Qt&&!!B.transmissionMap,gt=Qt&&!!B.thicknessMap,Ce=!!B.gradientMap,Ge=!!B.alphaMap,bt=B.alphaTest>0,vt=!!B.alphaHash,Vt=!!B.extensions,di=oo;B.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(di=i.toneMapping);let pi={shaderID:Mt,shaderType:B.type,shaderName:B.name,vertexShader:On,fragmentShader:ze,defines:B.defines,customVertexShaderID:et,customFragmentShaderID:Gt,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:v,batching:Dt,batchingColor:Dt&&me._colorsTexture!==null,instancing:bn,instancingColor:bn&&me.instanceColor!==null,instancingMorph:bn&&me.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:Ye===null?i.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:_l,alphaToCoverage:!!B.alphaToCoverage,map:Wn,matcap:we,envMap:lt,envMapMode:lt&&tt.mapping,envMapCubeUVHeight:ue,aoMap:O,lightMap:Jt,bumpMap:at,normalMap:zt,displacementMap:_&&mt,emissiveMap:Ht,normalMapObjectSpace:zt&&B.normalMapType===cv,normalMapTangentSpace:zt&&B.normalMapType===dm,metalnessMap:yt,roughnessMap:z,anisotropy:C,anisotropyMap:wt,clearcoat:fe,clearcoatMap:At,clearcoatNormalMap:Hn,clearcoatRoughnessMap:it,dispersion:Le,iridescence:He,iridescenceMap:he,iridescenceThicknessMap:Zt,sheen:ke,sheenColorMap:cn,sheenRoughnessMap:Te,specularMap:un,specularColorMap:gn,specularIntensityMap:si,transmission:Qt,transmissionMap:oe,thicknessMap:gt,gradientMap:Ce,opaque:B.transparent===!1&&B.blending===gl&&B.alphaToCoverage===!1,alphaMap:Ge,alphaTest:bt,alphaHash:vt,combine:B.combine,mapUv:Wn&&T(B.map.channel),aoMapUv:O&&T(B.aoMap.channel),lightMapUv:Jt&&T(B.lightMap.channel),bumpMapUv:at&&T(B.bumpMap.channel),normalMapUv:zt&&T(B.normalMap.channel),displacementMapUv:mt&&T(B.displacementMap.channel),emissiveMapUv:Ht&&T(B.emissiveMap.channel),metalnessMapUv:yt&&T(B.metalnessMap.channel),roughnessMapUv:z&&T(B.roughnessMap.channel),anisotropyMapUv:wt&&T(B.anisotropyMap.channel),clearcoatMapUv:At&&T(B.clearcoatMap.channel),clearcoatNormalMapUv:Hn&&T(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&T(B.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&T(B.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&T(B.iridescenceThicknessMap.channel),sheenColorMapUv:cn&&T(B.sheenColorMap.channel),sheenRoughnessMapUv:Te&&T(B.sheenRoughnessMap.channel),specularMapUv:un&&T(B.specularMap.channel),specularColorMapUv:gn&&T(B.specularColorMap.channel),specularIntensityMapUv:si&&T(B.specularIntensityMap.channel),transmissionMapUv:oe&&T(B.transmissionMap.channel),thicknessMapUv:gt&&T(B.thicknessMap.channel),alphaMapUv:Ge&&T(B.alphaMap.channel),vertexTangents:!!Oe.attributes.tangent&&(zt||C),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!Oe.attributes.color&&Oe.attributes.color.itemSize===4,pointsUvs:me.isPoints===!0&&!!Oe.attributes.uv&&(Wn||Ge),fog:!!pe,useFog:B.fog===!0,fogExp2:!!pe&&pe.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Ut,skinning:me.isSkinnedMesh===!0,morphTargets:Oe.morphAttributes.position!==void 0,morphNormals:Oe.morphAttributes.normal!==void 0,morphColors:Oe.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:$t,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:B.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:di,decodeVideoTexture:Wn&&B.map.isVideoTexture===!0&&oi.getTransfer(B.map.colorSpace)===yi,decodeVideoTextureEmissive:Ht&&B.emissiveMap.isVideoTexture===!0&&oi.getTransfer(B.emissiveMap.colorSpace)===yi,premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===Qi,flipSided:B.side===ls,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:Vt&&B.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&B.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return pi.vertexUv1s=l.has(1),pi.vertexUv2s=l.has(2),pi.vertexUv3s=l.has(3),l.clear(),pi}function y(B){let P=[];if(B.shaderID?P.push(B.shaderID):(P.push(B.customVertexShaderID),P.push(B.customFragmentShaderID)),B.defines!==void 0)for(let Z in B.defines)P.push(Z),P.push(B.defines[Z]);return B.isRawShaderMaterial===!1&&(V(P,B),U(P,B),P.push(i.outputColorSpace)),P.push(B.customProgramCacheKey),P.join()}function V(B,P){B.push(P.precision),B.push(P.outputColorSpace),B.push(P.envMapMode),B.push(P.envMapCubeUVHeight),B.push(P.mapUv),B.push(P.alphaMapUv),B.push(P.lightMapUv),B.push(P.aoMapUv),B.push(P.bumpMapUv),B.push(P.normalMapUv),B.push(P.displacementMapUv),B.push(P.emissiveMapUv),B.push(P.metalnessMapUv),B.push(P.roughnessMapUv),B.push(P.anisotropyMapUv),B.push(P.clearcoatMapUv),B.push(P.clearcoatNormalMapUv),B.push(P.clearcoatRoughnessMapUv),B.push(P.iridescenceMapUv),B.push(P.iridescenceThicknessMapUv),B.push(P.sheenColorMapUv),B.push(P.sheenRoughnessMapUv),B.push(P.specularMapUv),B.push(P.specularColorMapUv),B.push(P.specularIntensityMapUv),B.push(P.transmissionMapUv),B.push(P.thicknessMapUv),B.push(P.combine),B.push(P.fogExp2),B.push(P.sizeAttenuation),B.push(P.morphTargetsCount),B.push(P.morphAttributeCount),B.push(P.numDirLights),B.push(P.numPointLights),B.push(P.numSpotLights),B.push(P.numSpotLightMaps),B.push(P.numHemiLights),B.push(P.numRectAreaLights),B.push(P.numDirLightShadows),B.push(P.numPointLightShadows),B.push(P.numSpotLightShadows),B.push(P.numSpotLightShadowsWithMaps),B.push(P.numLightProbes),B.push(P.shadowMapType),B.push(P.toneMapping),B.push(P.numClippingPlanes),B.push(P.numClipIntersection),B.push(P.depthPacking)}function U(B,P){o.disableAll(),P.supportsVertexTextures&&o.enable(0),P.instancing&&o.enable(1),P.instancingColor&&o.enable(2),P.instancingMorph&&o.enable(3),P.matcap&&o.enable(4),P.envMap&&o.enable(5),P.normalMapObjectSpace&&o.enable(6),P.normalMapTangentSpace&&o.enable(7),P.clearcoat&&o.enable(8),P.iridescence&&o.enable(9),P.alphaTest&&o.enable(10),P.vertexColors&&o.enable(11),P.vertexAlphas&&o.enable(12),P.vertexUv1s&&o.enable(13),P.vertexUv2s&&o.enable(14),P.vertexUv3s&&o.enable(15),P.vertexTangents&&o.enable(16),P.anisotropy&&o.enable(17),P.alphaHash&&o.enable(18),P.batching&&o.enable(19),P.dispersion&&o.enable(20),P.batchingColor&&o.enable(21),B.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.reverseDepthBuffer&&o.enable(4),P.skinning&&o.enable(5),P.morphTargets&&o.enable(6),P.morphNormals&&o.enable(7),P.morphColors&&o.enable(8),P.premultipliedAlpha&&o.enable(9),P.shadowMapEnabled&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),P.decodeVideoTextureEmissive&&o.enable(20),P.alphaToCoverage&&o.enable(21),B.push(o.mask)}function I(B){let P=x[B.type],Z;if(P){let q=Ta[P];Z=co.clone(q.uniforms)}else Z=B.uniforms;return Z}function j(B,P){let Z;for(let q=0,me=p.length;q<me;q++){let pe=p[q];if(pe.cacheKey===P){Z=pe,++Z.usedTimes;break}}return Z===void 0&&(Z=new HS(i,P,B,r),p.push(Z)),Z}function G(B){if(--B.usedTimes===0){let P=p.indexOf(B);p[P]=p[p.length-1],p.pop(),B.destroy()}}function Q(B){c.remove(B)}function ee(){c.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:I,acquireProgram:j,releaseProgram:G,releaseShaderCache:Q,programs:p,dispose:ee}}function WS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(g,_,v,x,T,S){let y=i[e];return y===void 0?(y={id:g.id,object:g,geometry:_,material:v,groupOrder:x,renderOrder:g.renderOrder,z:T,group:S},i[e]=y):(y.id=g.id,y.object=g,y.geometry=_,y.material=v,y.groupOrder=x,y.renderOrder=g.renderOrder,y.z=T,y.group=S),e++,y}function o(g,_,v,x,T,S){let y=a(g,_,v,x,T,S);v.transmission>0?n.push(y):v.transparent===!0?s.push(y):t.push(y)}function c(g,_,v,x,T,S){let y=a(g,_,v,x,T,S);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function l(g,_){t.length>1&&t.sort(g||qS),n.length>1&&n.sort(_||Zv),s.length>1&&s.sort(_||Zv)}function p(){for(let g=e,_=i.length;g<_;g++){let v=i[g];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:p,sort:l}}function XS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Yv,i.set(n,[a])):s>=r.length?(a=new Yv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ZS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new on};break;case"SpotLight":t={position:new X,direction:new X,color:new on,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new on,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new on,groundColor:new on};break;case"RectAreaLight":t={color:new on,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function YS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var KS=0;function $S(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function JS(i){let e=new ZS,t=YS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new li,a=new li;function o(l){let p=0,g=0,_=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let v=0,x=0,T=0,S=0,y=0,V=0,U=0,I=0,j=0,G=0,Q=0;l.sort($S);for(let B=0,P=l.length;B<P;B++){let Z=l[B],q=Z.color,me=Z.intensity,pe=Z.distance,Oe=Z.shadow&&Z.shadow.map?Z.shadow.map.texture:null;if(Z.isAmbientLight)p+=q.r*me,g+=q.g*me,_+=q.b*me;else if(Z.isLightProbe){for(let ye=0;ye<9;ye++)n.probe[ye].addScaledVector(Z.sh.coefficients[ye],me);Q++}else if(Z.isDirectionalLight){let ye=e.get(Z);if(ye.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let tt=Z.shadow,ue=t.get(Z);ue.shadowIntensity=tt.intensity,ue.shadowBias=tt.bias,ue.shadowNormalBias=tt.normalBias,ue.shadowRadius=tt.radius,ue.shadowMapSize=tt.mapSize,n.directionalShadow[v]=ue,n.directionalShadowMap[v]=Oe,n.directionalShadowMatrix[v]=Z.shadow.matrix,V++}n.directional[v]=ye,v++}else if(Z.isSpotLight){let ye=e.get(Z);ye.position.setFromMatrixPosition(Z.matrixWorld),ye.color.copy(q).multiplyScalar(me),ye.distance=pe,ye.coneCos=Math.cos(Z.angle),ye.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),ye.decay=Z.decay,n.spot[T]=ye;let tt=Z.shadow;if(Z.map&&(n.spotLightMap[j]=Z.map,j++,tt.updateMatrices(Z),Z.castShadow&&G++),n.spotLightMatrix[T]=tt.matrix,Z.castShadow){let ue=t.get(Z);ue.shadowIntensity=tt.intensity,ue.shadowBias=tt.bias,ue.shadowNormalBias=tt.normalBias,ue.shadowRadius=tt.radius,ue.shadowMapSize=tt.mapSize,n.spotShadow[T]=ue,n.spotShadowMap[T]=Oe,I++}T++}else if(Z.isRectAreaLight){let ye=e.get(Z);ye.color.copy(q).multiplyScalar(me),ye.halfWidth.set(Z.width*.5,0,0),ye.halfHeight.set(0,Z.height*.5,0),n.rectArea[S]=ye,S++}else if(Z.isPointLight){let ye=e.get(Z);if(ye.color.copy(Z.color).multiplyScalar(Z.intensity),ye.distance=Z.distance,ye.decay=Z.decay,Z.castShadow){let tt=Z.shadow,ue=t.get(Z);ue.shadowIntensity=tt.intensity,ue.shadowBias=tt.bias,ue.shadowNormalBias=tt.normalBias,ue.shadowRadius=tt.radius,ue.shadowMapSize=tt.mapSize,ue.shadowCameraNear=tt.camera.near,ue.shadowCameraFar=tt.camera.far,n.pointShadow[x]=ue,n.pointShadowMap[x]=Oe,n.pointShadowMatrix[x]=Z.shadow.matrix,U++}n.point[x]=ye,x++}else if(Z.isHemisphereLight){let ye=e.get(Z);ye.skyColor.copy(Z.color).multiplyScalar(me),ye.groundColor.copy(Z.groundColor).multiplyScalar(me),n.hemi[y]=ye,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=_;let ee=n.hash;(ee.directionalLength!==v||ee.pointLength!==x||ee.spotLength!==T||ee.rectAreaLength!==S||ee.hemiLength!==y||ee.numDirectionalShadows!==V||ee.numPointShadows!==U||ee.numSpotShadows!==I||ee.numSpotMaps!==j||ee.numLightProbes!==Q)&&(n.directional.length=v,n.spot.length=T,n.rectArea.length=S,n.point.length=x,n.hemi.length=y,n.directionalShadow.length=V,n.directionalShadowMap.length=V,n.pointShadow.length=U,n.pointShadowMap.length=U,n.spotShadow.length=I,n.spotShadowMap.length=I,n.directionalShadowMatrix.length=V,n.pointShadowMatrix.length=U,n.spotLightMatrix.length=I+j-G,n.spotLightMap.length=j,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=Q,ee.directionalLength=v,ee.pointLength=x,ee.spotLength=T,ee.rectAreaLength=S,ee.hemiLength=y,ee.numDirectionalShadows=V,ee.numPointShadows=U,ee.numSpotShadows=I,ee.numSpotMaps=j,ee.numLightProbes=Q,n.version=KS++)}function c(l,p){let g=0,_=0,v=0,x=0,T=0,S=p.matrixWorldInverse;for(let y=0,V=l.length;y<V;y++){let U=l[y];if(U.isDirectionalLight){let I=n.directional[g];I.direction.setFromMatrixPosition(U.matrixWorld),s.setFromMatrixPosition(U.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(S),g++}else if(U.isSpotLight){let I=n.spot[v];I.position.setFromMatrixPosition(U.matrixWorld),I.position.applyMatrix4(S),I.direction.setFromMatrixPosition(U.matrixWorld),s.setFromMatrixPosition(U.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(S),v++}else if(U.isRectAreaLight){let I=n.rectArea[x];I.position.setFromMatrixPosition(U.matrixWorld),I.position.applyMatrix4(S),a.identity(),r.copy(U.matrixWorld),r.premultiply(S),a.extractRotation(r),I.halfWidth.set(U.width*.5,0,0),I.halfHeight.set(0,U.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),x++}else if(U.isPointLight){let I=n.point[_];I.position.setFromMatrixPosition(U.matrixWorld),I.position.applyMatrix4(S),_++}else if(U.isHemisphereLight){let I=n.hemi[T];I.direction.setFromMatrixPosition(U.matrixWorld),I.direction.transformDirection(S),T++}}}return{setup:o,setupView:c,state:n}}function Kv(i){let e=new JS(i),t=[],n=[];function s(p){l.camera=p,t.length=0,n.length=0}function r(p){t.push(p)}function a(p){n.push(p)}function o(){e.setup(t)}function c(p){e.setupView(t,p)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function QS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kv(i),e.set(s,[o])):r>=a.length?(o=new Kv(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eE=`uniform sampler2D shadow_pass;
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
}`;function tE(i,e,t){let n=new Ac,s=new Je,r=new Je,a=new jn,o=new Vf({depthPacking:lv}),c=new Gf,l={},p=t.maxTextureSize,g={[ia]:ls,[ls]:ia,[Qi]:Qi},_=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:jS,fragmentShader:eE}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let x=new ei;x.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Pn(x,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Q0;let y=this.type;this.render=function(G,Q,ee){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||G.length===0)return;let B=i.getRenderTarget(),P=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),q=i.state;q.setBlending(aa),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let me=y!==Ea&&this.type===Ea,pe=y===Ea&&this.type!==Ea;for(let Oe=0,ye=G.length;Oe<ye;Oe++){let tt=G[Oe],ue=tt.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;s.copy(ue.mapSize);let Mt=ue.getFrameExtents();if(s.multiply(Mt),r.copy(ue.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/Mt.x),s.x=r.x*Mt.x,ue.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/Mt.y),s.y=r.y*Mt.y,ue.mapSize.y=r.y)),ue.map===null||me===!0||pe===!0){let Et=this.type!==Ea?{minFilter:Vs,magFilter:Vs}:{};ue.map!==null&&ue.map.dispose(),ue.map=new as(s.x,s.y,Et),ue.map.texture.name=tt.name+".shadowMap",ue.camera.updateProjectionMatrix()}i.setRenderTarget(ue.map),i.clear();let ht=ue.getViewportCount();for(let Et=0;Et<ht;Et++){let $t=ue.getViewport(Et);a.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),q.viewport(a),ue.updateMatrices(tt,Et),n=ue.getFrustum(),I(Q,ee,ue.camera,tt,this.type)}ue.isPointLightShadow!==!0&&this.type===Ea&&V(ue,ee),ue.needsUpdate=!1}y=this.type,S.needsUpdate=!1,i.setRenderTarget(B,P,Z)};function V(G,Q){let ee=e.update(T);_.defines.VSM_SAMPLES!==G.blurSamples&&(_.defines.VSM_SAMPLES=G.blurSamples,v.defines.VSM_SAMPLES=G.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new as(s.x,s.y)),_.uniforms.shadow_pass.value=G.map.texture,_.uniforms.resolution.value=G.mapSize,_.uniforms.radius.value=G.radius,i.setRenderTarget(G.mapPass),i.clear(),i.renderBufferDirect(Q,null,ee,_,T,null),v.uniforms.shadow_pass.value=G.mapPass.texture,v.uniforms.resolution.value=G.mapSize,v.uniforms.radius.value=G.radius,i.setRenderTarget(G.map),i.clear(),i.renderBufferDirect(Q,null,ee,v,T,null)}function U(G,Q,ee,B){let P=null,Z=ee.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(Z!==void 0)P=Z;else if(P=ee.isPointLight===!0?c:o,i.localClippingEnabled&&Q.clipShadows===!0&&Array.isArray(Q.clippingPlanes)&&Q.clippingPlanes.length!==0||Q.displacementMap&&Q.displacementScale!==0||Q.alphaMap&&Q.alphaTest>0||Q.map&&Q.alphaTest>0){let q=P.uuid,me=Q.uuid,pe=l[q];pe===void 0&&(pe={},l[q]=pe);let Oe=pe[me];Oe===void 0&&(Oe=P.clone(),pe[me]=Oe,Q.addEventListener("dispose",j)),P=Oe}if(P.visible=Q.visible,P.wireframe=Q.wireframe,B===Ea?P.side=Q.shadowSide!==null?Q.shadowSide:Q.side:P.side=Q.shadowSide!==null?Q.shadowSide:g[Q.side],P.alphaMap=Q.alphaMap,P.alphaTest=Q.alphaTest,P.map=Q.map,P.clipShadows=Q.clipShadows,P.clippingPlanes=Q.clippingPlanes,P.clipIntersection=Q.clipIntersection,P.displacementMap=Q.displacementMap,P.displacementScale=Q.displacementScale,P.displacementBias=Q.displacementBias,P.wireframeLinewidth=Q.wireframeLinewidth,P.linewidth=Q.linewidth,ee.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let q=i.properties.get(P);q.light=ee}return P}function I(G,Q,ee,B,P){if(G.visible===!1)return;if(G.layers.test(Q.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&P===Ea)&&(!G.frustumCulled||n.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,G.matrixWorld);let me=e.update(G),pe=G.material;if(Array.isArray(pe)){let Oe=me.groups;for(let ye=0,tt=Oe.length;ye<tt;ye++){let ue=Oe[ye],Mt=pe[ue.materialIndex];if(Mt&&Mt.visible){let ht=U(G,Mt,B,P);G.onBeforeShadow(i,G,Q,ee,me,ht,ue),i.renderBufferDirect(ee,null,me,ht,G,ue),G.onAfterShadow(i,G,Q,ee,me,ht,ue)}}}else if(pe.visible){let Oe=U(G,pe,B,P);G.onBeforeShadow(i,G,Q,ee,me,Oe,null),i.renderBufferDirect(ee,null,me,Oe,G,null),G.onAfterShadow(i,G,Q,ee,me,Oe,null)}}let q=G.children;for(let me=0,pe=q.length;me<pe;me++)I(q[me],Q,ee,B,P)}function j(G){G.target.removeEventListener("dispose",j);for(let ee in l){let B=l[ee],P=G.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}var nE={[sd]:rd,[ad]:cd,[od]:ud,[vl]:ld,[rd]:sd,[cd]:ad,[ud]:od,[ld]:vl};function iE(i,e){function t(){let oe=!1,gt=new jn,Ce=null,Ge=new jn(0,0,0,0);return{setMask:function(bt){Ce!==bt&&!oe&&(i.colorMask(bt,bt,bt,bt),Ce=bt)},setLocked:function(bt){oe=bt},setClear:function(bt,vt,Vt,di,pi){pi===!0&&(bt*=di,vt*=di,Vt*=di),gt.set(bt,vt,Vt,di),Ge.equals(gt)===!1&&(i.clearColor(bt,vt,Vt,di),Ge.copy(gt))},reset:function(){oe=!1,Ce=null,Ge.set(-1,0,0,0)}}}function n(){let oe=!1,gt=!1,Ce=null,Ge=null,bt=null;return{setReversed:function(vt){if(gt!==vt){let Vt=e.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let di=bt;bt=null,this.setClear(di)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?Ye(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(vt){Ce!==vt&&!oe&&(i.depthMask(vt),Ce=vt)},setFunc:function(vt){if(gt&&(vt=nE[vt]),Ge!==vt){switch(vt){case sd:i.depthFunc(i.NEVER);break;case rd:i.depthFunc(i.ALWAYS);break;case ad:i.depthFunc(i.LESS);break;case vl:i.depthFunc(i.LEQUAL);break;case od:i.depthFunc(i.EQUAL);break;case ld:i.depthFunc(i.GEQUAL);break;case cd:i.depthFunc(i.GREATER);break;case ud:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=vt}},setLocked:function(vt){oe=vt},setClear:function(vt){bt!==vt&&(gt&&(vt=1-vt),i.clearDepth(vt),bt=vt)},reset:function(){oe=!1,Ce=null,Ge=null,bt=null,gt=!1}}}function s(){let oe=!1,gt=null,Ce=null,Ge=null,bt=null,vt=null,Vt=null,di=null,pi=null;return{setTest:function(Nn){oe||(Nn?Ye(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Nn){gt!==Nn&&!oe&&(i.stencilMask(Nn),gt=Nn)},setFunc:function(Nn,Si,ns){(Ce!==Nn||Ge!==Si||bt!==ns)&&(i.stencilFunc(Nn,Si,ns),Ce=Nn,Ge=Si,bt=ns)},setOp:function(Nn,Si,ns){(vt!==Nn||Vt!==Si||di!==ns)&&(i.stencilOp(Nn,Si,ns),vt=Nn,Vt=Si,di=ns)},setLocked:function(Nn){oe=Nn},setClear:function(Nn){pi!==Nn&&(i.clearStencil(Nn),pi=Nn)},reset:function(){oe=!1,gt=null,Ce=null,Ge=null,bt=null,vt=null,Vt=null,di=null,pi=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,p={},g={},_=new WeakMap,v=[],x=null,T=!1,S=null,y=null,V=null,U=null,I=null,j=null,G=null,Q=new on(0,0,0),ee=0,B=!1,P=null,Z=null,q=null,me=null,pe=null,Oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,tt=0,ue=i.getParameter(i.VERSION);ue.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(ue)[1]),ye=tt>=1):ue.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),ye=tt>=2);let Mt=null,ht={},Et=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),On=new jn().fromArray(Et),ze=new jn().fromArray($t);function et(oe,gt,Ce,Ge){let bt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(oe,vt),i.texParameteri(oe,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(oe,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<Ce;Vt++)oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(gt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return vt}let Gt={};Gt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ye(i.DEPTH_TEST),a.setFunc(vl),at(!1),zt(J0),Ye(i.CULL_FACE),O(aa);function Ye(oe){p[oe]!==!0&&(i.enable(oe),p[oe]=!0)}function Ut(oe){p[oe]!==!1&&(i.disable(oe),p[oe]=!1)}function bn(oe,gt){return g[oe]!==gt?(i.bindFramebuffer(oe,gt),g[oe]=gt,oe===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=gt),oe===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Dt(oe,gt){let Ce=v,Ge=!1;if(oe){Ce=_.get(gt),Ce===void 0&&(Ce=[],_.set(gt,Ce));let bt=oe.textures;if(Ce.length!==bt.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Vt=bt.length;vt<Vt;vt++)Ce[vt]=i.COLOR_ATTACHMENT0+vt;Ce.length=bt.length,Ge=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(Ce)}function Wn(oe){return x!==oe?(i.useProgram(oe),x=oe,!0):!1}let we={[Fo]:i.FUNC_ADD,[H1]:i.FUNC_SUBTRACT,[V1]:i.FUNC_REVERSE_SUBTRACT};we[G1]=i.MIN,we[W1]=i.MAX;let lt={[q1]:i.ZERO,[id]:i.ONE,[X1]:i.SRC_COLOR,[Sf]:i.SRC_ALPHA,[Q1]:i.SRC_ALPHA_SATURATE,[$1]:i.DST_COLOR,[Y1]:i.DST_ALPHA,[Z1]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[J1]:i.ONE_MINUS_DST_COLOR,[K1]:i.ONE_MINUS_DST_ALPHA,[j1]:i.CONSTANT_COLOR,[ev]:i.ONE_MINUS_CONSTANT_COLOR,[tv]:i.CONSTANT_ALPHA,[nv]:i.ONE_MINUS_CONSTANT_ALPHA};function O(oe,gt,Ce,Ge,bt,vt,Vt,di,pi,Nn){if(oe===aa){T===!0&&(Ut(i.BLEND),T=!1);return}if(T===!1&&(Ye(i.BLEND),T=!0),oe!==nd){if(oe!==S||Nn!==B){if((y!==Fo||I!==Fo)&&(i.blendEquation(i.FUNC_ADD),y=Fo,I=Fo),Nn)switch(oe){case gl:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case j0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case em:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",oe);break}else switch(oe){case gl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case j0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case em:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",oe);break}V=null,U=null,j=null,G=null,Q.set(0,0,0),ee=0,S=oe,B=Nn}return}bt=bt||gt,vt=vt||Ce,Vt=Vt||Ge,(gt!==y||bt!==I)&&(i.blendEquationSeparate(we[gt],we[bt]),y=gt,I=bt),(Ce!==V||Ge!==U||vt!==j||Vt!==G)&&(i.blendFuncSeparate(lt[Ce],lt[Ge],lt[vt],lt[Vt]),V=Ce,U=Ge,j=vt,G=Vt),(di.equals(Q)===!1||pi!==ee)&&(i.blendColor(di.r,di.g,di.b,pi),Q.copy(di),ee=pi),S=oe,B=!1}function Jt(oe,gt){oe.side===Qi?Ut(i.CULL_FACE):Ye(i.CULL_FACE);let Ce=oe.side===ls;gt&&(Ce=!Ce),at(Ce),oe.blending===gl&&oe.transparent===!1?O(aa):O(oe.blending,oe.blendEquation,oe.blendSrc,oe.blendDst,oe.blendEquationAlpha,oe.blendSrcAlpha,oe.blendDstAlpha,oe.blendColor,oe.blendAlpha,oe.premultipliedAlpha),a.setFunc(oe.depthFunc),a.setTest(oe.depthTest),a.setMask(oe.depthWrite),r.setMask(oe.colorWrite);let Ge=oe.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(oe.stencilWriteMask),o.setFunc(oe.stencilFunc,oe.stencilRef,oe.stencilFuncMask),o.setOp(oe.stencilFail,oe.stencilZFail,oe.stencilZPass)),Ht(oe.polygonOffset,oe.polygonOffsetFactor,oe.polygonOffsetUnits),oe.alphaToCoverage===!0?Ye(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(oe){P!==oe&&(oe?i.frontFace(i.CW):i.frontFace(i.CCW),P=oe)}function zt(oe){oe!==k1?(Ye(i.CULL_FACE),oe!==Z&&(oe===J0?i.cullFace(i.BACK):oe===O1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),Z=oe}function mt(oe){oe!==q&&(ye&&i.lineWidth(oe),q=oe)}function Ht(oe,gt,Ce){oe?(Ye(i.POLYGON_OFFSET_FILL),(me!==gt||pe!==Ce)&&(i.polygonOffset(gt,Ce),me=gt,pe=Ce)):Ut(i.POLYGON_OFFSET_FILL)}function yt(oe){oe?Ye(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function z(oe){oe===void 0&&(oe=i.TEXTURE0+Oe-1),Mt!==oe&&(i.activeTexture(oe),Mt=oe)}function C(oe,gt,Ce){Ce===void 0&&(Mt===null?Ce=i.TEXTURE0+Oe-1:Ce=Mt);let Ge=ht[Ce];Ge===void 0&&(Ge={type:void 0,texture:void 0},ht[Ce]=Ge),(Ge.type!==oe||Ge.texture!==gt)&&(Mt!==Ce&&(i.activeTexture(Ce),Mt=Ce),i.bindTexture(oe,gt||Gt[oe]),Ge.type=oe,Ge.texture=gt)}function fe(){let oe=ht[Mt];oe!==void 0&&oe.type!==void 0&&(i.bindTexture(oe.type,null),oe.type=void 0,oe.texture=void 0)}function Le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function He(){try{i.compressedTexImage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function ke(){try{i.texSubImage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function Qt(){try{i.texSubImage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function Hn(){try{i.texStorage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function he(){try{i.texImage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function Zt(){try{i.texImage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function cn(oe){On.equals(oe)===!1&&(i.scissor(oe.x,oe.y,oe.z,oe.w),On.copy(oe))}function Te(oe){ze.equals(oe)===!1&&(i.viewport(oe.x,oe.y,oe.z,oe.w),ze.copy(oe))}function un(oe,gt){let Ce=l.get(gt);Ce===void 0&&(Ce=new WeakMap,l.set(gt,Ce));let Ge=Ce.get(oe);Ge===void 0&&(Ge=i.getUniformBlockIndex(gt,oe.name),Ce.set(oe,Ge))}function gn(oe,gt){let Ge=l.get(gt).get(oe);c.get(gt)!==Ge&&(i.uniformBlockBinding(gt,Ge,oe.__bindingPointIndex),c.set(gt,Ge))}function si(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Mt=null,ht={},g={},_=new WeakMap,v=[],x=null,T=!1,S=null,y=null,V=null,U=null,I=null,j=null,G=null,Q=new on(0,0,0),ee=0,B=!1,P=null,Z=null,q=null,me=null,pe=null,On.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ye,disable:Ut,bindFramebuffer:bn,drawBuffers:Dt,useProgram:Wn,setBlending:O,setMaterial:Jt,setFlipSided:at,setCullFace:zt,setLineWidth:mt,setPolygonOffset:Ht,setScissorTest:yt,activeTexture:z,bindTexture:C,unbindTexture:fe,compressedTexImage2D:Le,compressedTexImage3D:He,texImage2D:he,texImage3D:Zt,updateUBOMapping:un,uniformBlockBinding:gn,texStorage2D:Hn,texStorage3D:it,texSubImage2D:ke,texSubImage3D:Qt,compressedTexSubImage2D:wt,compressedTexSubImage3D:At,scissor:cn,viewport:Te,reset:si}}function sE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,p=new WeakMap,g,_=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(z,C){return v?new OffscreenCanvas(z,C):bc("canvas")}function T(z,C,fe){let Le=1,He=yt(z);if((He.width>fe||He.height>fe)&&(Le=fe/Math.max(He.width,He.height)),Le<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ke=Math.floor(Le*He.width),Qt=Math.floor(Le*He.height);g===void 0&&(g=x(ke,Qt));let wt=C?x(ke,Qt):g;return wt.width=ke,wt.height=Qt,wt.getContext("2d").drawImage(z,0,0,ke,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+He.width+"x"+He.height+") to ("+ke+"x"+Qt+")."),wt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+He.width+"x"+He.height+")."),z;return z}function S(z){return z.generateMipmaps}function y(z){i.generateMipmap(z)}function V(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(z,C,fe,Le,He=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ke=C;if(C===i.RED&&(fe===i.FLOAT&&(ke=i.R32F),fe===i.HALF_FLOAT&&(ke=i.R16F),fe===i.UNSIGNED_BYTE&&(ke=i.R8)),C===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ke=i.R8UI),fe===i.UNSIGNED_SHORT&&(ke=i.R16UI),fe===i.UNSIGNED_INT&&(ke=i.R32UI),fe===i.BYTE&&(ke=i.R8I),fe===i.SHORT&&(ke=i.R16I),fe===i.INT&&(ke=i.R32I)),C===i.RG&&(fe===i.FLOAT&&(ke=i.RG32F),fe===i.HALF_FLOAT&&(ke=i.RG16F),fe===i.UNSIGNED_BYTE&&(ke=i.RG8)),C===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ke=i.RG8UI),fe===i.UNSIGNED_SHORT&&(ke=i.RG16UI),fe===i.UNSIGNED_INT&&(ke=i.RG32UI),fe===i.BYTE&&(ke=i.RG8I),fe===i.SHORT&&(ke=i.RG16I),fe===i.INT&&(ke=i.RG32I)),C===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ke=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(ke=i.RGB16UI),fe===i.UNSIGNED_INT&&(ke=i.RGB32UI),fe===i.BYTE&&(ke=i.RGB8I),fe===i.SHORT&&(ke=i.RGB16I),fe===i.INT&&(ke=i.RGB32I)),C===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ke=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(ke=i.RGBA16UI),fe===i.UNSIGNED_INT&&(ke=i.RGBA32UI),fe===i.BYTE&&(ke=i.RGBA8I),fe===i.SHORT&&(ke=i.RGBA16I),fe===i.INT&&(ke=i.RGBA32I)),C===i.RGB&&fe===i.UNSIGNED_INT_5_9_9_9_REV&&(ke=i.RGB9_E5),C===i.RGBA){let Qt=He?Tu:oi.getTransfer(Le);fe===i.FLOAT&&(ke=i.RGBA32F),fe===i.HALF_FLOAT&&(ke=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(ke=Qt===yi?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT_4_4_4_4&&(ke=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(ke=i.RGB5_A1)}return(ke===i.R16F||ke===i.R32F||ke===i.RG16F||ke===i.RG32F||ke===i.RGBA16F||ke===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ke}function I(z,C){let fe;return z?C===null||C===Go||C===Cl?fe=i.DEPTH24_STENCIL8:C===kr?fe=i.DEPTH32F_STENCIL8:C===Fc&&(fe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Go||C===Cl?fe=i.DEPTH_COMPONENT24:C===kr?fe=i.DEPTH_COMPONENT32F:C===Fc&&(fe=i.DEPTH_COMPONENT16),fe}function j(z,C){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==Vs&&z.minFilter!==Rr?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function G(z){let C=z.target;C.removeEventListener("dispose",G),ee(C),C.isVideoTexture&&p.delete(C)}function Q(z){let C=z.target;C.removeEventListener("dispose",Q),P(C)}function ee(z){let C=n.get(z);if(C.__webglInit===void 0)return;let fe=z.source,Le=_.get(fe);if(Le){let He=Le[C.__cacheKey];He.usedTimes--,He.usedTimes===0&&B(z),Object.keys(Le).length===0&&_.delete(fe)}n.remove(z)}function B(z){let C=n.get(z);i.deleteTexture(C.__webglTexture);let fe=z.source,Le=_.get(fe);delete Le[C.__cacheKey],a.memory.textures--}function P(z){let C=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let Le=0;Le<6;Le++){if(Array.isArray(C.__webglFramebuffer[Le]))for(let He=0;He<C.__webglFramebuffer[Le].length;He++)i.deleteFramebuffer(C.__webglFramebuffer[Le][He]);else i.deleteFramebuffer(C.__webglFramebuffer[Le]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Le])}else{if(Array.isArray(C.__webglFramebuffer))for(let Le=0;Le<C.__webglFramebuffer.length;Le++)i.deleteFramebuffer(C.__webglFramebuffer[Le]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Le=0;Le<C.__webglColorRenderbuffer.length;Le++)C.__webglColorRenderbuffer[Le]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Le]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let fe=z.textures;for(let Le=0,He=fe.length;Le<He;Le++){let ke=n.get(fe[Le]);ke.__webglTexture&&(i.deleteTexture(ke.__webglTexture),a.memory.textures--),n.remove(fe[Le])}n.remove(z)}let Z=0;function q(){Z=0}function me(){let z=Z;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),Z+=1,z}function pe(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function Oe(z,C){let fe=n.get(z);if(z.isVideoTexture&&mt(z),z.isRenderTargetTexture===!1&&z.version>0&&fe.__version!==z.version){let Le=z.image;if(Le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ze(fe,z,C);return}}t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+C)}function ye(z,C){let fe=n.get(z);if(z.version>0&&fe.__version!==z.version){ze(fe,z,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+C)}function tt(z,C){let fe=n.get(z);if(z.version>0&&fe.__version!==z.version){ze(fe,z,C);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+C)}function ue(z,C){let fe=n.get(z);if(z.version>0&&fe.__version!==z.version){et(fe,z,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+C)}let Mt={[Ef]:i.REPEAT,[Uo]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},ht={[Vs]:i.NEAREST,[av]:i.NEAREST_MIPMAP_NEAREST,[ih]:i.NEAREST_MIPMAP_LINEAR,[Rr]:i.LINEAR,[xd]:i.LINEAR_MIPMAP_NEAREST,[Vo]:i.LINEAR_MIPMAP_LINEAR},Et={[uv]:i.NEVER,[gv]:i.ALWAYS,[hv]:i.LESS,[pm]:i.LEQUAL,[fv]:i.EQUAL,[mv]:i.GEQUAL,[dv]:i.GREATER,[pv]:i.NOTEQUAL};function $t(z,C){if(C.type===kr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Rr||C.magFilter===xd||C.magFilter===ih||C.magFilter===Vo||C.minFilter===Rr||C.minFilter===xd||C.minFilter===ih||C.minFilter===Vo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Mt[C.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Mt[C.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Mt[C.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,ht[C.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,ht[C.minFilter]),C.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Et[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Vs||C.minFilter!==ih&&C.minFilter!==Vo||C.type===kr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function On(z,C){let fe=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",G));let Le=C.source,He=_.get(Le);He===void 0&&(He={},_.set(Le,He));let ke=pe(C);if(ke!==z.__cacheKey){He[ke]===void 0&&(He[ke]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,fe=!0),He[ke].usedTimes++;let Qt=He[z.__cacheKey];Qt!==void 0&&(He[z.__cacheKey].usedTimes--,Qt.usedTimes===0&&B(C)),z.__cacheKey=ke,z.__webglTexture=He[ke].texture}return fe}function ze(z,C,fe){let Le=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Le=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Le=i.TEXTURE_3D);let He=On(z,C),ke=C.source;t.bindTexture(Le,z.__webglTexture,i.TEXTURE0+fe);let Qt=n.get(ke);if(ke.version!==Qt.__version||He===!0){t.activeTexture(i.TEXTURE0+fe);let wt=oi.getPrimaries(oi.workingColorSpace),At=C.colorSpace===lo?null:oi.getPrimaries(C.colorSpace),Hn=C.colorSpace===lo||wt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Hn);let it=T(C.image,!1,s.maxTextureSize);it=Ht(C,it);let he=r.convert(C.format,C.colorSpace),Zt=r.convert(C.type),cn=U(C.internalFormat,he,Zt,C.colorSpace,C.isVideoTexture);$t(Le,C);let Te,un=C.mipmaps,gn=C.isVideoTexture!==!0,si=Qt.__version===void 0||He===!0,oe=ke.dataReady,gt=j(C,it);if(C.isDepthTexture)cn=I(C.format===xl,C.type),si&&(gn?t.texStorage2D(i.TEXTURE_2D,1,cn,it.width,it.height):t.texImage2D(i.TEXTURE_2D,0,cn,it.width,it.height,0,he,Zt,null));else if(C.isDataTexture)if(un.length>0){gn&&si&&t.texStorage2D(i.TEXTURE_2D,gt,cn,un[0].width,un[0].height);for(let Ce=0,Ge=un.length;Ce<Ge;Ce++)Te=un[Ce],gn?oe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Te.width,Te.height,he,Zt,Te.data):t.texImage2D(i.TEXTURE_2D,Ce,cn,Te.width,Te.height,0,he,Zt,Te.data);C.generateMipmaps=!1}else gn?(si&&t.texStorage2D(i.TEXTURE_2D,gt,cn,it.width,it.height),oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,he,Zt,it.data)):t.texImage2D(i.TEXTURE_2D,0,cn,it.width,it.height,0,he,Zt,it.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){gn&&si&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,cn,un[0].width,un[0].height,it.depth);for(let Ce=0,Ge=un.length;Ce<Ge;Ce++)if(Te=un[Ce],C.format!==gr)if(he!==null)if(gn){if(oe)if(C.layerUpdates.size>0){let bt=Mm(Te.width,Te.height,C.format,C.type);for(let vt of C.layerUpdates){let Vt=Te.data.subarray(vt*bt/Te.data.BYTES_PER_ELEMENT,(vt+1)*bt/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,vt,Te.width,Te.height,1,he,Vt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Te.width,Te.height,it.depth,he,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,cn,Te.width,Te.height,it.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gn?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Te.width,Te.height,it.depth,he,Zt,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,cn,Te.width,Te.height,it.depth,0,he,Zt,Te.data)}else{gn&&si&&t.texStorage2D(i.TEXTURE_2D,gt,cn,un[0].width,un[0].height);for(let Ce=0,Ge=un.length;Ce<Ge;Ce++)Te=un[Ce],C.format!==gr?he!==null?gn?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,Te.width,Te.height,he,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,cn,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gn?oe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Te.width,Te.height,he,Zt,Te.data):t.texImage2D(i.TEXTURE_2D,Ce,cn,Te.width,Te.height,0,he,Zt,Te.data)}else if(C.isDataArrayTexture)if(gn){if(si&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,cn,it.width,it.height,it.depth),oe)if(C.layerUpdates.size>0){let Ce=Mm(it.width,it.height,C.format,C.type);for(let Ge of C.layerUpdates){let bt=it.data.subarray(Ge*Ce/it.data.BYTES_PER_ELEMENT,(Ge+1)*Ce/it.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,it.width,it.height,1,he,Zt,bt)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,he,Zt,it.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,cn,it.width,it.height,it.depth,0,he,Zt,it.data);else if(C.isData3DTexture)gn?(si&&t.texStorage3D(i.TEXTURE_3D,gt,cn,it.width,it.height,it.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,he,Zt,it.data)):t.texImage3D(i.TEXTURE_3D,0,cn,it.width,it.height,it.depth,0,he,Zt,it.data);else if(C.isFramebufferTexture){if(si)if(gn)t.texStorage2D(i.TEXTURE_2D,gt,cn,it.width,it.height);else{let Ce=it.width,Ge=it.height;for(let bt=0;bt<gt;bt++)t.texImage2D(i.TEXTURE_2D,bt,cn,Ce,Ge,0,he,Zt,null),Ce>>=1,Ge>>=1}}else if(un.length>0){if(gn&&si){let Ce=yt(un[0]);t.texStorage2D(i.TEXTURE_2D,gt,cn,Ce.width,Ce.height)}for(let Ce=0,Ge=un.length;Ce<Ge;Ce++)Te=un[Ce],gn?oe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,he,Zt,Te):t.texImage2D(i.TEXTURE_2D,Ce,cn,he,Zt,Te);C.generateMipmaps=!1}else if(gn){if(si){let Ce=yt(it);t.texStorage2D(i.TEXTURE_2D,gt,cn,Ce.width,Ce.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Zt,it)}else t.texImage2D(i.TEXTURE_2D,0,cn,he,Zt,it);S(C)&&y(Le),Qt.__version=ke.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function et(z,C,fe){if(C.image.length!==6)return;let Le=On(z,C),He=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+fe);let ke=n.get(He);if(He.version!==ke.__version||Le===!0){t.activeTexture(i.TEXTURE0+fe);let Qt=oi.getPrimaries(oi.workingColorSpace),wt=C.colorSpace===lo?null:oi.getPrimaries(C.colorSpace),At=C.colorSpace===lo||Qt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Hn=C.isCompressedTexture||C.image[0].isCompressedTexture,it=C.image[0]&&C.image[0].isDataTexture,he=[];for(let Ge=0;Ge<6;Ge++)!Hn&&!it?he[Ge]=T(C.image[Ge],!0,s.maxCubemapSize):he[Ge]=it?C.image[Ge].image:C.image[Ge],he[Ge]=Ht(C,he[Ge]);let Zt=he[0],cn=r.convert(C.format,C.colorSpace),Te=r.convert(C.type),un=U(C.internalFormat,cn,Te,C.colorSpace),gn=C.isVideoTexture!==!0,si=ke.__version===void 0||Le===!0,oe=He.dataReady,gt=j(C,Zt);$t(i.TEXTURE_CUBE_MAP,C);let Ce;if(Hn){gn&&si&&t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,un,Zt.width,Zt.height);for(let Ge=0;Ge<6;Ge++){Ce=he[Ge].mipmaps;for(let bt=0;bt<Ce.length;bt++){let vt=Ce[bt];C.format!==gr?cn!==null?gn?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt,0,0,vt.width,vt.height,cn,vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt,un,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gn?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt,0,0,vt.width,vt.height,cn,Te,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt,un,vt.width,vt.height,0,cn,Te,vt.data)}}}else{if(Ce=C.mipmaps,gn&&si){Ce.length>0&&gt++;let Ge=yt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,un,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(it){gn?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,he[Ge].width,he[Ge].height,cn,Te,he[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,un,he[Ge].width,he[Ge].height,0,cn,Te,he[Ge].data);for(let bt=0;bt<Ce.length;bt++){let Vt=Ce[bt].image[Ge].image;gn?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt+1,0,0,Vt.width,Vt.height,cn,Te,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt+1,un,Vt.width,Vt.height,0,cn,Te,Vt.data)}}else{gn?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,cn,Te,he[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,un,cn,Te,he[Ge]);for(let bt=0;bt<Ce.length;bt++){let vt=Ce[bt];gn?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt+1,0,0,cn,Te,vt.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,bt+1,un,cn,Te,vt.image[Ge])}}}S(C)&&y(i.TEXTURE_CUBE_MAP),ke.__version=He.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function Gt(z,C,fe,Le,He,ke){let Qt=r.convert(fe.format,fe.colorSpace),wt=r.convert(fe.type),At=U(fe.internalFormat,Qt,wt,fe.colorSpace),Hn=n.get(C),it=n.get(fe);if(it.__renderTarget=C,!Hn.__hasExternalTextures){let he=Math.max(1,C.width>>ke),Zt=Math.max(1,C.height>>ke);He===i.TEXTURE_3D||He===i.TEXTURE_2D_ARRAY?t.texImage3D(He,ke,At,he,Zt,C.depth,0,Qt,wt,null):t.texImage2D(He,ke,At,he,Zt,0,Qt,wt,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),zt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,He,it.__webglTexture,0,at(C)):(He===i.TEXTURE_2D||He>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&He<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Le,He,it.__webglTexture,ke),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(z,C,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,z),C.depthBuffer){let Le=C.depthTexture,He=Le&&Le.isDepthTexture?Le.type:null,ke=I(C.stencilBuffer,He),Qt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=at(C);zt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,ke,C.width,C.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,ke,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ke,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qt,i.RENDERBUFFER,z)}else{let Le=C.textures;for(let He=0;He<Le.length;He++){let ke=Le[He],Qt=r.convert(ke.format,ke.colorSpace),wt=r.convert(ke.type),At=U(ke.internalFormat,Qt,wt,ke.colorSpace),Hn=at(C);fe&&zt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Hn,At,C.width,C.height):zt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Hn,At,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,At,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Le=n.get(C.depthTexture);Le.__renderTarget=C,(!Le.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),Oe(C.depthTexture,0);let He=Le.__webglTexture,ke=at(C);if(C.depthTexture.format===ml)zt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,He,0,ke):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,He,0);else if(C.depthTexture.format===xl)zt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,He,0,ke):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,He,0);else throw new Error("Unknown depthTexture format")}function bn(z){let C=n.get(z),fe=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let Le=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Le){let He=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Le.removeEventListener("dispose",He)};Le.addEventListener("dispose",He),C.__depthDisposeCallback=He}C.__boundDepthTexture=Le}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(fe)throw new Error("target.depthTexture not supported in Cube render targets");Ut(C.__webglFramebuffer,z)}else if(fe){C.__webglDepthbuffer=[];for(let Le=0;Le<6;Le++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Le]),C.__webglDepthbuffer[Le]===void 0)C.__webglDepthbuffer[Le]=i.createRenderbuffer(),Ye(C.__webglDepthbuffer[Le],z,!1);else{let He=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=C.__webglDepthbuffer[Le];i.bindRenderbuffer(i.RENDERBUFFER,ke),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,ke)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ye(C.__webglDepthbuffer,z,!1);else{let Le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,He),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,He)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(z,C,fe){let Le=n.get(z);C!==void 0&&Gt(Le.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&bn(z)}function Wn(z){let C=z.texture,fe=n.get(z),Le=n.get(C);z.addEventListener("dispose",Q);let He=z.textures,ke=z.isWebGLCubeRenderTarget===!0,Qt=He.length>1;if(Qt||(Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture()),Le.__version=C.version,a.memory.textures++),ke){fe.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(C.mipmaps&&C.mipmaps.length>0){fe.__webglFramebuffer[wt]=[];for(let At=0;At<C.mipmaps.length;At++)fe.__webglFramebuffer[wt][At]=i.createFramebuffer()}else fe.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){fe.__webglFramebuffer=[];for(let wt=0;wt<C.mipmaps.length;wt++)fe.__webglFramebuffer[wt]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if(Qt)for(let wt=0,At=He.length;wt<At;wt++){let Hn=n.get(He[wt]);Hn.__webglTexture===void 0&&(Hn.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&zt(z)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let wt=0;wt<He.length;wt++){let At=He[wt];fe.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[wt]);let Hn=r.convert(At.format,At.colorSpace),it=r.convert(At.type),he=U(At.internalFormat,Hn,it,At.colorSpace,z.isXRRenderTarget===!0),Zt=at(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,he,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,fe.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(fe.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ke){t.bindTexture(i.TEXTURE_CUBE_MAP,Le.__webglTexture),$t(i.TEXTURE_CUBE_MAP,C);for(let wt=0;wt<6;wt++)if(C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)Gt(fe.__webglFramebuffer[wt][At],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At);else Gt(fe.__webglFramebuffer[wt],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);S(C)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Qt){for(let wt=0,At=He.length;wt<At;wt++){let Hn=He[wt],it=n.get(Hn);t.bindTexture(i.TEXTURE_2D,it.__webglTexture),$t(i.TEXTURE_2D,Hn),Gt(fe.__webglFramebuffer,z,Hn,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),S(Hn)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let wt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(wt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(wt,Le.__webglTexture),$t(wt,C),C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)Gt(fe.__webglFramebuffer[At],z,C,i.COLOR_ATTACHMENT0,wt,At);else Gt(fe.__webglFramebuffer,z,C,i.COLOR_ATTACHMENT0,wt,0);S(C)&&y(wt),t.unbindTexture()}z.depthBuffer&&bn(z)}function we(z){let C=z.textures;for(let fe=0,Le=C.length;fe<Le;fe++){let He=C[fe];if(S(He)){let ke=V(z),Qt=n.get(He).__webglTexture;t.bindTexture(ke,Qt),y(ke),t.unbindTexture()}}}let lt=[],O=[];function Jt(z){if(z.samples>0){if(zt(z)===!1){let C=z.textures,fe=z.width,Le=z.height,He=i.COLOR_BUFFER_BIT,ke=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qt=n.get(z),wt=C.length>1;if(wt)for(let At=0;At<C.length;At++)t.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let At=0;At<C.length;At++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(He|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(He|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[At]);let Hn=n.get(C[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Hn,0)}i.blitFramebuffer(0,0,fe,Le,0,0,fe,Le,He,i.NEAREST),c===!0&&(lt.length=0,O.length=0,lt.push(i.COLOR_ATTACHMENT0+At),z.depthBuffer&&z.resolveDepthBuffer===!1&&(lt.push(ke),O.push(ke),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let At=0;At<C.length;At++){t.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[At]);let Hn=n.get(C[At]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Hn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let C=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function at(z){return Math.min(s.maxSamples,z.samples)}function zt(z){let C=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function mt(z){let C=a.render.frame;p.get(z)!==C&&(p.set(z,C),z.update())}function Ht(z,C){let fe=z.colorSpace,Le=z.format,He=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||fe!==_l&&fe!==lo&&(oi.getTransfer(fe)===yi?(Le!==gr||He!==wa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",fe)),C}function yt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=me,this.resetTextureUnits=q,this.setTexture2D=Oe,this.setTexture2DArray=ye,this.setTexture3D=tt,this.setTextureCube=ue,this.rebindTextures=Dt,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=zt}function rE(i,e){function t(n,s=lo){let r,a=oi.getTransfer(s);if(n===wa)return i.UNSIGNED_BYTE;if(n===yd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Md)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===im)return i.BYTE;if(n===sm)return i.SHORT;if(n===Fc)return i.UNSIGNED_SHORT;if(n===_d)return i.INT;if(n===Go)return i.UNSIGNED_INT;if(n===kr)return i.FLOAT;if(n===Gs)return i.HALF_FLOAT;if(n===am)return i.ALPHA;if(n===om)return i.RGB;if(n===gr)return i.RGBA;if(n===lm)return i.LUMINANCE;if(n===cm)return i.LUMINANCE_ALPHA;if(n===ml)return i.DEPTH_COMPONENT;if(n===xl)return i.DEPTH_STENCIL;if(n===um)return i.RED;if(n===bd)return i.RED_INTEGER;if(n===hm)return i.RG;if(n===Sd)return i.RG_INTEGER;if(n===Ed)return i.RGBA_INTEGER;if(n===sh||n===rh||n===ah||n===oh)if(a===yi)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ah)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ah)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wd||n===Td||n===Ad||n===Rd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Td)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ad)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cd||n===Pd||n===Id)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cd||n===Pd)return a===yi?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Id)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ld||n===Dd||n===Ud||n===Fd||n===Nd||n===Bd||n===zd||n===kd||n===Od||n===Hd||n===Vd||n===Gd||n===Wd||n===qd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ld)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ud)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Od)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qd)return a===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lh||n===Xd||n===Zd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lh)return a===yi?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fm||n===Yd||n===Kd||n===$d)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$d)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var aE={type:"move"},uh=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let T of e.hand.values()){let S=t.getJointPose(T,n),y=this._getHandJoint(l,T);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}let p=l.joints["index-finger-tip"],g=l.joints["thumb-tip"],_=p.position.distanceTo(g.position),v=.02,x=.005;l.inputState.pinching&&_>v+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&_<=v-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(aE)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lE=`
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

}`,Um=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new gs,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:oE,fragmentShader:lE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pn(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fm=class extends no{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,p=null,g=null,_=null,v=null,x=null,T=new Um,S=t.getContextAttributes(),y=null,V=null,U=[],I=[],j=new Je,G=null,Q=new Us;Q.viewport=new jn;let ee=new Us;ee.viewport=new jn;let B=[Q,ee],P=new ed,Z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ze){let et=U[ze];return et===void 0&&(et=new uh,U[ze]=et),et.getTargetRaySpace()},this.getControllerGrip=function(ze){let et=U[ze];return et===void 0&&(et=new uh,U[ze]=et),et.getGripSpace()},this.getHand=function(ze){let et=U[ze];return et===void 0&&(et=new uh,U[ze]=et),et.getHandSpace()};function me(ze){let et=I.indexOf(ze.inputSource);if(et===-1)return;let Gt=U[et];Gt!==void 0&&(Gt.update(ze.inputSource,ze.frame,l||a),Gt.dispatchEvent({type:ze.type,data:ze.inputSource}))}function pe(){s.removeEventListener("select",me),s.removeEventListener("selectstart",me),s.removeEventListener("selectend",me),s.removeEventListener("squeeze",me),s.removeEventListener("squeezestart",me),s.removeEventListener("squeezeend",me),s.removeEventListener("end",pe),s.removeEventListener("inputsourceschange",Oe);for(let ze=0;ze<U.length;ze++){let et=I[ze];et!==null&&(I[ze]=null,U[ze].disconnect(et))}Z=null,q=null,T.reset(),e.setRenderTarget(y),v=null,_=null,g=null,s=null,V=null,On.stop(),n.isPresenting=!1,e.setPixelRatio(G),e.setSize(j.width,j.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ze){r=ze,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ze){o=ze,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ze){l=ze},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return g},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ze){if(s=ze,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",me),s.addEventListener("selectstart",me),s.addEventListener("selectend",me),s.addEventListener("squeeze",me),s.addEventListener("squeezestart",me),s.addEventListener("squeezeend",me),s.addEventListener("end",pe),s.addEventListener("inputsourceschange",Oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(j),s.renderState.layers===void 0){let et={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,et),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),V=new as(v.framebufferWidth,v.framebufferHeight,{format:gr,type:wa,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let et=null,Gt=null,Ye=null;S.depth&&(Ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,et=S.stencil?xl:ml,Gt=S.stencil?Cl:Go);let Ut={colorFormat:t.RGBA8,depthFormat:Ye,scaleFactor:r};g=new XRWebGLBinding(s,t),_=g.createProjectionLayer(Ut),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),V=new as(_.textureWidth,_.textureHeight,{format:gr,type:wa,depthTexture:new Bu(_.textureWidth,_.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}V.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),On.setContext(s),On.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function Oe(ze){for(let et=0;et<ze.removed.length;et++){let Gt=ze.removed[et],Ye=I.indexOf(Gt);Ye>=0&&(I[Ye]=null,U[Ye].disconnect(Gt))}for(let et=0;et<ze.added.length;et++){let Gt=ze.added[et],Ye=I.indexOf(Gt);if(Ye===-1){for(let bn=0;bn<U.length;bn++)if(bn>=I.length){I.push(Gt),Ye=bn;break}else if(I[bn]===null){I[bn]=Gt,Ye=bn;break}if(Ye===-1)break}let Ut=U[Ye];Ut&&Ut.connect(Gt)}}let ye=new X,tt=new X;function ue(ze,et,Gt){ye.setFromMatrixPosition(et.matrixWorld),tt.setFromMatrixPosition(Gt.matrixWorld);let Ye=ye.distanceTo(tt),Ut=et.projectionMatrix.elements,bn=Gt.projectionMatrix.elements,Dt=Ut[14]/(Ut[10]-1),Wn=Ut[14]/(Ut[10]+1),we=(Ut[9]+1)/Ut[5],lt=(Ut[9]-1)/Ut[5],O=(Ut[8]-1)/Ut[0],Jt=(bn[8]+1)/bn[0],at=Dt*O,zt=Dt*Jt,mt=Ye/(-O+Jt),Ht=mt*-O;if(et.matrixWorld.decompose(ze.position,ze.quaternion,ze.scale),ze.translateX(Ht),ze.translateZ(mt),ze.matrixWorld.compose(ze.position,ze.quaternion,ze.scale),ze.matrixWorldInverse.copy(ze.matrixWorld).invert(),Ut[10]===-1)ze.projectionMatrix.copy(et.projectionMatrix),ze.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let yt=Dt+mt,z=Wn+mt,C=at-Ht,fe=zt+(Ye-Ht),Le=we*Wn/z*yt,He=lt*Wn/z*yt;ze.projectionMatrix.makePerspective(C,fe,Le,He,yt,z),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert()}}function Mt(ze,et){et===null?ze.matrixWorld.copy(ze.matrix):ze.matrixWorld.multiplyMatrices(et.matrixWorld,ze.matrix),ze.matrixWorldInverse.copy(ze.matrixWorld).invert()}this.updateCamera=function(ze){if(s===null)return;let et=ze.near,Gt=ze.far;T.texture!==null&&(T.depthNear>0&&(et=T.depthNear),T.depthFar>0&&(Gt=T.depthFar)),P.near=ee.near=Q.near=et,P.far=ee.far=Q.far=Gt,(Z!==P.near||q!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),Z=P.near,q=P.far),Q.layers.mask=ze.layers.mask|2,ee.layers.mask=ze.layers.mask|4,P.layers.mask=Q.layers.mask|ee.layers.mask;let Ye=ze.parent,Ut=P.cameras;Mt(P,Ye);for(let bn=0;bn<Ut.length;bn++)Mt(Ut[bn],Ye);Ut.length===2?ue(P,Q,ee):P.projectionMatrix.copy(Q.projectionMatrix),ht(ze,P,Ye)};function ht(ze,et,Gt){Gt===null?ze.matrix.copy(et.matrixWorld):(ze.matrix.copy(Gt.matrixWorld),ze.matrix.invert(),ze.matrix.multiply(et.matrixWorld)),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.updateMatrixWorld(!0),ze.projectionMatrix.copy(et.projectionMatrix),ze.projectionMatrixInverse.copy(et.projectionMatrixInverse),ze.isPerspectiveCamera&&(ze.fov=Af*2*Math.atan(1/ze.projectionMatrix.elements[5]),ze.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(_===null&&v===null))return c},this.setFoveation=function(ze){c=ze,_!==null&&(_.fixedFoveation=ze),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=ze)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(P)};let Et=null;function $t(ze,et){if(p=et.getViewerPose(l||a),x=et,p!==null){let Gt=p.views;v!==null&&(e.setRenderTargetFramebuffer(V,v.framebuffer),e.setRenderTarget(V));let Ye=!1;Gt.length!==P.cameras.length&&(P.cameras.length=0,Ye=!0);for(let bn=0;bn<Gt.length;bn++){let Dt=Gt[bn],Wn=null;if(v!==null)Wn=v.getViewport(Dt);else{let lt=g.getViewSubImage(_,Dt);Wn=lt.viewport,bn===0&&(e.setRenderTargetTextures(V,lt.colorTexture,_.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(V))}let we=B[bn];we===void 0&&(we=new Us,we.layers.enable(bn),we.viewport=new jn,B[bn]=we),we.matrix.fromArray(Dt.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Dt.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Wn.x,Wn.y,Wn.width,Wn.height),bn===0&&(P.matrix.copy(we.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ye===!0&&P.cameras.push(we)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let bn=g.getDepthInformation(Gt[0]);bn&&bn.isValid&&bn.texture&&T.init(e,bn,s.renderState)}}for(let Gt=0;Gt<U.length;Gt++){let Ye=I[Gt],Ut=U[Gt];Ye!==null&&Ut!==void 0&&Ut.update(Ye,et,l||a)}Et&&Et(ze,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),x=null}let On=new $v;On.setAnimationLoop($t),this.setAnimationLoop=function(ze){Et=ze},this.dispose=function(){}}},Dl=new sr,cE=new li;function uE(i,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function n(S,y){y.color.getRGB(S.fogColor.value,vm(i)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function s(S,y,V,U,I){y.isMeshBasicMaterial||y.isMeshLambertMaterial?r(S,y):y.isMeshToonMaterial?(r(S,y),g(S,y)):y.isMeshPhongMaterial?(r(S,y),p(S,y)):y.isMeshStandardMaterial?(r(S,y),_(S,y),y.isMeshPhysicalMaterial&&v(S,y,I)):y.isMeshMatcapMaterial?(r(S,y),x(S,y)):y.isMeshDepthMaterial?r(S,y):y.isMeshDistanceMaterial?(r(S,y),T(S,y)):y.isMeshNormalMaterial?r(S,y):y.isLineBasicMaterial?(a(S,y),y.isLineDashedMaterial&&o(S,y)):y.isPointsMaterial?c(S,y,V,U):y.isSpriteMaterial?l(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ls&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ls&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);let V=e.get(y),U=V.envMap,I=V.envMapRotation;U&&(S.envMap.value=U,Dl.copy(I),Dl.x*=-1,Dl.y*=-1,Dl.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Dl.y*=-1,Dl.z*=-1),S.envMapRotation.value.setFromMatrix4(cE.makeRotationFromEuler(Dl)),S.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function a(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function o(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function c(S,y,V,U){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*V,S.scale.value=U*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function l(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function p(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function g(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function _(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function v(S,y,V){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ls&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=V.texture,S.transmissionSamplerSize.value.set(V.width,V.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function x(S,y){y.matcap&&(S.matcap.value=y.matcap)}function T(S,y){let V=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(V.matrixWorld),S.nearDistance.value=V.shadow.camera.near,S.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hE(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(V,U){let I=U.program;n.uniformBlockBinding(V,I)}function l(V,U){let I=s[V.id];I===void 0&&(x(V),I=p(V),s[V.id]=I,V.addEventListener("dispose",S));let j=U.program;n.updateUBOMapping(V,j);let G=e.render.frame;r[V.id]!==G&&(_(V),r[V.id]=G)}function p(V){let U=g();V.__bindingPointIndex=U;let I=i.createBuffer(),j=V.__size,G=V.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,j,G),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,I),I}function g(){for(let V=0;V<o;V++)if(a.indexOf(V)===-1)return a.push(V),V;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(V){let U=s[V.id],I=V.uniforms,j=V.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let G=0,Q=I.length;G<Q;G++){let ee=Array.isArray(I[G])?I[G]:[I[G]];for(let B=0,P=ee.length;B<P;B++){let Z=ee[B];if(v(Z,G,B,j)===!0){let q=Z.__offset,me=Array.isArray(Z.value)?Z.value:[Z.value],pe=0;for(let Oe=0;Oe<me.length;Oe++){let ye=me[Oe],tt=T(ye);typeof ye=="number"||typeof ye=="boolean"?(Z.__data[0]=ye,i.bufferSubData(i.UNIFORM_BUFFER,q+pe,Z.__data)):ye.isMatrix3?(Z.__data[0]=ye.elements[0],Z.__data[1]=ye.elements[1],Z.__data[2]=ye.elements[2],Z.__data[3]=0,Z.__data[4]=ye.elements[3],Z.__data[5]=ye.elements[4],Z.__data[6]=ye.elements[5],Z.__data[7]=0,Z.__data[8]=ye.elements[6],Z.__data[9]=ye.elements[7],Z.__data[10]=ye.elements[8],Z.__data[11]=0):(ye.toArray(Z.__data,pe),pe+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,Z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(V,U,I,j){let G=V.value,Q=U+"_"+I;if(j[Q]===void 0)return typeof G=="number"||typeof G=="boolean"?j[Q]=G:j[Q]=G.clone(),!0;{let ee=j[Q];if(typeof G=="number"||typeof G=="boolean"){if(ee!==G)return j[Q]=G,!0}else if(ee.equals(G)===!1)return ee.copy(G),!0}return!1}function x(V){let U=V.uniforms,I=0,j=16;for(let Q=0,ee=U.length;Q<ee;Q++){let B=Array.isArray(U[Q])?U[Q]:[U[Q]];for(let P=0,Z=B.length;P<Z;P++){let q=B[P],me=Array.isArray(q.value)?q.value:[q.value];for(let pe=0,Oe=me.length;pe<Oe;pe++){let ye=me[pe],tt=T(ye),ue=I%j,Mt=ue%tt.boundary,ht=ue+Mt;I+=Mt,ht!==0&&j-ht<tt.storage&&(I+=j-ht),q.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=I,I+=tt.storage}}}let G=I%j;return G>0&&(I+=j-G),V.__size=I,V.__cache={},this}function T(V){let U={boundary:0,storage:0};return typeof V=="number"||typeof V=="boolean"?(U.boundary=4,U.storage=4):V.isVector2?(U.boundary=8,U.storage=8):V.isVector3||V.isColor?(U.boundary=16,U.storage=12):V.isVector4?(U.boundary=16,U.storage=16):V.isMatrix3?(U.boundary=48,U.storage=48):V.isMatrix4?(U.boundary=64,U.storage=64):V.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",V),U}function S(V){let U=V.target;U.removeEventListener("dispose",S);let I=a.indexOf(U.__bindingPointIndex);a.splice(I,1),i.deleteBuffer(s[U.id]),delete s[U.id],delete r[U.id]}function y(){for(let V in s)i.deleteBuffer(s[V]);a=[],s={},r={}}return{bind:c,update:l,dispose:y}}var tp=class{constructor(e={}){let{canvas:t=vv(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let x=new Uint32Array(4),T=new Int32Array(4),S=null,y=null,V=[],U=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oi,this.toneMapping=oo,this.toneMappingExposure=1;let I=this,j=!1,G=0,Q=0,ee=null,B=-1,P=null,Z=new jn,q=new jn,me=null,pe=new on(0),Oe=0,ye=t.width,tt=t.height,ue=1,Mt=null,ht=null,Et=new jn(0,0,ye,tt),$t=new jn(0,0,ye,tt),On=!1,ze=new Ac,et=!1,Gt=!1,Ye=new li,Ut=new li,bn=new X,Dt=new jn,Wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function lt(){return ee===null?ue:1}let O=n;function Jt(D,se){return t.getContext(D,se)}try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",vt,!1),O===null){let se="webgl2";if(O=Jt(se,D),O===null)throw Jt(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let at,zt,mt,Ht,yt,z,C,fe,Le,He,ke,Qt,wt,At,Hn,it,he,Zt,cn,Te,un,gn,si,oe;function gt(){at=new Rb(O),at.init(),gn=new rE(O,at),zt=new bb(O,at,e,gn),mt=new iE(O,at),zt.reverseDepthBuffer&&_&&mt.buffers.depth.setReversed(!0),Ht=new Ib(O),yt=new WS,z=new sE(O,at,mt,yt,zt,gn,Ht),C=new Eb(I),fe=new Ab(I),Le=new zy(O),si=new yb(O,Le),He=new Cb(O,Le,Ht,si),ke=new Db(O,He,Le,Ht),cn=new Lb(O,zt,z),it=new Sb(yt),Qt=new GS(I,C,fe,at,zt,si,it),wt=new uE(I,yt),At=new XS,Hn=new QS(at),Zt=new _b(I,C,fe,mt,ke,v,c),he=new tE(I,ke,zt),oe=new hE(O,Ht,zt,mt),Te=new Mb(O,at,Ht),un=new Pb(O,at,Ht),Ht.programs=Qt.programs,I.capabilities=zt,I.extensions=at,I.properties=yt,I.renderLists=At,I.shadowMap=he,I.state=mt,I.info=Ht}gt();let Ce=new Fm(I,O);this.xr=Ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=at.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=at.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(D){D!==void 0&&(ue=D,this.setSize(ye,tt,!1))},this.getSize=function(D){return D.set(ye,tt)},this.setSize=function(D,se,_e=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ye=D,tt=se,t.width=Math.floor(D*ue),t.height=Math.floor(se*ue),_e===!0&&(t.style.width=D+"px",t.style.height=se+"px"),this.setViewport(0,0,D,se)},this.getDrawingBufferSize=function(D){return D.set(ye*ue,tt*ue).floor()},this.setDrawingBufferSize=function(D,se,_e){ye=D,tt=se,ue=_e,t.width=Math.floor(D*_e),t.height=Math.floor(se*_e),this.setViewport(0,0,D,se)},this.getCurrentViewport=function(D){return D.copy(Z)},this.getViewport=function(D){return D.copy(Et)},this.setViewport=function(D,se,_e,ge){D.isVector4?Et.set(D.x,D.y,D.z,D.w):Et.set(D,se,_e,ge),mt.viewport(Z.copy(Et).multiplyScalar(ue).round())},this.getScissor=function(D){return D.copy($t)},this.setScissor=function(D,se,_e,ge){D.isVector4?$t.set(D.x,D.y,D.z,D.w):$t.set(D,se,_e,ge),mt.scissor(q.copy($t).multiplyScalar(ue).round())},this.getScissorTest=function(){return On},this.setScissorTest=function(D){mt.setScissorTest(On=D)},this.setOpaqueSort=function(D){Mt=D},this.setTransparentSort=function(D){ht=D},this.getClearColor=function(D){return D.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(D=!0,se=!0,_e=!0){let ge=0;if(D){let ce=!1;if(ee!==null){let Qe=ee.texture.format;ce=Qe===Ed||Qe===Sd||Qe===bd}if(ce){let Qe=ee.texture.type,Tt=Qe===wa||Qe===Go||Qe===Fc||Qe===Cl||Qe===yd||Qe===Md,ct=Zt.getClearColor(),qe=Zt.getClearAlpha(),De=ct.r,jt=ct.g,xt=ct.b;Tt?(x[0]=De,x[1]=jt,x[2]=xt,x[3]=qe,O.clearBufferuiv(O.COLOR,0,x)):(T[0]=De,T[1]=jt,T[2]=xt,T[3]=qe,O.clearBufferiv(O.COLOR,0,T))}else ge|=O.COLOR_BUFFER_BIT}se&&(ge|=O.DEPTH_BUFFER_BIT),_e&&(ge|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",vt,!1),Zt.dispose(),At.dispose(),Hn.dispose(),yt.dispose(),C.dispose(),fe.dispose(),ke.dispose(),si.dispose(),oe.dispose(),Qt.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",qo),Ce.removeEventListener("sessionend",Xo),Xs.stop()};function Ge(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;let D=Ht.autoReset,se=he.enabled,_e=he.autoUpdate,ge=he.needsUpdate,ce=he.type;gt(),Ht.autoReset=D,he.enabled=se,he.autoUpdate=_e,he.needsUpdate=ge,he.type=ce}function vt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Vt(D){let se=D.target;se.removeEventListener("dispose",Vt),di(se)}function di(D){pi(D),yt.remove(D)}function pi(D){let se=yt.get(D).programs;se!==void 0&&(se.forEach(function(_e){Qt.releaseProgram(_e)}),D.isShaderMaterial&&Qt.releaseShaderCache(D))}this.renderBufferDirect=function(D,se,_e,ge,ce,Qe){se===null&&(se=Wn);let Tt=ce.isMesh&&ce.matrixWorld.determinant()<0,ct=Zo(D,se,_e,ge,ce);mt.setMaterial(ge,Tt);let qe=_e.index,De=1;if(ge.wireframe===!0){if(qe=He.getWireframeAttribute(_e),qe===void 0)return;De=2}let jt=_e.drawRange,xt=_e.attributes.position,_n=jt.start*De,Bn=(jt.start+jt.count)*De;Qe!==null&&(_n=Math.max(_n,Qe.start*De),Bn=Math.min(Bn,(Qe.start+Qe.count)*De)),qe!==null?(_n=Math.max(_n,0),Bn=Math.min(Bn,qe.count)):xt!=null&&(_n=Math.max(_n,0),Bn=Math.min(Bn,xt.count));let ci=Bn-_n;if(ci<0||ci===1/0)return;si.setup(ce,ge,ct,_e,qe);let Kn,$n=Te;if(qe!==null&&(Kn=Le.get(qe),$n=un,$n.setIndex(Kn)),ce.isMesh)ge.wireframe===!0?(mt.setLineWidth(ge.wireframeLinewidth*lt()),$n.setMode(O.LINES)):$n.setMode(O.TRIANGLES);else if(ce.isLine){let en=ge.linewidth;en===void 0&&(en=1),mt.setLineWidth(en*lt()),ce.isLineSegments?$n.setMode(O.LINES):ce.isLineLoop?$n.setMode(O.LINE_LOOP):$n.setMode(O.LINE_STRIP)}else ce.isPoints?$n.setMode(O.POINTS):ce.isSprite&&$n.setMode(O.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)$n.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))$n.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let en=ce._multiDrawStarts,xi=ce._multiDrawCounts,ri=ce._multiDrawCount,cs=qe?Le.get(qe).bytesPerElement:1,xr=yt.get(ge).currentProgram.getUniforms();for(let Vi=0;Vi<ri;Vi++)xr.setValue(O,"_gl_DrawID",Vi),$n.render(en[Vi]/cs,xi[Vi])}else if(ce.isInstancedMesh)$n.renderInstances(_n,ci,ce.count);else if(_e.isInstancedBufferGeometry){let en=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,xi=Math.min(_e.instanceCount,en);$n.renderInstances(_n,ci,xi)}else $n.render(_n,ci)};function Nn(D,se,_e){D.transparent===!0&&D.side===Qi&&D.forceSinglePass===!1?(D.side=ls,D.needsUpdate=!0,vr(D,se,_e),D.side=ia,D.needsUpdate=!0,vr(D,se,_e),D.side=Qi):vr(D,se,_e)}this.compile=function(D,se,_e=null){_e===null&&(_e=D),y=Hn.get(_e),y.init(se),U.push(y),_e.traverseVisible(function(ce){ce.isLight&&ce.layers.test(se.layers)&&(y.pushLight(ce),ce.castShadow&&y.pushShadow(ce))}),D!==_e&&D.traverseVisible(function(ce){ce.isLight&&ce.layers.test(se.layers)&&(y.pushLight(ce),ce.castShadow&&y.pushShadow(ce))}),y.setupLights();let ge=new Set;return D.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Qe=ce.material;if(Qe)if(Array.isArray(Qe))for(let Tt=0;Tt<Qe.length;Tt++){let ct=Qe[Tt];Nn(ct,_e,ce),ge.add(ct)}else Nn(Qe,_e,ce),ge.add(Qe)}),U.pop(),y=null,ge},this.compileAsync=function(D,se,_e=null){let ge=this.compile(D,se,_e);return new Promise(ce=>{function Qe(){if(ge.forEach(function(Tt){yt.get(Tt).currentProgram.isReady()&&ge.delete(Tt)}),ge.size===0){ce(D);return}setTimeout(Qe,10)}at.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let Si=null;function ns(D){Si&&Si(D)}function qo(){Xs.stop()}function Xo(){Xs.start()}let Xs=new $v;Xs.setAnimationLoop(ns),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(D){Si=D,Ce.setAnimationLoop(D),D===null?Xs.stop():Xs.start()},Ce.addEventListener("sessionstart",qo),Ce.addEventListener("sessionend",Xo),this.render=function(D,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(se),se=Ce.getCamera()),D.isScene===!0&&D.onBeforeRender(I,D,se,ee),y=Hn.get(D,U.length),y.init(se),U.push(y),Ut.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),ze.setFromProjectionMatrix(Ut),Gt=this.localClippingEnabled,et=it.init(this.clippingPlanes,Gt),S=At.get(D,V.length),S.init(),V.push(S),Ce.enabled===!0&&Ce.isPresenting===!0){let Qe=I.xr.getDepthSensingMesh();Qe!==null&&Zs(Qe,se,-1/0,I.sortObjects)}Zs(D,se,0,I.sortObjects),S.finish(),I.sortObjects===!0&&S.sort(Mt,ht),we=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,we&&Zt.addToRenderList(S,D),this.info.render.frame++,et===!0&&it.beginShadows();let _e=y.state.shadowsArray;he.render(_e,D,se),et===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=S.opaque,ce=S.transmissive;if(y.setupLights(),se.isArrayCamera){let Qe=se.cameras;if(ce.length>0)for(let Tt=0,ct=Qe.length;Tt<ct;Tt++){let qe=Qe[Tt];Ra(ge,ce,D,qe)}we&&Zt.render(D);for(let Tt=0,ct=Qe.length;Tt<ct;Tt++){let qe=Qe[Tt];Aa(S,D,qe,qe.viewport)}}else ce.length>0&&Ra(ge,ce,D,se),we&&Zt.render(D),Aa(S,D,se);ee!==null&&(z.updateMultisampleRenderTarget(ee),z.updateRenderTargetMipmap(ee)),D.isScene===!0&&D.onAfterRender(I,D,se),si.resetDefaultState(),B=-1,P=null,U.pop(),U.length>0?(y=U[U.length-1],et===!0&&it.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,V.pop(),V.length>0?S=V[V.length-1]:S=null};function Zs(D,se,_e,ge){if(D.visible===!1)return;if(D.layers.test(se.layers)){if(D.isGroup)_e=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(se);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ze.intersectsSprite(D)){ge&&Dt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ut);let Tt=ke.update(D),ct=D.material;ct.visible&&S.push(D,Tt,ct,_e,Dt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ze.intersectsObject(D))){let Tt=ke.update(D),ct=D.material;if(ge&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Dt.copy(D.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Dt.copy(Tt.boundingSphere.center)),Dt.applyMatrix4(D.matrixWorld).applyMatrix4(Ut)),Array.isArray(ct)){let qe=Tt.groups;for(let De=0,jt=qe.length;De<jt;De++){let xt=qe[De],_n=ct[xt.materialIndex];_n&&_n.visible&&S.push(D,Tt,_n,_e,Dt.z,xt)}}else ct.visible&&S.push(D,Tt,ct,_e,Dt.z,null)}}let Qe=D.children;for(let Tt=0,ct=Qe.length;Tt<ct;Tt++)Zs(Qe[Tt],se,_e,ge)}function Aa(D,se,_e,ge){let ce=D.opaque,Qe=D.transmissive,Tt=D.transparent;y.setupLightsView(_e),et===!0&&it.setGlobalState(I.clippingPlanes,_e),ge&&mt.viewport(Z.copy(ge)),ce.length>0&&ft(ce,se,_e),Qe.length>0&&ft(Qe,se,_e),Tt.length>0&&ft(Tt,se,_e),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ra(D,se,_e,ge){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ge.id]===void 0&&(y.state.transmissionRenderTarget[ge.id]=new as(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Gs:wa,minFilter:Vo,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oi.workingColorSpace}));let Qe=y.state.transmissionRenderTarget[ge.id],Tt=ge.viewport||Z;Qe.setSize(Tt.z,Tt.w);let ct=I.getRenderTarget();I.setRenderTarget(Qe),I.getClearColor(pe),Oe=I.getClearAlpha(),Oe<1&&I.setClearColor(16777215,.5),I.clear(),we&&Zt.render(_e);let qe=I.toneMapping;I.toneMapping=oo;let De=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),y.setupLightsView(ge),et===!0&&it.setGlobalState(I.clippingPlanes,ge),ft(D,_e,ge),z.updateMultisampleRenderTarget(Qe),z.updateRenderTargetMipmap(Qe),at.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let xt=0,_n=se.length;xt<_n;xt++){let Bn=se[xt],ci=Bn.object,Kn=Bn.geometry,$n=Bn.material,en=Bn.group;if($n.side===Qi&&ci.layers.test(ge.layers)){let xi=$n.side;$n.side=ls,$n.needsUpdate=!0,Vr(ci,_e,ge,Kn,$n,en),$n.side=xi,$n.needsUpdate=!0,jt=!0}}jt===!0&&(z.updateMultisampleRenderTarget(Qe),z.updateRenderTargetMipmap(Qe))}I.setRenderTarget(ct),I.setClearColor(pe,Oe),De!==void 0&&(ge.viewport=De),I.toneMapping=qe}function ft(D,se,_e){let ge=se.isScene===!0?se.overrideMaterial:null;for(let ce=0,Qe=D.length;ce<Qe;ce++){let Tt=D[ce],ct=Tt.object,qe=Tt.geometry,De=ge===null?Tt.material:ge,jt=Tt.group;ct.layers.test(_e.layers)&&Vr(ct,se,_e,qe,De,jt)}}function Vr(D,se,_e,ge,ce,Qe){D.onBeforeRender(I,se,_e,ge,ce,Qe),D.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ce.onBeforeRender(I,se,_e,ge,D,Qe),ce.transparent===!0&&ce.side===Qi&&ce.forceSinglePass===!1?(ce.side=ls,ce.needsUpdate=!0,I.renderBufferDirect(_e,se,ge,ce,D,Qe),ce.side=ia,ce.needsUpdate=!0,I.renderBufferDirect(_e,se,ge,ce,D,Qe),ce.side=Qi):I.renderBufferDirect(_e,se,ge,ce,D,Qe),D.onAfterRender(I,se,_e,ge,ce,Qe)}function vr(D,se,_e){se.isScene!==!0&&(se=Wn);let ge=yt.get(D),ce=y.state.lights,Qe=y.state.shadowsArray,Tt=ce.state.version,ct=Qt.getParameters(D,ce.state,Qe,se,_e),qe=Qt.getProgramCacheKey(ct),De=ge.programs;ge.environment=D.isMeshStandardMaterial?se.environment:null,ge.fog=se.fog,ge.envMap=(D.isMeshStandardMaterial?fe:C).get(D.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&D.envMap===null?se.environmentRotation:D.envMapRotation,De===void 0&&(D.addEventListener("dispose",Vt),De=new Map,ge.programs=De);let jt=De.get(qe);if(jt!==void 0){if(ge.currentProgram===jt&&ge.lightsStateVersion===Tt)return Gr(D,ct),jt}else ct.uniforms=Qt.getUniforms(D),D.onBeforeCompile(ct,I),jt=Qt.acquireProgram(ct,qe),De.set(qe,jt),ge.uniforms=ct.uniforms;let xt=ge.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(xt.clippingPlanes=it.uniform),Gr(D,ct),ge.needsLights=Yo(D),ge.lightsStateVersion=Tt,ge.needsLights&&(xt.ambientLightColor.value=ce.state.ambient,xt.lightProbe.value=ce.state.probe,xt.directionalLights.value=ce.state.directional,xt.directionalLightShadows.value=ce.state.directionalShadow,xt.spotLights.value=ce.state.spot,xt.spotLightShadows.value=ce.state.spotShadow,xt.rectAreaLights.value=ce.state.rectArea,xt.ltc_1.value=ce.state.rectAreaLTC1,xt.ltc_2.value=ce.state.rectAreaLTC2,xt.pointLights.value=ce.state.point,xt.pointLightShadows.value=ce.state.pointShadow,xt.hemisphereLights.value=ce.state.hemi,xt.directionalShadowMap.value=ce.state.directionalShadowMap,xt.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,xt.spotShadowMap.value=ce.state.spotShadowMap,xt.spotLightMatrix.value=ce.state.spotLightMatrix,xt.spotLightMap.value=ce.state.spotLightMap,xt.pointShadowMap.value=ce.state.pointShadowMap,xt.pointShadowMatrix.value=ce.state.pointShadowMatrix),ge.currentProgram=jt,ge.uniformsList=null,jt}function oa(D){if(D.uniformsList===null){let se=D.currentProgram.getUniforms();D.uniformsList=zc.seqWithValue(se.seq,D.uniforms)}return D.uniformsList}function Gr(D,se){let _e=yt.get(D);_e.outputColorSpace=se.outputColorSpace,_e.batching=se.batching,_e.batchingColor=se.batchingColor,_e.instancing=se.instancing,_e.instancingColor=se.instancingColor,_e.instancingMorph=se.instancingMorph,_e.skinning=se.skinning,_e.morphTargets=se.morphTargets,_e.morphNormals=se.morphNormals,_e.morphColors=se.morphColors,_e.morphTargetsCount=se.morphTargetsCount,_e.numClippingPlanes=se.numClippingPlanes,_e.numIntersection=se.numClipIntersection,_e.vertexAlphas=se.vertexAlphas,_e.vertexTangents=se.vertexTangents,_e.toneMapping=se.toneMapping}function Zo(D,se,_e,ge,ce){se.isScene!==!0&&(se=Wn),z.resetTextureUnits();let Qe=se.fog,Tt=ge.isMeshStandardMaterial?se.environment:null,ct=ee===null?I.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:_l,qe=(ge.isMeshStandardMaterial?fe:C).get(ge.envMap||Tt),De=ge.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,jt=!!_e.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),xt=!!_e.morphAttributes.position,_n=!!_e.morphAttributes.normal,Bn=!!_e.morphAttributes.color,ci=oo;ge.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ci=I.toneMapping);let Kn=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,$n=Kn!==void 0?Kn.length:0,en=yt.get(ge),xi=y.state.lights;if(et===!0&&(Gt===!0||D!==P)){let hi=D===P&&ge.id===B;it.setState(ge,D,hi)}let ri=!1;ge.version===en.__version?(en.needsLights&&en.lightsStateVersion!==xi.state.version||en.outputColorSpace!==ct||ce.isBatchedMesh&&en.batching===!1||!ce.isBatchedMesh&&en.batching===!0||ce.isBatchedMesh&&en.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&en.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&en.instancing===!1||!ce.isInstancedMesh&&en.instancing===!0||ce.isSkinnedMesh&&en.skinning===!1||!ce.isSkinnedMesh&&en.skinning===!0||ce.isInstancedMesh&&en.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&en.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&en.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&en.instancingMorph===!1&&ce.morphTexture!==null||en.envMap!==qe||ge.fog===!0&&en.fog!==Qe||en.numClippingPlanes!==void 0&&(en.numClippingPlanes!==it.numPlanes||en.numIntersection!==it.numIntersection)||en.vertexAlphas!==De||en.vertexTangents!==jt||en.morphTargets!==xt||en.morphNormals!==_n||en.morphColors!==Bn||en.toneMapping!==ci||en.morphTargetsCount!==$n)&&(ri=!0):(ri=!0,en.__version=ge.version);let cs=en.currentProgram;ri===!0&&(cs=vr(ge,se,ce));let xr=!1,Vi=!1,Wr=!1,qn=cs.getUniforms(),Li=en.uniforms;if(mt.useProgram(cs.program)&&(xr=!0,Vi=!0,Wr=!0),ge.id!==B&&(B=ge.id,Vi=!0),xr||P!==D){mt.buffers.depth.getReversed()?(Ye.copy(D.projectionMatrix),_v(Ye),yv(Ye),qn.setValue(O,"projectionMatrix",Ye)):qn.setValue(O,"projectionMatrix",D.projectionMatrix),qn.setValue(O,"viewMatrix",D.matrixWorldInverse);let Xi=qn.map.cameraPosition;Xi!==void 0&&Xi.setValue(O,bn.setFromMatrixPosition(D.matrixWorld)),zt.logarithmicDepthBuffer&&qn.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&qn.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),P!==D&&(P=D,Vi=!0,Wr=!0)}if(ce.isSkinnedMesh){qn.setOptional(O,ce,"bindMatrix"),qn.setOptional(O,ce,"bindMatrixInverse");let hi=ce.skeleton;hi&&(hi.boneTexture===null&&hi.computeBoneTexture(),qn.setValue(O,"boneTexture",hi.boneTexture,z))}ce.isBatchedMesh&&(qn.setOptional(O,ce,"batchingTexture"),qn.setValue(O,"batchingTexture",ce._matricesTexture,z),qn.setOptional(O,ce,"batchingIdTexture"),qn.setValue(O,"batchingIdTexture",ce._indirectTexture,z),qn.setOptional(O,ce,"batchingColorTexture"),ce._colorsTexture!==null&&qn.setValue(O,"batchingColorTexture",ce._colorsTexture,z));let Di=_e.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&cn.update(ce,_e,cs),(Vi||en.receiveShadow!==ce.receiveShadow)&&(en.receiveShadow=ce.receiveShadow,qn.setValue(O,"receiveShadow",ce.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(Li.envMap.value=qe,Li.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&se.environment!==null&&(Li.envMapIntensity.value=se.environmentIntensity),Vi&&(qn.setValue(O,"toneMappingExposure",I.toneMappingExposure),en.needsLights&&Nl(Li,Wr),Qe&&ge.fog===!0&&wt.refreshFogUniforms(Li,Qe),wt.refreshMaterialUniforms(Li,ge,ue,tt,y.state.transmissionRenderTarget[D.id]),zc.upload(O,oa(en),Li,z)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(zc.upload(O,oa(en),Li,z),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&qn.setValue(O,"center",ce.center),qn.setValue(O,"modelViewMatrix",ce.modelViewMatrix),qn.setValue(O,"normalMatrix",ce.normalMatrix),qn.setValue(O,"modelMatrix",ce.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){let hi=ge.uniformsGroups;for(let Xi=0,Fs=hi.length;Xi<Fs;Xi++){let Ys=hi[Xi];oe.update(Ys,cs),oe.bind(Ys,cs)}}return cs}function Nl(D,se){D.ambientLightColor.needsUpdate=se,D.lightProbe.needsUpdate=se,D.directionalLights.needsUpdate=se,D.directionalLightShadows.needsUpdate=se,D.pointLights.needsUpdate=se,D.pointLightShadows.needsUpdate=se,D.spotLights.needsUpdate=se,D.spotLightShadows.needsUpdate=se,D.rectAreaLights.needsUpdate=se,D.hemisphereLights.needsUpdate=se}function Yo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(D,se,_e){yt.get(D.texture).__webglTexture=se,yt.get(D.depthTexture).__webglTexture=_e;let ge=yt.get(D);ge.__hasExternalTextures=!0,ge.__autoAllocateDepthBuffer=_e===void 0,ge.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ge.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,se){let _e=yt.get(D);_e.__webglFramebuffer=se,_e.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(D,se=0,_e=0){ee=D,G=se,Q=_e;let ge=!0,ce=null,Qe=!1,Tt=!1;if(D){let qe=yt.get(D);if(qe.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(O.FRAMEBUFFER,null),ge=!1;else if(qe.__webglFramebuffer===void 0)z.setupRenderTarget(D);else if(qe.__hasExternalTextures)z.rebindTextures(D,yt.get(D.texture).__webglTexture,yt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let xt=D.depthTexture;if(qe.__boundDepthTexture!==xt){if(xt!==null&&yt.has(xt)&&(D.width!==xt.image.width||D.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(D)}}let De=D.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Tt=!0);let jt=yt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(jt[se])?ce=jt[se][_e]:ce=jt[se],Qe=!0):D.samples>0&&z.useMultisampledRTT(D)===!1?ce=yt.get(D).__webglMultisampledFramebuffer:Array.isArray(jt)?ce=jt[_e]:ce=jt,Z.copy(D.viewport),q.copy(D.scissor),me=D.scissorTest}else Z.copy(Et).multiplyScalar(ue).floor(),q.copy($t).multiplyScalar(ue).floor(),me=On;if(mt.bindFramebuffer(O.FRAMEBUFFER,ce)&&ge&&mt.drawBuffers(D,ce),mt.viewport(Z),mt.scissor(q),mt.setScissorTest(me),Qe){let qe=yt.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+se,qe.__webglTexture,_e)}else if(Tt){let qe=yt.get(D.texture),De=se||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.__webglTexture,_e||0,De)}B=-1},this.readRenderTargetPixels=function(D,se,_e,ge,ce,Qe,Tt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Tt!==void 0&&(ct=ct[Tt]),ct){mt.bindFramebuffer(O.FRAMEBUFFER,ct);try{let qe=D.texture,De=qe.format,jt=qe.type;if(!zt.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=D.width-ge&&_e>=0&&_e<=D.height-ce&&O.readPixels(se,_e,ge,ce,gn.convert(De),gn.convert(jt),Qe)}finally{let qe=ee!==null?yt.get(ee).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(D,se,_e,ge,ce,Qe,Tt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Tt!==void 0&&(ct=ct[Tt]),ct){let qe=D.texture,De=qe.format,jt=qe.type;if(!zt.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=D.width-ge&&_e>=0&&_e<=D.height-ce){mt.bindFramebuffer(O.FRAMEBUFFER,ct);let xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.bufferData(O.PIXEL_PACK_BUFFER,Qe.byteLength,O.STREAM_READ),O.readPixels(se,_e,ge,ce,gn.convert(De),gn.convert(jt),0);let _n=ee!==null?yt.get(ee).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,_n);let Bn=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await xv(O,Bn,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Qe),O.deleteBuffer(xt),O.deleteSync(Bn),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,se=null,_e=0){D.isTexture!==!0&&(Pl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,D=arguments[1]);let ge=Math.pow(2,-_e),ce=Math.floor(D.image.width*ge),Qe=Math.floor(D.image.height*ge),Tt=se!==null?se.x:0,ct=se!==null?se.y:0;z.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,_e,0,0,Tt,ct,ce,Qe),mt.unbindTexture()};let Ko=O.createFramebuffer(),Ca=O.createFramebuffer();this.copyTextureToTexture=function(D,se,_e=null,ge=null,ce=0,Qe=null){D.isTexture!==!0&&(Pl("WebGLRenderer: copyTextureToTexture function signature has changed."),ge=arguments[0]||null,D=arguments[1],se=arguments[2],Qe=arguments[3]||0,_e=null),Qe===null&&(ce!==0?(Pl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Qe=ce,ce=0):Qe=0);let Tt,ct,qe,De,jt,xt,_n,Bn,ci,Kn=D.isCompressedTexture?D.mipmaps[Qe]:D.image;if(_e!==null)Tt=_e.max.x-_e.min.x,ct=_e.max.y-_e.min.y,qe=_e.isBox3?_e.max.z-_e.min.z:1,De=_e.min.x,jt=_e.min.y,xt=_e.isBox3?_e.min.z:0;else{let Di=Math.pow(2,-ce);Tt=Math.floor(Kn.width*Di),ct=Math.floor(Kn.height*Di),D.isDataArrayTexture?qe=Kn.depth:D.isData3DTexture?qe=Math.floor(Kn.depth*Di):qe=1,De=0,jt=0,xt=0}ge!==null?(_n=ge.x,Bn=ge.y,ci=ge.z):(_n=0,Bn=0,ci=0);let $n=gn.convert(se.format),en=gn.convert(se.type),xi;se.isData3DTexture?(z.setTexture3D(se,0),xi=O.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(z.setTexture2DArray(se,0),xi=O.TEXTURE_2D_ARRAY):(z.setTexture2D(se,0),xi=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,se.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,se.unpackAlignment);let ri=O.getParameter(O.UNPACK_ROW_LENGTH),cs=O.getParameter(O.UNPACK_IMAGE_HEIGHT),xr=O.getParameter(O.UNPACK_SKIP_PIXELS),Vi=O.getParameter(O.UNPACK_SKIP_ROWS),Wr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Kn.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Kn.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,De),O.pixelStorei(O.UNPACK_SKIP_ROWS,jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,xt);let qn=D.isDataArrayTexture||D.isData3DTexture,Li=se.isDataArrayTexture||se.isData3DTexture;if(D.isDepthTexture){let Di=yt.get(D),hi=yt.get(se),Xi=yt.get(Di.__renderTarget),Fs=yt.get(hi.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,Xi.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Fs.__webglFramebuffer);for(let Ys=0;Ys<qe;Ys++)qn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yt.get(D).__webglTexture,ce,xt+Ys),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yt.get(se).__webglTexture,Qe,ci+Ys)),O.blitFramebuffer(De,jt,Tt,ct,_n,Bn,Tt,ct,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ce!==0||D.isRenderTargetTexture||yt.has(D)){let Di=yt.get(D),hi=yt.get(se);mt.bindFramebuffer(O.READ_FRAMEBUFFER,Ko),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ca);for(let Xi=0;Xi<qe;Xi++)qn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Di.__webglTexture,ce,xt+Xi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Di.__webglTexture,ce),Li?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,hi.__webglTexture,Qe,ci+Xi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,hi.__webglTexture,Qe),ce!==0?O.blitFramebuffer(De,jt,Tt,ct,_n,Bn,Tt,ct,O.COLOR_BUFFER_BIT,O.NEAREST):Li?O.copyTexSubImage3D(xi,Qe,_n,Bn,ci+Xi,De,jt,Tt,ct):O.copyTexSubImage2D(xi,Qe,_n,Bn,De,jt,Tt,ct);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Li?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(xi,Qe,_n,Bn,ci,Tt,ct,qe,$n,en,Kn.data):se.isCompressedArrayTexture?O.compressedTexSubImage3D(xi,Qe,_n,Bn,ci,Tt,ct,qe,$n,Kn.data):O.texSubImage3D(xi,Qe,_n,Bn,ci,Tt,ct,qe,$n,en,Kn):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Qe,_n,Bn,Tt,ct,$n,en,Kn.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Qe,_n,Bn,Kn.width,Kn.height,$n,Kn.data):O.texSubImage2D(O.TEXTURE_2D,Qe,_n,Bn,Tt,ct,$n,en,Kn);O.pixelStorei(O.UNPACK_ROW_LENGTH,ri),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,cs),O.pixelStorei(O.UNPACK_SKIP_PIXELS,xr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Vi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wr),Qe===0&&se.generateMipmaps&&O.generateMipmap(xi),mt.unbindTexture()},this.copyTextureToTexture3D=function(D,se,_e=null,ge=null,ce=0){return D.isTexture!==!0&&(Pl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_e=arguments[0]||null,ge=arguments[1]||null,D=arguments[2],se=arguments[3],ce=arguments[4]||0),Pl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,se,_e,ge,ce)},this.initRenderTarget=function(D){yt.get(D).__webglFramebuffer===void 0&&z.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?z.setTextureCube(D,0):D.isData3DTexture?z.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?z.setTexture2DArray(D,0):z.setTexture2D(D,0),mt.unbindTexture()},this.resetState=function(){G=0,Q=0,ee=null,mt.reset(),si.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=oi._getDrawingBufferColorSpace(e),t.unpackColorSpace=oi._getUnpackColorSpace()}};var ip={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ir=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fE=new wl(-1,1,1,-1,0,1),Bm=class extends ei{constructor(){super(),this.setAttribute("position",new Vn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vn([0,2,0,0,2,0],2))}},dE=new Bm,Wo=class{constructor(e){this._mesh=new Pn(dE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Hc=class extends Ir{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=co.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Wo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var hh=class extends Ir{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sp=class extends Ir{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rp=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Je);this._width=n.width,this._height=n.height,t=new as(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gs}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hc(ip),this.copyPass.material.blending=aa,this.clock=new Tl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hh!==void 0&&(a instanceof hh?n=!0:a instanceof sp&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Je);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ap=class extends Ir{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new on}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var nx={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new on(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Vc=class i extends Ir{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Je(e.x,e.y):new Je(256,256),this.clearColor=new on(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new as(r,a,{type:Gs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){let _=new as(r,a,{type:Gs});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let v=new as(r,a,{type:Gs});v.texture.name="UnrealBloomPass.v"+g,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),r=Math.round(r/2),a=Math.round(a/2)}let o=nx;this.highPassUniforms=co.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new Je(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let p=ip;this.copyUniforms=co.clone(p.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:zr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new on,this.oldClearAlpha=1,this.basic=new pr,this.fsQuad=new Wo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Je(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new In({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Je(.5,.5)},direction:{value:new Je(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Vc.BlurDirectionX=new Je(1,0);Vc.BlurDirectionY=new Je(0,1);var ix={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var op=class extends Ir{constructor(){super();let e=ix;this.uniforms=co.clone(e.uniforms),this.material=new Ku({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Wo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},oi.getTransfer(this._outputColorSpace)===yi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===md?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var qs={name:"D\xFCcker",ort:"Stadtlohn",pfad:"duecker",spektrum:{"0":["#c92a15",.7],"3":["#6ab023",.65]},worte:{funke:"Stadtlohn, 1904",fest:["Zeigen, was ein D\xFCcker <em>aush\xE4lt</em>.","Unser <em>Film</em> geh\xF6rt nach ganz oben.","Die Maschine von <em>allen Seiten</em> zeigen.","Unsere <em>Reichweite</em> zeigen.","<em>Technik</em> einfach erkl\xE4ren.","Schnell sehen, was ans Fahrzeug <em>passt</em>.","120 Jahre, die man <em>sp\xFCrt</em>.","Wissen, wo man uns <em>trifft</em>.","Eine Vorf\xFChrung <em>anfragen</em> k\xF6nnen.","Man soll die <em>Familie</em> dahinter sehen.","Auch im <em>Ausland</em> verstanden werden.","Neue <em>Leute</em> f\xFCrs Werk finden."],versteckt:["Drei Arme <em>gleichzeitig</em> zeigen.","Zeigen, dass wir selbst <em>entwickeln</em>.","<em>Service</em>, der erreichbar ist.","Kommunen sollen uns <em>vertrauen</em>.","Neuheiten <em>zuerst</em> bei uns sehen.","Zeigen, dass wir an <em>Insekten</em> denken.","Ersatzteile <em>schnell</em> finden.","Unser <em>Rot</em> soll leuchten.","Stolz auf <em>Stadtlohn</em>.","H\xE4ndler sollen uns gern <em>zeigen</em>.","Stark wie unsere <em>Maschinen</em>.","Nicht wie jeder <em>Katalog</em>.","Man soll die Maschinen <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Euer Film 2026 l\xE4uft ganz oben.","Euer M\xE4harm in 3D zum Drehen.","Der Arm f\xE4hrt aus: 7,80 m quer durchs Bild.","Punkte am Arm erkl\xE4ren die Technik.","Fahrzeug w\xE4hlen, passenden Arm sehen.","Eure Geschichte als Stra\xDFe: 1904 bis heute.","H\xE4ndler und Vorf\xFChrungen auf einer Karte.","Ein Knopf \xFCberall: Vorf\xFChrung anfragen."],allgemeineDazu:14},konzept:null,station:{weite:7.8,hinweis:"Scrollen: den Arm selbst ausfahren",schild:"F\xFCr D\xFCcker inszeniert",rot:"#c92a15",gruen:"#6ab023",leitText:"eure Maschinen in Bewegung, zum Anfassen"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"]};var fh=new X;function Hr(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;fh.copy(e),fh[n]=0,fh.normalize();let l=.5*a/(a+o),p=1-fh.angleTo(i)/c;return Math.sign(fh[t])===1?p*l:o/(a+o)+l+l*(1-p)}var lp=class extends Sa{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new X,c=new X,l=new X(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,g=this.attributes.normal.array,_=this.attributes.uv.array,v=p.length/6,x=new X,T=.5/s;for(let S=0,y=0;S<p.length;S+=3,y+=2)switch(o.fromArray(p,S),c.copy(o),c.x-=Math.sign(c.x)*T,c.y-=Math.sign(c.y)*T,c.z-=Math.sign(c.z)*T,c.normalize(),p[S+0]=l.x*Math.sign(o.x)+c.x*r,p[S+1]=l.y*Math.sign(o.y)+c.y*r,p[S+2]=l.z*Math.sign(o.z)+c.z*r,g[S+0]=c.x,g[S+1]=c.y,g[S+2]=c.z,Math.floor(S/v)){case 0:x.set(1,0,0),_[y+0]=Hr(x,c,"z","y",r,n),_[y+1]=1-Hr(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),_[y+0]=1-Hr(x,c,"z","y",r,n),_[y+1]=1-Hr(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),_[y+0]=1-Hr(x,c,"x","z",r,e),_[y+1]=Hr(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),_[y+0]=1-Hr(x,c,"x","z",r,e),_[y+1]=1-Hr(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),_[y+0]=1-Hr(x,c,"x","y",r,e),_[y+1]=1-Hr(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),_[y+0]=Hr(x,c,"x","y",r,e),_[y+1]=1-Hr(x,c,"y","x",r,t);break}}};function dh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ei,l=0;for(let p=0;p<i.length;++p){let g=i[p],_=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let v in g.attributes){if(!n.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;r[v]===void 0&&(r[v]=[]),r[v].push(g.attributes[v]),_++}if(_!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let v in g.morphAttributes){if(!s.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[v]===void 0&&(a[v]=[]),a[v].push(g.morphAttributes[v])}if(e){let v;if(t)v=g.index.count;else if(g.attributes.position!==void 0)v=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,v,p),l+=v}}if(t){let p=0,g=[];for(let _=0;_<i.length;++_){let v=i[_].index;for(let x=0;x<v.count;++x)g.push(v.getX(x)+p);p+=i[_].attributes.position.count}c.setIndex(g)}for(let p in r){let g=sx(r[p]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;c.setAttribute(p,g)}for(let p in a){let g=a[p][0].length;if(g===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[p]=[];for(let _=0;_<g;++_){let v=[];for(let T=0;T<a[p].length;++T)v.push(a[p][T][_]);let x=sx(v);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;c.morphAttributes[p].push(x)}}return c}function sx(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let p=i[l];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*t}let a=new e(r),o=new Kt(a,t,n),c=0;for(let l=0;l<i.length;++l){let p=i[l];if(p.isInterleavedBufferAttribute){let g=c/t;for(let _=0,v=p.count;_<v;_++)for(let x=0;x<t;x++){let T=p.getComponent(_,x);o.setComponent(_+g,x,T)}}else a.set(p.array,c);c+=p.count*t}return s!==void 0&&(o.gpuType=s),o}function rx(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,s=[new X,new X,new X],r=new X,a=new X,o=new X,c=new X;function l(T){let S=~~(T.x*n),y=~~(T.y*n),V=~~(T.z*n);return`${S},${y},${V}`}let p=i.index?i.toNonIndexed():i,g=p.attributes.position,_={};for(let T=0,S=g.count/3;T<S;T++){let y=3*T,V=s[0].fromBufferAttribute(g,y+0),U=s[1].fromBufferAttribute(g,y+1),I=s[2].fromBufferAttribute(g,y+2);r.subVectors(I,U),a.subVectors(V,U);let j=new X().crossVectors(r,a).normalize();for(let G=0;G<3;G++){let Q=s[G],ee=l(Q);ee in _||(_[ee]=[]),_[ee].push(j)}}let v=new Float32Array(g.count*3),x=new Kt(v,3,!1);for(let T=0,S=g.count/3;T<S;T++){let y=3*T,V=s[0].fromBufferAttribute(g,y+0),U=s[1].fromBufferAttribute(g,y+1),I=s[2].fromBufferAttribute(g,y+2);r.subVectors(I,U),a.subVectors(V,U),o.crossVectors(r,a).normalize();for(let j=0;j<3;j++){let G=s[j],Q=l(G),ee=_[Q];c.set(0,0,0);for(let B=0,P=ee.length;B<P;B++){let Z=ee[B];o.dot(Z)>t&&c.add(Z)}c.normalize(),x.setXYZ(y+j,c.x,c.y,c.z)}}return p.setAttribute("normal",x),p}var Ms=Math.PI/180,ts=Math.PI,Pt={sx:.55,sy:1.05,sz:1.6,l1:2.2,l2:2.3,l3:1,tele:1.78,kopf:1.2,dy:.26},ph=[[0,104,-100,-52,0],[.3,62,-96,-30,0],[.6,38,-30,-40,0],[.76,24,-11,-48,0],[1,24,-11,-48,1]],zm=[20,-15.2,-50,1],Hm=10.2,fn=i=>i/Hm,wi={an:[fn(.672),fn(1.6)],lampe:[fn(1.184),fn(1.376)],da:[fn(1.216),fn(1.504)],nah:[fn(1.728),fn(2.464)],arm:[fn(2.56),fn(4.16)],senken:[fn(4.19),fn(4.48)],weg:[fn(9.6),fn(9.88)],raus:[fn(9.78),fn(10.15)]},km=[[4.45,0],[4.75,.4],[5.25,4.5],[6.7,10.3],[9.2,18.6],[10.2,19.5]],uo={bei:7.6,ein:2.6,voll:1.05,aus:2.3},Om=[9.92,-15.2,-50,.2],ys={hub:{fuss:[.2,-.82],arm:[.95,-.2],rohr:1.05},knick:{a:1.2,alpha:170.4*Ms,b:.32,beta:199.9*Ms,rohr:.8,y:-.19},kopf:{fuss:[-.34,.14],arm:[.3,.13],rohr:.36}},Gc=8.5,cp={weg:Hm,laenge:71,zone:[Gc,66],breite:5.2,leit:3,licht:[[0,0],[fn(.544),2.6],[fn(.755),7],[fn(1.536),44],[fn(1.984),50],[fn(3),64],[fn(9.4),66],[1,71]],baue(i){let{szene:e,kamera:t,renderer:n,weich:s,klemme:r,v3:a,BAHN_X:o,S_ST:c,LEICHT:l,ADD:p,KUNDE:g,spektrum:_,param:v}=i,x=g.station||{},T=v&&v.get("dkk")?v.get("dkk").split("_").map(Number):null,S=c+20.5,y=o-1.3,V=o-2.6,U=x.weite||7.8,I=new on(x.gruen||"#6ab023"),j=y-(U-Pt.kopf/2),G=-S-Pt.sy-Pt.dy-uo.bei,Q=(1-Om[3])*Pt.tele*Math.cos(zm[1]*Ms)-Pt.l1*(Math.cos(Om[0]*Ms)-Math.cos(zm[0]*Ms)),ee=N=>(1-s(uo.voll,uo.ein,N))*s(-uo.aus,-uo.voll,N),B=(function(){let N=km.length,J=km.map(Be=>Be[0]),Ee=km.map(Be=>Be[1]),xe=[],Xe=new Array(N);for(let Be=0;Be<N-1;Be++)xe.push((Ee[Be+1]-Ee[Be])/(J[Be+1]-J[Be]));Xe[0]=0,Xe[N-1]=xe[N-2];for(let Be=1;Be<N-1;Be++)Xe[Be]=xe[Be-1]*xe[Be]<=0?0:2*xe[Be-1]*xe[Be]/(xe[Be-1]+xe[Be]);return Be=>{if(Be<=J[0])return Ee[0];if(Be>=J[N-1])return Ee[N-1];let Rt=0;for(;Be>J[Rt+1];)Rt++;let Ln=J[Rt+1]-J[Rt],tn=(Be-J[Rt])/Ln,Wt=tn*tn,hn=Wt*tn;return(2*hn-3*Wt+1)*Ee[Rt]+(hn-2*Wt+tn)*Ln*Xe[Rt]+(-2*hn+3*Wt)*Ee[Rt+1]+(hn-Wt)*Ln*Xe[Rt+1]}})(),P=(N,J,Ee)=>N+(J-N)*Ee,Z=(N,J,Ee)=>new X(N,J,Ee);function q(){let N=new Ml,J=new so(70,40,24),Ee=J.attributes.position,xe=new Float32Array(Ee.count*3),Xe=new on,Be=new on;for(let Wt=0;Wt<Ee.count;Wt++){let hn=Ee.getX(Wt)/70,Ei=Ee.getY(Wt)/70,mi=Ee.getZ(Wt)/70,zn=Math.exp(-Math.pow(mi/.2,2)),Dn=.5+.5*Ei;Xe.setRGB(.01+zn*P(.03,.05,Dn),.013+zn*P(.022,.04,Dn),.028+zn*P(.02,.11,Dn)),mi<-.05&&(_(r(.5+hn*.9,0,1),Be),Xe.lerp(Be.multiplyScalar(.55),s(-.05,-.5,mi))),xe[Wt*3]=Xe.r,xe[Wt*3+1]=Xe.g,xe[Wt*3+2]=Xe.b}J.setAttribute("color",new Kt(xe,3)),N.add(new Pn(J,new pr({vertexColors:!0,side:ls,toneMapped:!1})));let Rt=(Wt,hn,Ei,mi,zn,Dn,Mi,Yi,zi)=>{let Fi=new Pn(new os(Wt,hn),new pr({color:new on(Ei,mi,zn),side:Qi,toneMapped:!1}));Fi.position.set(Dn,Mi,Yi),Fi.up.set(0,zi?1:0,zi?0:1),Fi.lookAt(0,0,0),N.add(Fi)};Rt(8,5,10,9.2,8,-11,-13,11),Rt(2.4,26,5,5.4,6,0,9,22,!0),Rt(13,7,1.5,1.8,2.3,0,-13,20,!0),Rt(3,12,3.6,4.2,5.4,15,16,7),Rt(3,12,3.2,3.8,5,-16,14,6),Rt(5,4,1.6,1,.6,17,-9,4);let Ln=new kc(n),tn=Ln.fromScene(N,.02);return Ln.dispose(),N.traverse(Wt=>{Wt.geometry&&Wt.geometry.dispose(),Wt.material&&Wt.material.dispose()}),tn.texture}let me=q(),pe=new ao(16773342,2.3),Oe=new ao(13819647,1.2),ye=new ao(13819647,.8),tt=new ao(16738850,0),ue=new ao(5824650,0),Mt=new ju(5597324,1839628,.22),ht=Z(-.5,-.56,.66).normalize();Oe.position.set(.6,.7,.32),ye.position.set(-.75,.6,.28),tt.position.set(-.55,-.15,-1),ue.position.set(.6,-.15,-1),Mt.position.set(0,0,1),[pe,pe.target,Oe,ye,tt,ue,Mt].forEach(N=>e.add(N));let Et=!l;if(Et){n.shadowMap.enabled=!0,n.shadowMap.type=td,pe.castShadow=!0;let N=pe.shadow;N.mapSize.set(2048,2048),N.bias=-6e-4,N.normalBias=.03,N.autoUpdate=!1;let J=N.camera;J.left=-8,J.right=8,J.top=8,J.bottom=-8,J.near=2,J.far=44,J.updateProjectionMatrix()}let $t=[],On=(N,J)=>(N.envMap=me,N.envMapIntensity=J??1,N.transparent=!0,$t.push(N),N),ze=(N,J)=>On(l?new ro({color:N,roughness:.3,metalness:.08}):new $u({color:N,roughness:.46,metalness:0,clearcoat:.9,clearcoatRoughness:.2}),J),et=(N,J,Ee,xe)=>On(new ro({color:N,roughness:J,metalness:Ee||0}),xe),Gt=()=>{let N=new pr({color:0,transparent:!0});return $t.push(N),N},Ye=ze(x.rot||"#c92a15",1.05),Ut=ze(x.traeger||"#e8731a",1),bn=et("#aab0b7",.45,.2,.9),Dt=et("#20242b",.5,.5,.9),Wn=et("#0d0e11",.75,.1,.5),we=et("#16181c",.58,0,.7),lt=et("#0b0b0d",.86,0,.45),O=et("#cfd4da",.14,1,.85),Jt=et("#7f858e",.4,.3,1),at=et("#34414e",.04,1,1.4),zt=et("#8a9099",.36,.6,1),mt=Gt(),Ht=Gt(),yt=[Gt(),Gt()],z=Gt(),C=new pr({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),fe=[],Le=[],He=[],ke=Z(0,0,0),Qt=new Hi,wt=new sr,At=Z(1,1,1),Hn=new li;function it(N,J,Ee,xe){let Xe=new mr;return Xe.position.set(J||0,Ee||0,xe||0),Xe.userData.teile=new Map,N.add(Xe),fe.push(Xe),Xe}function he(N,J,Ee,xe,Xe,Be,Rt,Ln,tn){let Wt=J.index?J.toNonIndexed():J;for(let Ei in Wt.attributes)Ei!=="position"&&Ei!=="normal"&&Ei!=="uv"&&Wt.deleteAttribute(Ei);Wt.applyMatrix4(Hn.compose(ke.set(xe||0,Xe||0,Be||0),Qt.setFromEuler(wt.set(Rt||0,Ln||0,tn||0)),At));let hn=N.userData.teile.get(Ee);return hn||N.userData.teile.set(Ee,hn=[]),hn.push(Wt),Wt}function Zt(){fe.forEach(N=>{N.userData.teile&&(N.userData.teile.forEach((J,Ee)=>{let xe=J.length>1?dh(J,!1):J[0];J.length>1&&J.forEach(Rt=>Rt.dispose());let Xe=new Pn(xe,Ee);Xe.renderOrder=40,Xe.castShadow=Xe.receiveShadow=Et,N.add(Xe),Le.push(Xe);let Be=new Pn(xe,C);Be.visible=!1,N.add(Be),He.push(Be)}),N.userData.teile=null)})}let cn=l?.6:1,Te=(N,J,Ee,xe,Xe)=>new lp(N,J,Ee,Xe??(l?1:2),xe??.02),un=(N,J,Ee)=>new ko(N,N,J,Math.round((Ee||20)*cn)),gn=(N,J,Ee)=>un(N,J,Ee).rotateZ(ts/2),si=(N,J,Ee)=>un(N,J,Ee).rotateX(ts/2),oe=N=>rx(N,.75);function gt(N,J){let Ee=new ra,xe=N.length;for(let Xe=0;Xe<xe;Xe++){let Be=N[(Xe+xe-1)%xe],Rt=N[Xe],Ln=N[(Xe+1)%xe],tn=Math.hypot(Be[0]-Rt[0],Be[1]-Rt[1]),Wt=Math.hypot(Ln[0]-Rt[0],Ln[1]-Rt[1]),hn=Math.min(Rt[2]!=null?Rt[2]:J||0,tn/2,Wt/2),Ei=Rt[0]+(Be[0]-Rt[0])/tn*hn,mi=Rt[1]+(Be[1]-Rt[1])/tn*hn,zn=Rt[0]+(Ln[0]-Rt[0])/Wt*hn,Dn=Rt[1]+(Ln[1]-Rt[1])/Wt*hn;Xe===0?Ee.moveTo(Ei,mi):Ee.lineTo(Ei,mi),hn>0&&Ee.quadraticCurveTo(Rt[0],Rt[1],zn,Dn)}return Ee.closePath(),Ee}let Ce=new li().makeBasis(Z(0,1,0),Z(0,0,1),Z(1,0,0));function Ge(N,J,Ee,xe){let Xe=Ee||0,Be=new io(N instanceof ra?N:gt(N,xe),{depth:J-2*Xe,bevelEnabled:Xe>0,bevelThickness:Xe,bevelSize:Xe,bevelOffset:-Xe,bevelSegments:l?2:3,curveSegments:l?5:8});return Be.applyMatrix4(Ce),Be.translate(-(J-2*Xe)/2,0,0),oe(Be)}function bt(N,J,Ee,xe){let Xe=new io(gt([[-N/2,-J/2],[N/2,-J/2],[N/2,J/2],[-N/2,J/2]],Ee),{depth:xe,bevelEnabled:!1,curveSegments:5});return Xe.translate(0,0,-xe/2),oe(Xe)}function vt(N,J,Ee,xe){let Xe=new ra;Xe.absarc(0,0,J,ts/2,ts*1.5,!1),Xe.absarc(N,0,Ee,-ts/2,ts/2,!1),Xe.closePath();let Be=new io(Xe,{depth:xe,bevelEnabled:!1,curveSegments:l?6:10});return Be.rotateX(ts/2),Be.translate(0,xe/2,0),oe(Be)}function Vt(N,J,Ee,xe,Xe){let Be=new ra;return Be.absarc(0,0,J,Ee,xe,!1),Be.absarc(0,0,N,xe,Ee,!0),Be.closePath(),Ge(Be,Xe,0)}function di(N,J){return new Yu(new Pc(N.map(Ee=>Z(Ee[0],Ee[1],Ee[2]))),l?14:30,J||.017,l?5:7,!1)}function pi(N,J,Ee,xe,Xe,Be,Rt){he(N,un(xe,Be-Xe,14),zt,J,(Xe+Be)/2,Ee),he(N,un(xe*1.75,.018,16),zt,J,Be+.003,Ee),he(N,un(xe*1.75,.018,16),zt,J,Xe-.003,Ee),Rt||he(N,new ko(xe*1.25,xe*1.25,.03,6),Dt,J,Be+.024,Ee),he(N,new ko(xe*1.25,xe*1.25,.03,6),Dt,J,Xe-.024,Ee)}function Nn(N,J,Ee){let xe=document.createElement("canvas");xe.width=N,xe.height=J,Ee(xe.getContext("2d"),N,J);let Xe=new Rc(xe);return Xe.colorSpace=Oi,Xe}function Si(N,J,Ee,xe,Xe,Be,Rt,Ln,tn){let Wt=new os(Ee,xe);Wt.applyMatrix4(new li().makeBasis(Ln,tn,Z(0,0,0).crossVectors(Ln,tn)).setPosition(Xe,Be,Rt));let hn=new Pn(Wt,J);return hn.renderOrder=41,hn.receiveShadow=Et,N.add(hn),Le.push(hn),hn}let ns=N=>On(new ro({map:N,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.55,metalness:0}),.6),qo=(g.name||"D\xFCcker").toLocaleUpperCase("de"),Xo=(function(){let xe=document.createElement("canvas");xe.width=1024,xe.height=192;let Xe=xe.getContext("2d"),Be=new Rc(xe);Be.colorSpace=Oi,Be.anisotropy=8;let Rt=()=>{Xe.clearRect(0,0,1024,192),Xe.font="800 132px Inter, Arial, sans-serif";try{Xe.letterSpacing="14px"}catch{}Xe.textAlign="center",Xe.textBaseline="middle",Xe.fillStyle="#fff",Xe.fillText(qo,1024/2+7,192/2+8,994),Be.needsUpdate=!0};return Rt(),document.fonts&&document.fonts.load&&document.fonts.load("800 132px Inter").then(Rt,function(){}),Be})(),Xs=ns(Xo),Zs=ns(Nn(64,128,(N,J,Ee)=>{N.fillStyle="#f4f4f0",N.fillRect(0,0,J,Ee),N.fillStyle="#c4161c";for(let xe=-4;xe<8;xe+=2)N.beginPath(),N.moveTo(0,xe*32),N.lineTo(J,xe*32+64),N.lineTo(J,xe*32+96),N.lineTo(0,xe*32+32),N.fill()})),Aa=ns(Nn(64,64,(N,J)=>{N.fillStyle="#f5c400",N.fillRect(0,0,J,J),N.strokeStyle="#111",N.lineWidth=5,N.lineJoin="round",N.beginPath(),N.moveTo(J/2,12),N.lineTo(J-10,J-12),N.lineTo(10,J-12),N.closePath(),N.stroke(),N.fillStyle="#111",N.fillRect(J/2-3,28,6,14),N.fillRect(J/2-3,45,6,5)})),Ra=Nn(128,128,(N,J)=>{let Ee=N.createRadialGradient(J/2,J/2,0,J/2,J/2,J/2);Ee.addColorStop(0,"rgba(255,255,255,1)"),Ee.addColorStop(.25,"rgba(255,255,255,.35)"),Ee.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=Ee,N.fillRect(0,0,J,J)}),ft=it(e,y,-S,0);ft.rotation.z=ts,ft.visible=!1,[.38,-.38].forEach(N=>he(ft,Te(.14,4.9,.26,.02,1),Dt,N,-2.45,.84)),[-1,-3.9].forEach(N=>{he(ft,gn(.085,1.5,14),Dt,0,N,.56),he(ft,new so(.21,14,10),Dt,.08,N,.56)}),he(ft,Te(1.3,1.7,.62,.04,1),Wn,0,-1,1),he(ft,Te(.86,2.6,.3,.03,1),Dt,0,-3.66,1.115),he(ft,un(.24,.9,24),Jt,.8,-2.72,.78),[-3,-2.44].forEach(N=>he(ft,un(.246,.05,24),Dt,.8,N,.78)),he(ft,Te(.42,.8,.42,.04),we,-.82,-2.72,.8),[1,-1].forEach(N=>{he(ft,Te(.26,.4,.03,.012,1),Dt,N*1,-2.02,.6),l||he(ft,Te(.26,.4,.03,.012,1),Dt,N*1,-2.02,.86)});let Vr=[];for(let N=0;N<=8;N++){let J=(38.97+N*102.06/8)*Ms;Vr.push([-1+.7*Math.cos(J),.56+.7*Math.sin(J),0])}he(ft,Ge([[-2.3,1,.03],[-2.3,2.6,.1],[-2.18,2.69,.08],[-1.2,2.72,.1],[-1.06,2.66,.04],[-.52,1.8,.05],[.16,1.62,.07],[.3,1.5,.06],[.3,1.05,.04],[.22,1,.03]].concat(Vr),2.06,.05),Ut),he(ft,Te(1.96,.2,.035,.012,1),we,0,-.97,2.665,-.42);let vr=-1.01,oa=.8469,Gr=.5318;he(ft,bt(1.94,.96,.09,.03),we,0,-.79,2.23,vr),he(ft,bt(1.84,.86,.07,.03),at,0,-.79+oa*.009,2.23+Gr*.009,vr),[1,-1].forEach(N=>{he(ft,Ge([[-2.18,1.86],[-2.18,2.58],[-1.13,2.58],[-.7,1.86]],.03,0,.06),we,N*1.03),he(ft,Ge([[-2.14,1.9],[-2.14,2.54],[-1.16,2.54],[-.76,1.9]],.03,0,.05),at,N*1.039),he(ft,Te(.025,.15,.04,.01,1),we,N*1.04,-2.02,1.7),he(ft,Te(.03,.7,.13,.01,1),we,N*1.032,-1.93,1.075),he(ft,Te(.03,.62,.13,.01,1),we,N*1.032,-.13,1.075),l||(he(ft,Te(.014,.014,1.56,.004,1),Wn,N*1.034,-2.23,1.82),he(ft,Te(.014,.014,.66,.004,1),Wn,N*1.034,-.62,1.52)),l||he(ft,Te(.5,.02,.02,.008,1),we,N*.42,-.79+.5318*.27+oa*.036,2.23-.8469*.27+Gr*.036,vr,0,N*.42),he(ft,Te(.2,.05,.05,.015,1),we,N*1.08,-.53,1.9),he(ft,un(.092,.13,20),we,N*1.16,-.5,1.94),he(ft,un(.074,.014,20),mt,N*1.16,-.432,1.94),he(ft,new Zu(.082,.012,8,Math.round(24*cn)).rotateX(ts/2),O,N*1.16,-.436,1.94),he(ft,un(.04,.05,12),we,N*1.16,-.47,1.81),he(ft,un(.03,.012,12),z,N*1.16,-.442,1.81),he(ft,Te(.19,.06,.34,.025),we,N*1.38,-.6,2.22),[2.34,2.1].forEach(J=>he(ft,gn(.014,.32,8),we,N*1.2,-.62,J)),he(ft,si(.078,.03,16),we,N*.62,-1.9,2.715),he(ft,si(.06,.09,16),yt[N>0?0:1],N*.62,-1.9,2.775),he(ft,new so(.06,14,8),yt[N>0?0:1],N*.62,-1.9,2.82),he(ft,Te(.18,.08,.1,.02,1),we,N*.5,-1.17,2.76),he(ft,Te(.14,.012,.065,.005,1),Ht,N*.5,-1.127,2.76),he(ft,Vt(.685,.775,-6*Ms,186*Ms,.55),we,N*.875,-1,.56),he(ft,Vt(.655,.695,14*Ms,166*Ms,.5),we,N*.88,-3.9,.56)}),he(ft,Te(1.56,.05,.4,.02),we,0,.283,1.29,.078),[1.17,1.25,1.33,1.41].forEach(N=>he(ft,Te(1.4,.03,.03,.01,1),Dt,0,.312-(N-1.29)*.078,N)),he(ft,Te(2.14,.2,.22,.06),we,0,.37,.9),he(ft,si(.045,1.4,12),Jt,-.8,-2.36,2.2),he(ft,Te(2.12,2.5,.07,.02,1),bn,0,-3.66,1.3),[1,-1].forEach(N=>he(ft,Te(.045,2.5,.38,.015,1),bn,N*1.04,-3.66,1.52)),[-2.43,-4.89].forEach(N=>he(ft,Te(2.12,.045,.38,.015,1),bn,0,N,1.52)),[[1,-2.43],[-1,-2.43],[1,-4.89],[-1,-4.89]].forEach(N=>he(ft,Te(.07,.07,.44,.015,1),Dt,N[0]*1.04,N[1],1.53)),[.9,-.9].forEach(N=>he(ft,si(.022,.76,8),Dt,N,-2.43,2.09)),[2.12,2.46].forEach(N=>he(ft,gn(.022,1.84,8),Dt,0,-2.43,N));let Zo=(function(){let N=[[.3,-.17],[.33,-.2],[.44,-.215],[.52,-.2],[.552,-.168],[.56,-.12],[.56,.12],[.552,.168],[.52,.2],[.44,.215],[.33,.2],[.3,.17]].map(Be=>new Je(Be[0],Be[1])),J=[new Ic(N,Math.round(44*cn)).rotateZ(-ts/2).toNonIndexed()],Ee=l?16:26,xe=new li,Xe=new li;for(let Be=0;Be<Ee*2;Be++){let Rt=Be%2?1:-1,Ln=new Sa(.2,.062,.034).toNonIndexed();xe.makeRotationX(Be/(Ee*2)*ts*2).multiply(Xe.makeTranslation(Rt*.105,0,.566)).multiply(Xe.makeRotationZ(Rt*.42)),Ln.applyMatrix4(xe),J.push(Ln)}return dh(J,!1)})(),Nl=(function(){let N=[[.318,.178],[.302,.19],[.288,.17],[.278,.075],[.262,.05],[.175,.05],[.165,.07],[.105,.07],[.1,.125],[.05,.135],[0,.135]].map(Ee=>new Je(Ee[0],Ee[1])),J=[new Ic(N,Math.round(36*cn)).rotateZ(-ts/2).toNonIndexed(),gn(.29,.18,24).translate(-.09,0,0).toNonIndexed()];for(let Ee=0;Ee<8;Ee++){let xe=Ee/8*ts*2;J.push(new ko(.015,.015,.03,6).rotateZ(ts/2).translate(.082,Math.cos(xe)*.135,Math.sin(xe)*.135).toNonIndexed())}return J.forEach(Ee=>{for(let xe in Ee.attributes)xe!=="position"&&xe!=="normal"&&xe!=="uv"&&Ee.deleteAttribute(xe)}),dh(J,!1)})(),Yo=(function(){let N=[];for(let J=0;J<8;J++){let Ee=(J+.5)/8*ts*2;N.push(gn(.029,.016,12).translate(.052,Math.cos(Ee)*.22,Math.sin(Ee)*.22).toNonIndexed())}return dh(N,!1)})(),Ko=[[.92,-1],[-.92,-1],[.92,-3.9],[-.92,-3.9]].map(N=>{let J=new mr;return J.position.set(N[0],N[1],.56),J.rotation.z=N[0]>0?0:ts,ft.add(J),[[Zo,lt],[Nl,Jt],[Yo,Wn]].forEach(Ee=>{let xe=new Pn(Ee[0],Ee[1]);xe.renderOrder=40,xe.castShadow=xe.receiveShadow=Et,J.add(xe),Le.push(xe);let Xe=new Pn(Ee[0],C);Xe.visible=!1,J.add(Xe),He.push(Xe)}),J}),Ca=(N,J,Ee,xe)=>{let Xe=new Fu(new wc({map:Ra,blending:zr,depthWrite:!1,transparent:!0,color:0}));return Xe.position.set(N,J,Ee),Xe.scale.setScalar(xe),Xe.renderOrder=47,ft.add(Xe),Xe},D=[Ca(1.16,-.4,1.94,.4),Ca(-1.16,-.4,1.94,.4)],se=[Ca(.62,-1.9,2.8,.4),Ca(-.62,-1.9,2.8,.4)],_e=new Pn(new os(3.3,6.6),new pr({transparent:!0,depthTest:!1,depthWrite:!1,color:0,opacity:0,map:Nn(64,128,(N,J,Ee)=>{N.translate(J/2,Ee/2),N.scale(1,Ee/J);let xe=N.createRadialGradient(0,0,0,0,0,J/2);xe.addColorStop(0,"rgba(0,0,0,.85)"),xe.addColorStop(.5,"rgba(0,0,0,.6)"),xe.addColorStop(1,"rgba(0,0,0,0)"),N.fillStyle=xe,N.fillRect(-J/2,-J/2,J,J)})}));_e.position.set(0,-2.2,.02),_e.renderOrder=30,ft.add(_e);let ge=new Pn(new os(1,1),new In({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0},uY0:{value:-(c+Gc+10.5)},uY1:{value:-(c+Gc+1.5)}},vertexShader:"varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uAn, uY0, uY1; varying float vY; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(uY0, uY1, vY) * uAn); }"}));ge.scale.set(240,90,1),ge.position.set(o,-(c+Gc+10.5)+45,.03),ge.renderOrder=29,ge.frustumCulled=!1,ge.visible=!1,e.add(ge);let ce=new Pn(new os(1,1),new pr({color:0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,side:Qi}));ce.rotation.x=Math.PI/2,ce.scale.set(400,160,1),ce.position.set(o,-(c+Gc+1.5),80),ce.renderOrder=29,ce.frustumCulled=!1,ce.visible=!1,e.add(ce);let Qe=new mr;Qe.position.set(j,G,0),Qe.visible=!1,e.add(Qe);let Tt=new eh(16773336,0,7.5,2);Tt.position.set(1.7,-2.6,2.1),Qe.add(Tt);let ct=(function(){let N=l?512:1024,J=l?1024:2048,Ee=11,xe=()=>(Ee=Ee*16807%2147483647,Ee/2147483647),Xe=Nn(N,J,Be=>{Be.fillStyle="#4a4238",Be.fillRect(0,0,N,J);for(let Rt=0;Rt<90;Rt++){let Ln=xe()*N,tn=xe()*J,Wt=N*(.08+.22*xe()),hn=Be.createRadialGradient(Ln,tn,0,Ln,tn,Wt),Ei=xe()<.5;hn.addColorStop(0,Ei?"rgba(120,112,98,.22)":"rgba(20,17,14,.3)"),hn.addColorStop(1,"rgba(0,0,0,0)"),Be.fillStyle=hn,Be.fillRect(Ln-Wt,tn-Wt,2*Wt,2*Wt)}for(let Rt=0;Rt<(l?170:330);Rt++){let Ln=xe()*N,tn=xe()*J-J*.1,Wt=J*(.05+.24*xe()),hn=N*(.0025+.0085*xe()*xe()),Ei=9,mi=[[Ln,tn]];for(let Dn=0;Dn<Ei;Dn++)Ln+=(xe()-.5)*N*.022,tn+=Wt/Ei,mi.push([Ln,tn]);let zn=(Dn,Mi,Yi)=>{Be.strokeStyle=Mi,Be.lineWidth=Yi,Be.lineCap="round",Be.lineJoin="round",Be.beginPath(),mi.forEach((zi,Fi)=>Fi?Be.lineTo(zi[0]+Dn,zi[1]):Be.moveTo(zi[0]+Dn,zi[1])),Be.stroke()};zn(hn*1.25,"rgba(158,148,130,.2)",hn*.9),zn(-hn*1.1,"rgba(126,116,100,.13)",hn*.7),zn(0,"rgba(10,8,6,"+(.5+.45*xe()).toFixed(2)+")",hn)}for(let Rt=0;Rt<(l?2500:7e3);Rt++){let Ln=xe()*N,tn=xe()*J,Wt=J*(.004+.016*xe());Be.strokeStyle=xe()<.55?"rgba(14,12,9,.3)":"rgba(170,160,140,.13)",Be.lineWidth=1+xe()*1.6,Be.beginPath(),Be.moveTo(Ln,tn),Be.lineTo(Ln+(xe()-.5)*3,tn+Wt),Be.stroke()}for(let Rt=0;Rt<46;Rt++){let Ln=xe()*N,tn=xe()*J,Wt=N*(.012+.035*xe()),hn=Be.createRadialGradient(Ln,tn,0,Ln,tn,Wt);hn.addColorStop(0,"rgba(126,142,104,.3)"),hn.addColorStop(1,"rgba(126,142,104,0)"),Be.fillStyle=hn,Be.fillRect(Ln-Wt,tn-Wt,2*Wt,2*Wt)}});return Xe.wrapS=Xe.wrapT=Mc,Xe.anisotropy=8,Xe})(),qe=On(new ro({map:ct,bumpMap:ct,bumpScale:l?2.2:3.2,roughness:.94,metalness:0,vertexColors:!0}),.3);{let N=l?30:56,J=l?24:44,Ee=9,xe=[],Xe=[],Be=[],Rt=[],Ln=(mi,zn)=>Math.sin(mi*5+1.3+zn*.7)*.5+Math.sin(mi*9+zn*1.9+4.1)*.3+Math.sin(mi*17+zn*3.3)*.2;for(let mi=0;mi<=J;mi++){let zn=-.2+(Ee+.2)*Math.pow(mi/J,1.6),Dn=Math.max(zn,0),Mi=Math.exp(-Dn/.3);for(let Yi=0;Yi<=N;Yi++){let zi=Yi/N*ts*2,Fi=Math.pow(.5+.5*Math.cos(zi*5+.6),1.6),Lr=.235*(1-.03*Dn)+Mi*(.07+.15*Fi)+.011*Ln(zi,Dn)*(1+2.2*Mi)+.02*Math.sin(zi*2+Dn*.35),ha=(1-s(3.8,6.8,zn))*P(.55,1,s(-.05,.55,zn));xe.push(Lr*Math.cos(zi)+.012*Dn*Dn*.12,Lr*Math.sin(zi),zn),Xe.push(Yi/N*2,zn/3.1),Be.push(ha,ha*.98,ha*.95)}}for(let mi=0;mi<J;mi++)for(let zn=0;zn<N;zn++){let Dn=mi*(N+1)+zn,Mi=Dn+1,Yi=Dn+N+1,zi=Yi+1;Rt.push(Dn,Mi,zi,Dn,zi,Yi)}let tn=new ei;tn.setAttribute("position",new Vn(xe,3)),tn.setAttribute("uv",new Vn(Xe,2)),tn.setAttribute("color",new Vn(Be,3)),tn.setIndex(Rt),tn.computeVertexNormals();let Wt=tn.attributes.normal;for(let mi=0;mi<=J;mi++){let zn=mi*(N+1),Dn=zn+N,Mi=Wt.getX(zn)+Wt.getX(Dn),Yi=Wt.getY(zn)+Wt.getY(Dn),zi=Wt.getZ(zn)+Wt.getZ(Dn),Fi=Math.hypot(Mi,Yi,zi)||1;Wt.setXYZ(zn,Mi/Fi,Yi/Fi,zi/Fi),Wt.setXYZ(Dn,Mi/Fi,Yi/Fi,zi/Fi)}let hn=new Pn(tn,qe);hn.renderOrder=40,hn.castShadow=hn.receiveShadow=Et,Qe.add(hn),Le.push(hn);let Ei=new Pn(tn,C);Ei.visible=!1,Qe.add(Ei),He.push(Ei)}he(ft,Te(1.3,.05,.66,.015,1),Dt,0,.465,.72),he(ft,Te(2.3,.26,.28,.035),Ye,0,.62,.71),he(ft,Te(2.3,.22,.16,.03),Ye,0,.62,.37),[1.12,-1.12,.45,-.45].forEach(N=>he(ft,Te(.07,.24,.5,.02,1),Ye,N,.62,.54)),he(ft,Te(2.24,.12,.2,.02,1),Ye,0,.6,.5),he(ft,Te(.9,.02,.21,.008,1),Dt,-.5,.752,.71),Si(ft,Xs,.8,.15,-.5,.7665,.71,Z(-1,0,0),Z(0,0,1)),he(ft,Te(.8,.3,.3,.06),Ye,-.56,.62,1),he(ft,si(.05,.04,12),Dt,-.78,.62,1.165),he(ft,Te(.3,.2,.2,.02,1),Dt,0,.64,.95),l||[-.08,0,.08].forEach(N=>he(ft,si(.02,.05,8),O,N,.64,1.07)),[1.03,-1.03].forEach(N=>{he(ft,Te(.3,.025,.58,.01,1),Dt,N,.765,.6),Si(ft,Zs,.27,.55,N,.7805,.6,Z(-1,0,0),Z(0,0,1))}),he(ft,Te(.34,.36,.3,.03),Ye,Pt.sx,.86,.72),he(ft,Te(.24,.24,.9,.03),Ye,Pt.sx,Pt.sy,1.01),he(ft,si(.17,.1,24),Dt,Pt.sx,Pt.sy,.62),[.1225,-.1225].forEach(N=>he(ft,vt(.36,.15,.12,.035),Ye,Pt.sx,Pt.sy+N,Pt.sz,0,ts/2,0)),pi(ft,Pt.sx,Pt.sz,.05,Pt.sy-.15,Pt.sy+.142,!0),[.0575,-.0575].forEach(N=>he(ft,Te(.2,.025,.13,.01,1),Ye,Pt.sx+ys.hub.fuss[0]-.05,Pt.sy+N,Pt.sz+ys.hub.fuss[1])),l||(he(ft,di([[.02,.7,1.05],[.2,.82,1.3],[.4,.9,1.55],[.5,.9,1.78],[.56,.92,1.62]],.018),lt),he(ft,di([[-.02,.7,1.05],[.14,.86,1.2],[.36,.93,1.42],[.46,.93,1.7],[.54,.93,1.6]],.018),lt));let De=it(ft,Pt.sx,Pt.sy,Pt.sz);he(De,Te(Pt.l1-.2,.2,.26,.032),Ye,Pt.l1/2,0,0),he(De,un(.15,.2,28),Ye,0,0,0),he(De,un(.14,.2,28),Ye,Pt.l1,0,0),[.0575,-.0575].forEach(N=>he(De,Te(.14,.025,.2,.01,1),Ye,ys.hub.arm[0],N,-.19));let jt=[Pt.l1+ys.knick.a*Math.cos(ys.knick.alpha),ys.knick.a*Math.sin(ys.knick.alpha)];he(De,Te(.13,.09,.16,.02,1),Ye,jt[0],-.055,jt[1]-.01),he(De,un(.022,.2,10),zt,jt[0],-.15,jt[1]),Si(De,Xs,.82,.154,1.12,.1015,0,Z(-1,0,0),Z(0,0,1)),l||(Si(De,Aa,.09,.09,.42,.1015,0,Z(-1,0,0),Z(0,0,1)),Si(De,Aa,.09,.09,1.82,.1015,0,Z(-1,0,0),Z(0,0,1))),l||[.062,.022].forEach(N=>he(De,di([[.2,N,.15],[.6,N,.165],[1.5,N,.165],[1.95,N,.15],[2.12,N,.2]],.016),lt));let xt=it(De,Pt.l1,Pt.dy,0),_n=Pt.l2-.42;he(xt,Te(_n-.06,.19,.22,.03),Ye,(_n+.06)/2,0,0),he(xt,un(.125,.19,28),Ye,0,0,0),he(xt,Te(.09,.21,.24,.02,1),Ye,_n-.045,0,0),he(xt,Te(.02,.15,.17,.006,1),lt,_n+.008,0,0),Si(xt,Xs,.78,.146,.96,.0965,0,Z(-1,0,0),Z(0,0,1)),l||Si(xt,Aa,.085,.085,1.6,.0965,0,Z(-1,0,0),Z(0,0,1)),he(xt,Te(1.1,.06,.045,.012,1),we,.85,-.03,.132);{let N=-Pt.dy-.15,J=.1,Ee=ys.knick,xe=-Pt.dy+Ee.y-.065;pi(xt,0,0,.055,N-.13,J+.02),he(xt,vt(Ee.b,.1,.06,.03),Ye,0,xe,0,0,-Ee.beta,0),he(xt,un(.022,.13,10),zt,Ee.b*Math.cos(Ee.beta),xe+.05,Ee.b*Math.sin(Ee.beta))}let Bn=it(xt,0,0,0);he(Bn,Te(2.16,.13,.15,.02),Ye,Pt.l2-.1-1.08,0,0),he(Bn,Te(.24,.17,.19,.025),Ye,Pt.l2-.2,0,0),[.078,-.078].forEach(N=>he(Bn,vt(.22,.085,.075,.025),Ye,Pt.l2,N,0,0,ts,0)),pi(Bn,Pt.l2,0,.032,-.092,.092),he(Bn,Te(.09,.05,.12,.012,1),Ye,Pt.l2+ys.kopf.fuss[0],0,ys.kopf.fuss[1]-.04);let ci=it(xt,Pt.l2,0,0);he(ci,Te(Pt.l3-.06,.12,.15,.022),Ye,Pt.l3/2,0,0),he(ci,un(.075,.12,20),Ye,0,0,0),he(ci,un(.07,.12,20),Ye,Pt.l3,0,0),he(ci,Te(.09,.05,.12,.012,1),Ye,ys.kopf.arm[0],0,ys.kopf.arm[1]-.04),l||he(ci,di([[.1,0,.09],[.4,0,.16],[.75,0,.14],[.95,.03,.02],[1,.06,-.14]],.014),lt);let Kn=it(ci,Pt.l3,0,0);[.076,-.076].forEach(N=>he(Kn,vt(.2,.072,.085,.025),Ye,0,N,0,0,ts/2,0)),pi(Kn,0,0,.028,-.09,.09),he(Kn,Ge([[-.31,-.43,.01],[-.31,-.27,.05],[-.2,-.16,.07],[.14,-.15,.06],[.31,-.26,.04],[.31,-.37,.01],[.27,-.41,.01]],Pt.kopf,.014),Ye),he(Kn,Te(1,.07,.04,.012,1),Ye,0,-.02,-.14),[1,-1].forEach(N=>he(Kn,Ge([[-.34,-.26,.03],[-.34,-.44,.02],[-.27,-.5,.04],[.3,-.5,.08],[.37,-.4,.03],[.33,-.26,.03]],.03,0),Dt,N*(Pt.kopf/2+.02))),he(Kn,gn(.07,Pt.kopf-.04,16),zt,0,-.36,-.44),he(Kn,Te(Pt.kopf-.04,.02,.15,.008,1),lt,0,.31,-.43),he(Kn,gn(.075,.16,16),Dt,Pt.kopf/2+.11,-.06,-.3),he(Kn,Te(.05,.46,.26,.03),Dt,-Pt.kopf/2-.05,0,-.31),Si(Kn,Xs,.5,.094,0,.3115,-.31,Z(-1,0,0),Z(0,0,1));let $n=[[ys.hub.rohr,.06,.032,Pt.sy],[ys.knick.rohr,.054,.03,Pt.sy+ys.knick.y],[ys.kopf.rohr,.044,.024,Pt.sy+Pt.dy]].map(N=>{let J=it(ft,0,N[3],0),Ee=N[0],xe=N[1],Xe=N[2];he(J,un(xe*.8,.075,14),Dt,0,0,0),he(J,gn(xe,Ee-.05,16),Ye,(Ee+.05)/2,0,0),he(J,gn(xe*1.12,.05,16),Dt,Ee-.01,0,0);let Be=new Pn(gn(Xe,1,12).translate(.5,0,0),O);Be.position.x=Ee,Be.renderOrder=40,Be.castShadow=Be.receiveShadow=Et,J.add(Be),Le.push(Be);let Rt=it(J,0,0,0);return he(Rt,un(xe*.72,.07,14),Dt,0,0,0),he(Rt,gn(Xe*1.5,.07,10),Dt,-.045,0,0),{g:J,lr:Ee,stange:Be,auge:Rt}});function en(N,J,Ee,xe,Xe){let Be=Math.hypot(xe-J,Xe-Ee);N.g.position.x=J,N.g.position.z=Ee,N.g.rotation.y=-Math.atan2(Xe-Ee,xe-J),N.stange.scale.x=Math.max(.01,Be-N.lr-.04),N.auge.position.x=Be}Zt();let xi=new ei;xi.setAttribute("position",new Kt(new Float32Array(18),3));let ri=new Cr(xi,new bl({color:16777215,transparent:!0,opacity:0,blending:zr,depthWrite:!1}));ri.renderOrder=46,ri.frustumCulled=!1,ft.add(ri);let cs=2.25,xr=l?11500:31e3,Vi=new Float32Array(xr*6),Wr=new Float32Array(xr*2),qn=new Float32Array(xr*2),Li=new Float32Array(xr*2),Di=7,hi=()=>(Di=Di*16807%2147483647,Di/2147483647);for(let N=0;N<xr;N++){let J,Ee;do J=hi()<.38?y-(U-.6)+(hi()-.56)*4.3:V-.15-hi()*10.5,Ee=-S+(hi()<.74?-37+hi()*51:14+hi()*50);while(Math.hypot(J-j,Ee-G)<.42);let xe=.42+.5*hi()*hi(),Xe=hi();Vi.set([J,Ee,0,J,Ee,0],N*6),Wr[N*2+1]=1,qn[N*2]=qn[N*2+1]=xe,Li[N*2]=Li[N*2+1]=Xe}let Xi=new ei;Xi.setAttribute("position",new Kt(Vi,3)),Xi.setAttribute("aT",new Kt(Wr,1)),Xi.setAttribute("aH",new Kt(qn,1)),Xi.setAttribute("aK",new Kt(Li,1));let Fs={uZeit:{value:0},uKopfY:{value:0},uStartY:{value:-S-Pt.sy-Pt.dy},uSchnitt:{value:0},uX0:{value:y-U},uX1:{value:y-U+Pt.kopf},uDa:{value:0},uFrontY:{value:0},uGruen:{value:I},uBaumY:{value:G},uAusw:{value:Q},uBaumF:{value:new jn(uo.voll,uo.ein,-uo.voll,-uo.aus)}},Ys=new Cr(Xi,new In(Object.assign({},p,{depthTest:!0,uniforms:Fs,vertexShader:`attribute float aT; attribute float aH; attribute float aK;
        uniform float uZeit; uniform float uKopfY; uniform float uStartY; uniform float uSchnitt; uniform float uX0; uniform float uX1; uniform float uDa; uniform float uFrontY; uniform vec3 uGruen; uniform float uBaumY; uniform float uAusw; uniform vec4 uBaumF;
        varying vec3 vC; varying float vA;
        void main() {
          vec3 p = position; float rel = p.y - uBaumY, ausw = uAusw * (1.0 - smoothstep(uBaumF.x, uBaumF.y, rel)) * smoothstep(uBaumF.w, uBaumF.z, rel);      /* am Baum r\xFCckt der Streifen nach innen: genau der Weg des M\xE4hkopfs */
          float streifen = step(uX0 + ausw, p.x) * step(p.x, uX1 + ausw);
          float ab = streifen * uSchnitt * smoothstep(uKopfY + .05, uKopfY + .5, p.y) * step(p.y, uStartY + .45);      /* hier war der M\xE4hkopf schon */
          float kopf = streifen * uSchnitt * exp(-pow((p.y - uKopfY) / .45, 2.0));                                     /* hier ist er gerade */
          float h = mix(mix(aH, .13, ab), .14, kopf);
          vec2 wind = vec2(sin(uZeit * 1.1 + aK * 37.0 + p.y * .45), cos(uZeit * .9 + aK * 23.0 + p.x * .6)) * (.07 + .05 * fract(aK * 5.3)) * h * (1.0 - ab);
          p.xy += wind * aT; p.z = h * aT;
          vec4 mv = viewMatrix * vec4(p, 1.0); float weit = -mv.z;
          float da = smoothstep(uFrontY - 1.0, uFrontY + 4.0, position.y);                                              /* das Gras leuchtet auf, wenn das Licht vorbeikommt */
          vA = uDa * da * mix(mix(.08, 1.0, aT), .9, ab) * mix(.3 + .7 * fract(aK * 7.1), 1.25, ab) * smoothstep(.4, 2.0, weit) * exp(-max(weit - 9.0, 0.0) * .07) * (1.0 + 3.0 * kopf);
          vC = mix(uGruen, vec3(1.0, 1.0, .92), mix(.12 + .26 * fract(aK * 3.3), .05, ab));
          gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA, 0.0, 20.0), 1.0); }"})));Ys.renderOrder=45,Ys.frustumCulled=!1,Ys.visible=!1,e.add(Ys);let la=48,Pa=new ei;Pa.setAttribute("position",new Kt(new Float32Array(la*12),3));let us=new Cr(Pa,new bl({color:new on(.75,1,.6),transparent:!0,opacity:0,blending:zr,depthWrite:!1}));us.renderOrder=46,us.frustumCulled=!1,us.visible=!1,e.add(us);let ca=document.querySelector("main.lw"),Wc=(N,J,Ee)=>{let xe=document.createElement(N);return xe.className=J,xe.setAttribute("aria-hidden","true"),xe.innerHTML=Ee,ca&&ca.appendChild(xe),xe},mh=Wc("p","dk-schild","<i></i>"+(x.schild||"F\xFCr "+(g.name||"euch")+" inszeniert")),$o=Wc("p","dk-hinweis","<i></i>"+(x.hinweis||"Scrollen: den Arm selbst ausfahren")),Zi=Wc("p","dk-mass","<b>0,00 m</b><span>Arbeitsweite ab Fahrzeugmitte</span>"),Ft=Zi.querySelector("b"),Is=document.querySelector("[data-lw-zahl]"),gh=Is?+Is.getAttribute("data-lw-zahl"):0,Bl="",Jo="",Ia=a(),Qo=a(),zl=a(),qr=a(),ho=new Hi,La=new Hi,kl=new li,Ol=[0,0,0,0],_r=-1,ua=0,jo={zu:"aus",wirbel:-1},Xr=-1;function fo(N){let J=0;for(;J<ph.length-2&&N>ph[J+1][0];)J++;let Ee=ph[J],xe=ph[J+1],Xe=r((N-Ee[0])/(xe[0]-Ee[0]),0,1),Be=Xe*Xe*(3-2*Xe);for(let Rt=0;Rt<4;Rt++)Ol[Rt]=P(Ee[Rt+1],xe[Rt+1],Rt===3?Xe:P(Xe,Be,.6));return Ol}function Da(N){let J=N[0]*Ms,Ee=N[1]*Ms,xe=N[2]*Ms,Xe=Pt.l2+N[3]*Pt.tele;return[Pt.sx+Pt.l1*Math.cos(J)+Xe*Math.cos(Ee)+Pt.l3*Math.cos(xe),Pt.sz+Pt.l1*Math.sin(J)+Xe*Math.sin(Ee)+Pt.l3*Math.sin(xe)]}let qc=Da(ph[0].slice(1))[0]+Pt.kopf/2,po=1.78;return{groesse(N){po=N},bild(N){let J=N.t,Ee=J>fn(.576)&&J<.999;ft.visible=Qe.visible=Ys.visible=us.visible=Ee;let xe=s(wi.an[0],wi.an[1],J)*(1-s(wi.raus[0],wi.raus[1],J)),Xe=s(fn(9.8),fn(10.15),J);if(N.ton&&N.ton.ereignis){let ui=J<=fn(.128)||J>fn(9.8)?"aus":J<wi.arm[0]?"ruhe":J<wi.senken[0]?"wirbel":J<wi.senken[1]?"stopp":"finale",Xn=Math.round(r((J-wi.arm[0])/(wi.arm[1]-wi.arm[0]),0,1)*16)/16;Xn!==jo.wirbel&&(jo.wirbel=Xn,N.ton.ereignis("station-wirbel",Xn)),ui!==jo.zu&&(jo.zu=ui,N.ton.ereignis("station",ui))}let Be=1-s(wi.weg[0],wi.weg[1],J),Rt=-t.position.y-c-Gc,Ln=s(9.5,13.5,Rt)*s(wi.an[0],wi.an[0]+fn(.2),J)*Be;ge.visible=ce.visible=Ln>.001,ge.material.uniforms.uAn.value=ce.material.opacity=Ln;let tn=s(wi.da[0],wi.da[1],J)*Be;if(mh.style.opacity=(s(fn(1.28),fn(1.6),J)*(1-s(fn(9.5),fn(9.75),J))).toFixed(3),!Ee){Zi.style.opacity=0,$o.style.opacity=0;return}if(tn!==Xr){Xr=tn,$t.forEach(Xn=>{Xn.opacity=tn});let ui=tn>.001&&tn<.999;He.forEach(Xn=>{Xn.visible=ui}),Le.forEach(Xn=>{Xn.visible=tn>.001})}let Wt=s(S-4,S+6,N.front)*(1-Xe),hn=s(wi.lampe[0],wi.lampe[1],J)*Be;tt.intensity=1.7*Wt,ue.intensity=1.1*Wt,mt.color.setRGB(2.6*hn,2.4*hn,1.9*hn),Ht.color.setRGB(.95*tn,.9*tn,.8*tn),z.color.setRGB(.5*tn,.2*tn,.02*tn),D.forEach(ui=>ui.material.color.setRGB(.6*hn,.56*hn,.46*hn)),se.forEach((ui,Xn)=>{let Gi=Math.pow(Math.max(0,Math.sin(N.zeit*5.2+Xn*ts)),6)*hn;ui.material.color.setRGB(1.5*Gi,.7*Gi,.08*Gi),yt[Xn].color.setRGB((.22+2.6*Gi)*tn,(.09+1.2*Gi)*tn,.01*tn)}),_e.material.opacity=Wt*tn*.6;let Ei=r((J-wi.arm[0])/(wi.arm[1]-wi.arm[0]),0,1),mi=s(wi.senken[0],wi.senken[1],J),zn=N.dt>.25||_r<0?1:1-Math.exp(-N.dt*5.5);_r=_r<0?Ei:_r+(Ei-_r)*zn,ua+=(mi-ua)*zn;let Dn=B(J*Hm),Mi=-S-Dn,Yi=Mi-Pt.sy-Pt.dy,zi=ee(Yi-G),Fi=fo(_r),Lr=ua*ua*(3-2*ua);for(let ui=0;ui<4;ui++)Fi[ui]=P(P(Fi[ui],zm[ui],Lr),Om[ui],zi*Lr);let ha=Fi[0]*Ms,fa=Fi[1]*Ms,Ua=Fi[2]*Ms,el=Fi[3]*Pt.tele;De.rotation.y=-ha,xt.rotation.y=-(fa-ha),Bn.position.x=el,ci.position.x=Pt.l2+el,ci.rotation.y=-(Ua-fa),Kn.rotation.y=Ua;{let ui=Math.cos(ha),Xn=Math.sin(ha),Gi=Math.cos(fa),Ci=Math.sin(fa),Ks=Math.cos(Ua),yr=Math.sin(Ua),nn=Pt.sx+Pt.l1*ui,Wi=Pt.sz+Pt.l1*Xn,Na=Pt.l2+el,Zr=nn+Na*Gi,mo=Wi+Na*Ci,Dr=ys.hub,Yr=ys.knick,Mr=ys.kopf,nl=Yr.beta+fa;en($n[0],Pt.sx+Dr.fuss[0],Pt.sz+Dr.fuss[1],Pt.sx+Dr.arm[0]*ui-Dr.arm[1]*Xn,Pt.sz+Dr.arm[0]*Xn+Dr.arm[1]*ui),en($n[1],Pt.sx+jt[0]*ui-jt[1]*Xn,Pt.sz+jt[0]*Xn+jt[1]*ui,nn+Yr.b*Math.cos(nl),Wi+Yr.b*Math.sin(nl)),en($n[2],Zr+Mr.fuss[0]*Gi-Mr.fuss[1]*Ci,mo+Mr.fuss[0]*Ci+Mr.fuss[1]*Gi,Zr+Mr.arm[0]*Ks-Mr.arm[1]*yr,mo+Mr.arm[0]*yr+Mr.arm[1]*Ks)}let da=Da(Fi),tl=da[0]+Pt.kopf/2,Hl=U*r((tl-qc)/(U-qc),0,1);ft.position.y=Mi,Ko.forEach(ui=>{ui.rotation.x=-Dn/.56}),pe.target.position.set(y-3.2,Mi+1.6,1.2),pe.position.copy(pe.target.position).addScaledVector(ht,22),Et&&(pe.shadow.needsUpdate=tn>.001);{let ui=Pa.attributes.position.array,Xn=Fs.uStartY.value+.4,Gi=Math.min(Xn,Yi+.3),Ci=Fs.uX0.value,Ks=Fs.uX1.value;for(let yr=0;yr<la;yr++){let nn=P(Xn,Gi,yr/la),Wi=P(Xn,Gi,(yr+1)/la),Na=Q*ee(nn-G),Zr=Q*ee(Wi-G);ui.set([Ci+Na,nn,.15,Ci+Zr,Wi,.15,Ks+Na,nn,.15,Ks+Zr,Wi,.15],yr*12)}Pa.attributes.position.needsUpdate=!0,us.material.opacity=.85*Lr*s(.3,1.2,Xn-Gi)*(1-Xe)}Fs.uZeit.value=N.zeit,Fs.uKopfY.value=Yi,Fs.uSchnitt.value=Lr,Fs.uFrontY.value=-N.front,Fs.uDa.value=(l?.7:.55)*s(fn(.9),fn(1.92),J)*(1-Xe);{let ui=Math.hypot(t.position.x-j,t.position.y-G),Xn=1-.86*s(11,19,ui);qe.color.setScalar(3.4*Xn),qe.envMapIntensity=.3*Xn,Tt.intensity=36*Xn}let up=xi.attributes.position.array,Xc=Math.max(tl,.02);up.set([0,cs,.04,Xc,cs,.04,0,cs-.28,.04,0,cs+.28,.04,Xc,cs-.28,.04,Xc,cs+.28,.04]),xi.attributes.position.needsUpdate=!0;let bs=s(fn(2.46),fn(2.69),J)*(1-s(fn(6.55),fn(6.8),J));ri.material.opacity=bs*.75;let Fa=Hl.toFixed(2).replace(".",",")+" m";if(Fa!==Bl&&(Bl=Fa,Ft.textContent=Fa),$o.style.opacity=(s(fn(2.3),fn(2.56),J)*(1-s(fn(3.71),fn(4.1),J))).toFixed(3),Is){let ui=Math.round(gh*s(fn(8.45),fn(8.85),J)),Xn=ui.toLocaleString("de-DE");Xn!==Jo&&(Jo=Xn,Is.textContent=Xn)}if(xe>0){let ui=po>=1.25?45:r(2*Math.atan(Math.tan(27*Ms)/po)/Ms,45,92),Xn=po<1,Gi=r((Xn?9.5:10.9)/(2*Math.tan(ui*Ms/2)*po),7.4,15.5),Ci=s(fn(2.37),fn(3.84),J),Ks=s(fn(4.29),fn(5.25),J),yr=s(fn(8.45),fn(9.9),J),nn=Gi*P(.84,1,Ci),Wi=1-s(wi.nah[0],wi.nah[1],J),Na=1-s(fn(1.73),fn(2.4),J),Zr=Xn?Ci:Math.max(Ci,.5*s(fn(2.11),fn(2.56),J)),mo=-S-Pt.sy-nn-.93*Dn-1.4*Ks-2.2*yr-Wi*(Xn?5.5:6.2),Dr=y-P(.9,Xn?4:3.45,Zr)-1.3*Ks+N.zx*.35+Wi*(Xn?1.2:3.4),Yr=P(1.8,1.95,Ci)+1.2*Ks+.8*yr-N.zy*.2+Math.sin(N.zeit*.31)*.03-Wi*.45;Ia.set(Dr,mo,Yr),Qo.set(y-P(.7,Xn?4.1:3.55,Zr)+Wi*.4,Mi-Pt.sy,P(2,1.5,Ci)-.45*Ks-Na*1.9),zl.set(0,0,1),T&&(Ia.set(y-T[0],Mi-T[1],T[2]),Qo.set(y-T[3],Mi-T[4],T[5])),qr.copy(t.position),ho.copy(t.quaternion),kl.lookAt(Ia,Qo,zl),La.setFromRotationMatrix(kl);let Mr=Math.max(Ia.y,qr.y),nl=P(Mr,Ia.y,s(wi.an[1]-fn(.16),wi.an[1],J));t.position.copy(qr).lerp(Ia,xe),J<fn(3.2)&&(t.position.y=P(qr.y,nl,s(wi.an[0],wi.an[0]+fn(.128),J))),t.quaternion.copy(ho).slerp(La,xe)}Zi.style.opacity=bs.toFixed(3)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(r);function o(u){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",u)}if(i.classList.contains("ruhig")){o("ruhig");return}let c=null;try{c=document.createElement("canvas").getContext("webgl2")}catch{}if(!c){o("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),p=X,g=(u,M,w)=>new p(u,M,w),_=Math.PI*2,v=(u,M,w)=>Math.min(w,Math.max(M,u)),x=(u,M,w)=>{let f=v((w-u)/(M-u),0,1);return f*f*(3-2*f)},T=(()=>{let u=20261203;return()=>(u=u*1664525+1013904223>>>0,u/4294967296)})(),S=()=>{let u=0;for(let M=0;M<4;M++)u+=T();return(u-2)*.87},y=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(u=>new on().setRGB(u[0],u[1],u[2],Oi));function V(u,M){u=v(u,0,1)*6;let w=Math.min(5,Math.floor(u));return(M||new on).copy(y[w]).lerp(y[w+1],u-w)}Object.keys(qs.spektrum||{}).forEach(function(u){let M=qs.spektrum[u],w=new on().setStyle(M[0],Oi),f={};w.getRGB(f,Oi);let L=Math.max(f.r,f.g,f.b,.001);w.setRGB(f.r/L,f.g/L,f.b/L,Oi),y[+u]&&y[+u].lerp(w,v(+M[1],0,1))});let U=new on(1,.97,.92),I=u=>1.47+.15*u,j=1.05,G={x:0,z:.34};function Q(u){let M=[];for(let w=0;w<3;w++){let f=u+w*_/3;M.push([G.x+j*Math.cos(f),G.z+j*Math.sin(f)])}return M}function ee(u,M,w,f,L,Y){let K=-(u*w+M*f),le=L/Y,te=1-le*le*(1-K*K);if(te<0)return null;let Se=le*K-Math.sqrt(te);return[le*u+Se*w,le*M+Se*f]}function B(u,M){let w=Q(u),f=-50,L=0,Y=1,K=0,le=!1,te=[];for(let Se=0;Se<6;Se++){let de=null;for(let ve=0;ve<3;ve++){let Ze=w[ve],We=w[(ve+1)%3],st=We[0]-Ze[0],nt=We[1]-Ze[1],Ae=Y*nt-K*st;if(Math.abs(Ae)<1e-9)continue;let dt=((Ze[0]-f)*nt-(Ze[1]-L)*st)/Ae,Un=((Ze[0]-f)*K-(Ze[1]-L)*Y)/Ae;if(dt>1e-6&&Un>=0&&Un<=1&&(!de||dt<de.t)){let kt=nt,ut=-st,_t=Math.hypot(kt,ut);kt/=_t,ut/=_t;let Ot=(Ze[0]+We[0])/2-G.x,Ct=(Ze[1]+We[1])/2-G.z;kt*Ot+ut*Ct<0&&(kt=-kt,ut=-ut),de={t:dt,nx:kt,nz:ut,s:Un,k:ve}}}if(!de)return null;if(f+=Y*de.t,L+=K*de.t,te.push([f,L,de.s,de.k]),le){let ve=ee(Y,K,-de.nx,-de.nz,M,1);if(ve)return{ein:te[0],aus:[f,L],d:ve};let Ze=Y*de.nx+K*de.nz;Y-=2*Ze*de.nx,K-=2*Ze*de.nz}else{let ve=ee(Y,K,de.nx,de.nz,1,M);if(!ve)return null;Y=ve[0],K=ve[1],le=!0}}return null}let P=0,Z=9;for(let u=-Math.PI;u<Math.PI;u+=.002){let M=B(u,I(.5));if(!M)continue;let w=Math.atan2(M.d[1],M.d[0]);w>.2&&w<Z&&M.ein[2]>.3&&M.ein[2]<.7&&(Z=w,P=u)}let q={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:qs.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},me=u=>v((u-q.geburt[0])/(q.geburt[1]-q.geburt[0]),0,1),pe=q.bruch,Oe=q.ideen[1]+8e-4,ye={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(qs.worte){let u=qs.worte;u.funke&&(ye.funke=u.funke),u.fest&&u.fest.length&&(ye.fest=u.fest),u.linie&&u.linie.length===8&&(ye.linie=u.linie),u.versteckt&&u.versteckt.length&&(ye.versteckt=u.versteckt.concat(ye.versteckt.slice(0,u.allgemeineDazu||0)))}let tt=qs.konzept&&qs.konzept.length===7?qs.konzept:null,ue=7,Mt=l?.4:.25,ht=cp&&cp.baue?cp:null,Et=.875,$t=ht?ht.weg*100/1400:0,On=1+$t,ze=u=>u>Et?u+$t:u,et=u=>u<=Et?u:u<=Et+$t?Et:u-$t,Gt=u=>$t?v((u-Et)/$t,0,1):0,Ye=u=>/^s3:/.test(u)?Et+parseFloat(u.slice(3))*$t:ze(+u),Ut=-22,bn=[28,45],Dt=60,Wn=ht?ht.laenge:0,we=Dt+Wn,lt=-18.5,O=-4.6,Jt=-8.6,at=3.6,zt=1.1,mt=u=>at*(1-.93*x(Jt,O,u)),Ht=Ut+.8,yt=lt-.75,z=yt+.3,C=2.6,fe=8,Le=1.26,He=l?1.4:1.9,ke=.55,Qt=z+C+2.45,wt=u=>Qt+u*Le,At=8.6,Hn=1,it=.35,he=1.5,Zt=9.4,cn=1,Te=Zt+(ue-1)*cn,un=u=>At+(u-3)*Hn,gn=u=>he*(u-3)*(u-3)/9,si=u=>2*he*(u-3)/(9*Hn),oe=u=>Zt+u*cn,gt=Math.ceil(we/Mt)+1,Ce=Math.ceil((Te+2)/Mt)+1,Ge=u=>u/(ue-1),bt=[];for(let u=0;u<ue;u++)bt.push(B(P,I(Ge(u))));let vt=bt[0].ein[0],Vt=[{s:bn[0],b:5.2,h:3.25,u:.05,leit:0,leitText:qs.leit&&qs.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:bn[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:qs.leit&&qs.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Vt.forEach(u=>{u.oben_s=u.s-u.h/2,u.unten_s=u.s+u.h/2,u.farbe=V(u.u)});let di=Vt[1].unten_s+5,pi=Vt.slice(),Nn=ht?{s:di+(ht.zone[0]+ht.zone[1])/2,b:ht.breite,h:ht.zone[1]-ht.zone[0],oben_s:di+ht.zone[0],unten_s:di+ht.zone[1],leit:ht.leit,leitText:qs.station&&qs.station.leitText||""}:null;Nn&&pi.push(Nn);let Si=new Float32Array(ue),ns=l?Te+1.05:Te+(tt?2.3:.15);function qo(u,M,w){let f=pi[u];return M!==f.leit?0:u===pi.length-1?1-x(f.unten_s+.6,f.unten_s+3,w):1}let Xo=g(),Xs=g(),Zs=[0,0,0,0];function Aa(u,M,w){let f=M.d[1]/M.d[0],L=M.aus[1],Y=M.aus[0],K=un(u),le=oe(u),te=2*(Y+(K-L)/f)-le,Se=Math.max(le-te,.5),de=v((w-te)/Se,0,1);return w<=te?(Zs[0]=L+f*(w-Y),Zs[1]=f):w>=le?(Zs[0]=K,Zs[1]=0):(Zs[0]=L+f*(te-Y)+f*(w-te-Se*de*de*de*(1-.5*de)),Zs[1]=f*(1-de*de*(3-2*de))),Zs[2]=de,Zs[3]=gn(u)*x(te,le+1.5,w),Zs}function Ra(u,M,w,f,L){let Y=w[u],K=x(1.5,6,M),le=(Y.aus[0]+Y.d[0]*M)*(1-K)+M*K,te=Aa(u,Y,le),Se=te[0],de=te[1],ve=te[2],Ze=te[3],We=u===3?0:Ze/gn(u);f.set(Se,-le,Ze),L.set(1,de,si(u)*We+.42*Math.sin(Math.PI*ve)).normalize();let st=u<ue-1?u+1:u-1;te=Aa(st,w[st],le);let nt=Math.max(.012,Math.hypot(te[0]-Se,te[3]-Ze)/Math.sqrt(1+de*de)*.52),Ae=Math.min(nt,it)*(1+(u===Vt[0].leit?.78:.55)*Si[u]*x(Zt-1.2,Zt-.2,M)),dt=1-x(.8,1.15,nt/it);for(let ut=0;ut<pi.length;ut++){let _t=pi[ut],Ot=ut===pi.length-1;if(M<_t.oben_s-7||!Ot&&M>_t.unten_s+6.4)continue;let Ct=x(_t.oben_s-7,_t.oben_s-.8,M)*(Ot?1:1-x(_t.unten_s+.8,_t.unten_s+6.4,M)),Me=0,vn=0;for(let kn=0;kn<ue;kn++){let $e=1+1.4*qo(ut,kn,M);Me+=$e,kn<u&&(vn+=$e)}let Lt=1+1.4*qo(ut,u,M);Xo.set(At+((vn+Lt/2)/Me-.5)*_t.b,-M,-.06),f.lerp(Xo,Ct),Xs.set(1,0,0),L.lerp(Xs,Ct).normalize(),Ae+=(Lt/Me*_t.b/2*1.02-Ae)*Ct,dt=Math.max(dt,Ct)}let Un=pi[pi.length-1].unten_s+.8,kt=v((M-Un)/(we-.15-Un),0,1);return kt>0&&(f.x+=(At-f.x)*kt,f.z*=1-kt,Ae=Math.max(.012,Ae*(1-kt)*(1+1.8*kt))),[Ae,dt]}let ft=new Float32Array(gt*ue*4),Vr=new Float32Array(gt*ue*4),vr=g(),oa=g(),Gr=bt;function Zo(u,M){Gr=u;for(let w=0;w<ue;w++)for(let f=0;f<M;f++){let L=Ra(w,f*Mt,u,vr,oa),Y=(w*gt+f)*4;ft[Y]=vr.x,ft[Y+1]=vr.y,ft[Y+2]=vr.z,ft[Y+3]=L[0],Vr[Y]=oa.x,Vr[Y+1]=oa.y,Vr[Y+2]=oa.z,Vr[Y+3]=L[1]}}Zo(bt,gt);function Nl(u){let M=new Tc(u,gt,ue,gr,kr);return M.minFilter=M.magFilter=Vs,M.needsUpdate=!0,M}let Yo=Nl(ft),Ko=Nl(Vr),Ca=!1;function D(u,M){let[w,f]=Vt,L=Nn,Y=1-Math.exp(-M*7),K=[x(ns,ns+.6,u)*(1-x(w.unten_s+2,w.unten_s+4,u)),x(w.unten_s+5.15,w.unten_s+5.75,u)*(1-x(f.unten_s+2,f.unten_s+4,u))];L&&K.push(x(f.unten_s+5.15,f.unten_s+5.75,u)*(1-x(L.unten_s+2,L.unten_s+4,u)));let le=!1,te=new Float32Array(ue);pi.forEach((Se,de)=>{te[Se.leit]=Math.max(te[Se.leit],K[de])}),pi.map(Se=>Se.leit).filter((Se,de,ve)=>ve.indexOf(Se)===de).forEach(Se=>{let de=Si[Se]+(te[Se]-Si[Se])*Y;Math.abs(te[Se]-de)<.002&&(de=te[Se]),de!==Si[Se]&&(Si[Se]=de,le=!0)}),De.uLeitA.value=Si[w.leit],De.uLeitB.value=Si[f.leit],De.uLeitC.value=L&&L.leit!==w.leit&&L.leit!==f.leit?Si[L.leit]:0,(le||!Ca)&&(Ca=!0,Zo(Gr,gt),Yo.needsUpdate=!0,Ko.needsUpdate=!0)}let se=new tp({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),_e=window.devicePixelRatio||1,ge=Math.min(_e,l?1.5:2),ce=Math.min(_e,l?1:1.25),Qe=(function(){let u=[ge];[1.5,1.25,1].forEach(f=>{f<u[u.length-1]-.01&&f>=ce-.01&&u.push(f)});let M=u.map(f=>({pr:f,schein:1,menge:1})),w=u[u.length-1];return M.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),M})(),Tt=1;se.setPixelRatio(Qe[0].pr),se.setClearColor(0,1);let ct=new Ml,qe=new Us(45,1,.05,300),De={uFront:{value:Ut},uZeit:{value:0},uMaus:{value:new Je(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:y},tC:{value:Yo},tB:{value:Ko},uWelle0:{value:new jn(0,0,0,-99)},uWelle1:{value:new jn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new jn(0,22,0,0)},uStrahlL:{value:new jn(0,0,0,0)},uRingL:{value:new jn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},jt=(u,M)=>{let w={};return u.forEach(f=>{w[f]=De[f]}),Object.assign(w,M||{})},xt={blending:zr,depthWrite:!1,depthTest:!1,transparent:!0},_n=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Bn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,ci=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,Kn=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,$n=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${gt}.0; const float NB = ${ue}.0; const float DS = ${Mt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Vt[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Vt[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${Nn?Nn.leit:99}.0))) * uLeitC) * smoothstep(${(Zt-1.2).toFixed(2)}, ${(Zt-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(Zt-1.2).toFixed(2)}, ${(Zt-.2).toFixed(2)}, s); }`;(function(){let u=ue*gt*2,M=new Float32Array(u),w=new Float32Array(u),f=new Float32Array(u),L=[];for(let kt=0,ut=0;kt<ue;kt++)for(let _t=0;_t<gt;_t++)for(let Ot=0;Ot<2;Ot++,ut++)M[ut]=_t*Mt,w[ut]=Ot?1:-1,f[ut]=kt;for(let kt=0;kt<ue;kt++)for(let ut=0;ut<gt-1;ut++){let _t=(kt*gt+ut)*2;L.push(_t,_t+1,_t+2,_t+1,_t+3,_t+2)}let Y=new ei;Y.setAttribute("position",new Kt(new Float32Array(u*3),3)),Y.setAttribute("aS",new Kt(M,1)),Y.setAttribute("aU",new Kt(w,1)),Y.setAttribute("aI",new Kt(f,1)),Y.setIndex(L);let K=new Pn(Y,new In(Object.assign({side:Qi,uniforms:jt(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:_n+Bn+$n+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:_n+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},xt)));K.frustumCulled=!1,K.renderOrder=3,ct.add(K),De.bandHell=K.material.uniforms.uHell;let le=l?900:2600,te=le*2,Se=new Float32Array(te),de=new Float32Array(te),ve=new Float32Array(te),Ze=new Float32Array(te),We=new Float32Array(te),st=new Float32Array(te);for(let kt=0;kt<le;kt++){let ut=Math.floor(T()*ue),_t=T()*we,Ot=(T()*2-1)*.95,Ct=1.6+T()*3.4,Me=T()*100;for(let vn=0;vn<2;vn++){let Lt=kt*2+vn;Se[Lt]=ut,de[Lt]=_t,ve[Lt]=Ot,Ze[Lt]=Ct,We[Lt]=Me,st[Lt]=vn}}let nt=new ei;nt.setAttribute("position",new Kt(new Float32Array(te*3),3)),[["aI",Se],["aS0",de],["aU",ve],["aV",Ze],["aK",We],["aEnde",st]].forEach(kt=>nt.setAttribute(kt[0],new Kt(kt[1],1)));let Ae=kt=>new In(Object.assign({uniforms:jt(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:_n+Bn+$n+ci+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${we.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${kt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:kt?Kn+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},xt)),dt=new Cr(nt,Ae(!1)),Un=new zo(nt,Ae(!0));dt.frustumCulled=Un.frustumCulled=!1,dt.renderOrder=Un.renderOrder=4,ct.add(dt,Un),De.flussGroesse=Un.material.uniforms.uGroesse})();let en=(function(){let u=l?240:420,M=u*2,w=new Float32Array(M),f=new Float32Array(M),L=[],Y=z-.3,K=vt+.02;for(let de=0;de<u;de++)for(let ve=0;ve<2;ve++)w[de*2+ve]=Y+(K-Y)*de/(u-1),f[de*2+ve]=ve?1:-1;for(let de=0;de<u-1;de++){let ve=de*2;L.push(ve,ve+1,ve+2,ve+1,ve+3,ve+2)}let le=new ei;le.setAttribute("position",new Kt(new Float32Array(M*3),3)),le.setAttribute("aS",new Kt(w,1)),le.setAttribute("aSeite",new Kt(f,1)),le.setIndex(L);let te=[];for(let de=0;de<fe;de++)te.push(new jn(99,0,99,0));let Se=new Pn(le,new In(Object.assign({side:Qi,uniforms:jt(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:te}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:_n+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${fe}];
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
          I *= smoothstep(${(z-.06).toFixed(3)}, ${(z+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},xt)));return Se.frustumCulled=!1,Se.renderOrder=6,Se.visible=!1,ct.add(Se),Se})(),xi=.46,ri=g(1,0,0),cs=g(0,Math.sin(xi),-Math.cos(xi)),xr=g(0,Math.cos(xi),Math.sin(xi)),Vi=l?.7:1.02,Wr=.085,qn=new Pn(new os(2*Vi+1.8,2*Vi+1.8),new In(Object.assign({side:Qi,uniforms:{uZeit:De.uZeit,uR:{value:Vi},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Vi+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_n+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},xt)));qn.rotation.x=-Math.PI/2+xi,qn.renderOrder=5,qn.frustumCulled=!1,qn.visible=!1,ct.add(qn);let Li=new Pn(new os(1,1),new In(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},xt)));Li.renderOrder=11,Li.frustumCulled=!1,Li.visible=!1,ct.add(Li);let Di=new Pn(new os(16,16),new In(Object.assign({side:Qi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},xt)));Di.rotation.x=-Math.PI/2+xi,Di.renderOrder=8,Di.frustumCulled=!1,Di.visible=!1,ct.add(Di);let hi=ye.linie.map((u,M)=>({text:u,j:M,seite:M%2?-1:1,p:[g(),g(),g(),g()],z:new jn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Xi=(function(){let u=l?56:90,M=fe*u*2,w=new Float32Array(M),f=new Float32Array(M),L=new Float32Array(M),Y=[];for(let Se=0,de=0;Se<fe;Se++)for(let ve=0;ve<u;ve++)for(let Ze=0;Ze<2;Ze++,de++)w[de]=Se,f[de]=ve/(u-1),L[de]=Ze?1:-1;for(let Se=0;Se<fe;Se++)for(let de=0;de<u-1;de++){let ve=(Se*u+de)*2;Y.push(ve,ve+1,ve+2,ve+1,ve+3,ve+2)}let K=new ei;K.setAttribute("position",new Kt(new Float32Array(M*3),3)),K.setAttribute("aJ",new Kt(w,1)),K.setAttribute("aT",new Kt(f,1)),K.setAttribute("aSeite",new Kt(L,1)),K.setIndex(Y);let le=Se=>hi.map(de=>de.p[Se]),te=new Pn(K,new In(Object.assign({side:Qi,uniforms:jt(["uFront","uZeit"],{uP0:{value:le(0)},uP1:{value:le(1)},uP2:{value:le(2)},uP3:{value:le(3)},uZ:{value:hi.map(Se=>Se.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${fe}]; uniform vec3 uP1[${fe}]; uniform vec3 uP2[${fe}]; uniform vec3 uP3[${fe}]; uniform vec4 uZ[${fe}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:_n+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},xt)));return te.frustumCulled=!1,te.renderOrder=6,te.visible=!1,ct.add(te),te})();function Fs(u,M,w){let f=1-M,[L,Y,K,le]=u.p;return w.set(f*f*f*L.x+3*f*f*M*Y.x+3*f*M*M*K.x+M*M*M*le.x,f*f*f*L.y+3*f*f*M*Y.y+3*f*M*M*K.y+M*M*M*le.y,f*f*f*L.z+3*f*f*M*Y.z+3*f*M*M*K.z+M*M*M*le.z)}function Ys(u){hi.forEach(function(M,w){let f=wt(w),L=(u?.98:1.5)+(u?.1:.2)*(w*7%3)/2,Y=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(u?.45:1),K=(u?1.75:2.05)+.14*(w*5%3),[le,te,Se,de]=M.p;if(de.set(0,-(f-ke),0),le.set(M.seite*L,de.y+K,Y),te.set(le.x*.42,le.y-.22,le.z*.42),Se.copy(de),Se.y+=.95,a){let ve=new X,Ze=0,We=1;for(let Ae=0;Ae<22;Ae++){let dt=(Ze+We)/2;Fs(M,dt,ve),Math.hypot(ve.x,ve.z)>.09?Ze=dt:We=dt}Fs(M,We,ve),M.pT=(M.pT||new X).copy(ve);let st=0,nt=1;for(let Ae=0;Ae<22;Ae++){let dt=(st+nt)/2;dt*dt*(3-2*dt)*.55+dt*.45<We?st=dt:nt=dt}M.vor=(1-nt)*He}})}let la=kl();la.visible=!1;let Pa=l?8:16,us=14,ca=(function(){let u=Pa*(us+1)*2,M=new Float32Array(u*3),w=new Float32Array(u*3),f=new Float32Array(u),L=new Float32Array(u),Y=new Float32Array(u),K=new Float32Array(u),le=[];for(let ve=0;ve<Pa;ve++)for(let Ze=0;Ze<=us;Ze++)for(let We=0;We<2;We++){let st=(ve*(us+1)+Ze)*2+We;f[st]=We?1:-1,L[st]=Ze/us}for(let ve=0;ve<Pa;ve++)for(let Ze=0;Ze<us;Ze++){let We=(ve*(us+1)+Ze)*2;le.push(We,We+1,We+2,We+1,We+3,We+2)}let te=new ei;te.setAttribute("position",new Kt(M,3).setUsage(Or)),te.setAttribute("aTan",new Kt(w,3).setUsage(Or)),te.setAttribute("aSeite",new Kt(f,1)),te.setAttribute("aK",new Kt(L,1)),te.setAttribute("aA",new Kt(Y,1).setUsage(Or)),te.setAttribute("aB",new Kt(K,1).setUsage(Or)),te.setIndex(le);let Se=new Pn(te,new In(Object.assign({side:Qi,uniforms:jt(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},xt)));Se.frustumCulled=!1,Se.renderOrder=7,Se.visible=!1,ct.add(Se);let de=[];for(let ve=Pa-1;ve>=0;ve--)de.push(ve);return{m:Se,g:te,pos:M,tan:w,aa:Y,bb:K,frei:de}})();function Wc(){return ca.frei.length?ca.frei.pop():-1}function mh(u){u.schweif>=0&&(ca.frei.push(u.schweif),u.schweif=-1)}let $o=[-1,-.9,1.5,1.6],Zi=l?88:156,Ft=[],Is=new ei,gh=new Float32Array(Zi*6),Bl=new Float32Array(Zi*2),Jo=new Float32Array(Zi*2),Ia=new Float32Array(Zi*2),Qo=new Float32Array(Zi*2);(function(){let u=ye.ideen,M=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],f=0,L=0;for(let K=0;K<Zi;K++){let le=(K+T()*.8)/Zi,te=!1,Se=le<.55?.26+.58*le/.55:.84+.145*(le-.55)/.45,de,ve,Ze;if(te)de=M[K][0],ve=M[K][1],Ze=M[K][2];else{let vn=T()*_,Lt=(.55+.45*T())*(.85+.75*Se);de=Math.cos(vn)*Lt*(l?1:1.3),ve=Math.sin(vn)*Lt*(l?1.5:1),ve<.12&&(ve=.12+(.12-ve)*.7),Ze=S()*1}let We=Se-.25*T()*T(),st=T()*_,nt=Math.acos(T()*2-1),Ae=(l?1.3:1.75)+Math.pow(T(),.8)*(l?1.25:2.15),dt=g(Math.sin(nt)*Math.cos(st)*Ae*(l?.85:1.25),Math.cos(nt)*Ae,Math.sin(nt)*Math.sin(st)*Ae);dt.y<0?dt.y*=.4:l&&(dt.y*=1.4);let Un="",kt=Se>.84?.1+.04*T():.14+.04*T(),ut=T()*100,_t=T(),Ot=Math.pow(T(),2.6),Ct=.62+.45*_t+1*Ot,Me=.42+1.9*Ot;Ft.push({g:Se,auf:Math.max(0,Se-We),reise:kt,ab:g(de,ve,Ze),heim:g(),weit:dt,k:ut,gr:Ct,hell:Me,text:Un,versteckt:!te,sicht:0,ort:g(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Ia[K*2+1]=1}Ft.forEach(function(K){let le=K.k*.6180339%1;K.geb=v(Math.min(.74*le,.06+1.5*(K.g-K.reise)-.1),0,.74)}),Is.setAttribute("position",new Kt(gh,3).setUsage(Or)),Is.setAttribute("aA",new Kt(Bl,1).setUsage(Or)),Is.setAttribute("aG",new Kt(Jo,1)),Is.setAttribute("aEnde",new Kt(Ia,1)),Is.setAttribute("aS",new Kt(Qo,1).setUsage(Or));for(let K=0;K<Zi;K++)Jo[K*2]=Jo[K*2+1]=Ft[K].gr;let Y=new Float32Array(Zi*2);for(let K=0;K<Zi;K++)Y[K*2]=Y[K*2+1]=Ft[K].k;Is.setAttribute("aK",new Kt(Y,1))})();let zl=(function(){let u=f=>new In(Object.assign({uniforms:jt(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:_n+Bn+ci+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${f?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${f?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:f?Kn+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},xt)),M=new zo(Is,u(!0)),w=new Cr(Is,u(!1));return M.frustumCulled=w.frustumCulled=!1,M.renderOrder=w.renderOrder=7,ct.add(M,w),De.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:w}})(),qr=(function(){let u=l?3200:8200,M=new Float32Array(u*3),w=new Float32Array(u),f=new Float32Array(u),L=new Float32Array(u);for(let de=0;de<u;de++){let ve=Ut-12+T()*(we-Ut+26),Ze=ve<3,We=(Ze?5.2:5)+Math.pow(T(),.65)*17,st=T()*_;Ze&&Math.sin(st)*We>1.2&&(st=-st),M.set([Math.cos(st)*We+At*x(1,9,ve),-ve,Math.sin(st)*We],de*3),w[de]=T()*100,f[de]=(.2+T()*.42)*(1+1.6*x(0,we,ve)),L[de]=ve<0?0:x(0,20,ve)*(T()<.55?1:0)}let Y=new ei;Y.setAttribute("position",new Kt(M,3)),Y.setAttribute("aK",new Kt(w,1)),Y.setAttribute("aH",new Kt(f,1)),Y.setAttribute("aF",new Kt(L,1));let K={value:1},le=()=>{let de=new zo(Y,new In(Object.assign({uniforms:jt(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:K,uDa:{value:1}}),vertexShader:_n+Bn+ci+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Kn+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},xt)));return de.frustumCulled=!1,de.renderOrder=1,ct.add(de),de},te=le(),Se=le();return Se.visible=!1,De.leereGroesse=K,{a:te,b:Se}})(),ho=(function(){let u=l?1300:3400,M=l?8:20,w=l?260:620,f=u+M+w,L=new Float32Array(f*3),Y=new Float32Array(f),K=new Float32Array(f),le=new Float32Array(f);for(let We=0;We<u;We++){let st=T()<.2,nt=st?Ut-5+T()*(z+5-Ut+5):Ut-3+T()*(vt+.5-Ut+3),Ae=st?3.8+T()*5.4:.3+3.3*T(),dt=T()*_,Un=Math.cos(dt)*Ae,kt=Math.sin(dt)*Ae;kt>.8&&Math.abs(Un)<2.4&&(kt=-kt),L.set([Un,-nt,kt],We*3),Y[We]=T()*100,K[We]=.35+.9*Math.pow(T(),2.2)}{let We=(nt,Ae)=>{let dt=Math.sin(nt*12.9898+Ae*78.233)*43758.5453;return dt-Math.floor(dt)},st=(Ht+yt)/2;for(let nt=0;nt<M;nt++){let Ae=u+nt,dt=We(nt,1)*2-1,Un=We(nt,2)*_,kt=Math.sqrt(1-dt*dt),ut=4.3+1.2*We(nt,3),_t=kt*Math.cos(Un),Ot=kt*Math.sin(Un)*.8,Ct=dt;Ct>.55&&(Ct=-Ct),L.set([_t*ut,-st+Ot*ut,Ct*ut],Ae*3),Y[Ae]=We(nt,4)*100,K[Ae]=4+3*We(nt,5)}for(let nt=0;nt<w;nt++){let Ae=u+M+nt,dt=We(nt,6)*_,Un=(We(nt,7)<.7?.17:.5)*Math.sqrt(We(nt,8)),kt=z+.2+We(nt,9)*(vt+.1-z-.2);L.set([Math.cos(dt)*Un,-kt,Math.sin(dt)*Un],Ae*3),Y[Ae]=We(nt,10)*100,K[Ae]=1,le[Ae]=1}}let te=new ei;te.setAttribute("position",new Kt(L,3)),te.setAttribute("aK",new Kt(Y,1)),te.setAttribute("aH",new Kt(K,1)),te.setAttribute("aT",new Kt(le,1));let Se={value:1},de=()=>{let We=new zo(te,new In(Object.assign({uniforms:jt(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:Se,uHell:{value:1}}),vertexShader:_n+Bn+ci+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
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
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Kn+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},xt)));return We.frustumCulled=!1,We.renderOrder=2,ct.add(We),We},ve=de(),Ze=de();return Ze.visible=!1,De.staubGroesse=Se,{a:ve,b:Ze}})(),La=new Pn(new so(150,40,20),new In({side:ls,depthWrite:!1,depthTest:!1,blending:zr,transparent:!0,uniforms:jt(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_n+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));La.renderOrder=0,La.frustumCulled=!1,ct.add(La);function kl(){let u=new Pn(new os(1,1),new In(Object.assign({uniforms:{uZeit:De.uZeit,uSp:De.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Je(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:_n+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},xt)));return u.frustumCulled=!1,u.renderOrder=9,ct.add(u),u}function Ol(u,M,w,f,L){let Y=u.material.uniforms,K=2*(f*3.2+36);Y.uKern.value=w,Y.uHof.value=f,Y.uPx.value=K,u.position.copy(M),u.scale.setScalar(K*L)}let _r=kl(),ua=kl(),jo=g(At,-we,0),Xr=1,fo=new mr;fo.position.set(G.z,-G.x,0);let Da=Q(P).map(u=>new Je(u[1]-G.z,-(u[0]-G.x))),qc=(function(){let u=new ra(Da),M=new io(u,{depth:2*Xr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-Xr+.07),M.computeVertexNormals(),M})(),po=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,N=new as(4,4,{type:Gs,depthBuffer:!1}),J=new In({transparent:!0,depthWrite:!1,depthTest:!1,side:ia,uniforms:{tHinter:{value:N.texture},uAufl:{value:new Je(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new X},uZeit:De.uZeit,uSp:De.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:_n+po+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Ee=new In(Object.assign({side:ls,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:po+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},xt)),xe=new Pn(qc,J),Xe=new Pn(qc,Ee);xe.renderOrder=12,Xe.renderOrder=8;let Be=(function(){let u=[],M=[],w=[];for(let le=0;le<3;le++){let te=Da[le],Se=Da[(le+1)%3];w.push([te.x,te.y,Xr,Se.x,Se.y,Xr])}for(let le=0;le<3;le++){let te=Da[le];w.push([te.x,te.y,Xr,te.x,te.y,-Xr])}for(let le=0;le<3;le++){let te=Da[le],Se=Da[(le+1)%3];w.push([te.x,te.y,-Xr,Se.x,Se.y,-Xr])}let f=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],L=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((le,te)=>{let Se=te<3?f[te]:te<6?.54:[.7,.8,.9][te-6],de=te<3?L[te]:te<6?.7:[.8,.9,1][te-6];u.push(...le),M.push(Se,de)});let Y=new ei;Y.setAttribute("position",new Vn(u,3)),Y.setAttribute("aL",new Vn(M,1));let K=new Cr(Y,new In(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},xt)));return K.renderOrder=13,K})();fo.add(Xe,xe,Be),ct.add(fo);let Rt=new ei,Ln=new Float32Array((ue+1)*2*3),tn=new Float32Array((ue+1)*2*3),Wt=new Float32Array((ue+1)*2),hn=new on;{let u=[];for(let M=0;M<ue;M++){let w=M*2;u.push(w,w+1,w+2,w+1,w+3,w+2)}Rt.setIndex(u);for(let M=0;M<=ue;M++)V((M-.5)/(ue-1),hn).lerp(U,.35),tn.set([1,.97,.92],M*6),tn.set([hn.r,hn.g,hn.b],M*6+3),Wt[M*2]=0,Wt[M*2+1]=1}Rt.setAttribute("position",new Kt(Ln,3).setUsage(Or)),Rt.setAttribute("color",new Kt(tn,3)),Rt.setAttribute("aD",new Kt(Wt,1));let Ei=new Pn(Rt,new In(Object.assign({side:Qi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:De.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},xt)));Ei.frustumCulled=!1,Ei.renderOrder=10,ct.add(Ei);function mi(u){for(let w=0;w<=ue;w++){let f=u[Math.min(w,ue-1)],L=u[Math.max(w-1,0)],Y=(w/ue-.5)*2*.07;Ln.set([f.ein[1]+Y,-f.ein[0],0],w*6);let K=(f.aus[1]+L.aus[1])/2,le=-(f.aus[0]+L.aus[0])/2,te=w===0?f.aus[1]-(u[1].aus[1]-f.aus[1])*.5:w===ue?L.aus[1]+(L.aus[1]-u[ue-2].aus[1])*.5:K,Se=w===0?-f.aus[0]+(u[1].aus[0]-f.aus[0])*.5:w===ue?-L.aus[0]-(L.aus[0]-u[ue-2].aus[0])*.5:le;Ln.set([te,Se,0],w*6+3)}Rt.attributes.position.needsUpdate=!0}mi(bt),J.uniforms.uEin.value.set(bt[0].ein[1],-bt[0].ein[0],0);let zn=g((bt[0].aus[1]+bt[ue-1].aus[1])/2,-(bt[0].aus[0]+bt[ue-1].aus[0])/2,0),Dn=new Pn(new os(15,15),new In(Object.assign({uniforms:{uZeit:De.uZeit,uSp:De.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:_n+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},xt)));Dn.position.copy(zn),Dn.frustumCulled=!1,Dn.renderOrder=14,ct.add(Dn);let Mi=new Pn(new os(56,56),new In(Object.assign({side:Qi,uniforms:{uSp:De.uSp,uZeit:De.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_n+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},xt)));Mi.position.copy(zn),Mi.frustumCulled=!1,Mi.renderOrder=14,ct.add(Mi);let Yi=[xe,Dn,Mi];function zi(u){let M=[];for(let w=0;w<ue;w++)M.push(B(u,I(Ge(w)))||bt[w]);Zo(M,Ce),Yo.needsUpdate=!0,Ko.needsUpdate=!0,mi(M)}let Fi=new Qu,Lr=null;function ha(){return Lr||(Lr=new Promise(function(u){try{let M=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(M),f=w?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&f<17){u(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(L){let Y=document.createElement("canvas");Y.width=1,Y.height=2;let K=Y.getContext("2d");K.drawImage(L,0,0);let le=K.getImageData(0,0,1,1).data;u(le[2]>200&&le[0]<50)},function(){u(!1)})}catch{u(!1)}}),Lr)}function fa(u,M){let w=new gs;w.colorSpace=Oi,w.anisotropy=4;let f=function(){let K=function(){try{se.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback(K,{timeout:1500}):setTimeout(K,60)},L=function(){Fi.load(u,function(K){w.image=K.image,w.flipY=!0,w.needsUpdate=!0,f()})},Y=function(){ha().then(function(K){if(!K){L();return}fetch(u).then(function(le){if(!le.ok)throw new Error(le.status);return le.blob()}).then(function(le){return createImageBitmap(le,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(le){w.image=le,w.flipY=!1,w.needsUpdate=!0,f()}).catch(L)})};return M>0?setTimeout(Y,M):Y(),w}let Ua=new Tc(new Uint8Array([6,7,10,255]),1,1);Ua.needsUpdate=!0,Vt.forEach(function(u){let M=new mr;M.position.set(At,-u.s,0),ct.add(M);let w=new Pn(new os(u.b,u.h),new In({transparent:!0,depthWrite:!1,depthTest:!1,blending:nd,blendSrc:id,blendDst:yc,uniforms:{uBild:{value:Ua},uBild2:{value:Ua},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:De.uZeit,uSp:De.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_n+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let f=new Pn(new os(u.b+5,u.h+5),new In(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:u.farbe},uB:{value:new Je(u.b/(u.b+5),u.h/(u.h+5))},uZeit:De.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},xt)));f.position.z=-.08,f.renderOrder=2,f.frustumCulled=!1,M.add(f,w);let L=new Pn(Mi.geometry,Mi.material.clone());L.position.z=-.12,L.renderOrder=14,L.frustumCulled=!1,L.visible=!1,M.add(L),u.ring=L,u.moment=-99,u.gruppe=M,u.flaeche=w.material.uniforms,u.schein=f.material.uniforms,u.auf=0,u.fern=0,u.fertig=!1});let el=["hero",1,2,4,5].map(u=>"/assets/img/ref-eh-"+u+".webp"),da=[],tl=0,Hl=0,up=fa(el[0]);Vt[0].flaeche.uBild.value=up;let Xc=fa("/assets/img/ref-golf-film.webp");Vt[1].flaeche.uBild.value=Xc;let bs=null,Fa=null;function ui(){bs||(bs=document.createElement("video"),bs.muted=!0,bs.loop=!0,bs.playsInline=!0,bs.setAttribute("playsinline",""),bs.preload="auto",bs.src="/assets/img/ref-golf-film.mp4",bs.addEventListener("playing",function(){Fa||(Fa=new Nu(bs),Fa.colorSpace=Oi,Vt[1].flaeche.uBild2.value=Fa)}))}let Xn=new as(4,4,{type:Gs,samples:l?0:4}),Gi=new rp(se,Xn);Gi.addPass(new ap(ct,qe));let Ci=new Vc(new Je(256,256),.5,.6,.78);Gi.addPass(Ci),(function(){let u=[1.36,2.45,3.53,4.6,5.7];Ci.separableBlurMaterials.forEach(M=>M.dispose()),Ci.separableBlurMaterials=u.map(function(M){let w=Math.ceil(M*3)+1,f=Ci.getSeperableBlurMaterial(w),L=[];for(let Y=0;Y<w;Y++)L.push(Math.exp(-.5*Y*Y/(M*M)));return f.uniforms.gaussianCoefficients.value=L,f}),Ci.threshold=.6,Ci.highPassUniforms.smoothWidth.value=.38})(),(function(){let u=Ci.compositeMaterial;Ci.radius=0,u.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],u.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Je(1,1))};let M=(L,Y)=>`bik(blurTexture${L}, vUv, uTexel[${Y}])`,w=L=>`texture2D(blurTexture${L}, vUv)`;u.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${w(1)} + bloomFactors[1] * ${l?w(2):M(2,1)} + bloomFactors[2] * ${M(3,2)}
        + bloomFactors[3] * ${M(4,3)} + bloomFactors[4] * ${M(5,4)}); }`,u.needsUpdate=!0;let f=Ci.setSize.bind(Ci);Ci.setSize=function(L,Y){f(Math.max(8,Math.round(L*Tt)),Math.max(8,Math.round(Y*Tt))),Ci.renderTargetsVertical.forEach((K,le)=>{u.uniforms.uTexel.value[le].set(1/K.width,1/K.height)})}})(),se.toneMapping=Uc,se.toneMappingExposure=1,Gi.addPass(new op);let Ks=new Hc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Gi.addPass(Ks);function yr(u){let M=u==="p",w=M?4:8,f=null,L,Y,K,le,te,Se,de,ve,Ze,We,st,nt=[],Ae=!1,dt=!1,Un=!1,kt=0,ut=0;try{Ae=sessionStorage.getItem("lw-ton")==="aus"}catch{}let _t=M?.8:.5,Ot=()=>Ae||Un?0:_t*(1-.8*kt)*(1-.85*ut),Ct=Ve=>440*Math.pow(2,(Ve-69)/12),Me=0,vn=0,Lt=0,kn=0,$e=0,wn=0,Sn=0,bi=0,En=0;function Tn(Ve,Ke){let Ne=Math.floor(f.sampleRate*Ve),rt=f.createBuffer(2,Ne,f.sampleRate);for(let It=0;It<2;It++){let ot=rt.getChannelData(It);for(let ne=0;ne<Ne;ne++)ot[ne]=(Math.random()*2-1)*(Ke?Math.pow(1-ne/Ne,Ke):1)}return rt}let Ti={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Ji=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Qs=["F","C","Dm","Bb"],js={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Ai=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],or=60/76/4,ws=0,ln=0,lr="Dm",Er=!0,ds=0,Qr=0,is=0,ya=[],rn=[38,45,50,52,57,62,64,69],dn=[38,45,50,54,57,62,64,69],pn=[38,45,50,54,57,62,66,69],Fn=[33,45,52,57,61,64,69,73],Yt=[pn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Fn],ni=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Fe=0,F=0,Re=0,je=2.5,Jn=-1,xn=0,gi=0,qt=0,Ui=0,ss=0,es=0,Zn=M?Ti.Dm.pad:rn;function Pi(){let Ve=window.AudioContext||window.webkitAudioContext;if(!Ve)return!1;f=(function(){try{return new Ve(l?{latencyHint:"playback"}:{})}catch{return new Ve}})(),L=f.createGain(),L.gain.value=0;let Ke=f.createDynamicsCompressor();Ke.threshold.value=-16,Ke.ratio.value=4,Ke.attack.value=.01,Ke.release.value=.3,K=f.createAnalyser(),K.fftSize=1024,L.connect(Ke),Ke.connect(K),K.connect(f.destination),Y=f.createConvolver(),Y.buffer=Tn(4.2,2.4);let Ne=f.createGain();Ne.gain.value=.55,Y.connect(Ne),Ne.connect(L),te=f.createBiquadFilter(),te.type="lowpass",te.frequency.value=220,te.Q.value=.4,te.connect(L),te.connect(Y),le=f.createGain(),le.gain.value=1,le.connect(te),Se=f.createOscillator(),Se.frequency.value=5,de=f.createGain(),de.gain.value=0,Se.connect(de),de.connect(le.gain),Se.start();for(let ot=0;ot<w;ot++){let ne=f.createGain();ne.gain.value=0,ne.connect(le);let Rn=[-6,7].map(function(Ls){let ki=f.createOscillator();return ki.type="sawtooth",ki.frequency.value=Ct(Zn[ot]),ki.detune.value=Ls+(ot-w/2)*1.3,ki.connect(ne),ki.start(),ki}),er=f.createOscillator(),Ni=f.createGain();er.frequency.value=.05+ot*.021,Ni.gain.value=.008,er.connect(Ni),Ni.connect(ne.gain),er.start(),nt.push({g:ne,os:Rn})}st=Tn(2,0);let rt=f.createBufferSource();rt.buffer=st,rt.loop=!0,Ze=f.createBiquadFilter(),Ze.type="bandpass",Ze.frequency.value=500,Ze.Q.value=.7,ve=f.createGain(),ve.gain.value=0,rt.connect(Ze),Ze.connect(ve),ve.connect(L),ve.connect(Y);let It=f.createBiquadFilter();return It.type="highpass",It.frequency.value=4200,We=f.createGain(),We.gain.value=0,rt.connect(It),It.connect(We),We.connect(L),We.connect(Y),rt.start(),!0}function mn(Ve,Ke,Ne){Zn=Ve,nt.forEach((rt,It)=>rt.os.forEach(ot=>ot.frequency.setTargetAtTime(Ct(Ve[It]),Ne,Ke)))}function be(Ve,Ke,Ne){nt.forEach((rt,It)=>rt.g.gain.setTargetAtTime(Ve[It]||0,Ne,Ke))}function Pe(Ve,Ke,Ne,rt,It,ot,ne){if(!dt||Ae||!(Ke>0))return;let Rn=Math.max(f.currentTime,Ne||0),er=Ct(Ve),Ni=rt||1.6,Ls=It||.006,ki=f.createGain();ki.gain.setValueAtTime(1e-4,Rn),ki.gain.exponentialRampToValueAtTime(Ke,Rn+Ls),ki.gain.exponentialRampToValueAtTime(1e-4,Rn+Ls+Ni);let As=f.createBiquadFilter();As.type="lowpass",As.frequency.value=Math.min(9e3,er*(ot||4)),As.Q.value=.3,As.connect(ki);let fi=f.createOscillator();fi.type=ne||"triangle",fi.frequency.value=er,fi.connect(As);let Ga=f.createOscillator(),re=f.createGain();Ga.type="sine",Ga.frequency.value=er*2,re.gain.value=.16,Ga.connect(re),re.connect(As);let St=ki;if(f.createStereoPanner){let wr=f.createStereoPanner();wr.pan.value=Math.random()-.5,ki.connect(wr),St=wr}let ai=f.createGain();ai.gain.value=.55,St.connect(ai),ai.connect(L),St.connect(Y),fi.start(Rn),Ga.start(Rn),fi.stop(Rn+Ls+Ni+.1),Ga.stop(Rn+Ls+Ni+.1)}function Ie(Ve,Ke,Ne,rt){if(!dt||Ae||!(Ke>0))return;let It=Math.max(f.currentTime,Ne||0),ot=f.createOscillator(),ne=f.createGain();ot.type="sine",ot.frequency.value=Ct(Ve),ne.gain.setValueAtTime(1e-4,It),ne.gain.exponentialRampToValueAtTime(Ke,It+.012),ne.gain.exponentialRampToValueAtTime(1e-4,It+rt),ot.connect(ne),ne.connect(L),ot.start(It),ot.stop(It+rt+.1)}function An(Ve,Ke,Ne,rt,It,ot,ne){if(!dt||Ae||!(Ve>0))return;let Rn=Math.max(f.currentTime,Ke||0),er=ne||.01,Ni=f.createBufferSource(),Ls=f.createBiquadFilter(),ki=f.createGain();Ni.buffer=st,Ni.loop=!0,Ls.type=rt,Ls.frequency.value=It,Ls.Q.value=ot||.7,ki.gain.setValueAtTime(1e-4,Rn),ki.gain.exponentialRampToValueAtTime(Ve,Rn+er),ki.gain.exponentialRampToValueAtTime(1e-4,Rn+er+Ne),Ni.connect(Ls),Ls.connect(ki),ki.connect(L),ki.connect(Y),Ni.start(Rn),Ni.stop(Rn+er+Ne+.1)}function vi(){if(Ae||!f&&!Pi())return!1;if(f.state==="suspended"&&f.resume(),!dt){dt=!0,L.gain.setTargetAtTime(Ot(),f.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Ts(){return Me<=1?"Dm":Me===2?"As":Me===3?Ji[Lt]:Me===4?"Cs":Qs[Math.floor(Math.max(0,is-1)/2)%4]}function Mn(Ve){let Ke=ln%16;Ke===0&&Me===5&&is++;let Ne=Ts();(Ne!==lr||Er)&&(lr=Ne,Er=!1,mn(Ti[lr].pad,.012,Ve));let rt=Ti[lr],It=1-wn;if(ya.length){let ot=ya.shift();Pe(ot[0],ot[1],Ve,ot[2]),ot[3]&&Pe(ot[3],ot[1]*.5,Ve+or,ot[2])}else if(ds>0&&Me<=2){ds--;let ot=v(Math.floor(vn*Ai.length)+[0,1,0,2][Qr++%4]-1,0,Ai.length-1);Pe(Ai[ot],.05+.04*vn,Ve,1.1)}if(Me===0)Ke%8===0&&Math.random()<.5&&Pe(rt.toene[Math.floor(Math.random()*4)],.04,Ve,2.6);else if(Me===1)Ke%8===0&&!ds&&Math.random()<.5&&Pe(rt.toene[Math.floor(Math.random()*3)]-12,.04,Ve,2.4);else if(Me===2)Ke%4===0&&Pe(Ke%8?69:57,.03+.05*$e,Ve,.9),Ke%8===0&&Ie(33,.08+.1*$e,Ve,.8);else if(Me===3||Me===4){(Ke===0||Ke===8)&&Ie(rt.pad[0]<34?rt.pad[0]+12:rt.pad[0],.12+.012*Lt,Ve,1.4);let ot=Me===4&&kn>.5&&Sn>.2;if(Sn>.06?ot||Ke%2===0:Ke%4===0&&Math.random()<.6){let ne=Qr++;Pe(rt.toene[[0,1,2,3,2,1][ne%6]]+(Me===4&&ne%12>5?12:0),(.028+.03*Sn)*(1+.5*kn),Ve,1)}Me===4&&Ke%4===0&&Ie(36,.05+.12*kn,Ve,.5)}else{(Ke===0||Ke===8||Ke===14)&&Ie(rt.pad[0]+12,(Ke===14?.1:.16)*(.4+.6*It),Ve,1.3),(Ke===0||Ke===8)&&Sn>.05&&Ie(31,.16*Math.min(1,Sn*2)*It,Ve,.22);let ot=Qr++;if((Sn>.06?Ke%2===0:Ke%4===0)&&Pe(rt.toene[[0,2,1,3,2,1,3,2][ot%8]]+(ot%16>7?12:0),(.022+.03*Sn)*(.3+.7*It),Ve,1.1),Ke===0||Ke===8){let ne=js[lr];ne&&Pe(ne[Math.max(0,is-1)%2*2+(Ke?1:0)],.05*(.5+.5*It),Ve,2.6,.03,3)}}ln++}function Nt(Ve,Ke){if(bi+=Ve,bi>.15){bi=0;let Ne=Me===0?240:Me===1?240+420*vn:Me===2?700+500*$e:Me===3?900+150*Lt:Me===4?2100+1500*kn:500+2900*(1-.75*wn),rt=Me<=1?.6+.3*vn:Me===2?.95:Me===3?.8+.04*Lt:Me===4?1.1+.2*kn:1.15-.45*wn;te.frequency.setTargetAtTime(Ne+2400*En,Ke,.4),be([.1,.085,.075,.065].map(It=>It*rt),.6,Ke)}for(ws<Ke-.5&&(ws=Ke+.02);ws<Ke+.14;)Mn(ws),ws+=or}function sn(Ve,Ke){let Ne=Me===4?x(.93,1,kn):0;if(es-=Ve,Me===5){if(qt+=gi,qt>1e3&&es<=0){qt=0,Fe=(Fe+1)%Yt.length;let It=1-.7*wn;Ie(Yt[Fe][0]+12,.12*It,Ke,1.8),Pe(Yt[Fe][7]+12,.04*It,Ke,3,.08,3),En=Math.max(En,.25*It)}}else qt=0;Me===5||Me===3?(Ui+=gi,Ui>130&&(Ui=0,Pe(Zn[2+[0,2,1,3,2,4,3,5][ss++%8]]+12,(.018+.03*Sn)*(1-.6*wn)*(Me===3?.7:1),Ke,1.8,.02,3))):Ui=0;let rt=Me<=2?rn:Me===3?Lt>=5?pn:Lt>=2?dn:rn:Me===4?Fn:Yt[Fe];if(rt!==Zn&&mn(rt,.015,Ke),bi+=Ve,bi>.12){bi=0;let It=Me===2||Me===4?1:.72+.6*Sn,ot=[.085,.075,.07,.06,.055,.05,.045,.04],ne=ot.map(function(er,Ni){let Ls=Me===0?Ni<2?.5:0:Me===1?Ni<2?.5+.3*vn:v(vn*7-(Ni-2),0,1)*.9:Me===2?1+.15*$e:Me===3?1+.05*Lt:Me===4?(1.25+.35*kn)*(1-.75*Ne):(1.2-.6*wn)*(Ni>5?.8:1);return er*Ls*It});be(ne,Me===4?.25:.4,Ke);let Rn=Me===0?200:Me===1?200+700*vn:Me===2?950+400*$e:Me===3?1100+170*Lt:Me===4?(2400+2200*kn)*(1-.6*Ne):600+2200*(1-.7*wn);te.frequency.setTargetAtTime(Rn*.6*(.8+.55*Sn)+1300*En,Ke,Me===4?.2:.35),de.gain.setTargetAtTime(Me===4?.3*kn*(1-Ne):0,Ke,.2),Se.frequency.setTargetAtTime(5+5*kn,Ke,.3),We.gain.setTargetAtTime(Me===4?.02*kn*(1-Ne):Me===5?.005*(1-wn):0,Ke,.3)}Me===4&&(Re-=Ve,Re<=0&&(Re=.62-.36*kn,Ie(33,(.06+.16*kn)*(1-Ne),Ke,.28))),je-=Ve,je<=0&&Me!==4&&Me!==2&&(je=Me===5?2+Math.random()*3:3.5+Math.random()*4,Pe(Zn[3+Math.floor(Math.random()*5)]+12,(Me===5?.028:.018)*(1-.5*wn),Ke,3.2,.12,3))}return{start:vi,laeuft:()=>dt&&!Ae,aus:()=>Ae,schalte(){Ae=!Ae;try{sessionStorage.setItem("lw-ton",Ae?"aus":"an")}catch{}return Ae?(f&&L.gain.setTargetAtTime(0,f.currentTime,.15),dt=!1):vi(),!Ae},takt(Ve,Ke,Ne,rt,It){if(!dt||Ae)return;let ot=f.currentTime;Math.abs((It||0)-kt)>.02&&(kt=It||0,Un||L.gain.setTargetAtTime(Ot(),ot,2.2)),Me=rt?5:Ke<q.ideen[0]?0:Ke<q.ring[0]?1:Ke<q.zuend?2:Ke<q.linie?3:4,Ke<q.loesungen-.02?Lt=0:Ke>=q.linie&&(Lt=8),Ke<q.ideen[0]?vn=0:Ke>=q.ring[0]&&(vn=1),kn=x(q.linie,pe,Ke),$e=x(q.ring[0],q.zuend,Ke),wn=x(.84,.97,Ke);let ne=Math.min(1,Math.abs(Ne)*9);if(Sn+=(ne-Sn)*(1-Math.exp(-Ve*4)),En*=Math.exp(-Ve*.55),ve.gain.setTargetAtTime(ne*(M?.06:.1),ot,.12),Ze.frequency.setTargetAtTime(350+ne*1500,ot,.2),!xn){let Rn=document.querySelector(".lw-weg");xn=Math.max(4e3,(Rn?Rn.offsetHeight:0)-innerHeight)}gi=Jn<0?0:Math.abs(Ke-Jn)*xn,Jn=Ke,M?Nt(Ve,ot):sn(Ve,ot)},ereignis(Ve,Ke){if(!dt||Ae)return;let Ne=f.currentTime;if(M)if(Ve==="idee")vn=v(Ke,0,1);else if(Ve==="wunsch"){let rt=v(Math.floor(vn*Ai.length),0,Ai.length-1);An(.05,Ne,.035,"bandpass",2600,1,.003),Pe(Ai[rt],.095,Ne,2.2,.004),Pe(Ai[rt]+7,.045,Ne+.09,2.2)}else if(Ve==="ring")Er=!0,Pe(69,.07,Ne,3,.05),Pe(76,.04,Ne+.1,2.8,.05);else if(Ve==="enger")An(.035,Ne,1,"bandpass",1400,.8,2.2);else if(Ve==="zuenden2")Me=3,Lt=0,ln=0,ws=Ne+.03,Er=!0,Ie(34,.42,Ne,2.4),Ie(46,.2,Ne,2),An(.1,Ne,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((rt,It)=>Pe(rt,.07,Ne+.035*It,3.4)),En=.4;else if(Ve==="muendung"){Lt=Math.max(Lt,Math.min(8,Ke+1)),Er=!0;let rt=Ti[Ji[Lt]];Pe(rt.toene[3]+12,.055,Ne,2.6,.02),Ie(rt.pad[0]<34?rt.pad[0]+12:rt.pad[0],.14,Ne,1.6)}else if(Ve==="bruch")Me=5,is=0,ln=0,ws=Ne+.03,Er=!0,Qr=0,Ie(29,.5,Ne,3.2),Ie(41,.3,Ne,2.8),An(.12,Ne,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((rt,It)=>Pe(rt,.075,Ne+.03*It,4.2)),En=1;else if(Ve==="bahn")ya.length<4&&ya.push([[65,67,69,72,74,77,81][Ke%7],.06,2.2]);else if(Ve==="werk"){let rt=Ti[lr];Ie(rt.pad[0]+12,.25,Ne,2.2),An(.05,Ne,2,"highpass",2500,.5,.25),rt.toene.concat([rt.toene[0]+12,rt.toene[2]+12]).forEach((It,ot)=>Pe(It+12,.055,Ne+.04*ot,3.6)),En=.5}else Ve==="welle"?ya.length<3&&ya.push([Ti[lr].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ve==="zuenden"?(Pe(74,.09,Ne,2.6),Pe(81,.05,Ne+.12,2.4)):Ve==="funke"?(Pe(62,.08,Ne,2.6),Pe(69,.06,Ne+.14,2.6),Pe(74,.05,Ne+.28,2.8)):Ve==="feld"?(Pe(77,.04,Ne,2.4),Pe(81,.03,Ne+.12,2.4)):Ve==="tipp"&&Pe([72,74,77,79,81,84][Ke%6],.018,Ne,.7);else if(Ve==="idee")vn=v(Ke,0,1);else if(Ve==="wunsch"){let rt=ni[v(Math.floor(vn*ni.length),0,ni.length-1)];An(.05,Ne,.035,"bandpass",2600,1,.003),Pe(rt,.09,Ne,2.6,.006,3),Pe(rt+7,.04,Ne+.08,2.4,.01,3),le.gain.setTargetAtTime(1.18,Ne,.03),le.gain.setTargetAtTime(1,Ne+.09,.22)}else Ve==="ring"?(Pe(69,.05,Ne,3.6,.45,2.5),Pe(76,.03,Ne+.1,3.4,.5,2.5)):Ve==="enger"?An(.05,Ne,1,"bandpass",1400,.8,2.2):Ve==="zuenden2"?(Ie(26,.5,Ne,2.6),Ie(38,.3,Ne,2.2),An(.14,Ne,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((rt,It)=>Pe(rt,.05,Ne+.02*It,4,.15,2.5)),En=.5):Ve==="muendung"?(Lt=Math.max(Lt,Math.min(8,Ke+1)),Pe([62,64,66,69,71,74,76,78][Ke%8],.055,Ne,3.2,.18,2.5),Ie(38,.1,Ne,1.6)):Ve==="bruch"?(Me=5,Fe=0,F=0,Ie(26,.6,Ne,3.6),Ie(38,.35,Ne,3.2),An(.07,Ne,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((rt,It)=>Pe(rt,.05,Ne+.015*It,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(rt=>Pe(rt[0],.075,Ne+rt[1],rt[2],.07,3.5)),En=1):Ve==="bahn"?(Fe=[0,2,1,3,0,2,3][Ke%7],es=2.5,qt=0,Ie(Yt[Fe][0]+12,.16,Ne,2),An(.03,Ne,1.2,"highpass",2200,.5,.15),Pe([62,66,69,74,78,81,86][Ke%7],.06,Ne,2.8,.05,3),Pe(Yt[Fe][5]+12,.035,Ne+.12,2.6,.05,3),En=Math.max(En,.4)):Ve==="werk"?(Fe=0,es=4,qt=0,Ie(26,.42,Ne,3),Ie(38,.3,Ne,2.6),An(.05,Ne,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((rt,It)=>Pe(rt,.045,Ne+.015*It,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(rt=>Pe(rt[0],.06,Ne+rt[1],rt[2],.07,3.5)),En=.8):Ve==="welle"?Pe(Zn[4+Math.floor(Math.random()*4)]+12,.035,Ne,2.6,.06,2.5):Ve==="zuenden"?(Pe(74,.06,Ne,2.8,.02,3),Pe(81,.03,Ne+.1,2.6,.02,3)):Ve==="funke"?(Pe(62,.05,Ne,3,.05,3),Pe(69,.04,Ne+.15,3,.05,3),Pe(74,.035,Ne+.3,3,.05,3)):Ve==="feld"?(Pe(74,.03,Ne,2.4,.03,3),Pe(81,.02,Ne+.12,2.4,.03,3)):Ve==="tipp"&&Pe([74,76,78,81,83,86][Ke%6],.014,Ne,.7,.02,2.5)},ducke(Ve){Un=Ve,f&&dt&&L.gain.setTargetAtTime(Ot(),f.currentTime,Ve?.25:.8)},pegel(){if(!K)return 0;let Ve=new Float32Array(K.fftSize);K.getFloatTimeDomainData(Ve);let Ke=0;for(let Ne=0;Ne<Ve.length;Ne++)Ke+=Ve[Ne]*Ve[Ne];return Math.sqrt(Ke/Ve.length)},zustand(){return f?f.state:"keiner"},leiser(){return kt},stille(Ve){Math.abs(Ve-ut)<.01||(ut=Ve,f&&dt&&!Un&&L.gain.setTargetAtTime(Ot(),f.currentTime,.6))},stilleWert(){return ut}}}let nn=r==="p"||r==="q"?yr(r):(function(u){let M=/^s[2-5]$/.test(u)?+u[1]:0,w=M>=2;w&&(u="s");let f=null,L,Y,K,le,te=[],Se,de,ve=!1,Ze=!1,We=!1,st=0,nt=0,Ae=0,dt=0,Un=1.5;try{ve=sessionStorage.getItem("lw-ton")==="aus"}catch{}let kt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],ut=u==="x"||u==="y",_t=u==="v"||u==="w"||ut,Ot=u==="z"||u==="zz",Ct=u==="zz",Me=/^z[1-4]$/.test(u),vn=Me?+u[1]:0,Lt=u==="x"||Ot?"t":u==="y"?"w":Me?["t","u","w","v"][vn-1]:u,kn=u==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:u==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:Lt==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:Lt==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:Lt==="t"?[kt[2],kt[3],kt[0],kt[1]]:Lt==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:kt,$e=Lt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:Lt==="u"||Lt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],wn=Lt==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:Lt==="u"||Lt==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Sn=Lt==="t"?41:Lt==="w"?40:38,bi=Lt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:Lt==="u"||Lt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],En=1,Tn=0,Ti=null,Ji=-1,Qs=null,js=null,Ai=0,or=u==="s"||u==="t"||u==="u"||_t||Ot||Me,ws=u==="r"||or,ln=1,lr=.55,Er=0,ds=()=>ve||We?0:lr*(1-.8*st)*(1-.85*Er)*(1-.75*Ai),Qr={};function is(h,m){let d=h+"/"+(m||0);if(Qr[d])return Qr[d];let b=Math.floor(f.sampleRate*h),E=Qr[d]=f.createBuffer(2,b,f.sampleRate);for(let A=0;A<2;A++){let R=E.getChannelData(A);for(let k=0;k<b;k++)R[k]=(Math.random()*2-1)*(m?Math.pow(1-k/b,m):1)}return E}function ya(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;f=(function(){try{return new h(l?{latencyHint:"playback"}:{})}catch{return new h}})(),L=f.createGain(),L.gain.value=0;let m=f.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,le=f.createAnalyser(),le.fftSize=1024,L.connect(m),m.connect(le),le.connect(f.destination),K=f.createConvolver(),K.buffer=is(l?2.4:3.8,2.6);let d=f.createGain();d.gain.value=.6,K.connect(d),d.connect(L),Y=f.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=230,Y.Q.value=.5,Y.connect(L),Y.connect(K),kn[0].forEach(function(E,A){let R=f.createGain();R.gain.value=0,R.connect(Y);let k=[-7,6].map(function(ie){let ae=f.createOscillator();return ae.type="sawtooth",ae.frequency.value=E,ae.detune.value=ie+(A-2)*1.5,ae.connect(R),ae.start(),ae}),W=f.createOscillator(),$=f.createGain();W.frequency.value=.05+A*.023,$.gain.value=.012,W.connect($),$.connect(R.gain),W.start(),te.push({g:R,os:k})});let b=f.createBufferSource();return b.buffer=is(2,0),b.loop=!0,de=f.createBiquadFilter(),de.type="bandpass",de.frequency.value=500,de.Q.value=.7,Se=f.createGain(),Se.gain.value=0,b.connect(de),de.connect(Se),Se.connect(L),Se.connect(K),b.start(),Ti=is(.05,1.5),ws&&(Qs=is(.3,2),js=is(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(E=>is(E[0],E[1])),!0}function rn(h,m,d,b,E){if(!Ze||ve)return;let A=f.currentTime+(d||0),R=b||2.4;h*=ln;let k=f.createGain();k.gain.setValueAtTime(0,A),k.gain.linearRampToValueAtTime(m,A+.008),k.gain.exponentialRampToValueAtTime(1e-4,A+R);let W=f.createOscillator();W.type="sine",W.frequency.value=h,W.connect(k);let $=f.createOscillator(),ie=f.createGain();$.type="sine",$.frequency.value=h*2.76,ie.gain.value=.22,$.connect(ie),ie.connect(k);let ae=k;E&&(ae=f.createGain(),k.connect(ae),E.push({g:ae,von:A,bis:A+R}));let H=ae;if(f.createStereoPanner){let pt=f.createStereoPanner();pt.pan.value=Math.random()*1.4-.7,ae.connect(pt),H=pt}let Ue=f.createGain();Ue.gain.value=.45,H.connect(Ue),Ue.connect(L),H.connect(K),W.start(A),$.start(A),W.stop(A+R+.1),$.stop(A+R+.1)}function dn(h,m){if(!Ze||ve)return;let d=f.currentTime;rn(h,m,0,1.1),h<900&&rn(h*2,m*.5,0,.8);let b=f.createBufferSource(),E=f.createBiquadFilter(),A=f.createGain();b.buffer=Ti,E.type="bandpass",E.frequency.value=2600,E.Q.value=1,A.gain.setValueAtTime(m*1.1,d),A.gain.exponentialRampToValueAtTime(1e-4,d+.04),b.connect(E),E.connect(A),A.connect(L),b.start(d)}let pn=h=>440*Math.pow(2,(h-69)/12)*ln,Fn=h=>Math.max(f.currentTime,h||0),Yt=Me?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][vn-1]:Lt==="v"?[43,40,36,38]:Lt==="w"?[45,49,50,52]:Lt==="t"?[41,36,38,34]:Lt==="u"?[38,36,43,45]:[38,34,41,36],ni=[38,41,43,45],Fe=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],F=60/(Me?[92,100,112,76][vn-1]:Lt==="u"?104:Lt==="w"?80:92)/2,Re=0,je=0,Jn=0,xn=0,gi=0,qt=0,Ui=0,ss=-1,es=0,Zn=0,Pi=0,mn=0,be=0,Pe=-1,Ie=-1,An=0,vi=0,Ts=0,Mn=0,Nt=0,sn=0,Ve=0,Ke=0,Ne=0,rt=[],It=!1;function ot(h,m){Ae=h;let d=Fn(m);te.forEach((b,E)=>b.os.forEach(function(A){A.frequency.cancelScheduledValues(d),A.frequency.setTargetAtTime(kn[h][E]*ln,d,.04)}))}function ne(h,m,d,b,E,A){if(rt.length>40){let pt=f?f.currentTime:0;rt=rt.filter(an=>an.bis>pt)}if(!Ze||ve||!(m>0))return;m*=2.8;let R=Fn(d),k=pn(h),W=E||.07,$=Math.max(.2,b||1.2),ie=f.createGain();ie.gain.setValueAtTime(1e-4,R),ie.gain.linearRampToValueAtTime(m,R+W),ie.gain.setTargetAtTime(m*.7,R+W,.35),ie.gain.setTargetAtTime(1e-4,R+$,.18);let ae=f.createBiquadFilter();ae.type="lowpass",ae.Q.value=.4,ae.frequency.value=Math.min(A?3200:2400,k*(A||3.2)),ae.connect(ie),[[k,"sawtooth",.5],[k,"triangle",.6],[k/2,"triangle",.45]].forEach(function(pt){let an=f.createOscillator(),Cn=f.createGain();an.type=pt[1],an.frequency.value=pt[0],Cn.gain.value=pt[2],an.connect(Cn),Cn.connect(ae),an.start(R),an.stop(R+$+1.3)});let H=f.createGain();ie.connect(H),rt.push({g:H,von:R,bis:R+$+1.4});let Ue=f.createGain();Ue.gain.value=.5,H.connect(Ue),Ue.connect(L),H.connect(K)}function Rn(h){rt.forEach(m=>{m.bis>h&&m.g.gain.setTargetAtTime(0,h,.045)}),rt=[]}let er=l?.45:.25,Ni=[],Ls=0,ki=-9;function As(h,m,d){if(!(m<f.currentTime+.03)&&(Ni.push({g:h,von:m,bis:d}),Ni.length>120)){let b=f.currentTime;Ni=Ni.filter(E=>E.von>b)}}function fi(h){Ni.forEach(function(m){m.von>h+.012&&(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h))}),Ni=[],rt=rt.filter(function(m){return m.von>h+.012?(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h),!1):!0})}function Ga(h){for(Mn<h-.5&&(Mn=h+.02);Mn<h-.06;)Nt%8===0&&(Nt>>3)%4===0&&sn++,Nt++,Mn+=F;for(;Mn<h+er;)(Me?v_:Ot?c_:ut?a_:_t?i_:u==="t"?Qx:u==="u"?e_:w?E_:Kx)(Mn),Mn+=F}function re(h,m,d){if(!Ze||ve||!(m>0))return;m*=1.3;let b=Fn(d),E=pn(h),A=f.createOscillator(),R=f.createOscillator(),k=f.createGain(),W=f.createGain();A.type="sine",A.frequency.value=E,R.type="sine",R.frequency.value=E*2,k.gain.value=.5,R.connect(k),k.connect(W),A.connect(W),W.gain.setValueAtTime(1e-4,b),W.gain.exponentialRampToValueAtTime(m,b+.005),W.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let $=f.createGain();$.gain.value=.4,W.connect(L),W.connect($),$.connect(K),A.start(b),R.start(b),A.stop(b+1.2),R.stop(b+1.2);let ie=f.createBufferSource(),ae=f.createBiquadFilter(),H=f.createGain();ie.buffer=Qs,ae.type="lowpass",ae.frequency.value=260,ae.Q.value=.7,H.gain.setValueAtTime(m*1.2,b),H.gain.exponentialRampToValueAtTime(1e-4,b+.22),ie.connect(ae),ae.connect(H),H.connect(L),ie.start(b),As(W,b,b+1.2),As(H,b,b+.3)}function St(h,m,d){if(!Ze||ve||!(m>0))return;m*=2.6;let b=Fn(d),E=pn(h),A=f.createGain(),R=f.createBiquadFilter();A.gain.setValueAtTime(1e-4,b),A.gain.exponentialRampToValueAtTime(m,b+.01),A.gain.exponentialRampToValueAtTime(1e-4,b+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(A),[[E,.6],[E*2,.3]].forEach(function(W){let $=f.createOscillator(),ie=f.createGain();$.type="sawtooth",$.frequency.value=W[0],ie.gain.value=W[1],$.connect(ie),ie.connect(R),$.start(b),$.stop(b+.3)});let k=f.createGain();k.gain.value=.6,A.connect(k),k.connect(L),A.connect(K),As(A,b,b+.3)}function ai(h,m){if(!Ze||ve||!(h>0))return;let d=Fn(m),b=f.createBufferSource(),E=f.createBiquadFilter(),A=f.createGain();b.buffer=Ti,E.type="bandpass",E.frequency.value=1500,E.Q.value=.6,A.gain.setValueAtTime(h,d),A.gain.exponentialRampToValueAtTime(1e-4,d+.045),b.connect(E),E.connect(A),A.connect(L),A.connect(K),b.start(d),As(A,d,d+.1)}function wr(h,m,d){if(!Ze||ve)return;let b=Fn(m),E=f.createBufferSource(),A=f.createBiquadFilter(),R=f.createGain();E.buffer=js,E.loop=!0,A.type="bandpass",A.frequency.value=2600,A.Q.value=.4,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(h,b+d),R.gain.exponentialRampToValueAtTime(1e-4,b+d+.08),E.connect(A),A.connect(R),R.connect(L),R.connect(K),E.start(b),E.stop(b+d+.2)}function Ds(h,m,d,b,E,A,R){(R||Fe)[h].forEach(function(k){ne(k[0],b,m+k[1]*d,k[2]*d*.95),A&&ne(k[0]-12,b*.55,m+k[1]*d,k[2]*d*.95,.06,4.2),E&&rn(pn(k[0]+12)/ln,b*.5,Math.max(0,m+k[1]*d-f.currentTime),2.2,rt)})}function Wx(h,m,d,b,E,A){if(!es){let ae=document.querySelector(".lw-weg");es=Math.max(4e3,(ae?ae.offsetHeight:0)-innerHeight)}let R=ss<0?0:m-ss,k=Math.abs(R)*es,W=R>0;ss=m,Ui=m,Re=b?5:m<q.ideen[0]?0:m<q.ring[0]?1:m<q.zuend?2:m<q.linie?3:4,m<q.loesungen-.02?je=0:m>=q.linie&&(je=8),m<q.ideen[0]?Tn=0:m>=q.ring[0]&&(Tn=1),Jn=Re===4?v((m-q.linie)/(pe-q.linie),0,1):0,xn=x(.84,.97,m),gi+=(A-gi)*(1-Math.exp(-h*4));let $=Math.min(1,gi*1.6);qt+=($-qt)*(1-Math.exp(-h*($>qt?5:.7))),or&&E<Ve&&(qt=Math.max(qt,.7));let ie=Re===4&&!or?x(.93,.985,Jn):0;(Math.abs(ie-Ai)>.03||ie===0!=(Ai===0))&&(Ai=ie,We||L.gain.setTargetAtTime(ds(),E,.08)),w&&b_(h,E,A),u==="r"?qx(k,W,E):Ga(E)}function qx(h,m,d){if(Re===0||Re===2)Ae!==0&&d>vi&&ot(0),An=0;else if(Re===1){let E=Math.min(3,Math.floor(Tn*4));E!==An&&(An=E,ot(E),m&&(ne(Yt[E]+12,.05,0,2.8,.25),re(Yt[E],.12)))}let b=-1;if(Re===4&&Jn<.93&&(b=Math.min(31,Math.floor(Jn/.93*32))),b!==Pe){if(b>=0&&m&&d-be>.05){be=d;let E=b>>3;E!==Ie&&(Ie=E,ot([0,2,1,0][E]),ne([69,72,74,76][E],.06+.012*E,0,2.4,.12),re(ni[E],.22+.06*E)),St(ni[E]+(b%2?12:0),(.05+.05*Jn)*(b%4===0?1.3:1)),b%4===2&&re(ni[E],.08+.12*Jn),b===26&&wr(.05,0,1.2)}Pe=b}if(Re!==4&&(Ie=-1),(Re===3||Re===5)&&d>vi){Zn+=h;let E=Re===3?115:95*(1+1.5*xn);if(Zn>=E&&(Zn=0,d-be>.07)){be=d;let A=Pi%16,R=1-.65*xn;Re===5&&A===0&&Pi>0&&(mn=(mn+1)%4,ot(mn),re(Yt[mn],.2*R),xn<.3&&d-Ts>1.7&&(Ts=d,Ds(mn,d+.02,.36,.06,!1))),St(Yt[Ae]+[0,12,7,12][A%4],Re===3?.03+.03*gi:(.035+.045*gi)*R),Pi++}}else Zn=0}let Wa="aus",$p=0,Jp=1;function Xx(h){if(!Ze||ve)return;let m=Fn(h),d=f.createBufferSource(),b=f.createBiquadFilter(),E=f.createGain();d.buffer=Ti,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,E.gain.setValueAtTime(.42,m),E.gain.exponentialRampToValueAtTime(1e-4,m+.06),d.connect(b),b.connect(E),E.connect(L),d.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(A){let R=f.createOscillator(),k=f.createGain();R.type="triangle",R.frequency.value=A[0],k.gain.setValueAtTime(A[1],m),k.gain.exponentialRampToValueAtTime(1e-4,m+A[2]),R.connect(k),k.connect(L),R.start(m),R.stop(m+.1)})}function Zx(h){let m=0;for(let d=Mn-F;d>h+.012;d-=F)m++;for(let d=1;d<=m;d++)(Nt-d)%32===0&&sn--;Nt=Math.max(0,Nt-m),Mn-=m*F}function Xg(h,m,d){if(Wa==="ruhe")return m===0&&Ae!==0&&ot(0,h),(m===0||m===4)&&re(38,m?.035:.06,h),m===0&&d%2===0&&(ne(57,.02,h,F*11,.5),ne(62,.014,h,F*11,.5)),!0;if(Wa==="wirbel"){let b=$p;m===0&&Ae!==3&&ot(3,h),m===0||m===4||b>.5&&(m===3||m===6)?re(36,(m===0?.18:.11)+.14*b,h):b>.7&&re(36,.05+.5*(b-.7),h),b>.84&&re(36,.04+.42*(b-.7),h+F/2),St(36+(m%2?12:0),.04+.05*b,h),b>.25&&(ai(.012+.035*b,h),ai(.008+.025*b,h+F/2));let E=Math.min(3,Math.floor(b*4));if(E!==Ie||m===0&&h-Ne>F*3.5){let A=E!==Ie;Ie=E,Ne=h,ne([67,69,70,72][E],.055+.04*b,h,F*(A&&m?5:7.5),.1),E===3&&(ne(60,.045,h,F*7.5,.12),ne(55,.045,h,F*7.5,.12))}return!0}if(Wa==="stopp")return m===0&&re(36,.035,h),!0;if(Wa==="finale"){let b=[2,3,0,1][d],E=Yt[b],A=1.2,R=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&b!==Ae&&ot(b,h),R&&Math.abs(h-ki)>.05&&re(E,R*A,h),m===0&&re(E-12,.16*A,h),St(E+(m%2?12:0),.075*A,h),m===0&&(Ds(b,h,F*2,.1,!0,!0),[E+12,E+19,E+24].forEach(function(k){ne(k,.04,h,F*7.6,.08,4)})),!0}return!1}function Yx(h,m){let d=Wa;if(h!==d){Wa=h,Ie=-1;{let b=h==="aus"?1:.16;b!==Jp&&(Jp=b,ks())}if(h==="finale"&&(d==="stopp"||d==="wirbel")){let b=F*2,E=m+2*b;fi(m),Rn(m),Nt=0,sn=0,It=!1,Mn=E,qt=Math.max(qt,.8),Ve=E+8*b,ot(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(A){ne(A[0],A[1],m+.015,b*2.3,.045,A[2])}),re(41,.42,m+.015),re(29,.22,m+.015),Xx(m+.015),re(41,.15,m+b),St(41,.07,m+b),re(36,.2,m+1.5*b),St(36,.08,m+1.5*b),re(36,.25,m+1.75*b),St(48,.09,m+1.75*b)}else fi(m),(h!=="aus"||d!=="finale")&&Rn(m),Zx(m)}}function Kx(h){let m=Nt%8,d=(Nt>>3)%4;if(m===0&&d===0&&sn++,Wa!=="aus"&&Re===5&&Xg(h,m,d)){Nt++;return}let b=Re===0||Re===2||Re===4&&Jn>.55,E=b?0:d,A=Yt[E],R=qt,k=1-.7*xn;if(m===0&&E!==Ae&&ot(E,h),Re===0)m===0&&re(38,.04,h);else if(Re===1)m===0&&(re(A,.07+.1*R,h),ne(A+12,.023+.016*Tn,h,F*7,.3)),R>.12&&St(A+(m%2?12:0),.02+.035*R,h);else if(Re===2){let W=x(q.ring[0],q.zuend,Ui);m%2===0&&re(m%4?45:38,.06+.2*W,h),St(38+(m%2?12:0),.03+.05*W,h),m===0&&ne(57,.04+.03*W,h,F*7,.2)}else if(Re===3)m===0?re(A,.16+.1*R,h):m===4&&re(A,.07+.06*R,h),St(A+(m%2?12:0),.03+.04*R,h),m===0&&je>=[1,3,5,7][d]&&Ds(d,h,F*2,.05+.03*R+.004*je,je>=7);else if(Re===4){let W=Jn;if(Ai<.5){m===0||m===4||W>.5&&(m===3||m===6)?re(A,(m===0?.2:.12)+.14*W,h):W>.72&&re(38,.05+.5*(W-.72),h),W>.84&&re(38,.04+.45*(W-.72),h+F/2),St(A+(m%2?12:0),.045+.05*W,h),W>.3&&(ai(.012+.035*W,h),ai(.008+.025*W,h+F/2));let $=Math.min(3,Math.floor(W*4));if($!==Ie||m===0&&h-Ne>F*3.5){let ie=$!==Ie;Ie=$,Ne=h,ne([69,72,74,76][$],.06+.04*W,h,F*(ie&&m?5:7.5),.1),$===3&&(ne(64,.05,h,F*7.5,.12),ne(57,.05,h,F*7.5,.12))}}}else{let W=(.25+.75*R)*k,$=[.4,0,0,.16,.28,0,.2,0][m],ie=sn===1&&It,ae=Math.abs(h-ki)>.05;$&&ae&&(xn<.6||m===0)&&re(A,$*W,h),ie&&m===0&&re(A-12,.19*W,h),xn<.6&&ae&&St(A+(m%2?12:0),(.03+.05*R)*k,h),m===0&&(sn%2===1&&xn<.5?Ds(d,h,F*2,(.05+.05*R)*k,!0,ie):ne(A+24,(.035+.02*R)*k,h,F*7.5,.25)),sn%2===0&&(m===2||m===5)&&xn<.6&&rn($e[4+Nt*3%6],.03*W,Math.max(0,h-f.currentTime),2)}Re!==4&&(Ie=-1),Nt++}let qa=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],jl=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],$x=[69,67,74,76],Jx=[[66,67,71,74],[69,72,74,76]],Vh=[0,7,12,0,7,12,0,7],Qp=[1.4,.8,.85,1.25,.8,.85,1.25,.8],Gh=0;function jp(h){let m=Math.max(h,Mn);for(;m-F>h+.01;)m-=F;if(m-Ke>F*.9){Ke=m;let d=Yt[Ae]||Yt[0];re(d>46?d-12:d,.14,m),St(d+12,.07,m)}}function cr(h,m){let d=f.createBufferSource(),b=f.createBiquadFilter(),E=f.createGain();d.buffer=is(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,E.gain.setValueAtTime(1e-4,h),E.gain.exponentialRampToValueAtTime(m,h+.03),E.gain.exponentialRampToValueAtTime(1e-4,h+1.25),d.connect(b),b.connect(E),E.connect(L),E.connect(K),d.start(h)}function Qx(h){let m=Nt%8,d=(Nt>>3)%4;m===0&&d===0&&sn++,ln!==1&&Re!==5&&m===0&&(ln=1,Ae=-1);let b=Re===0||Re===2?0:Re===4&&Jn>.55?1:d,E=Yt[b],A=qt,R=1-.7*xn;if(m===0&&b!==Ae&&ot(b,h),Re===0)m===0&&re(41,.04,h);else if(Re===1)m===0&&(re(E,.07+.1*A,h),ne(E+12,.023+.016*Tn,h,F*7,.3),ne(E+19,.011+.01*Tn,h,F*7,.4)),A>.12&&St(E+(m%2?12:0),.02+.035*A,h);else if(Re===2){let k=x(q.ring[0],q.zuend,Ui);m%2===0&&re(m%4?36:41,.06+.2*k,h),St(41+(m%2?12:0),.03+.05*k,h),m===0&&ne(60,.04+.03*k,h,F*7,.2)}else if(Re===3)m===0?re(E,.16+.1*A,h):m===4&&re(E,.07+.06*A,h),St(E+[0,12,7,12][m%4],.03+.04*A,h),m===0&&je>=[1,3,5,7][d]&&Ds(d,h,F*2,.05+.03*A+.004*je,je>=7,!1,qa);else if(Re===4){let k=Jn;m===0||m===4||k>.5&&(m===3||m===6)?re(E,(m===0?.2:.12)+.14*k,h):k>.72&&re(36,.05+.5*(k-.72),h),k>.84&&re(36,.04+.45*(k-.72),h+F/2),St(E+(m%2?12:0),.045+.05*k,h),k>.3&&(ai(.012+.035*k,h),ai(.008+.025*k,h+F/2));let W=Math.min(3,Math.floor(k*4));if(W!==Ie||m===0&&h-Ne>F*3.5){let $=W!==Ie;Ie=W,Ne=h,ne([67,72,74,76][W],.06+.04*k,h,F*($&&m?5:7.5),.1),W===3&&(ne(72,.042,h,F*7.5,.12),ne(67,.042,h,F*7.5,.12),ne(60,.036,h,F*7.5,.12))}}else{let k=(.25+.75*A)*R,W=[.42,0,0,.14,.28,0,.2,.1][m],$=sn===1&&It,ie=sn%2===1;W&&(xn<.6||m===0)&&re(E,W*k,h),$&&m===0&&re(E-12,.19*k,h),xn<.6&&St(E+[0,12,7,12][m%4],(.03+.05*A)*R,h),m===0&&(xn<.5?(ne(E+12,(.026+.02*A)*R,h,F*7.5,.2,4.5),Ds(d,h,F*2,(.05+.05*A)*R,ie||$,!ie||$,ie?qa:jl)):ne(E+24,(.035+.02*A)*R,h,F*7.5,.25))}Re!==4&&(Ie=-1),Nt++}function jx(h,m,d){let b=F*2;if(h==="ring")ne(48,.05,0,3.2,.3),ne(55,.04,0,3.2,.3),re(48,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),jp(d);else if(h==="zuenden2")ln=1,fi(d),je=0,Re=3,Nt=0,Mn=d+.03,re(29,.28),Ds(0,d+.04,b,.08,!0,!1,qa);else if(h==="bruch"){let E=d+2*b;ln=1,fi(d),Rn(d),Re=5,Nt=0,sn=0,It=!0,Mn=E,qt=Math.max(qt,.8),Ve=E+8*b,Ie=-1,Ai=0,We||L.gain.setTargetAtTime(ds(),d,.015),ot(0,d),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(A=>ne(A[0],A[1],d+.015,b*2.3,.045,A[2])),re(41,.3,d+.015),re(41,.15,d+b),St(41,.07,d+b),re(48,.2,d+1.5*b),St(48,.08,d+1.5*b),re(48,.25,d+1.75*b),St(53,.09,d+1.75*b),wr(.035,d+.9*b,1.05*b)}else if(h==="werk"){let E=d+2*b;fi(d),Rn(d),ln=m?Math.pow(2,2/12):1,Nt=0,sn=0,It=!0,Mn=E,qt=Math.max(qt,.7),Ve=E+8*b,ot(0,d),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(A=>ne(A[0],A[1],d+.012,b*2.2,.04,A[2])),re(41,.4,d+.012),re(29,.2,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(A=>rn(pn(A[0])/ln,A[1],.015,4.5)),cr(d,.06),re(36,.14,d+b),re(36,.19,d+1.5*b),St(48,.07,d+1.5*b),re(36,.25,d+1.75*b),St(48,.09,d+1.75*b),wr(.03,d+.9*b,1.05*b)}}function e_(h){let m=Nt%8,d=(Nt>>3)%4;m===0&&d===0&&sn++;let b=Re===0||Re===2||Re===4&&Jn>.55,E=b?0:d,A=Yt[E],R=qt,k=1-.7*xn,W=m===0||m===3||m===6;if(m===0&&E!==Ae&&ot(E,h),Re===0)m===0&&re(38,.04,h);else if(Re===1)m===0&&(re(A,.07+.1*R,h),ne(A+12,.022+.015*Tn,h,F*7,.3),ne(A+19,.013+.012*Tn,h,F*7,.4)),R>.12&&To(A,.018+.03*R,h,m);else if(Re===2){let $=x(q.ring[0],q.zuend,Ui);W&&re(38,.06+.2*$,h),To(38,.03+.045*$,h,m),m===0&&(ne(57,.04+.03*$,h,F*7,.2),ne(50,.03+.02*$,h,F*7,.2))}else if(Re===3){if(m===0?re(A,.16+.1*R,h):W&&re(A,.06+.06*R,h),To(A,.028+.038*R,h,m,je>=5),m===0&&je>=[1,3,5,7][d]){let $=$x[d];ne($,.045+.03*R+.004*je,h,F*7.5,.2,4),ne($-12,.03+.015*R,h,F*7.5,.25,4),je>=7&&rn(pn($+12)/ln,.03,Math.max(0,h-f.currentTime),2.6,rt)}}else if(Re===4){let $=Jn;W?re(A,(m===0?.2:.11)+.14*$,h):$>.72&&re(38,.05+.5*($-.72),h),$>.84&&re(38,.04+.45*($-.72),h+F/2),To(A,.04+.045*$,h,m,$>.4),$>.3&&(ai(.012+.035*$,h),ai(.008+.025*$,h+F/2));let ie=Math.min(3,Math.floor($*4));if(ie!==Ie||m===0&&h-Ne>F*3.5){let ae=ie!==Ie;Ie=ie,Ne=h,ne([69,71,74,76][ie],.06+.04*$,h,F*(ae&&m?5:7.5),.1),ie===3&&(ne(69,.05,h,F*7.5,.12),ne(62,.05,h,F*7.5,.12))}}else{let $=(.25+.75*R)*k,ie=[.44,0,0,.24,0,0,.3,0][m],ae=sn===1&&It,H=ae||Gh>0;if(ie&&(xn<.6||m===0)&&re(A,ie*$,h),m===0&&(ae||R>.5)&&re(A-12,.17*$,h),xn<.6&&(To(A,(.03+.045*R)*k,h,m,H||R>.35),R>.3&&m%2&&ai(.008+.02*R,h)),m===0){let Ue=Jx[(sn+1)%2][d],pt=(.05+.045*R)*k;xn<.5?(ne(Ue,pt,h,F*7.6,.16,4),ne(Ue-12,pt*.6,h,F*7.6,.2,4.2),ne(A+12,pt*.5,h,F*7.6,.25,4.5),(H||sn%2===0)&&rn(pn(Ue+12)/ln,pt*.5,Math.max(0,h-f.currentTime),3,rt)):ne(A+24,(.035+.02*R)*k,h,F*7.5,.25)}}Re!==4&&(Ie=-1),Nt++}function t_(h,m,d){let b=F*2;if(h==="ring")ne(45,.05,0,3.2,.3),ne(52,.04,0,3.2,.3),re(45,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),jp(d);else if(h==="zuenden2")fi(d),je=0,Re=3,Nt=0,Mn=d+.03,Gh=0,re(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(E=>ne(E[0],E[1],d+.04,b*3.4,.08,4));else if(h==="bruch"){let E=d+2*b;fi(d),Rn(d),Re=5,Nt=0,sn=0,It=!0,Gh=0,Mn=E,qt=Math.max(qt,.8),Ve=E+8*b,Ie=-1,Ai=0,We||L.gain.setTargetAtTime(ds(),d,.015),ot(0,d),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(A=>ne(A[0],A[1],d+.015,b*2.3,.045,A[2])),re(38,.3,d+.015),St(50,.06,d+b),St(57,.075,d+1.5*b),St(62,.09,d+1.75*b),ai(.03,d+1.5*b),ai(.04,d+1.75*b),wr(.035,d+.9*b,1.05*b)}else if(h==="werk"){let E=d+2*b;fi(d),Rn(d),Nt=0,sn=0,It=!0,Gh=m?1:0,Mn=E,qt=Math.max(qt,.7),Ve=E+8*b,ot(0,d),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(A=>ne(A[0],A[1],d+.012,b*2.6,.03,A[2])),re(38,.42,d+.012),re(26,.24,d+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(A=>rn(pn(A[0])/ln,A[1],.015,5)),cr(d,.055),ai(.025,d+1.5*b),ai(.035,d+1.75*b),wr(.03,d+.8*b,1.15*b)}}let Ii=_t?u==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Ii&&!Ii.episch&&(Ii.episch=Ii.sanft);let e0=q.werk1[0]+.68*(q.werk1[1]-q.werk1[0]),t0=q.werk2[0]+.68*(q.werk2[1]-q.werk2[0]),ii=0,ps=h=>h>46?h-12:h,n_=h=>h.map(m=>[m[0]-12,m[1],m[2]]);function n0(){let h=Ui;if(h<q.werk1[0]-.01?ii=0:h>q.werk2[1]+.012?ii=2:h>q.werk1[1]+.012?ii=h<q.werk2[0]-.01?1:Math.max(1,ii):ii=Math.min(1,ii),Re<2)return{m:Re,e:0};if(Re<4)return{m:2,e:0};if(Re===4)return{m:3,e:Jn,halt:Jn>.86};if(ii===0){let m=v((h-pe)/(e0-pe),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(ii===1){let m=v((h-q.werk1[2])/(t0-q.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function tr(h,m,d,b){if(rt.length>60){let ae=f?f.currentTime:0;rt=rt.filter(H=>H.bis>ae)}if(!Ze||ve||!(m>0))return;m*=2.2;let E=Fn(d),A=pn(h),R=Math.max(.3,b||1.2),k=f.createGain(),W=f.createBiquadFilter();k.gain.setValueAtTime(1e-4,E),k.gain.linearRampToValueAtTime(m,E+.014),k.gain.setTargetAtTime(m*.28,E+.014,.32),k.gain.setTargetAtTime(1e-4,E+R,.22),W.type="lowpass",W.Q.value=.3,W.frequency.value=Math.min(1900,A*3.6),W.connect(k),[[A,"triangle",.75],[A,"sine",.4],[A*2,"sine",.16]].forEach(function(ae){let H=f.createOscillator(),Ue=f.createGain();H.type=ae[1],H.frequency.value=ae[0],Ue.gain.value=ae[2],H.connect(Ue),Ue.connect(W),H.start(E),H.stop(E+R+1.4)});let $=f.createGain();k.connect($),rt.push({g:$,von:E,bis:E+R+1.4});let ie=f.createGain();ie.gain.value=.55,$.connect(ie),ie.connect(L),$.connect(K)}function ur(h,m,d,b,E,A,R){let k=F*2;h.forEach(function(W){let $=m+W[1]*k,ie=W[2]*k*.95;b===1?tr(W[0],d,$,ie+.4):ne(W[0],d,$,ie,.07,R),E&&ne(W[0]-12,d*E,$,ie,.06,4.2),A&&rn(pn(W[0]+12)/ln,d*A,Math.max(0,$-f.currentTime),2.2,rt)})}function i_(h){let m=Nt%8,d=(Nt>>3)%8,b=d%4;m===0&&d===0&&sn++;let E=n0(),A=qt,R=1-.7*xn,k=u==="v",W=Re===5?Ii.hub:1;ln!==W&&m===0&&(ln=W,Ae=-1);let $=E.m<2?0:E.halt?Ii.dom:(E.m===4||E.m===3&&E.e>.6?Ii.epischF:Ii.sanftF)[b],ie=Yt[$],ae=ps(ie);if(m===0&&$!==Ae&&ot($,h),m===0){let H=E.m<2?1:E.m===2?.85:E.m===3?.9+.25*E.e:E.m===4?.6+.55*E.e:.42;Math.abs(H-En)>.04&&(En=H,ks(E.m===5?.5:1.1))}if(E.m===0)m===0&&re(ae,.04,h);else if(E.m===1)m===0&&(re(ae,.06+.08*A,h),ne(ie+12,.02+.014*Tn,h,F*7,.3),ne(ie+19,.01+.01*Tn,h,F*7,.4));else if(E.m===2||E.m===5){let H=E.m===2&&Re===3,Ue=E.m===5?.5*R:Re===2?1.1:.74+.035*je,pt=(.5+.5*A)*Ue;m===0&&(ne(ie+12,.022*pt,h,F*7.6,.3,3.6),H&&re(ae,(.05+.07*A)*Ue,h),k?ur(Ii.sanft[d],h,(.044+.03*A)*Ue,0,0,H&&je>=4?.4:0,3.2):ur(Ii.sanft[d],h,(.052+.03*A)*Ue,1,0,0)),k?(A>.1||H)&&St(ie+[0,7,12,7,12,7,12,7][m],(.012+.028*A)*Ue,h):(m%2===0&&Ii.tasten[$].forEach(an=>tr(an,(.014+.012*A)*Ue*(m===0?1.2:.85),h,F*1.8)),H&&je>=4&&A>.1&&St(ie+(m%2?12:0),(.008+.02*A)*Ue,h))}else if(E.m===3){let H=E.e,Ue=(.5+.5*A)*(1.15+.5*H),pt=1-x(.15,.55,H);m===0||m===4||H>.6&&(m===3||m===6)?re(ae,((m===0?.1:.06)+.16*H)*Ue,h):E.halt&&re(ae,(.05+.5*(H-.72))*Ue,h),H>.93&&re(ae,(.04+.45*(H-.72))*Ue,h+F/2),St(ie+(m%2?12:0),(.028+.06*H)*Ue,h),H>.5&&(ai((.008+.03*H)*Ue,h),H>.8&&ai((.006+.02*H)*Ue,h+F/2)),!k&&m%2===0&&!E.halt&&Ii.tasten[$].forEach(an=>tr(an,.02*Ue*(m===0?1.2:.85),h,F*1.8)),m===0&&(ne(ie+12,(.03+.03*H)*Ue,h,F*7.6,.25,4),E.halt?Ii.halt.forEach((an,Cn)=>ne(an,(.045+.04*H)*Ue*(Cn===2?1:.8),h,F*7.6,.1)):k?(pt>.05&&ur(Ii.sanft[d],h,(.04+.025*A)*pt,0,0,0,3.2),H>.6?ur(Ii.episch[b],h,(.03+.05*H)*Ue,0,.5,0):H>.3?ur(n_(Ii.episch[b%2]),h,(.036+.04*H)*Ue,0,0,0,4):b%2===0&&ur([[50,0,1],[55,1,3]],h,(.034+.03*H)*Ue,0,0,0,4)):(ur(Ii.sanft[d],h,.056*Ue,1,0,0),H>.45?ur(Ii.sanft[d],h,(.02+.05*H)*Ue,0,H>.7?.5:0,0):H>.12&&ur([[Ii.sanft[d][0][0]-12,0,2]],h,(.03+.03*H)*Ue,0,0,0,4)))}else{let H=E.e,Ue=sn===1&&It,pt=(.3+.7*A)*(.6+H),an=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][m];E.halt?(re(ae,(m===0?.2:.06+.3*(H-.5))*pt,h),H>.93&&re(ae,(.05+.3*(H-.5))*pt,h+F/2)):an&&re(ae,.34*an*pt,h),m===0&&(Ue||H>.7)&&ae-12>=28&&re(ae-12,.16*pt,h),St(ie+(m%2?12:0),(.03+.05*H)*pt,h),H>.55&&St(ie+12+[0,7,12,7][m%4],(.018+.03*H)*pt,h),H>.8&&St(ie+(m%2?0:12),(.02+.03*H)*pt,h+F/2),H>.6&&(m%2&&ai((.01+.03*H)*pt,h),H>.85&&ai((.008+.02*H)*pt,h+F/2)),!k&&m%2===0&&Ii.tasten[$].forEach(Cn=>tr(Cn,.02*pt,h,F*1.8)),m===0&&(ne(ie+12,(.026+.02*H)*pt,h,F*7.6,.2,4.5),E.halt?Ii.halt.forEach((Cn,ms)=>{ne(Cn,(.045+.035*H)*pt,h,F*7.6,.1),ms===2&&ne(Cn+12,(.03+.03*H)*pt,h,F*7.6,.1)}):ur(Ii.episch[d],h,(.05+.05*H)*pt,0,Ue||H>.5?.55:0,Ue||H>.66?.5:0))}Nt++}function s_(h,m,d){let b=F*2,E=Ii.klang,A=ps(Yt[0]);h==="ring"?(fi(d),Rn(d),Nt=0,sn=0,Mn=d+.03,ot(0,d),Ii.tasten&&E.slice(0,6).forEach((R,k)=>tr(R,.034,d+.03+k*.09,3)),E.slice(0,6).forEach((R,k)=>ne(R,(.06-.004*k)*(Ii.tasten?.6:1),d+.02+k*.06,b*4.5,.35,3.8)),re(A,.28,d+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,m+1)),jp(d)):h==="zuenden2"?(ln=1,fi(d),Rn(d),je=0,Re=3,Nt=0,sn=0,Mn=d+.03,ot(0,d),re(A,.24,d+.02),ne(E[0],.042,d+.02,b*4,.12,4),ne(E[1],.03,d+.02,b*4,.12,4)):h==="bruch"?(fi(d),Rn(d),ln=Ii.hub,Re=5,ii=0,Nt=0,sn=0,It=!0,Mn=d+.02,qt=Math.max(qt,.8),Ve=d+8*b,Ie=-1,Ai=0,We||L.gain.setTargetAtTime(ds(),d,.015),ot(0,d),[[E[0],.034,5.5],[E[1],.024,5],[E[2],.032,5],[E[3],.026,4.5],[E[4],.024,4]].forEach(R=>ne(R[0],R[1],d+.015,b*3.2,.045,R[2])),A-12>=28&&re(A-12,.2,d+.015),cr(d,.04)):h==="werk"&&(fi(d),Rn(d),ii=m+1,Nt=0,sn=0,It=!1,Mn=d+4*b,Ve=0,En=.42,ks(.45),ot(0,d),E.forEach((R,k)=>ne(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][k],d+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][k])),re(A,.46,d+.012),A-12>=28&&re(A-12,.26,d+.012),Ii.glocken.forEach((R,k)=>rn(pn(R)/ln,[.09,.075,.065,.05][k],.015,5)),cr(d,.065))}let _i=!ut&&!Ot?null:u!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:qa.concat(jl)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},i0=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],wo=-99;function s0(h,m,d,b,E){let A=_i.tasten[h],R=[A[0],A[1],A[2],A[1],A[0]+12,A[1],A[2],A[1]][m],k=d*(m===0?1.25:m===4?1.1:.8);tr(R,k,b,F*2.4),E>0&&tr(R+12,k*E*.7,b,F*2)}function Zg(h,m,d,b,E){let A=i0[m%4][d];if(A<0||!(b>0))return;let R=_i.tasten[h],k=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][A];rn(pn(k)/ln,b,Math.max(0,E-f.currentTime),2.6,rt),tr(k-12,b*(d%4===0?.55:.4),E,F*3)}function r_(h,m){let d=Math.max(m,Mn);for(;d-F>m+.01;)d-=F;if(d<Ke+F*.9&&(d=Ke+F),d>m+F*6)return;Ke=d;let b=_i.lsg[Math.max(0,Math.min(7,h))],E=Math.max(0,d-f.currentTime);tr(b,.09,d,1.7),tr(b-12,.04,d,1.5),rn(pn(b+12)/ln,.075,E,3.2),rn(pn(b+19)/ln,.028,E+F,2.4),h>=7&&rn(pn(b+24)/ln,.03,E+2*F,3.2),re(ps(Yt[Ae]||Yt[0]),.06,d)}function a_(h){let m=Nt%8,d=(Nt>>3)%8,b=d%4;m===0&&d===0&&sn++;let E=n0(),A=qt,R=1-.7*xn,k=Re===5?_i.hub:1;ln!==k&&m===0&&(ln=k,Ae=-1);let W=E.m===3&&E.e>.55,$=E.m<2?0:E.halt||W?_i.dom:_i.folge[b],ie=Yt[$],ae=ps(ie);if(m===0&&$!==Ae&&ot($,h),m===0){let H=E.m<2?.5:E.m===2?.3:E.m===3?.3+.25*E.e:E.m===4?.32+.28*E.e:.1;Math.abs(H-En)>.03&&(En=H,ks(E.m===5?.5:1.1))}if(E.m===0)m===0&&re(ae,.04,h);else if(E.m===1)m===0&&(re(ae,.05+.07*A,h),ne(ie+12,.018+.012*Tn,h,F*7,.3,3.4)),m%2===0&&Tn>.3&&tr(_i.tasten[0][(m>>1)%3],.01+.014*Tn,h,F*2.4);else if(E.m===2){let H=Re===3,Ue=H?.82+.04*je:.9,pt=(.6+.4*A)*Ue;s0($,m,(.02+.012*A)*Ue,h,0),m===0&&(ne(ie+12,.02*pt,h,F*7.6,.3,3.4),H&&re(ae,(.05+.06*A)*Ue,h),ur(_i.mel[d],h,(.056+.028*A)*Ue,_i.wie,_i.wie?H&&je>=4?.35:0:H&&je>=6?.4:0,_i.wie||H&&je>=3?.4:.22,3.2)),H&&je>=2&&St(ie+(m%2?12:0),(.006+.004*je+.016*A)*Ue,h),H&&je>=5&&m===4&&re(ae,.045*Ue,h)}else if(E.m===3){let H=E.e,Ue=(.55+.45*A)*(1.15+.75*H)*(_i.wie?1.35:1);if(m===0||m===4||H>.5&&(m===3||m===6)?re(ae,((m===0?.12:.07)+.16*H)*Ue,h):H>.72&&re(ae,(.04+.5*(H-.72))*Ue,h),H>.86&&re(ae,(.04+.45*(H-.72))*Ue,h+F/2),St(ie+(m%2?12:0),(.03+.06*H)*Ue,h),H>.4&&St(ie+12+[0,7,12,7][m%4],(.012+.035*H)*Ue,h),H>.82&&St(ie+(m%2?0:12),(.02+.03*H)*Ue,h+F/2),H>.3&&(ai((.01+.03*H)*Ue,h),H>.6&&ai((.006+.022*H)*Ue,h+F/2)),s0($,m,(.022+.014*H)*Ue,h,H>.3?H:0),!W)m===0&&(ne(ie+12,(.03+.03*H)*Ue,h,F*7.6,.25,3.8),ur(_i.mel[d],h,(.06+.04*H)*Ue,_i.wie,_i.wie?0:.3+.5*H,.4,3.4),_i.wie&&H>.15&&ur(_i.mel[d],h,(.02+.07*H)*Ue,0,H>.35?.5:0,0,3.4));else{let pt=Math.min(3,Math.floor((H-.55)/.45*4));if(pt!==Ie||m===0&&h-Ne>F*3.5){let an=pt!==Ie,Cn=F*(an&&m?5:7.5),ms=_i.steig[pt];Ie=pt,Ne=h,ne(ms,(.065+.045*H)*Ue,h,Cn,.1),ne(ms-12,(.04+.03*H)*Ue,h,Cn,.1,4.2),an&&rn(pn(ms+12)/ln,.04,Math.max(0,h-f.currentTime),2.4,rt),pt>=2&&ne(_i.halt[0]-12,.04*Ue,h,Cn,.12,4),pt===3&&_i.halt.forEach(I_=>ne(I_,.044*Ue,h,Cn,.12))}}}else if(E.m===4){let H=E.e,Ue=sn===1&&It,pt=(.3+.7*A)*(.75+1.25*H),an=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][m];E.halt?(re(ae,(m===0?.2:.06+.3*(H-.5))*pt,h),H>.93&&re(ae,(.05+.3*(H-.5))*pt,h+F/2)):an&&re(ae,.34*an*pt,h),m===0&&(Ue||H>.7)&&ae-12>=28&&re(ae-12,.16*pt,h),St(ie+(m%2?12:0),(.03+.05*H)*pt,h),H>.55&&St(ie+12+[0,7,12,7][m%4],(.018+.03*H)*pt,h),H>.8&&St(ie+(m%2?0:12),(.02+.03*H)*pt,h+F/2),H>.6&&(m%2&&ai((.01+.03*H)*pt,h),H>.85&&ai((.008+.02*H)*pt,h+F/2)),E.halt||s0($,m,.026*pt,h,.7),m===0&&(ne(ie+12,(.02+.014*H)*pt,h,F*7.6,.2,3.6),E.halt?_i.halt.forEach((Cn,ms)=>{ne(Cn,(.045+.035*H)*pt,h,F*7.6,.1),ms===2&&ne(Cn+12,(.03+.03*H)*pt,h,F*7.6,.1)}):ur(_i.mel[d],h,(.052+.05*H)*pt,0,Ue||H>.5?.55:.25,Ue||H>.66?.5:.28))}else{let H=x(0,8*F,h-wo),Ue=(.62+.38*A)*R*(.4+.6*H);Zg($,d,m,.085*Ue,h),m===0&&(ne(ie+12,.019*Ue,h,F*7.6,.4,3.2),tr(_i.tasten[$][0],.032*Ue,h,F*6),tr(_i.tasten[$][2],.022*Ue,h,F*6))}W||(Ie=-1),Nt++}function o_(h,m,d){let b=F*2,E=_i.klang,A=ps(Yt[0]);h==="ring"?(fi(d),Rn(d),Nt=0,sn=0,Mn=d+2*b,ot(0,d),E.slice(1,8).forEach((R,k)=>tr(R,(_i.wie?.05:.04)+.003*k,d+.03+k*.085,3.2)),rn(pn(E[8])/ln,.055,.03+7*.085,3.4),E.slice(0,5).forEach((R,k)=>ne(R,.034-.003*k,d+.02+k*.06,b*4,.35,3.6)),re(A,.26,d+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,m+1)),r_(m,d)):h==="zuenden2"?(ln=1,fi(d),Rn(d),je=0,Re=3,Nt=0,sn=0,Mn=d+.03,ot(0,d),re(A,.22,d+.02),ne(E[0],.036,d+.02,b*4,.12,3.8),ne(E[1],.026,d+.02,b*4,.12,3.8)):h==="bruch"?(fi(d),Rn(d),ln=_i.hub,Re=5,ii=0,Nt=0,sn=0,It=!0,Mn=d+.02,qt=Math.max(qt,.8),Ve=d+8*b,Ie=-1,Ai=0,We||L.gain.setTargetAtTime(ds(),d,.015),ot(0,d),[[E[0],.034,5],[E[1],.024,4.6],[E[2],.032,4.6],[E[3],.026,4.2],[E[4],.024,4]].forEach(R=>ne(R[0],R[1],d+.015,b*3.2,.045,R[2])),A-12>=28&&re(A-12,.2,d+.015),cr(d,.04)):h==="werk"&&(fi(d),Rn(d),ii=m+1,Nt=0,sn=0,It=!1,Mn=d+2*b,Ve=0,wo=d,En=.1,ks(.45),ot(0,d),E.forEach((R,k)=>ne(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][k],d+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][k])),re(A,.46,d+.012),A-12>=28&&re(A-12,.26,d+.012),_i.glocken.forEach((R,k)=>rn(pn(R)/ln,[.09,.075,.065,.05][k],.015,5)),cr(d,.065))}let Yg=Math.pow(2,2/12);function l_(h,m){let d=Math.max(m,Mn);for(;d-F>m+.01;)d-=F;if(d<Ke+F*.9&&(d=Ke+F),d>m+F*6)return;Ke=d;let b=_i.lsg[Math.max(0,Math.min(7,h))],E=Math.max(0,d-f.currentTime);ne(b,.062,d,.9,.025,5),ne(b-12,.03,d,.8,.03,4.4),rn(pn(b+12)/ln,.07,E,2.8),h>=7&&rn(pn(b+19)/ln,.03,E+F,2.6),re(ps(Yt[Ae]||Yt[0]),.09,d)}function c_(h){let m=Nt%8,d=(Nt>>3)%8,b=d%4;m===0&&d===0&&sn++;let E=n0(),A=qt,R=1-.7*xn,k=Re===5&&ii>=2?Yg:1;ln!==k&&m===0&&(ln=k,Ae=-1);let W=Re===4&&Jn>.55,$=Re===5&&E.m===4&&E.halt,ie=Re===0||Re===2?0:W||$?1:b,ae=Yt[ie];if(m===0&&ie!==Ae&&ot(ie,h),m===0){let H=Re<4?.45:Re===4?.4+.22*Jn:E.m===4?.34+(Ct?.32:.22)*E.e:.12;Math.abs(H-En)>.03&&(En=H,ks(E.m===5?.5:1.1))}if(Re===0)m===0&&re(41,.04,h);else if(Re===1)m===0&&(re(ae,.07+.1*A,h),ne(ae+12,.023+.016*Tn,h,F*7,.3),ne(ae+19,.011+.01*Tn,h,F*7,.4)),A>.12&&St(ae+(m%2?12:0),.02+.035*A,h);else if(Re===2){let H=x(q.ring[0],q.zuend,Ui);m%2===0&&re(m%4?36:41,.06+.2*H,h),St(41+(m%2?12:0),.03+.05*H,h),m===0&&ne(60,.04+.03*H,h,F*7,.2)}else if(Re===3){let H=.86+.035*je;m===0?re(ae,(.14+.1*A)*H,h):m===4&&re(ae,(.06+.06*A)*H,h),St(ae+[0,12,7,12][m%4],(.028+.04*A)*H,h),m===0&&(ne(ae+12,.02*H,h,F*7.5,.25,3.6),Ds(b,h,F*2,(.056+.03*A)*H,d===0||je>=3,Ct&&je>=6,qa))}else if(Re===4){let H=Jn,Ue=Ct?1.08+.32*H:1;m===0||m===4||H>.5&&(m===3||m===6)?re(ae,((m===0?.2:.12)+.14*H)*Ue,h):H>.72&&re(36,(.05+.5*(H-.72))*Ue,h),H>.84&&re(36,(.04+.45*(H-.72))*Ue,h+F/2),St(ae+(m%2?12:0),(.045+.05*H)*Ue,h),H>.3&&(ai(.012+.035*H,h),ai(.008+.025*H,h+F/2)),Ct&&H>.4&&St(ae+12+[0,7,12,7][m%4],(.018+.04*H)*Ue,h+F/2);let pt=Math.min(3,Math.floor(H*4));if(pt!==Ie||m===0&&h-Ne>F*3.5){let an=pt!==Ie,Cn=F*(an&&m?5:7.5),ms=[67,72,74,76][pt];Ie=pt,Ne=h,ne(ms,(.06+.04*H)*Ue,h,Cn,.1),Ct&&(ne(ms-12,(.04+.03*H)*Ue,h,Cn,.1,4.4),pt>=1&&ne(48,.04*Ue,h,Cn,.12,4.6),an&&re(36,.3*Ue,h)),pt===3&&(ne(72,.042*Ue,h,Cn,.12),ne(67,.042*Ue,h,Cn,.12),ne(60,.036*Ue,h,Cn,.12),Ct&&ne(79,.03*Ue,h,Cn,.12))}}else if(E.m===4){let H=E.e,Ue=sn===1&&It&&d<4,pt=d<4,an=(.3+.7*A)*R*(Ct?.82+.78*H:.72+.62*H),Cn=[.42,0,0,H>.5?.22:.14,.28,0,.2,H>.7?.24:.1][m];$?(re(36,(m===0?.22:.06+.34*(H-.5))*an,h),(H>.93||Ct)&&re(36,(.04+.3*(H-.5))*an,h+F/2)):Cn&&re(ae,Cn*1.1*an,h),m===0&&!$&&(Ue||H>.7||Ct)&&re(ae-12,.17*an,h),St(ae+[0,12,7,12][m%4],(.03+.05*H)*an,h),H>(Ct?.5:.62)&&St(ae+12+[0,7,12,7][m%4],(.016+.03*H)*an,h+F/2),H>.6&&(m%2&&ai((.01+.03*H)*an,h),H>.85&&ai((.008+.02*H)*an,h+F/2)),m===0&&(ne(ae+12,(.026+.02*H)*an,h,F*7.5,.2,4.5),Ct&&ne(ae+19,(.014+.014*H)*an,h,F*7.5,.25,4.2),$?([60,64,67].forEach(ms=>ne(ms,(.045+.035*H)*an,h,F*7.5,.1)),ne(76,(.03+.03*H)*an,h,F*7.5,.1),Ct&&ne(79,(.024+.02*H)*an,h,F*7.5,.1)):Ds(b,h,F*2,(.05+.042*H)*an,pt||Ue,!pt||Ue||Ct&&H>.5,pt?qa:jl))}else{let H=x(0,8*F,h-wo),Ue=(.62+.38*A)*R*(.4+.6*H);Zg(ie,d,m,(Ct?.078:.068)*Ue,h),m===0&&(ne(ae+12,.021*Ue,h,F*7.6,.4,3.2),ne(ae+24,.011*Ue,h,F*7.6,.5,3.2))}Re!==4&&(Ie=-1),Nt++}function u_(h,m,d){let b=F*2;if(h==="ring")_i.klang.slice(0,6).forEach((E,A)=>tr(E,.034,d+.03+A*.09,3)),_i.klang.slice(0,6).forEach((E,A)=>ne(E,(.05-.004*A)*.7,d+.02+A*.06,b*4,.35,3.8)),re(41,.26,d+.02);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),l_(m,d);else if(h==="zuenden2")ln=1,fi(d),Rn(d),je=0,Re=3,Nt=0,sn=0,Mn=d+.03,qt=Math.max(qt,.7),Ve=d+4*b,re(29,.28,d+.02);else if(h==="bruch"){let E=d+(Ct?4:2)*b;if(ln=1,fi(d),Rn(d),Re=5,ii=0,Nt=0,sn=0,It=!0,Mn=E,qt=Math.max(qt,Ct?.85:.8),Ve=E+8*b,Ie=-1,Ai=0,We||L.gain.setTargetAtTime(ds(),d,.015),ot(0,d),!Ct)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(A=>ne(A[0],A[1],d+.015,b*2.3,.045,A[2])),re(41,.3,d+.015),re(41,.15,d+b),St(41,.07,d+b),re(48,.2,d+1.5*b),St(48,.08,d+1.5*b),re(48,.25,d+1.75*b),St(53,.09,d+1.75*b),wr(.035,d+.9*b,1.05*b);else{En=.66,ks(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>ne(R[0],R[1],d+.015,b*1.8,.045,R[2])),re(41,.34,d+.015),re(29,.22,d+.015),cr(d,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let k=d+R[1]*b;ne(R[0],R[3],k,R[2]*b*.95,.04,4.6),ne(R[0]-12,R[3]*.6,k,R[2]*b*.95,.05,4.6),re(R[0]===60?36:41,.2+.06*R[1],k),St(R[0]-24,.07,k)}),ne(53,.04,d+2*b,b*.95,.05,5),ne(41,.04,d+2*b,b*.95,.05,5.5);let A=d+3*b;ot(1,A),ne(72,.09,A,b*.98,.04,4.4),ne(60,.05,A,b*.98,.05,4.6),[36,48,55,64].forEach(R=>ne(R,.04,A,b*.98,.05,5));for(let R=0;R<4;R++)re(36,.14+.07*R,A+R*F/2),St(36+(R%2?12:0),.06+.012*R,A+R*F/2);wr(.04,A+.05,b*.9)}}else h==="werk"&&(fi(d),Rn(d),ii=m+1,ln=m?Yg:1,Nt=0,sn=0,It=!1,Mn=d+2*b,Ve=0,wo=d,En=.12,ks(.45),ot(0,d),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(E=>ne(E[0],E[1]*(Ct?1.12:1),d+.012,b*2.6,.04,E[2])),re(41,.42,d+.012),re(29,.22,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(E=>rn(pn(E[0])/ln,E[1],.015,4.5)),cr(d,.06))}let Rs=Me?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:qa.concat(jl)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][vn-1]:null;function zs(h,m,d){let b=Rs.pc[h],E=[];for(let A=m;A<=d;A++)b.indexOf((A%12+12)%12)>=0&&E.push(A);return E}function Kg(h,m,d,b){let E=Rs.pc[h];return zs(h,m,d).filter(A=>A>=50||(A%12+12)%12===E[0]||(A%12+12)%12===E[2]).slice(0,b)}function hr(h,m,d,b,E){if(rt.length>80){let an=f?f.currentTime:0;rt=rt.filter(Cn=>Cn.bis>an)}if(!Ze||ve||!(m>0))return;m*=1.5;let A=Fn(d),R=pn(h),k=E||.25,W=Math.max(.4,b||2),$=f.createGain();$.gain.setValueAtTime(1e-4,A),$.gain.linearRampToValueAtTime(m,A+k),$.gain.setTargetAtTime(1e-4,A+W,.4);let ie=f.createBiquadFilter();ie.type="lowpass",ie.frequency.value=Math.min(2800,R*5),ie.Q.value=.3;let ae=f.createBiquadFilter();ae.type="peaking",ae.frequency.value=780,ae.Q.value=1.4,ae.gain.value=7;let H=f.createBiquadFilter();H.type="peaking",H.frequency.value=1180,H.Q.value=1.8,H.gain.value=5,ie.connect(ae),ae.connect(H),H.connect($),(l?[-7,7]:[-10,0,10]).forEach(function(an){let Cn=f.createOscillator(),ms=f.createGain();Cn.type="sawtooth",Cn.frequency.value=R,Cn.detune.value=an,ms.gain.value=l?.5:.36,Cn.connect(ms),ms.connect(ie),Cn.start(A),Cn.stop(A+W+1.8)});let Ue=f.createGain();$.connect(Ue),rt.push({g:Ue,von:A,bis:A+W+1.8});let pt=f.createGain();pt.gain.value=.45,Ue.connect(pt),pt.connect(L),Ue.connect(K)}function Cs(h,m){if(!Ze||ve||!(h>0))return;h*=1.5;let d=Fn(m),b=f.createOscillator(),E=f.createGain();b.type="sine",b.frequency.value=pn(Rs?Rs.tr:29),E.gain.setValueAtTime(1e-4,d),E.gain.exponentialRampToValueAtTime(h,d+.006),E.gain.exponentialRampToValueAtTime(1e-4,d+.95);let A=f.createGain();A.gain.value=.3,b.connect(E),E.connect(L),E.connect(A),A.connect(K),b.start(d),b.stop(d+1);let R=f.createBufferSource(),k=f.createBiquadFilter(),W=f.createGain();R.buffer=Qs,k.type="lowpass",k.frequency.value=520,k.Q.value=.6,W.gain.setValueAtTime(h*.9,d),W.gain.exponentialRampToValueAtTime(1e-4,d+.28),R.connect(k),k.connect(W),W.connect(L),W.connect(A),R.start(d),As(E,d,d+1),As(W,d,d+.3)}function nr(h,m,d,b){if(!Ze||ve||!(h>0))return;let E=Fn(m),A=d||2.6,R=f.createBufferSource(),k=f.createBiquadFilter(),W=f.createBiquadFilter(),$=f.createGain();R.buffer=js,R.loop=!0,k.type="highpass",k.frequency.value=3e3,W.type="lowpass",W.frequency.value=8e3,$.gain.setValueAtTime(1e-4,E),b?($.gain.exponentialRampToValueAtTime(h,E+b),$.gain.exponentialRampToValueAtTime(1e-4,E+b+.08)):($.gain.exponentialRampToValueAtTime(h,E+.012),$.gain.exponentialRampToValueAtTime(1e-4,E+A)),R.connect(k),k.connect(W),W.connect($),$.connect(L),$.connect(K),R.start(E),R.stop(E+(b?b+.2:A+.1)),As($,E,E+(b||A))}function Xa(h,m,d,b){if(!Ze||ve||!(m>0))return;m*=2;let E=Fn(d),A=pn(h),R=f.createGain(),k=f.createBiquadFilter();R.gain.setValueAtTime(1e-4,E),R.gain.exponentialRampToValueAtTime(m,E+.006),R.gain.exponentialRampToValueAtTime(m*.25,E+.11),R.gain.exponentialRampToValueAtTime(1e-4,E+F*.9),k.type="lowpass",k.Q.value=2,k.frequency.value=Math.min(3e3,500+2400*(b||.3)),k.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(ie){let ae=f.createOscillator(),H=f.createGain();ae.type=ie[0],ae.frequency.value=A,ae.detune.value=ie[1],H.gain.value=ie[2],ae.connect(H),H.connect(k),ae.start(E),ae.stop(E+F+.1)});let W=f.createGain();W.gain.value=.5,R.connect(W),W.connect(L);let $=f.createGain();$.gain.value=.5,R.connect($),$.connect(K),As(R,E,E+F)}function $g(h,m,d){let b=f.createBufferSource(),E=f.createBiquadFilter(),A=f.createGain();b.buffer=js,b.loop=!0,E.type="bandpass",E.frequency.value=1500,E.Q.value=.5,A.gain.setValueAtTime(1e-4,h),A.gain.exponentialRampToValueAtTime(d,m),A.gain.exponentialRampToValueAtTime(1e-4,m+.06),b.connect(E),E.connect(A),A.connect(L),A.connect(K),b.start(h),b.stop(m+.15)}function h_(h,m){let d=Mn;for(;d-F>m+.14;)d-=F;for(;d<m+.14;)d+=F;if(d<Ke+2*F&&(d=Ke+2*F),d>m+6*F)return;Ke=d;let b=Math.max(0,Nt+Math.round((d-Mn)/F)),E=Re===3?(b>>3)%4:Ae>=0&&Ae<4?Ae:0,A=zs(E,55,86),R=A[Math.min(A.length-1,h)],k=Yt[E],W=Rs.stil;$g(m,d,.028+.004*h),re(ps(k),.1+.01*h,d),W!=="weite"&&Cs(.08+.012*h,d),hr(R,.05+.004*h,d,F*6,.03),hr(R-12,.024,d,F*6,.05),ne(R,.03+.003*h,d,F*3,.05,3),W==="trailer"&&ne(ps(k)+12,.05,d,F*2.5,.03,3.4),W==="puls"&&(Xa(R,.05,d,.6),Xa(R-12,.035,d+F,.4)),cr(d,.012+.002*h)}function To(h,m,d,b,E,A){let R=Rs.stil;if(R==="trailer")St(b+12+Vh[m],E*Qp[m],h),A&&St(b+12+Vh[m],E*.5,h+F/2);else if(R==="puls"){let k=zs(d,57,76),W=.25+Math.min(.45,E*8);Xa(k[[0,1,2,1,3,2,1,2][m]%k.length],E*(m%4===0?1.25:1),h,W),A&&Xa(k[[2,3,1,3,4,3,2,0][m]%k.length],E*.7,h+F/2,W)}else R==="weite"?(St(b+[12,19,24,19][m%4],E*.9,h),A&&m%2===0&&St(b+24,E*.4,h+F/2)):(St(b+[0,12,7,12][m%4],E,h),A&&St(b+12+[0,7,12,7][m%4],E*.55,h+F/2))}function Jg(h,m,d,b,E){let A=F*2;Rs.mel[h%8].forEach(function(R){let k=m+R[1]*A,W=R[2]*A*.95,$=R[0]+Rs.okt;ne($,d,k,W,.06,Rs.hf),b&&ne($-12,d*b,k,W,.06,4.2),E&&ne($+12,d*E,k,W,.08,3),Rs.stil==="puls"&&E&&Xa(R[0],d*.5,k,.5)})}function f_(h,m,d,b,E,A){let R=.8+.03*je,k=ps(E);if(m===0?re(k,(.12+.08*A)*R,h):m===4&&je>=2&&re(k,(.05+.05*A)*R,h),je>=4&&m===0&&Cs(.08*R,h),je>=6&&m===4&&Cs(.05*R,h),To(h,m,b,E,(.012+.0035*je+.014*A)*R,je>=5),je>=6&&m%2&&ai(.008+.002*je,h),m===0){let W=zs(b,55,86),$=Math.min(je,l?3:6);for(let ie=Math.max(0,je-$);ie<je;ie++)hr(W[Math.min(W.length-1,ie)],.012+.0015*je,h,F*7.6,.2);ne(E+12,.018*R,h,F*7.5,.25,3.4),Jg(d,h,(.042+.022*A)*R,je>=7?.4:0,0)}}function d_(h,m,d){let b=Rs.dom,E=Yt[b],A=ps(E),R=1+.7*d,k=Rs.stil;if((m%2===0||d>.35)&&re(A,((m===0?.16:m%2?.05:.09)+.14*d)*R,h),d>.62&&re(A,(.03+.3*(d-.62))*R,h+F/2),d>.86&&(re(A,(.03+.3*(d-.62))*R,h+F/4),re(A,(.03+.3*(d-.62))*R,h+3*F/4)),(m===0||d>.3&&m===4||d>.7&&m%2===0)&&Cs((.1+.14*d)*R,h),St(E+(m%2?12:0),(.03+.05*d)*R,h),d>.3&&St(E+12+[0,7,12,7][m%4],(.014+.035*d)*R,h+F/2),k==="puls"){let $=zs(b,57,76);Xa($[m%$.length],(.02+.04*d)*R,h,.3+.6*d),d>.4&&Xa($[(m+2)%$.length],(.015+.03*d)*R,h+F/2,.3+.6*d)}d>.25&&(ai((.008+.03*d)*R,h),d>.55&&ai((.006+.022*d)*R,h+F/2));let W=Math.min(3,Math.floor(d*4));if(W!==Ie||m===0&&h-Ne>F*3.5){let $=W!==Ie,ie=F*($&&m?5:7.5),ae=Rs.steig[W];Ie=W,Ne=h,ne(ae,(.055+.04*d)*R,h,ie,.08,3.6),ne(ae-12,(.035+.03*d)*R,h,ie,.08,4),$&&(re(A,.22*R,h),Cs(.16*R,h))}m===0&&(zs(b,55,84).slice(0,l?3:6).forEach(($,ie)=>hr($,(.014+.03*d)*(1-.06*ie),h,F*7.8,.15)),ne(E,(.03+.03*d)*R,h,F*7.6,.1,4.2),d>.5&&nr(.008+.045*(d-.5),h,0,F*7.9))}function p_(h,m,d,b,E,A){let R=Yt[b],k=ps(R),W=Rs.stil,$=(.6+.4*qt)*(1.05+.6*E)*(A?1.2:1),ie=W==="puls"?[1,0,.75,0,1,0,.75,0]:W==="trailer"?[1,0,0,.6,0,0,.8,0]:W==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];ie[m]&&Cs(.16*ie[m]*$,h),W==="trailer"&&E>.7&&m===7&&(Cs(.07*$,h),Cs(.1*$,h+F/2));let ae=[.32,0,0,.12,.22,0,.16,.1][m];W==="puls"?m%4===2&&re(k,.12*$,h):ae&&re(k,ae*$,h),m===0&&k-12>=28&&re(k-12,(A?.2:.12)*$,h),To(h,m,b,R,(.03+.03*E)*$,!0),(W==="puls"||E>.6)&&m%2&&ai((.01+.02*E)*$,h),m===0&&(zs(b,55,84).slice(0,l?3:6).forEach((H,Ue)=>hr(H,(.018+.022*E)*$*(1-.06*Ue),h,F*7.8,.12)),ne(R,(.035+.02*E)*$,h,F*7.6,.1,4.4),ne(R+7,(.02+.012*E)*$,h,F*7.6,.12,4),W==="trailer"&&d%2===0&&ne(k,.05*$,h,F*3,.03,3.2),Jg(d,h,(.055+.035*E)*$,.55,E>.55||A?.3:0),d%4===0&&nr((A&&d===0?.045:.02)*$,h,2.4)),m===6&&d%4===3&&nr(.012+.02*E,h,0,F*1.9)}function m_(h,m,d,b,E){let A=x(0,8*F,h-wo),R=(.62+.38*qt)*(1-.7*xn)*(.4+.6*A),k=i0[d%4][m];if(k>=0){let W=zs(b,74,92);rn(pn(W[k%W.length])/ln,.055*R,Math.max(0,h-f.currentTime),2.6,rt)}m===0&&(ne(E+12,.018*R,h,F*7.6,.4,3.2),zs(b,60,72).slice(0,3).forEach(W=>hr(W,.011*R,h,F*7.6,.5))),Rs.stil==="puls"&&m%2===0&&Xa(zs(b,57,70)[(m>>1)%3],.012*R,h,.2)}function g_(){let h=Ui;if(h<q.werk1[0]-.01?ii=0:h>q.werk2[1]+.012?ii=2:h>q.werk1[1]+.012?ii=h<q.werk2[0]-.01?1:Math.max(1,ii):ii=Math.min(1,ii),Re<4)return{m:Re,e:0,bau:-1};if(Re===4)return{m:3,e:Jn,bau:Jn};if(ii===0){let m=v((h-pe)/(e0-pe),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(ii===1&&h>q.werk1[2]){let m=v((h-q.werk1[2])/(t0-q.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let r0=-1;function v_(h){let m=g_();Nt%8===0&&m.m===6&&r0===5&&(Nt=0,sn=0,Cs(.2,h),re(ps(Yt[0]),.2,h),nr(.03,h,2.4)),r0=m.m;let d=Nt%8,b=(Nt>>3)%8,E=b%4,A=qt;d===0&&b===0&&sn++,ln!==1&&d===0&&(ln=1,Ae=-1);let R=Re===0||Re===2?0:m.bau>=0?Rs.dom:E,k=Yt[R];if(d===0){let W=Re<3?.4:Re===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(W-En)>.03&&(En=W,ks(m.m===5?.5:1.1))}if(d===0&&R!==Ae&&ot(R,h),Re===0)d===0&&re(ps(Yt[0]),.04,h);else if(Re===1)d===0&&(re(ps(k),.06+.08*A,h),ne(k+12,.02+.014*Tn,h,F*7,.3,3.2),hr(k+24,.008+.01*Tn,h,F*7.6,.5)),A>.12&&d%2===0&&St(k+12,.015+.025*A,h);else if(Re===2){let W=x(q.ring[0],q.zuend,Ui),$=Yt[Rs.dom];d%2===0&&re(ps(d%4?$:k),.06+.18*W,h),St(k+(d%2?12:0),.025+.045*W,h),d===0&&(ne(k+19,.035+.03*W,h,F*7,.2,3.2),hr(k+24,.012+.015*W,h,F*7.6,.4))}else Re===3?f_(h,d,b,R,k,A):m.bau>=0?d_(h,d,m.bau):m.m===4||m.m===6?p_(h,d,b,R,m.e,sn===1&&It&&b<4):m_(h,d,b,R,k);m.bau<0&&(Ie=-1),Nt++}function x_(h,m,d){let b=F*2,E=Rs.stil,A=Yt[0],R=ps(A),k=R-12>=28?R-12:R;if(h==="ring")zs(0,A+12,A+36).slice(0,6).forEach((W,$)=>{ne(W,.032-.003*$,d+.02+$*.07,b*3.5,.3,3.4),hr(W+12,.022,d+.05+$*.09,b*3.5,.4)}),re(R,.24,d+.02),cr(d+.02,.02);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),h_(Math.min(7,m),d);else if(h==="zuenden2")ln=1,fi(d),Rn(d),je=0,Re=3,Nt=0,sn=0,Mn=d+.03,qt=Math.max(qt,.7),Ve=d+4*b,re(k,.28,d+.02),Cs(.16,d+.02);else if(h==="bruch"){let W=E==="puls"?1:E==="trailer"?2:4,$=d+W*b,ie=d+.015;if(ln=1,fi(d),Rn(d),Re=5,ii=0,Nt=0,sn=0,It=!0,Mn=$,qt=Math.max(qt,.85),Ve=$+8*b,Ie=-1,Ai=0,We||L.gain.setTargetAtTime(ds(),d,.015),ot(0,d),En=.6,ks(.25),Kg(0,k,A+40,l?7:10).forEach((ae,H)=>ne(ae,H<2?.042:.03,ie,b*Math.max(1.6,W*.95),.04,ae<50?5:4)),zs(0,A+12,A+40).slice(0,l?4:7).forEach(ae=>hr(ae,.03,ie,b*Math.max(1.5,W*.95),.04)),Cs(.5,ie),re(R,.36,ie),k!==R&&re(k,.24,ie),nr(.07,ie,3.4),cr(d,.05),E==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(H){let Ue=d+H[1]*b;ne(H[0],H[3],Ue,H[2]*b*.95,.04,4.6),ne(H[0]-12,H[3]*.6,Ue,H[2]*b*.95,.05,4.6),re(H[0]===60?36:41,.2+.06*H[1],Ue),Cs(.12+.04*H[1],Ue)});let ae=d+3*b;ot(1,ae),ne(72,.09,ae,b*.98,.04,4.4),ne(60,.05,ae,b*.98,.05,4.6),[36,48,55,64].forEach(H=>ne(H,.04,ae,b*.98,.05,5)),zs(1,55,79).forEach(H=>hr(H,.022,ae,b*.98,.06));for(let H=0;H<4;H++)re(36,.14+.07*H,ae+H*F/2),St(36+(H%2?12:0),.06+.012*H,ae+H*F/2);nr(.05,ae+.02,0,b*.95)}else if(E==="trailer"){[R,R+7,R+12].forEach(ae=>ne(ae,.06,ie,b*1.9,.05,3));for(let ae=0;ae<4;ae++)Cs(.1+.05*ae,d+b+ae*F/2),re(R,.1+.05*ae,d+b+ae*F/2);nr(.05,d+b,0,b*.97)}else if(E==="puls")zs(0,57,76).slice(0,2).forEach((ae,H)=>Xa(ae,.05,d+b/2+H*F/2,.7)),Cs(.14,d+b/2),nr(.035,d+.1,0,b*.85);else{for(let ae=0;ae<18;ae++)re(R,.05+.016*ae,d+b+ae*F/3);ne(A+12,.05,d+b,b*3,.3,4),ne(A+19,.04,d+b,b*3,.3,4),nr(.06,d+b,0,b*2.97)}}else if(h==="werk"){fi(d),Rn(d),ii=m+1,ln=1,Nt=0,sn=0,It=!1,Mn=d+2*b,Ve=0,wo=d,En=.12,ks(.45),Ie=-1,r0=5,ot(0,d);let W=d+.012;Kg(0,A,A+40,l?7:10).forEach($=>ne($,.03,W,b*2.6,.04,$<50?5:3.8)),zs(0,A+12,A+36).slice(0,l?3:5).forEach($=>hr($,.022,W,b*2.2,.04)),Cs(.42,W),re(R,.36,W),k!==R&&re(k,.2,W),nr(.05,W,3),zs(0,76,92).slice(0,4).forEach(($,ie)=>rn(pn($)/ln,[.08,.066,.056,.045][ie],.015,4.5)),cr(d,.06)}}let fr=1,du=0,jr=null,a0=0,Wh=null,qh=null,o0=0,l0=0,Qg=0,dr=0,Ao=0,ll=-1,cl=0,__=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],jg=.585,y_=2,e1=.5,Xh=.65;function c0(h,m,d){let b=__[h],E=[];for(let A=m;A<=d;A++)b.indexOf(A%12)>=0&&E.push(A);return E}function M_(){let h=f.createBufferSource(),m=f.createBiquadFilter(),d=f.createBiquadFilter(),b=f.createGain();jr=f.createGain(),jr.gain.value=0,h.buffer=js,h.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,d.type="lowpass",d.frequency.value=420,h.connect(m),m.connect(d),d.connect(jr);let E=f.createBiquadFilter(),A=f.createGain();E.type="bandpass",E.frequency.value=520,E.Q.value=.5,A.gain.value=.22,h.connect(E),E.connect(A),A.connect(jr),b.gain.value=.3,jr.connect(L),jr.connect(b),b.connect(K),h.start();let R=k=>{let W=f.createGain(),$=f.createBiquadFilter(),ie=f.createGain();return W.gain.value=0,$.type="lowpass",$.frequency.value=420,$.Q.value=.4,$.connect(W),k.forEach((ae,H)=>(l?[0]:[-6,6]).forEach(Ue=>{let pt=f.createOscillator(),an=f.createGain();pt.type="sawtooth",pt.frequency.value=ae,pt.detune.value=Ue,an.gain.value=[.5,.42,.3][H]*(l?1.6:1),pt.connect(an),an.connect($),pt.start()})),ie.gain.value=.5,W.connect(ie),ie.connect(L),W.connect(K),W.tp=$,W};Wh=R([73.42,110,146.83]),qh=R([65.41,98,130.81])}function b_(h,m,d){d>.03?du=0:du+=h;let b=du<.7||m<Ve?1:0;fr+=(b-fr)*(1-Math.exp(-h*(b>fr?14:2.2))),!b&&fr<.02&&(fr=0);let E=Ui;E<q.werk1[0]-.01?ii=0:E>q.werk2[1]+.012?ii=2:E>q.werk1[1]+.012?ii=E<q.werk2[0]-.01?1:Math.max(1,ii):ii=Math.min(1,ii);let A=0;if(dr=0,Ao=0,Re===3?A=je>=6?.1*(je-5):0:Re===4?A=.3+.7*Jn:Re===5&&(ii===0?(Ao=v((E-jg)/(e0-jg),0,1),Ao>0&&(dr=1)):ii===1?E<=q.werk1[2]?dr=2:(dr=1,Ao=v((E-q.werk1[2])/(t0-q.werk1[2]),0,1)):dr=2,dr===1&&(A=.8*Ao)),Qg=A,!jr&&js&&M_(),jr){let k=Math.pow(A,1.4)*fr;Math.abs(k-a0)>.006&&(a0=k,jr.gain.setTargetAtTime(y_*k*(M>=3?.35:1),m,.1));let W=M>=3?0:1,$=Re===4?Math.pow(v((Jn-.15)/.85,0,1),1.2)*fr*W:0,ie=dr===1?Math.pow(Ao,1.3)*fr*W:0;Math.abs($-o0)>.006&&(o0=$,Wh.gain.setTargetAtTime(e1*$,m,.09),Wh.tp.frequency.setTargetAtTime(420+830*$,m,.09)),Math.abs(ie-l0)>.006&&(l0=ie,qh.gain.setTargetAtTime(e1*.85*ie,m,.09),qh.tp.frequency.setTargetAtTime(420+700*ie,m,.09))}let R=dr===2?.5:.4+.6*fr;Math.abs(R-En)>.04&&(En=R,ks(.8))}function S_(h,m,d){let b=F/2;Mn<d-.5&&Ga(d);let E=Mn+Math.round((d+m-Mn)/b)*b;for(;E<d+.004;)E+=b;E<Ke+F&&(E=Ke+F),Ke=E,je=Math.max(je,Math.min(8,h+1));let A=Math.max(0,Nt+Math.round((E-Mn)/F)),R=Re===3?(A>>3)%4:Ae>=0&&Ae<4?Ae:0,k=c0(R,55,86),W=k[Math.min(k.length-1,h)],$=Yt[R];return E-d>.07&&$g(d,E,.02+.003*h),re(ps($),.1+.01*h,E),Cs(.08+.012*h,E),hr(W,.05+.004*h,E,F*6,.03),hr(W-12,.024,E,F*6,.05),ne(W,.03+.003*h,E,F*3,.05,3),cr(E,.012+.002*h),E-d}function E_(h){let m=Nt%8,d=(Nt>>3)%4;m===0&&d===0&&sn++;let b=h<Ve?1:fr;if(Wa!=="aus"&&Re===5&&(b<=.08||Xg(h,m,d))){Nt++;return}if(Re===5&&dr){w_(h,m,b),Nt++;return}ll=-1,cl=0;let E=Jn,A=Re===0||Re===2||Re===4&&E>.2,R=A?0:d,k=Yt[R],W=qt,$=1-.7*xn;if(b<.03){Re!==4&&(Ie=-1),Nt++;return}if(m===0&&R!==Ae&&ot(R,h),Re===0)m===0&&re(38,.04*b,h);else if(Re===1)m===0&&(re(k,(.07+.1*W)*b,h),ne(k+12,(.023+.016*Tn)*b,h,F*7,.3)),W>.12&&St(k+(m%2?12:0),(.02+.035*W)*b,h);else if(Re===2){let ie=x(q.ring[0],q.zuend,Ui);m%2===0&&re(m%4?45:38,(.06+.2*ie)*b,h),St(38+(m%2?12:0),(.03+.05*ie)*b,h),m===0&&ne(57,(.04+.03*ie)*b,h,F*7,.2)}else if(Re===3)m===0?re(k,(.16+.1*W)*b,h):m===4?re(k,(.07+.06*W)*b,h):(je>=6&&m===6||je>=7&&m===3||je>=8&&(m===2||m===7))&&re(k,(.045+.012*(je-5)+.04*W)*b,h),St(k+(m%2?12:0),(.03+.04*W)*b,h),m===0&&je>=3&&ne(k+12,(.01+.002*je)*b,h,F*7.5,.3),m===0&&je>=[1,3,5,7][d]&&Ds(d,h,F*2,(.05+.03*W+.004*je)*b,je>=7);else if(Re===4){let ie=(.9+.7*E)*b;m===0||m===4||E>.15&&(m===3||m===6)?re(k,((m===0?.2:.12)+.14*E)*ie,h):E>.3&&re(38,Xh*(.05+.3*(E-.3))*ie,h),E>.55&&re(38,Xh*(.04+.4*(E-.55))*ie,h+F/2),St(k+(m%2?12:0),(.045+.05*E)*ie,h),E>.45&&St(k+12+(m%2?0:7),(.012+.03*E)*ie,h+F/2),M>=3&&(n1(E>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(E,1.2))*b,h),M===5&&E>.45&&Za(50,(.03+.3*(E-.45))*b,h+F/2)),E>.3&&(ai((.008+.02*E)*b,h),ai((.005+.015*E)*b,h+F/2));let ae=Math.min(3,Math.floor(E*4));if(ae!==Ie||m===0&&h-Ne>F*3.5){let H=ae!==Ie;Ie=ae,Ne=h,ne([69,72,74,76][ae],(.06+.04*E)*ie,h,F*(H&&m?5:7.5),.1),ne([57,60,62,64][ae],(.03+.025*E)*ie,h,F*(H&&m?5:7.5),.1,4),ae===3&&(ne(64,.05*ie,h,F*7.5,.12),ne(57,.05*ie,h,F*7.5,.12))}}else if(M>=3)C_(h,m,d,b);else{let ie=(.25+.75*W)*$*b,ae=[.4,0,0,.16,.28,0,.2,0][m],H=sn===1&&It;ae&&(xn<.6||m===0)&&re(k,ae*ie,h),H&&m===0&&re(k-12,.19*ie,h),xn<.6&&St(k+(m%2?12:0),(.03+.05*W)*$*b,h),m===0&&(sn%2===1&&xn<.5?Ds(d,h,F*2,(.05+.05*W)*$*b,!0,H):ne(k+24,(.035+.02*W)*$*b,h,F*7.5,.25)),sn%2===0&&(m===2||m===5)&&xn<.6&&rn($e[4+Nt*3%6],.03*ie,Math.max(0,h-f.currentTime),2)}Re!==4&&(Ie=-1),Nt++}function w_(h,m,d){let b=Nt>>3,E=qt;if(dr===1){if(cl=0,d<.03)return;let ae=Ao;d*=.85+.75*ae,ll<0&&(Rn(h),ot(3,h)),m%4===0?re(36,((m===0?.15:.09)+.13*ae)*d,h):(m%2===0?ae>.15:ae>.4)&&re(36,Xh*(.035+.15*ae)*d,h),ae>.55&&re(36,Xh*(.035+.4*(ae-.55))*d,h+F/2),St(36+(m%2?12:0),(.035+.05*ae)*d,h),ae>.35&&St(48+(m%2?0:7),(.012+.03*ae)*d,h+F/2),M>=3&&(n1(ae>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(ae,1.2))*d,h),M===5&&ae>.45&&Za(50,(.03+.25*(ae-.45))*d,h+F/2));let H=ii?[67,69,70,72]:[62,64,65,67],Ue=Math.min(3,Math.floor(ae*4));if(Ue!==ll||m===0&&h-Ne>F*3.5){let pt=Ue!==ll,an=F*(pt&&m?5:7.5);ll=Ue,Ne=h,ne(H[Ue],(.05+.035*ae)*d,h,an,.1),ne(H[Ue]-12,(.03+.02*ae)*d,h,an,.1,4),ne(48,(.03+.02*ae)*d,h,an,.15,4)}return}ll=-1,m===0&&(fr<.5&&h>=Ve?cl++:cl=0);let A=Math.max(d,1-x(8,16,cl)),R=x(0,8*F,h-wo),k=1.35*(.7+.3*E)*(1-.6*xn)*(.45+.55*R)*A;if(k<.02)return;let W=[2,3,0,1][b%4],$=Yt[W],ie=(b>>2)%4;if(m===0&&(W!==Ae&&ot(W,h),ne($+12,.02*k,h,F*7.6,.4,3.2),ne($+19,.011*k,h,F*7.6,.5,3),b%2===0&&re(ps($),.045*k,h)),ie%2===0){let ae=i0[(b+ie)%4][m];if(ae>=0){let H=c0(W,74,92);rn(pn(H[ae%H.length])/ln,.05*k,Math.max(0,h-f.currentTime),2.6,rt)}}else m===0&&(ie===1?qa:jl)[b%4].forEach(ae=>rn(pn(ae[0]+12)/ln,.055*k,Math.max(0,h+ae[1]*F*2-f.currentTime),3,rt))}function T_(h,m,d){if((h==="bruch"||h==="werk")&&(jr&&([jr,Wh,qh].forEach(R=>{R.gain.cancelScheduledValues(d),R.gain.setTargetAtTime(0,d,.025)}),a0=o0=l0=0),ll=-1,du=0),h==="muendung")return je=Math.max(je,Math.min(8,m+1)),!0;if(h==="bruch"&&M>=3){let R=F*2,k=d+2*R,W=d+.015,$=M===4;if(fi(d),Rn(d),Re=5,Nt=0,sn=0,It=!0,Mn=k,qt=Math.max(qt,.8),Ve=k+8*R,Ie=-1,Ai=0,We||L.gain.setTargetAtTime(ds(),d,.015),ot($?2:0,d),($?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((ie,ae)=>ne(ie,.052-.003*ae,W,R*1.3,.03,3.6)),re($?41:38,.34,W),Cs(.4,W),nr(.05,W,3),M===3)[62,64,65,67,69,70,72,74].forEach((ie,ae)=>St(ie,.045+.006*ae,d+R+ae*F/4)),re(45,.2,d+1.5*R),re(45,.25,d+1.75*R);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(ie=>{ne(ie[0],.06,d+ie[1]*R,F*.9,.03,3.4),Za(48,.12+.05*ie[1],d+ie[1]*R)});else for(let ie=0;ie<8;ie++)Za(ie<4?43:50,.07+.025*ie,d+R+ie*F/4);return wr(.03,d+.9*R,1.05*R),!0}if(h!=="werk")return!1;let b=F*2,E=d+.012,A=m?.95:.87;return fi(d),Rn(d),ii=m+1,dr=2,Nt=0,sn=0,It=!1,Mn=d+2*b,qt=Math.max(qt,.6),Ve=d+6*b,wo=d,cl=0,ot(2,d),En=.5,ks(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(R=>ne(R[0],R[1]*A,E,b*(M>=3?1.5:2.6),.04,R[2])),re(41,.4*A,E),M<3&&re(29,.22*A,E),Cs(.4*A,E),M>=3&&nr(.04*A,E,2.6),[77,81,84,89].forEach((R,k)=>rn(pn(R)/ln,[.085,.07,.06,.045][k]*A,.015,4.5)),cr(d,.055),!0}function Za(h,m,d){if(!Ze||ve||!(m>0))return;m*=1.4;let b=Fn(d),E=pn(h),A=f.createOscillator(),R=f.createGain();A.type="sine",A.frequency.value=E,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(m,b+.004),R.gain.exponentialRampToValueAtTime(1e-4,b+.42);let k=f.createGain();k.gain.value=.35,A.connect(R),R.connect(L),R.connect(k),k.connect(K),A.start(b),A.stop(b+.45);let W=f.createBufferSource(),$=f.createBiquadFilter(),ie=f.createGain();W.buffer=Qs,$.type="bandpass",$.frequency.value=Math.min(1400,E*4),$.Q.value=.8,ie.gain.setValueAtTime(m*.8,b),ie.gain.exponentialRampToValueAtTime(1e-4,b+.12),W.connect($),$.connect(ie),ie.connect(L),ie.connect(k),W.start(b),As(R,b,b+.45),As(ie,b,b+.15)}function ec(h,m,d){if(!Ze||ve||!(m>0))return;m*=3;let b=Fn(d),E=pn(h),A=f.createGain(),R=f.createBiquadFilter(),k=f.createBiquadFilter();A.gain.setValueAtTime(1e-4,b),A.gain.exponentialRampToValueAtTime(m,b+.006),A.gain.exponentialRampToValueAtTime(1e-4,b+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,E*9),R.Q.value=.7,k.type="highpass",k.frequency.value=140,R.connect(k),k.connect(A),[[E,.55,-4],[E,.4,5],[E*2,.25,0]].forEach(function(ie){let ae=f.createOscillator(),H=f.createGain();ae.type="sawtooth",ae.frequency.value=ie[0],ae.detune.value=ie[2],H.gain.value=ie[1],ae.connect(H),H.connect(R),ae.start(b),ae.stop(b+.22)});let W=f.createGain();W.gain.value=.6,A.connect(W),W.connect(L);let $=f.createGain();$.gain.value=.5,A.connect($),$.connect(K),As(A,b,b+.22)}function t1(h,m,d){h.forEach((b,E)=>ne(b,m*(1-.08*E),d,F*.9,.02,3.4))}function n1(h,m,d){m>.002&&h.forEach(b=>{ec(b,m,d),ec(b,m*.85,d+F/2)})}let A_=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],R_={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function C_(h,m,d,b){let E=qt,A=1.25*(1-.7*xn),R=1.4*(.4+.6*E)*A*b,k=sn===1&&It,W=k?1.2:1;if(R<.02)return;let $=M===4?[2,3,0,1][d]:d,ie=Yt[$],ae=ps(ie),H=c0($,ie+12,ie+26);if(m===0&&$!==Ae&&ot($,h),M===3){let Ue=[ie+12,ie+12,ie+24,ie+12,ie+19,ie+12,ie+24,ie+19];xn<.7&&(ec(Ue[2*m%8],(.03+.03*E)*A*b*(m%4===0?1.3:1),h),ec(Ue[(2*m+1)%8],(.022+.024*E)*A*b,h+F/2)),(m===0||m===3||m===6)&&Za(m===0?ae+7:ae+12,(m===0?.2:.13)*R*W,h),m===0?re(ae,.28*R*W,h):m===4&&re(ae,.12*R,h),sn%2===1&&xn<.5?m===0&&Ds(d,h,F*2,(.05+.045*E)*A*b*W,!0):((m===0||m===3)&&xn<.6&&t1(H.slice(0,3),(.04+.03*E)*R,h),m===0&&ne(ie+24,(.03+.02*E)*A*b,h,F*7.5,.25)),d===3&&m===4&&xn<.6&&nr(.012+.02*E,h,0,F*3.9)}else if(M===4){if(xn<.7&&(St(ie+12+(m%2?12:0),(.028+.03*E)*A*b,h),ec(ie+24+(m%2?7:0),(.014+.022*E)*A*b,h+F/2)),m===0?re(ae,.26*R*W,h):m===4?re(ae,.14*R,h):(m===2||m===6)&&Za(43,.07*R,h),d%2===1&&m>=6&&xn<.6&&(Za(m===6?43:47,.12*R,h),Za(m===6?45:50,.14*R,h+F/2)),m===0&&d===0&&nr((k?.035:.02)*R,h,2.4),m===0){let Ue=sn%2?qa:jl,pt=(.05+.04*E)*A*b*W;Ue[d].forEach(an=>{let Cn=h+an[1]*F*2,ms=an[2]*F*2*.95;ne(an[0],pt,Cn,ms,.05,3.4),ne(an[0]+12,pt*.3,Cn,ms,.07,2.6),sn%2&&rn(pn(an[0]+12)/ln,pt*.4,Math.max(0,Cn-f.currentTime),2,rt)}),ne(ie+19,(.016+.01*E)*A*b,h,F*7.5,.3,3)}}else{let Ue=A_[d];[Ue[2*m],Ue[2*m+1]].forEach((pt,an)=>{let Cn=R_[pt];Cn&&(xn<.6||pt==="X")&&Za(Cn[0],Cn[1]*R*W,h+an*F/2)}),m===0&&re(ae,.2*R*W,h),xn<.7&&(St(ie+12+(m%2?7:0),(.03+.03*E)*A*b,h),ec(ie+24,(.014+.02*E)*A*b,h+F/2)),sn%2===1&&xn<.5?m===0&&Ds(d,h,F*2,(.05+.04*E)*A*b*W,!0):xn<.6&&d%2===0&&m<2&&t1([ie+(m?31:24),ie+(m?24:19)],(.05+.03*E)*R,h),m===0&&d===0&&sn%2===1&&nr(.025*R,h,2.4)}}function P_(h,m,d){if(h==="station-wirbel"){$p=+m||0;return}if(h==="station"){u==="s"&&(Yx(m,d),w&&m!=="aus"&&(dr=0));return}if(Me){x_(h,m,d);return}if(Ot){u_(h,m,d);return}if(ut){o_(h,m,d);return}if(_t){s_(h,m,d);return}if(u==="t"){jx(h,m,d);return}if(u==="u"){t_(h,m,d);return}if(!(w&&T_(h,m,d))){if(h==="ring"?(ne(45,.05,0,3.2,.3),ne(52,.04,0,3.2,.3),re(45,.22)):h==="muendung"&&(je=Math.max(je,Math.min(8,m+1))),h==="werk"&&u==="r"&&(re(38,.45),re(26,.25),m===0?(ot(3),[48,55,64].forEach(b=>ne(b,.06,0,3,.1))):(ot(0),[50,57,62].forEach(b=>ne(b,.06,0,3,.1))),mn=Ae,Pi=1,Ts=d),u==="r"){if(h==="zuenden2")je=0,ot(0),re(38,.45),re(26,.28),Ds(0,d+.06,.3,.085,!0),Ts=d;else if(h==="muendung"){let b=m%4;ot(b),re(Yt[b],m>=4?.3:.16),Ds(b,d+.03,.27,m>=4?.08:.06,m>=4),Ts=d,Pi=0}else if(h==="bruch"){Re=5,Pi=0,mn=0,Zn=0;let b=.7,E=4*b,A=d+.3;vi=A+4*E+2.5;for(let k=0;k<4;k++){let W=A+k*E;ot(k,W),Ds(k,W,b,.1,!0),re(Yt[k],.42,W),re(Yt[k],.2,W+2*b),re(Yt[k],.14,W+3.5*b);for(let $=0;$<8;$++)St(Yt[k]+($%2?12:0),.05,W+$*b/2)}let R=A+4*E;ot(0,R),ne(74,.11,R,3.2),ne(62,.08,R,3.2),re(38,.5,R),re(26,.3,R),rn(pn(86),.06,R-f.currentTime,4)}}else if(h==="zuenden2")fi(d),je=0,Re=3,Nt=0,Mn=d+.03,re(26,.28),Ds(0,d+.04,F*2,.08,!0);else if(h==="muendung"){let b=Math.max(d,Mn);for(;b-F>d+.01;)b-=F;b-Ke>F*.9&&(Ke=b,re(Yt[Ae],.14,b),St(Yt[Ae]+12,.07,b))}else if(h==="bruch"){let b=F*2,E=d+2*b;fi(d),Re=5,Nt=0,sn=0,It=!0,Mn=E,qt=Math.max(qt,.8),Ve=E+8*b,Ie=-1,Rn(d),Ai=0,We||L.gain.setTargetAtTime(ds(),d,.015),ot(0,d),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(A=>ne(A[0],A[1],d+.015,b*2.3,.045,A[2])),re(38,.3,d+.015),re(38,.15,d+b),St(38,.07,d+b),re(45,.2,d+1.5*b),St(45,.08,d+1.5*b),re(45,.25,d+1.75*b),St(50,.09,d+1.75*b),wr(.035,d+.9*b,1.05*b)}else if(h==="werk"){let b=F*2,E=Yt[Ae]||38,A=0;for(let R=Mn-F;R>d+.012;R-=F)A++;fi(d),Rn(d);for(let R=1;R<=A;R++)(Nt-R)%32===0&&sn--;Nt=Math.max(0,Nt-A),Mn=d+.012,ki=Mn,It=!1,qt=Math.max(qt,.6),Ve=d+4*b,[[E,.05,5.5],[E+12,.06,5],[E+19,.05,5],[E+24,.06,4],[E+31,.045,3.4],[E+36,.05,3.2]].forEach(R=>ne(R[0],R[1],d+.012,b*2.1,.04,R[2])),re(E,.4,d+.012),re(E-12,.2,d+.012),[[E+36,.085],[E+43,.07],[E+48,.055]].forEach((R,k)=>rn(pn(R[0]),R[1],.015+k*.012,4.2));{let R=f.createBufferSource(),k=f.createBiquadFilter(),W=f.createGain();R.buffer=is(1.3,1.8),k.type="highpass",k.frequency.value=2600,k.Q.value=.5,W.gain.setValueAtTime(1e-4,d),W.gain.exponentialRampToValueAtTime(.055,d+.03),W.gain.exponentialRampToValueAtTime(1e-4,d+1.2),R.connect(k),k.connect(W),W.connect(L),W.connect(K),R.start(d)}}}}function ks(h){if(!f)return;let m=f.currentTime,d=M>=3?1-.5*v(nt/.5,0,1):1,b=[.17*d,.13*d,.1*nt,.085*nt,.07*nt];te.forEach((E,A)=>{E.g.gain.setTargetAtTime(b[A]*En*Jp,m,h||1.4)}),Y.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(nt,1.4),m,1)}function i1(){if(ve||!f&&!ya())return!1;if(f.state==="suspended"&&f.resume(),!Ze){Ze=!0,L.gain.setTargetAtTime(ds(),f.currentTime,.9),ks();try{sessionStorage.setItem("lw-ton","an")}catch{}}return or&&!Ls&&(Ls=setInterval(function(){Ze&&!ve&&!We&&!document.hidden&&f.state==="running"&&ss>=0&&Ga(f.currentTime)},90)),!0}return{start:i1,laeuft:()=>Ze&&!ve,aus:()=>ve,voraus:()=>f&&or?+(Mn-f.currentTime).toFixed(3):null,schalte(){ve=!ve;try{sessionStorage.setItem("lw-ton",ve?"aus":"an")}catch{}return ve?(f&&L.gain.setTargetAtTime(0,f.currentTime,.15),Ze=!1):i1(),!ve},takt(h,m,d,b,E){if(!Ze||ve)return;let A=f.currentTime;Math.abs((E||0)-st)>.02&&(st=E||0,We||L.gain.setTargetAtTime(ds(),A,2.2));let R=(ut?.55:Ot||Me?.62:1)*(b?(.35+.65*x(pe+.005,.62,m))*(1-.72*x(.84,.97,m))*((_t||Ot||Me)&&ii?.5:1):_t&&m>=q.ring[0]?.2+.12*x(q.linie,pe,m):0);Math.abs(R-nt)>.02&&(nt=R,ks());let k=Math.min(1,Math.abs(d)*9);Se.gain.setTargetAtTime(k*.16,A,.12),de.frequency.setTargetAtTime(350+k*1500,A,.2),ws&&Wx(h,m,d,b,A,k);{let W=m>=q.eng[0]&&m<q.zuend?Math.floor((m-q.eng[0])/(q.zuend-q.eng[0])*6):-1;W>Ji&&W>=0&&d>0&&(rn(wn[W],.03+.006*W,0,1.3),ws&&re(W%2?Sn+7:Sn,.1+.035*W)),Ji=W}if(dt+=h,!ws&&dt>13&&(dt=0,Ae=(Ae+1)%kn.length,te.forEach((W,$)=>W.os.forEach(ie=>ie.frequency.setTargetAtTime(kn[Ae][$],A,1.3)))),Un-=h*(1+k*2)*(w?.35+.65*fr:1),Un<=0){Un=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*st);let W=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((_t||Ot||Me)&&m>=q.ring[0])&&!(w&&dr===2)&&rn($e[W]*(Ae===1&&!ws?.943874:1),(b?.05:.035)*(1-.5*st)*(w?.6+.4*fr:1),0,3)}},ereignis(h,m){if(!Ze||ve)return;let d=f.currentTime;if(ws&&P_(h,m,d),h==="bruch"){let b=f.createOscillator(),E=f.createGain();b.type="sine",b.frequency.setValueAtTime(96,d),b.frequency.exponentialRampToValueAtTime(30,d+1.5);let A=_t||Me?.36:or?M>=3?.42:.6:1;E.gain.setValueAtTime(.9*A,d),E.gain.exponentialRampToValueAtTime(1e-4,d+2),b.connect(E),E.connect(L),b.start(d),b.stop(d+2.1);let R=f.createBufferSource(),k=f.createBiquadFilter(),W=f.createGain();R.buffer=is(1.6,1.5),k.type="lowpass",k.frequency.setValueAtTime(8e3,d),k.frequency.exponentialRampToValueAtTime(160,d+1.4),W.gain.value=.4*A,R.connect(k),k.connect(W),W.connect(L),W.connect(K),R.start(d),(Lt==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:Lt==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:u==="u"||u==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach(($,ie)=>rn($,(_t?.07:.11)*(A<1?.7:1),.03+ie*.07,4.5)),nt=.5,ks()}else if(h==="werk"&&!or){let b=f.createOscillator(),E=f.createGain();b.type="sine",b.frequency.setValueAtTime(110,d),b.frequency.exponentialRampToValueAtTime(41,d+1.2),E.gain.setValueAtTime(.55,d),E.gain.exponentialRampToValueAtTime(1e-4,d+1.6),b.connect(E),E.connect(L),b.start(d),b.stop(d+1.7);let A=f.createBufferSource(),R=f.createBiquadFilter(),k=f.createGain();A.buffer=is(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,d),R.frequency.exponentialRampToValueAtTime(5200,d+.5),k.gain.value=.16,A.connect(R),R.connect(k),k.connect(L),k.connect(K),A.start(d),(u==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((W,$)=>rn(W,.1-$*.012,.04+$*.09,4.2))}else if(h==="ring"){Lt==="w"?(rn(1318.51,.075,0,3.6),rn(2637.02,.03,.02,3),rn(1760,.035,.09,3.2)):(rn(1174.66,.075,0,3.6),rn(2349.32,.04,.02,3),rn(1760,.035,.09,3.2));let b=f.createBufferSource(),E=f.createBiquadFilter(),A=f.createGain();b.buffer=is(1.1,1.6),E.type="bandpass",E.Q.value=1.1,E.frequency.value=1500,A.gain.setValueAtTime(1e-4,d),A.gain.exponentialRampToValueAtTime(.04,d+.12),A.gain.exponentialRampToValueAtTime(1e-4,d+1),b.connect(E),E.connect(A),A.connect(L),A.connect(K),b.start(d)}else if(h==="enger")rn(Lt==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=f.createOscillator(),E=f.createOscillator(),A=f.createGain();b.type="sine",E.type="sine",b.frequency.value=Lt==="v"?98:Lt==="w"?110:u==="z2"?73.42:65.41,E.frequency.value=b.frequency.value*2;let R=f.createGain();R.gain.value=.3,E.connect(R),R.connect(A),A.gain.setValueAtTime(1e-4,d),A.gain.exponentialRampToValueAtTime(.4,d+.02),A.gain.exponentialRampToValueAtTime(1e-4,d+1.4),b.connect(A),A.connect(L),A.connect(K),b.start(d),E.start(d),b.stop(d+1.5),E.stop(d+1.5);let k=f.createBufferSource(),W=f.createBiquadFilter(),$=f.createGain();k.buffer=is(.7,3),W.type="lowpass",W.frequency.value=1500,W.Q.value=.5,$.gain.value=.13,k.connect(W),W.connect($),$.connect(L),$.connect(K),k.start(d),(Lt==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((ie,ae)=>rn(ie[0],ie[1],.02+ae*.045,4.2))}else if(h==="muendung"&&!ut&&!Ot&&!Me&&!w){let b=$e[2+m%8];rn(b,.05,0,3.4),rn(b*1.5,.018,.06,2.6);let E=f.createOscillator(),A=f.createGain();E.type="sine",E.frequency.value=b/4,A.gain.setValueAtTime(1e-4,d),A.gain.exponentialRampToValueAtTime(.07,d+.12),A.gain.exponentialRampToValueAtTime(1e-4,d+1.6),E.connect(A),A.connect(L),E.start(d),E.stop(d+1.7)}else if(h==="zuenden")rn(1174.66,.11,0,3.6),rn(2349.32,.035,.015,2.2),rn(1760,.045,.11,3.2);else if(h==="welle")rn($e[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")rn($e[4+m%9],.016,0,.8);else if(h==="funke")rn(1174.66,.09,0,3),rn(1760,.06,.12,3.4);else if(h==="feld")rn(1174.66,.045,0,2.6),rn(1760,.03,.12,2.8);else if(h==="bahn")rn($e[2+m%7],.04,0,2.2);else if(h==="idee")Tn=v(m,0,1);else if(h==="wunsch"){let b=bi[Math.min(bi.length-1,Math.floor(Tn*bi.length))];dn(b,.13),rn(b*1.5,.04,.07,2.2)}},ducke(h){We=h,f&&Ze&&L.gain.setTargetAtTime(ds(),f.currentTime,h?or?.7:.25:.8)},pegel(){if(!le)return 0;let h=new Float32Array(le.fftSize);le.getFloatTimeDomainData(h);let m=0;for(let d=0;d<h.length;d++)m+=h[d]*h[d];return Math.sqrt(m/h.length)},muendung(h,m){return w&&Ze&&!ve&&f?S_(h,m,f.currentTime):null},s2(){return w?{wach:+fr.toFixed(2),mod:dr,bau:+Ao.toFixed(2),spann:+Qg.toFixed(2),zu:je,teil:Re,nachWerk:ii,steh:+du.toFixed(1),ruhTakte:cl,st:Wa,stAn:+$p.toFixed(2)}:null},zustand(){return f?f.state:"keiner"},messer(){return le},leiser(){return st},stille(h){Math.abs(h-Er)<.01||(Er=h,f&&Ze&&!We&&L.gain.setTargetAtTime(ds(),f.currentTime,.6))},stilleWert(){return Er}}})(r);function Wi(u){let M=u.length,w=[];for(let f=0;f<M;f++){let L=u[Math.max(0,f-1)],Y=u[Math.min(M-1,f+1)],K=(Y[1]-L[1])/(Y[0]-L[0]);if(f>0&&f<M-1){let le=(u[f][1]-L[1])/(u[f][0]-L[0]),te=(Y[1]-u[f][1])/(Y[0]-u[f][0]);K=le*te<=0?0:Math.sign(le)*Math.min(Math.abs(K),3*Math.abs(le),3*Math.abs(te))}w.push(K)}return function(f){let L=0;for(;L<M-2&&f>u[L+1][0];)L++;let Y=u[L],K=u[L+1],le=K[0]-Y[0],te=v((f-Y[0])/le,0,1),Se=te*te,de=Se*te;return(2*de-3*Se+1)*Y[1]+(de-2*Se+te)*le*w[L]+(-2*de+3*Se)*K[1]+(de-Se)*le*w[L+1]}}let Na=1.35,Zr=.25,mo=[5,5],Dr=null,Yr=null,Mr=null,nl=null,Vm=null,Gm=null,Wm=null,qm=null,Xm=null,Vl=45,ax=112;function ox(){let u=qe.aspect,M=Math.tan(Vl*Math.PI/360),w=u<.8;mo=Vt.map(nt=>Math.max(nt.b/((w?.94:.7)*2*M*u),nt.h/(.62*2*M)));let[f,L]=Vt,Y=mo,K=we,le=Dt,te=q,Se=w?1.25:1;Yr=Wi([[0,Ut],[te.auftakt,Ut+.1],[te.ideen[0],Ht],[.106,Ht+(yt-Ht)*.205],[.13,Ht+(yt-Ht)*.494],[.152,Ht+(yt-Ht)*.759],[te.ideen[1],yt],[te.zuend,z],[te.schuss,z+C],[te.loesungen,z+C+.55],[te.linie,wt(fe-1)+.35],[.32,-2.3],[.347,-1.15],[te.eintritt,vt-.05],[te.bruch,0],[.378,3.4],[.392,5.2],[te.faecher,7.6],[te.lenken[0],Zt],[te.lenken[1],Te],[te.bahnen,Te+2.2],[.62,f.oben_s-2.8],[te.werk1[0],f.oben_s],[te.werk1[1],f.unten_s+.4],[te.werk1[2],f.unten_s+1.3],[te.andere,f.unten_s+4.8],[.762,L.oben_s-3.85],[te.werk2[0],L.oben_s],[te.werk2[1],L.unten_s+.4],[te.werk2[2],L.unten_s+1.3],[.875,L.unten_s+5],[.915,le-2.5],[te.schluss,le],[.945,le+1.5],[1,le+3]]);let de=w?.74:1,ve=[[0,.05,4.4],[te.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[te.ideen[1],.03,6.4],[.1815,-.02,5.95],[te.zuend,-.06,5],[te.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(nt=>[nt[0],Yr(nt[0])-nt[1]*2*nt[2]*de*M,nt[2]*de]),Ze=nt=>[nt,Yr(nt)-Na];Dr=Wi(ve.map(nt=>[nt[0],nt[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Ze(.408),Ze(te.faecher),Ze(te.lenken[0]),Ze(te.lenken[1]),Ze(te.bahnen),Ze(.62),[.638,f.s-2.9],[te.werk1[1],f.s-.12],[te.werk1[2],f.s+.45],Ze(te.andere),Ze(.762),[.779,L.s-3],[te.werk2[1],L.s-.12],[te.werk2[2],L.s+.45],Ze(.875),[.915,le-3.2],[.935,le-.1],[1,le]]));let We=w?(6*Hn+1.6)/(2*M*u):Math.max(v(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*u)),st=6.2;ax=w?0:112,Mr=Wi(ve.map(nt=>[nt[1],nt[2]]).concat([[-3.3,6.3*de],[-1.6,(w?5.3:6)*Se],[-.4,(w?5.35:5.45)*Se],[1.5,5.6*Se],[4.2,We*.94],[6.5,We],[f.s-6.2,We],[f.s-1.6,Y[0]],[f.s+.8,Y[0]],[f.s+5.5,We],[L.s-6.5,We],[L.s-1.6,Y[1]],[L.s+.8,Y[1]]].concat(ht?[[L.s+5.5,We],[K-14,We]]:[]).concat([[K-2,st],[K,st]]))),nl=Wi([[Ut-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[K,0]]),Vm=Wi([[Ut-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[f.s-5.5,.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,.5],[L.s-5.5,.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,.5],[K-6,.5],[K-1,0],[K,0]]),Gm=Wi([[Ut-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[f.s-5.5,1.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,1.5],[L.s-5.5,1.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,1.5],[K-6,1.5],[K-1,0],[K,0]]),Nh=Gg(),Wm=Wi([[Ut-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,At],[K,At]]),qm=Wi([[Ut-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,At],[K,At]]),Xm=Wi([[Ut-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[f.s-4,.42],[f.s-1.2,.24],[f.s+.8,.24],[f.s+5,.42],[L.s-4,.42],[L.s-1.2,.24],[L.s+.8,.24],[L.s+5,.42],[K-3,.4],[K-.5,.17],[K,.17]]),Zr=.04*2*4.5*de*M*u,De.uRadK.value=w?.85:1,Ys(w),Mx()}let Ns=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(u=>{let M=u.hasAttribute("data-lw-st3"),w=u.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),f=L=>M?Et+L*$t:ze(L);return{el:u,von:f(+w[0]),bis:f(+w[1]),vonP:+w[0],d3:M,ort:u.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(u.querySelectorAll("[data-lw-ab]")).map(L=>({el:L,ab:f(+L.getAttribute("data-lw-ab"))})),bleibt:u.querySelector(".lw-bleibt")}}),Zm=Ns.find(u=>u.ort==="anfrage"),vh=Zm?Zm.vonP:.935;function Ym(u){let M=Ns.length?Ns[0].ort:"";return Ns.forEach(w=>{w.ort&&u>=w.von-.004&&(M=w.ort)}),M}l&&Ns.forEach(u=>{u.daV=!1,u.el.style.visibility="hidden"});let Km=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),xh=e.querySelector(".lw-weg"),Gl=0;function $m(){return Gl||(Gl=Math.max(1,(xh?xh.offsetHeight:i.scrollHeight)-innerHeight)),Gl}window.addEventListener("resize",function(){Gl=0}),window.addEventListener("load",function(){Gl=0});let Zc=1,lx=0;function cx(){if(Zc>Ns.length||lx++%3)return;let u=Zc>1?Ns[Zc-1]:null,M=Ns[Zc]||null;u&&!(u.sicht>0)&&(u.el.style.opacity="0",l&&(u.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),Zc++}let Jm=-9,Qm=-9,jm=0;function ux(u,M){let w=innerHeight;Math.abs(u-Jm)<1e-6&&Math.abs(M-Qm)<.004&&w===jm||(Jm=u,Qm=M,jm=w,Ns.forEach((f,L)=>{let Y=f.dv||(f.dv=1/xp(et(f.von))),K=f.db||(f.db=1/xp(et(f.bis))),le=f.von<=0?1:x(f.von-.004*Y,f.von+.012*Y,u),te=f.bis>=On-1e-6?1:1-x(f.bis-.012*K,f.bis+.004*K,u),Se=Math.min(le,te);if(Se<=0&&f.sicht===0&&!(f.bleibt&&u>f.bis&&u<f.bis+.06))return;let de=Se;if(f.bleibt){let Ze=1-x(f.bis+.03*K,f.bis+.044*K,u),We=Math.min(le,Ze);de=Math.max(Se,We);let st=de>.001?Se/de:0;f.el.style.setProperty("--lw-rest",st.toFixed(3)),f.el.style.setProperty("--lw-glanz",v((We-Se)*1.4,0,1).toFixed(3))}if(f.sicht=de,f.el.style.opacity=de.toFixed(3),l){let Ze=de>.001;Ze!==f.daV&&(f.daV=Ze,f.el.style.visibility=Ze?"":"hidden")}let ve=L===0?-x(0,q.auftakt*1.12,u)*.12*w:(te-le)*.07*w+((f.von+f.bis)/2-u)*60;f.el.style.transform="translate3d("+(f.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+ve.toFixed(1)+"px,0)",f.el.classList.toggle("lw-da",Se>.6),f.spaet.forEach(Ze=>{Ze.el.style.opacity=(x(Ze.ab,Ze.ab+.014/xp(et(Ze.ab)),u)*(f.bleibt&&de>.001?Se/de:1)).toFixed(3)})}),Km.forEach(f=>{let L=Ye(f.getAttribute("data-lw-sprung"));f.setAttribute("aria-current",Math.abs(u-L)<.06?"true":"false")}))}function _h(u,M){window.scrollTo({top:cg(u)*$m(),behavior:M?"auto":"smooth"})}Ns.forEach((u,M)=>{u.el.addEventListener("focusin",function(){u.el.classList.contains("lw-da")||_h(M===0?0:(u.von+u.bis)/2,!0)})}),Km.forEach(u=>{u.addEventListener("click",function(){_h(Ye(u.getAttribute("data-lw-sprung")))})});let eg=document.querySelector("#menue [data-kontakt]");eg&&eg.addEventListener("click",function(u){u.preventDefault(),_h(On)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(u=>{u.addEventListener("click",function(){let M=Ym(Math.max(0,Bs));M==="loesungen"&&!/\/[opqrs]\/?$/.test(u.getAttribute("href").split("#")[0])&&(M="linie"),u.href=u.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let Yc=e.querySelector(".lw-weiter"),hp=Yc?Yc.querySelector("span"):null,tg=performance.now(),fp=!1,dp=0,mE=e.querySelector(".lw-start"),pa=null;function Ba(){let u=nn.laeuft();i.classList.toggle("lw-ton-an",u),pa&&(pa.setAttribute("aria-pressed",u?"true":"false"),pa.setAttribute("aria-label",u?"Musik ausschalten":"Musik einschalten"),pa.title=u?"Musik aus":"Musik an")}function yh(){i.classList.add("lw-gewaehlt"),dp=performance.now()+6e3}(function(){let u=document.querySelector(".kopf-rechts");u&&(pa=document.createElement("button"),pa.type="button",pa.className="rund lw-ton",pa.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',u.insertBefore(pa,u.firstChild),pa.addEventListener("click",function(){nn.laeuft()||nn.aus()?nn.schalte():nn.start(),Ba(),yh()}));let M=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){nn.aus()?nn.schalte():nn.start(),Ba(),yh(),nn.ereignis("funke"),De.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){nn.aus()||nn.schalte(),Ba(),yh()});let f="";try{f=sessionStorage.getItem("lw-ton")||""}catch{}if(f&&i.classList.add("lw-gewaehlt"),f==="an"){nn.start();let K=function(){nn.start(),Ba(),window.removeEventListener("pointerdown",K,!0),window.removeEventListener("keydown",K,!0)};window.addEventListener("pointerdown",K,!0),window.addEventListener("keydown",K,!0)}let L=["pointerdown","pointerup","touchend","keydown","click"],Y=function(){if(nn.aus())return;let K=nn.laeuft();nn.start(),Ba(),!K&&nn.laeuft()&&yh(),nn.zustand()==="running"&&L.forEach(le=>window.removeEventListener(le,Y,!0))};L.forEach(K=>window.addEventListener(K,Y,!0)),Ba()})();let pp=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),hs=e.querySelector(".lw-live"),mp=hs?hs.querySelector("iframe"):null,hx=hs?hs.querySelector("[data-lw-live-name]"):null,fx=hs?hs.querySelector("[data-lw-live-neu]"):null,br=!1;function ng(u){let M=Vt[u],w=pp[u];if(!hs||br)return;let f=w.getBoundingClientRect();hs.style.setProperty("--x",f.left+"px"),hs.style.setProperty("--y",f.top+"px"),hs.style.setProperty("--w",f.width+"px"),hs.style.setProperty("--h",f.height+"px"),hx.textContent=M.name,fx.href=M.url.split("?")[0],mp.title="Website "+M.name,mp.src=M.url,hs.hidden=!1,hs.offsetWidth,hs.classList.add("lw-auf"),i.classList.add("lw-fest"),br=!0,nn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let L=hs.querySelector("[data-lw-live-zu]");L&&L.focus()}function Mh(u){if(br){if(br=!1,hs.classList.remove("lw-auf"),i.classList.remove("lw-fest"),nn.ducke(!1),setTimeout(function(){br||(hs.hidden=!0,mp.src="about:blank")},520),!u)try{history.state&&history.state.lwLive&&history.back()}catch{}Op.getDelta(),dp=performance.now()+7e3}}if(pp.forEach((u,M)=>{u.addEventListener("click",function(){nn.start(),Ba(),ng(M)})}),hs){let u=hs.querySelector("[data-lw-live-zu]");u&&u.addEventListener("click",function(){Mh(!1)})}window.addEventListener("popstate",function(){Mh(!0)}),document.addEventListener("keydown",function(u){u.key==="Escape"&&br&&Mh(!1)});let go=e.querySelector("form"),Wl=0,dx=0;function px(){if(!go)return;let u=w=>{let f=go.querySelector('[name="'+w+'"]');return f&&f.value.trim()?1:0},M=u("name")+Math.min(1,u("email")+u("telefon"))+u("betrieb")+u("nachricht");M>Wl&&nn.ereignis("feld"),Wl=M,go.classList.toggle("lw-kann",!!(u("name")&&(u("email")||u("telefon"))))}go&&(go.addEventListener("input",function(){De.uPuls.value=Math.min(1,De.uPuls.value+.5),nn.ereignis("tipp",dx++),px()}),go.addEventListener("focusin",function(){De.uPuls.value=Math.max(De.uPuls.value,.6),nn.start(),Ba()}));let gp=!1,vo=0,Bs=0,bh=0,Kc=0,ti=-1,$c=0,ji=0,xo=0,_o=0,ma=0,za=0,yo=!1,Ur=null,ig=0,il=0,Mo=0,Jc=0;window.addEventListener("wheel",function(u){!br&&u.deltaX&&(Mo=v(Mo+u.deltaX*.0018,-1,1)),!br&&ti>.985&&u.deltaY&&(ga=v(ga+u.deltaY*.0011,0,1))},{passive:!0});let ga=0,Sh=null;window.addEventListener("touchstart",function(u){Sh=u.touches[0]?u.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(u){if(Sh===null||!u.touches[0]||ti<.985)return;let M=u.touches[0].clientY;ga=v(ga+(Sh-M)*.0025,0,1),Sh=M},{passive:!0}),document.addEventListener("keydown",function(u){ti<.985||u.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(u.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(u.key)?ga=v(ga+.15,0,1):/^(ArrowUp|PageUp)$/.test(u.key)&&(ga=v(ga-.15,0,1)))}),document.addEventListener("keydown",function(u){br||u.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(u.target.tagName)||(u.key==="ArrowLeft"?Mo=v(Mo-.55,-1,1):u.key==="ArrowRight"&&(Mo=v(Mo+.55,-1,1)))});let sg=1960,rg=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],mx=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],ag=u=>M=>{let w=0;for(;w<u.length-2&&M>u[w+1][0];)w++;let f=u[w],L=u[w+1];return f[1]+(L[1]-f[1])*x(f[0],L[0],M)},Eh=tt?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],vp=ag((u=>{if(!Eh)return u;let M=u.findIndex(w=>w[0]>=Eh[0][0]);return u.slice(0,M).concat(Eh,u.slice(M)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(l?mx:rg)),Kr={r:sg/1400},ka=4e3,va=new Float64Array(ka+1);{let u=1/ka,M=L=>{let Y=0,K=L(0);for(let le=1;le<=ka;le++){let te=L(le*u);Y+=(K+te)*u/2,K=te}return Y};Kr.f=1+(Kr.r-1)/M(ag(rg));let w=0,f=vp(0);for(let L=1;L<=ka;L++){let Y=vp(L*u);w+=(f+Y)*u/2,f=Y,va[L]=w}if(l||Eh||$t){Kr.r=1+(Kr.f-1)*w;let L=(Kr.r+$t)*1400-sg;if(xh&&L>.5){let Y=document.createElement("div");Y.style.height=L.toFixed(1)+"vh",xh.appendChild(Y),Gl=0}}for(let L=0;L<=ka;L++)va[L]=L*u+(Kr.f-1)*va[L]}function xp(u){return 1+(Kr.f-1)*vp(u)}function og(u){let M=v(u,0,1)*ka,w=Math.min(ka-1,Math.floor(M));return va[w]+(va[w+1]-va[w])*(M-w)}function lg(u){u=v(u,0,Kr.r);let M=0,w=ka;for(;w-M>1;){let f=M+w>>1;va[f]<=u?M=f:w=f}return v((M+(u-va[M])/Math.max(1e-12,va[w]-va[M]))/ka,0,1)}function cg(u){return u=v(u,0,On),v((og(et(u))+(u>Et?Math.min(u-Et,$t):0))/(Kr.r+$t),0,1)}function gx(u){let M=v(u,0,1)*(Kr.r+$t),w=og(Et);return M<=w?lg(M):M<=w+$t?Et+(M-w):lg(M-$t)+$t}function ug(u){return cg(ze(u))}function wh(){vo=Ur!==null?Ur:gx(v((window.scrollY||i.scrollTop)/$m(),0,1)),Kc=et(vo)}window.addEventListener("scroll",function(){wh(),tg=performance.now(),(window.scrollY||0)>30&&(fp=!0,Kc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Oa=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(u){let M=u.clientX/innerWidth*2-1,w=u.clientY/innerHeight*2-1;if(ig+=Math.hypot(M-xo,w-_o),xo=M,_o=w,yo=!0,gp=u.pointerType==="mouse",Oa&&u.pointerType==="mouse"){Oa.style.transform="translate3d("+u.clientX+"px,"+u.clientY+"px,0)",Oa.classList.add("lw-an");let f=u.target&&u.target.closest?u.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Oa.classList.toggle("lw-tauchen",!!(f&&f.hasAttribute("data-lw-tauch"))),Oa.classList.toggle("lw-klick",!!(f&&!f.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){yo=!1,Oa&&Oa.classList.remove("lw-an")}),window.addEventListener("pointerup",function(u){u.pointerType!=="mouse"&&(yo=!1)});let Th=new th,vE=g(),$r=g(),hg=new Nr,ql=g();function vx(u,M,w){return Th.setFromCamera({x:u,y:-M},qe),qe.getWorldDirection($r),hg.setFromNormalAndCoplanarPoint($r,ql),Th.ray.intersectPlane(hg,w)}window.addEventListener("pointerdown",function(u){if(br)return;let M=u.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=vx(u.clientX/innerWidth*2-1,u.clientY/innerHeight*2-1,g());w&&(De.uWelle1.value.set(w.x,w.y,w.z,De.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!nn.aus()&&(nn.start(),Ba()),nn.ereignis("welle"))});let fg=e.querySelector(".lw-buehne"),rr={w:0,h:0,pr:0,sch:0};function _p(){let u=fg.clientWidth||innerWidth,M=fg.clientHeight||innerHeight,w=u/M,f=se.getPixelRatio(),L=M;l&&rr.w===u&&rr.pr===f&&rr.sch===Tt&&Math.abs(M-rr.h)<rr.h*.22&&(L=rr.h),(rr.w!==u||rr.h!==L||rr.pr!==f||rr.sch!==Tt)&&(rr.w=u,rr.h=L,rr.pr=f,rr.sch=Tt,se.setSize(u,L,!1),Gi.setPixelRatio(f),Gi.setSize(u,L),N.setSize(Math.max(2,Math.round(u*f*(l?.5:.75))),Math.max(2,Math.round(L*f*(l?.5:.75))))),J.uniforms.uAufl.value.set(u*f,L*f),qe.aspect=w,Vl=w>=1.25?45:v(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),qe.fov=Vl,qe.updateProjectionMatrix();let Y=L*f;De.uSeit.value=w,De.uTanH.value=Math.tan(Vl*Math.PI/360),De.uBildPx.value=Y,De.leereGroesse.value=Y*.012,De.staubGroesse.value=Y*.014,De.ideenGroesse.value=Y*.028,De.flussGroesse.value=Y*.01,ox(),ti=-1,Xl.forEach(K=>{K.breit=0}),typeof Ql<"u"&&Ql&&Ql.groesse&&Ql.groesse(w)}let dg=e.querySelector(".lw-schilder"),Xl=[],Qc=g();function jc(u,M){let w=document.createElement("span");w.className="lw-schild"+(M?" "+M:""),w.innerHTML=u,dg&&dg.appendChild(w);let f={el:w,ort:g(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(L,Y,K){let le=v(L||0,0,1),te=1;if(f.k=1,le>.004){Qc.copy(f.ort).applyMatrix4(qe.matrixWorldInverse);let Se=-Qc.z;if(Se<.3)le=0;else{le*=x(f.nah*.5,f.nah,Se)*(1-x(f.fern*.7,f.fern,Se)),te=f.fest?1:v(5.5/Se,f.kMin||.55,f.kMax||1.3),f.zug&&(te*=1-.3*f.zug),f.k=te,Qc.applyMatrix4(qe.projectionMatrix),f.breit||(f.breit=Math.max(w.offsetWidth,f.platz?f.platz.offsetWidth:0)||1);let de=f.breit*te/2;f.x=f.randX?f.randX>0?innerWidth-16-de:16+de:v((Qc.x*.5+.5)*innerWidth+(Y||0)+f.seite*(de+f.luft),de+10,innerWidth-de-10),f.y=(-Qc.y*.5+.5)*innerHeight+(K||0)+f.hoch,le*=x(l?112:64,l?150:104,f.y)}}if(le<=.004){f.da&&(f.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}f.da||(f.da=!0,w.style.visibility="visible"),w.style.opacity=le.toFixed(3),w.style.transform="translate3d("+f.x.toFixed(1)+"px,"+f.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+te.toFixed(3)+")"}};return Xl.push(f),f}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Xl.forEach(u=>{u.breit=0})});let Ah=e.querySelector(".lw-satzpunkt"),Zl=Ns.length?Ns[0].el:null,Ki=g(),eu=g(),xE=g(),Ss=g(),sl=0,_E=0,yE=0,ME=0,xx=-1,rl=0,bE=0,pg=0,mg=0,gg=0,bo=g(),vg=g(),SE=g(),ar=g(),xg=g(),Yl=new Hi,_g=new Hi;function EE(u,M){if(sl<.3)return-1;let w=-1,f=l?38:26;for(let L=0;L<Zi;L++){let Y=Ft[L];if(Y.sx<-900)continue;let K=Math.hypot(Y.sx-u,Y.sy-M);K<f&&(f=K,w=L)}return w}let _x=null,wE=6,Rh=-9,yp=.5,Mp=2.2,Ch=-1,yg=0,bp=!1,Mg=0,bg=0,TE=null,Kl=-9,Sp=-99,Ep=0,Sg=.8,yx=.02,Eg=.095,Es=0,Jr=0,al=0,Ph=Vi,ol=null,xa=-99,wp=-99,So=null,Tp=0,wg=new Hi,Tg=new Hi,Ap=g(),Ag=new Hi,tu=0,$l=0,Rp=-9,Rg=!1,nu=g(0,-z,0),iu=0,su=0;function Cg(u,M){let w=x(Ut+.05,Ut+.7,u)*(1-x(Ht+.9,yt-.45,u));return M.set(Math.sin((u-Ut)*1.9)*Zr*w,-u,0)}function AE(u,M,w){Th.setFromCamera({x:u/innerWidth*2-1,y:-(M/innerHeight*2-1)},qe);let f=Th.ray;return Math.abs(f.direction.z)<1e-5?null:w.copy(f.direction).multiplyScalar(-f.origin.z/f.direction.z).add(f.origin)}function Mx(){Ft.forEach(function(u){Cg(Ht+(yt-Ht)*u.g,u.heim).add(u.ab)})}let ru=jc(ye.funke,l?"lw-marke lw-mittig":"lw-marke");l?ru.hoch=30:(ru.seite=1,ru.luft=20),ru.wo=function(){return ru.ort.copy(Ki),x(q.funke[0]+.001,q.funke[0]+.012,ti)*(1-x(q.funke[1]-.01,q.funke[1]+.001,ti))};function Ih(u,M){let w=jc(u,"lw-wunsch");return w.kMin=.98,l?(w.seite=M?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=M?1:-1,w.luft=13,w.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),w}let Pg=u=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+u+'<span class="lw-q" aria-hidden="true">\u201C</span>',bx=ye.fest.slice(),Lh=[];function Sx(){let u=bx.shift();if(!u){let M=ye.versteckt.filter(w=>Lh.indexOf(w)<0);u=M[Math.floor(Math.random()*M.length)]||ye.versteckt[0]}return Lh.push(u),Lh.length>10&&Lh.shift(),u}let Ex=[];for(let u=0;u<6;u++){let M=Ih("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let w=Ft[M.pt];M.ort.copy(w.ort);let f=w.sx>=innerWidth/2;return f!==M.rechts&&(M.rechts=f,M.seite=f?1:-1,M.breit=0,l||(M.el.classList.toggle("lw-nach-rechts",f),M.el.classList.toggle("lw-nach-links",!f))),M.a},Ex.push(M)}let fs=Ft.map((u,M)=>(u.spruch=null,u.schild=null,u.lbl=0,u.zeigen=!1,u.vz=0,M)),Cp=(function(){let u=ye.versteckt.slice();for(let M=u.length-1;M>0;M--){let w=Math.floor(T()*(M+1)),f=u[M];u[M]=u[w],u[w]=f}return ye.fest.concat(u).map(function(M){let w=Ih(Pg(M),!0);w.el.classList.add("lw-versteckt"),w.text=M,w.id=null,w.hoch0=w.hoch;let f=null;return w.wo=function(){let L=w.id;return!L||L.lbl<.004?(f=null,w.zug=0,0):(w.ort.copy(L.ort),f===null&&(f=L.sx>=$s||L.sx<-900,w.seite=l?0:f?1:-1,w.breit=0,l||(w.el.classList.toggle("lw-nach-rechts",f),w.el.classList.toggle("lw-nach-links",!f)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(L.schieb||0),w.zug=L.zug||0,L.lbl*(L.dimm===void 0?1:L.dimm)*x(Sr-8,Sr-34,L.sy+w.hoch+12))},w})})(),Dh=()=>Cp.find(u=>!u.id)||Cp.find(u=>u.id.t>=1&&!u.id.zeigen&&u.id.lbl<.004)||Cp.filter(u=>!u.id.zeigen&&u.id.lbl<.004&&!(u.id.t>0&&u.id.t<1)).sort((u,M)=>(u.id.seit||0)-(M.id.seit||0))[0];function wx(u){if(u.schild)return!0;let M=Dh();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=u,u.schild=M,u.spruch=M.text,!0):!1}Ft.forEach(function(u){if(!u.text)return;let M=Ih(u.text,u.ab.x>0);if(!u.versteckt){M.wo=function(){return M.ort.copy(u.ort),u.sicht};return}M.el.classList.add("lw-versteckt");let w=null,f=!1;M.wo=function(){if(u.sicht<.004)return f=!1,0;f||(f=!0,M.el.innerHTML=Pg(Sx()),M.breit=0),M.ort.copy(u.ort);let L=u.sx>=innerWidth/2;return L!==w&&(w=L,M.seite=L?1:-1,M.breit=0,l||(M.el.classList.toggle("lw-nach-rechts",L),M.el.classList.toggle("lw-nach-links",!L))),u.sicht}});let $s=0,Ha=0,Pp=Ns.find(u=>u.ort==="ideen")||null,Ig=Pp?Pp.el.querySelector("h2"):null,Sr=600,Tx=["funke","linie","loesungen"].map(u=>Ns.find(M=>M.ort===u)).filter(Boolean).map(u=>({s:u,h2:u.el.querySelector("h2")})).filter(u=>u.h2);function Ax(){let u=Ig?Ig.getBoundingClientRect().top-(Pp.sicht<.5?innerHeight*.075:0):innerHeight*.74;Tx.forEach(M=>{M.s.sicht>.03&&(u=Math.min(u,M.h2.getBoundingClientRect().top))}),Sr=u}function Ip(u,M){let w=innerWidth,f=innerHeight;if(u.sx<-900)return!1;let L=u.schild||Dh(),Y=(L&&(L.breit||L.el.offsetWidth)||230)*v(5.5/Math.max(.5,De.uFokus.value-u.nah),.98,1.3);if(l)return(M?u.vz<.3||u.nah<.35||u.sy<172||u.sy>Sr-60:u.vz<.1||u.sy<120||u.sy>Sr-26)?!1:!(Math.abs(u.sy-19-Ha)<32&&Math.abs(v(u.sx,Y/2+10,w-Y/2-10)-$s)<Y/2+22);if(M){if(u.vz<.3||u.nah<.38||u.sy<165||u.sy>Math.min(f*.69,Sr-66))return!1}else if(u.vz<(u.vzMin===void 0?.1:u.vzMin)||u.sy<90||u.sy>Sr-30||u.sx<8||u.sx>w-8)return!1;let K=u.zeigen&&u.schild?u.schild.seite>0:u.sx>=$s;if((K?w-u.sx:u.sx)<13+Y+(M?18:0))return!1;let le=K?u.sx:u.sx-13-Y,te=K?u.sx+13+Y:u.sx;return!(Math.abs(u.sy-Ha)<34&&$s>le-26&&$s<te+26)}function Rx(u){let M=innerWidth;if(u.sx<-900||u.vz<-.2)return!1;if(l)return u.sy>=110&&u.sy<=Sr-26&&u.sx>20&&u.sx<M-20;if(u.sy<80||u.sy>Sr-30||u.sx<8||u.sx>M-8)return!1;let w=u.schild&&u.schild.breit||230;return(u.schild&&u.schild.seite>0?M-u.sx:u.sx)>=13+w*.9}let Lg=new Hi,Lp=g(),Dg=g(),au=g();function Cx(u){let M=rl;if(M<.05)return 1.5;Dg.set(ar.x/M,ar.y/M,0),Lp.copy(u.weit).applyQuaternion(Yl);let w=innerHeight/(2*Math.tan(qe.fov*Math.PI/360)),f=De.uFokus.value,L=Math.max(.01,Lp.length()),Y=0;for(let K=1;K<=6;K++){let le=K*.25;Lg.setFromAxisAngle(Dg,M*le),au.copy(Lp).applyQuaternion(Lg);let te=w/Math.max(1,f-au.z),Se=$s+au.x*te,de=Ha-au.y*te;if(au.z/L<.06||de<96||de>Sr-36||Se<40||Se>innerWidth-40)break;Y=le}return Y}function Px(u){let M=innerWidth;if(u.sx<-900||u.vz<.02||u.sy<140||u.sy>Sr-56)return!1;if(l)return!0;let w=u.schild||Dh(),f=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,L=u.sx>=$s;if((L?M-u.sx:u.sx)<13+f+10)return!1;let Y=L?u.sx:u.sx-13-f,K=L?u.sx+13+f:u.sx;return!(Math.abs(u.sy-Ha)<34&&$s>Y-26&&$s<K+26)}function Ix(u){let M=u.schild||Dh(),w=(M&&M.breit||230)*1.1,f=u.sx>=$s,L=l?v(u.sx,w/2+10,innerWidth-w/2-10)-w/2:f?u.sx:u.sx-15-w,Y=L+w+(l?0:15),K=u.sy+(l?-19:0);for(let le=0;le<fs.length;le++){let te=Ft[fs[le]];if(te===u||!(te.zeigen&&te.t===0||te.lbl>.02)||te.sx<-900)continue;if(Math.abs(te.sy-u.sy)<26&&Math.abs(te.sx-u.sx)<70)return!1;let Se=te.schild;if(!Se)continue;let de=(Se.breit||230)*(Se.k||1)/2,ve=Se.da?Se.x:te.sx+(Se.seite||0)*(de+13),Ze=Se.da?Se.y:te.sy;if(Math.abs(Ze-K)<42&&L<ve+de+16&&Y>ve-de-16)return!1}return!0}function Ug(u){let M=u.schild;if(!M||u.sx<-900)return 0;let w=(M.breit||230)*(M.k||1)/2,f=(M.seite||0)*(w+(M.luft||13));for(let L=0;L<fs.length;L++){let Y=Ft[fs[L]];if(Y===u||!(Y.lbl>.03)||!Y.schild||!Y.schild.da)continue;let K=Y.schild,le=K.breit*(K.k||1)/2;for(let te=1;te<=5;te++){let Se=te/6,de=u.sx+($s-u.sx)*Se+f,ve=u.sy+(Ha-u.sy)*Se+(M.hoch||0);if(Math.abs(de-K.x)<w+le+10&&Math.abs(ve-K.y)<30)return 0}}return 1}hi.forEach(function(u,M){let w=Ih(u.text,u.seite>0),f=wt(M),L=M===0,Y=M===fe-1;w.el.classList.add("lw-antwort","lw-zufluss"),u.schild=w,l?(w.randX=u.seite,w.hoch=-34,w.el.classList.add(u.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let K=De.uFront.value,le=K-f;return!(ti>q.zuend)||le<-He-Le||le>1.6?0:(w.ort.copy(u.p[0]),l?(L?x(-He+.05,-He+.3,le):x(-Le-.02,-Le+.08,le))*(1-(Y?x(.25,.5,le):x(-.08,.02,le))):x(-He,-He+.28,le)*(1-x(.9,1.3,le)))}});let Lx=1.9,Fg=.14,Dx=.96,Ux=2.2,Ng=.995,Dp=u=>Ng-Eg-u*yx,Bg=-9,zg=0;function Fx(u,M,w){let f=Math.tan(qe.fov*Math.PI/360),L=v(w,Ut,vt);Cg(L,eu),qe.getWorldDirection($r);let Y=2*Math.max(.5,Ss.copy(eu).sub(qe.position).dot($r))*f/innerHeight,K=1-x(Ht+.9,yt-.45,L);eu.x+=ma*20*Y*K*il,eu.y-=za*12*Y*K*il,Ki.copy(eu),$i.copy(Ki).project(qe),$s=($i.x*.5+.5)*innerWidth,Ha=(-$i.y*.5+.5)*innerHeight;let le=_r.material.uniforms,te=1,Se=0,de=2.4,ve=M*.045/q.auftakt,Ze=Math.exp(-Math.pow((ve-.036)/.0055,2));bg<.034&&ve>=.034&&ve<.05&&ji>0&&(nn.ereignis("zuenden"),Rh=Xt,yp=Xt*7.31%1),bg=ve,ve<.05?(te=x(.031,.037,ve),Se=0,de=2.4,Ah&&(Ah.style.opacity=(1-x(.016,.025,ve)).toFixed(3)),Zl&&(Zl.style.setProperty("--lw-weg",x(.004,.026,ve).toFixed(3)),Zl.style.setProperty("--lw-fort",x(.002,.012,ve).toFixed(3))),bp=!1):bp||(bp=!0,Ah&&(Ah.style.opacity="0"),Zl&&(Zl.style.setProperty("--lw-weg","1"),Zl.style.setProperty("--lw-fort","1")));let We=(w-Ht)/(yt-Ht),st=me(M),nt=st>0&&M<Oe;Ep=We;let Ae=!nt&&M>=Oe?Zi:0,dt=0,Un=0,kt=0,ut=!1;{let dn=v((M-q.ring[0])/(q.ring[1]-q.ring[0]),0,1);al=1-(1-dn)*(1-dn)*(1-dn)}{let dn=v((M-q.eng[0])/(q.zuend-q.eng[0]),0,1);Es=dn*dn*(.55+.45*dn)}if(Jr=x(q.zuend-.003,q.zuend+.0015,M),Ph=(Wr+(Vi-Wr)*Math.pow(1-Es,1.25))*(.1+.9*al),nt){let dn=De.uZug.value*.18/(yt-Ht),pn=x(.03,.4,Math.abs(De.uZug.value)),Fn=x(.3,1,st)*(1-x(Oe-.0035,Oe-4e-4,M));sl=x($o[0],$o[1],We)*(1-x($o[2],$o[3],We));{let ni=yo?xo-pg:0,Fe=yo?_o-mg:0;pg=xo,mg=_o;let F=Math.abs(ni)<.4&&Math.abs(Fe)<.4?1:0,Re=1-Math.exp(-u*5),je=Math.max(u,.008),Jn=1-Math.exp(-u*9);iu+=(xo-iu)*Jn,su+=(_o-su)*Jn;let xn=Math.max(Math.abs(iu),Math.abs(su)),gi=Math.hypot(iu,su)||1,qt=Lx*Math.pow(v((xn-Fg)/(Dx-Fg),0,1),Ux)*il*(gp?1:0),Ui=(-(ni/je)*1.35*F-iu/gi*qt-Jc*1+(l?.3:.03))*Fn,ss=(-(Fe/je)*1.35*F-su/gi*qt-v(ji*22,-.5,.5)*Fn*(1-x(.45,.62,We)))*Fn;ar.x+=(ss-ar.x)*Re,ar.y+=(Ui-ar.y)*Re;{let Zn=Math.hypot(ar.x,ar.y);Zn>3.4&&ar.multiplyScalar(3.4/Zn)}let es=Math.hypot(ar.x,ar.y);es>1e-5&&(xg.set(ar.x/es,ar.y/es,0),_g.setFromAxisAngle(xg,es*u),Yl.premultiply(_g).normalize(),gg+=es*u),rl=es}qe.getWorldDirection($r),vg.copy(qe.position).sub(Ki).normalize(),Ap.set(0,-w,0),wg.copy(Ag).invert().premultiply(Eo),Ag.copy(Eo);let Yt=ca;for(let ni=0;ni<Zi;ni++){let Fe=Ft[ni],F=v((We-(Fe.g-Fe.reise))/Fe.reise,0,1);F>0&&!Fe.los&&(Fe.flugMit=!!(Fe.zeigen&&Fe.schild));let Re=F>0&&Fe.flugMit,je=Re?F*(.55+.45*F):F*F*(.3+.7*F);if(Fe.eFlug=je,F>0&&F<1){(Fe.eAlt===null||Fe.eAlt===void 0)&&(Fe.eAlt=je,Fe.ev=0,Fe.bew=0);let Zn=(je-Fe.eAlt)/Math.max(u,.001),Pi=Math.sign(Fe.ev)*x(.05,.25,Math.abs(Fe.ev));Fe.eAlt=je,Fe.ev+=(Zn-Fe.ev)*(1-Math.exp(-u*6)),Fe.bew+=(Pi-Fe.bew)*(1-Math.exp(-u*(Pi*Fe.bew>=0&&Math.abs(Pi)>Math.abs(Fe.bew)?7:4.5)))}else Fe.eAlt=null,Fe.ev=0,Fe.bew=0;let Jn=x(Fe.geb,Fe.geb+.26,st);Fe.eb=Jn;let xn=.8+.2*Math.sin(Xt*(.45+Fe.k%.9)+Fe.k)+.55*Math.pow(Math.max(0,Math.sin(Xt*(.11+Fe.k*7.7%.09)+Fe.k*3.1)),60),gi=Jn*(1-x(.88,1,F)),qt=.024*(1-je);if(bo.copy(Fe.heim),!Fe.text||Fe.versteckt){$i.copy(Ki).addScaledVector(Fe.weit,1+.6*(1-Jn)*(1-Jn)),bo.lerp($i,sl);let Zn=Fe.weit.dot(vg),Pi=Zn/Math.max(.01,Fe.weit.length());Fe.dvz=(Fe.dvz||0)+((Pi-(Fe.vz||0))/Math.max(u,.001)-(Fe.dvz||0))*(1-Math.exp(-u*4)),Fe.vz=Pi,Fe.nah=Zn}if(F>0){if(Fe.los||(Fe.los=g().copy(bo),Fe.tVor=F,Fe.tBew=Xt,F<.7&&(Fe.flugMit||Fe.hell>1.2)&&(Fe.schweif=Wc())),F>Fe.tVor+1e-6&&(Fe.tBew=Xt),Re){let Zn=x(0,.4,F)*v((F-Fe.tVor)/Math.max(u,.001)/.25,0,1);Zn>.001&&(Tg.identity().slerp(wg,Zn),Fe.los.sub(Ap).applyQuaternion(Tg).add(Ap))}Fe.tVor=F,bo.copy(Fe.los)}else Fe.los=null,Fe.flugMit=!1;if((F<=0||F>=1)&&Fe.schweif>=0){let Zn=Fe.schweif*(us+1)*2;for(let Pi=0;Pi<(us+1)*2;Pi++)Yt.aa[Zn+Pi]=0;mh(Fe)}Fe.t=F;let Ui=Math.exp(-Math.max(0,Xt-Fe.klick)*1.6),ss=v(F-dn/Fe.reise,0,1);Fe.ort.set(bo.x+Math.sin(Xt*.33+Fe.k)*qt,bo.y+Math.sin(Xt*.29+Fe.k*1.7)*qt,bo.z).lerp(Ki,je);{let Zn=Re?ss*(.55+.45*ss):ss*ss*(.3+.7*ss);Ss.copy(bo).lerp(Ki,Zn)}if(Fe.schweif>=0&&Fe.los){let Zn=Math.abs(Fe.bew||0),Pi=(Fe.bew||0)<0,mn=(Re?.24:.17)*x(0,.7,Zn),be=gi*x(0,.09,F)*(1-x(.8,.97,F))*(Re?.62:.2*Math.min(1.5,Fe.hell))*x(0,.45,Zn),Pe=(Re?7.5:4.2)*(l?.8:1);Va.copy(Ki).sub(Fe.los).normalize();for(let Ie=0;Ie<=us;Ie++){let An=(Fe.schweif*(us+1)+Ie)*2,vi=Ie*mn/us,Ts=Pi?Math.min(1,je+vi):Math.max(0,je-vi);$i.copy(Fe.los).lerp(Ki,Ts),Yt.pos.set([$i.x,$i.y,$i.z,$i.x,$i.y,$i.z],An*3),Yt.tan.set([Va.x,Va.y,Va.z,Va.x,Va.y,Va.z],An*3),Yt.aa[An]=Yt.aa[An+1]=(Pi?je+vi<1:je>vi)?be:0,Yt.bb[An]=Yt.bb[An+1]=Pe*(1-.82*Ie/us)}ut=!0}gi>.05?($i.copy(Fe.ort).project(qe),Fe.sx=($i.x*.5+.5)*innerWidth,Fe.sy=(-$i.y*.5+.5)*innerHeight):Fe.sx=-999,Fe.hov=Fe.lbl,gh.set([Fe.ort.x,Fe.ort.y,Fe.ort.z,Ss.x,Ss.y,Ss.z],ni*6);let es=Fe.schweif>=0&&F>0?x(0,.12,F)*x(0,.5,Math.abs(Fe.bew||0)):0;Bl[ni*2]=gi*Fe.hell*(xn+1.3*je)*(1+1.4*Fe.hov+2.2*Ui+(Re?.9:.5)*es),Bl[ni*2+1]=gi*Fe.hell*(F>0&&F<1?1:0)*pn*(Fe.schweif>=0?.35:1),Jo[ni*2]=Fe.gr*(1+.6*Fe.hov+.9*Ui+(Re?.35:.15)*es),Qo[ni*2]=Qo[ni*2+1]=Math.min(1,Fe.hov*1.6+(Re?1:0)),Fe.sicht=Fe.versteckt?Fe.hov*gi:x(Fe.auf,Fe.auf+.07,We)*(1-x(.55,.92,F)),Ae+=x(0,.028,We-Fe.g);{let Zn=(We-Fe.g)/.06;Zn>0&&Zn<1&&(dt+=Math.sin(Zn*Math.PI)*(1-Zn))}We>=Fe.g&&Un++,F>=.94&&kt++}dt=Math.min(dt,1.1),$l+=(dt-$l)*(1-Math.exp(-u*5)),dt=$l;{let ni=l?2:6,Fe=1-Math.exp(-u*7),F=We>Sg,Re=innerWidth,je=rl<.5,Jn=je?1.5:.7;Ax(),We<Sg-.02&&Ft.forEach(mn=>{mn.fin=!1}),fs.forEach(mn=>{let be=Ft[mn];be.t>=.985?be.zeigen&&(be.zeigen=!1,be.sperre=Xt+2):be.t>0&&be.t<.9&&ji<0&&be.flugMit&&!be.zeigen&&be.schild&&be.schild.id===be?(be.zeigen=!0,be.seit=Xt,be.dimm=1):be.zeigen&&be.t===0&&!(F&&be.fin?be.sx>0&&be.sx<Re&&be.sy>60&&be.sy<Sr-24&&be.vz>-.3:Xt-be.seit<Jn?Rx(be):Ip(be,!1))&&(be.zeigen=!1,be.fin=!1,be.sperre=Xt+1.2)}),We<Kl-.02&&(Kl=-9);let xn=-1,gi=9;for(let mn=0;mn<Zi;mn++){let be=Ft[mn],Pe=be.g-be.reise;be.t===0&&Pe>We&&Pe<gi&&(gi=Pe,xn=mn)}let qt=(mn,be)=>Ug(Ft[be])-Ug(Ft[mn])||Ft[mn].seit-Ft[be].seit,Ui=mn=>!fs.some(be=>Ft[be].fin&&Ft[be].finPlatz===mn&&(Ft[be].zeigen||Ft[be].t>0&&Ft[be].t<1));if(F){let mn=fs.filter(be=>{let Pe=Ft[be];return Pe.zeigen&&Pe.t===0&&!Pe.fin}).sort(qt);for(let be=mn.length-1;be>=0;be--){let Pe=Ft[mn[be]],Ie=0;for(;Ie<ni&&!(Ui(Ie)&&Dp(Ie)>=We+.003);)Ie++;let An=Ie<ni?Dp(Ie):We+.003,vi=Math.min(Eg,Ng-An);if(vi<.03){Pe.zeigen=!1;continue}Pe.g=An+vi,Pe.reise=vi,Pe.fin=!0,Pe.finPlatz=Ie<ni?Ie:-1}}else if(xn>=0&&!Ft[xn].zeigen&&gi-We<.03&&ji>0&&gi-Kl>.055){let mn=fs.filter(Pe=>Ft[Pe].t>0&&Ft[Pe].t<.985&&Ft[Pe].flugMit&&Ft[Pe].schild).map(Pe=>Ft[Pe].schild.seite),be=fs.filter(Pe=>{let Ie=Ft[Pe];return Ie.zeigen&&Ie.t===0&&Ie.lbl>.5&&Xt-Ie.seit>.9&&(l?!mn.length:mn.indexOf(Ie.schild.seite)<0)}).sort(qt)[0];if(be!==void 0){let Pe=Ft[xn],Ie=Ft[be];[Pe.g,Ie.g]=[Ie.g,Pe.g],[Pe.reise,Ie.reise]=[Ie.reise,Pe.reise],Ie.reise=.17,Ie.g=gi+.17,Kl=gi}}let ss=fs.filter(mn=>{let be=Ft[mn];return be.zeigen&&be.t===0||be.lbl>.02&&(!l||be.t===0)}).length,es=je?st<.95?.4:.22:.14,Zn=!F;if(F)for(let mn=0;mn<ni;mn++)Ui(mn)&&Dp(mn)>=We+.03&&(Zn=!0);let Pi=F&&!Zn&&ss<2;if(Pi&&(Zn=!0),ss<ni&&Zn&&st>.2&&Xt-Rp>es){let mn=fs.filter(be=>{let Pe=Ft[be];return!Pe.zeigen&&Pe.t===0&&Pe.eb>.55&&!(Pe.sperre>Xt)&&(F&&!Pi||Pe.g-Pe.reise-We>(Pi?.015:.035))&&(je?Ip(Pe,!0):Px(Pe)&&(Pe.dauer=Cx(Pe))>=(ss<2?.5:.75))}).sort((be,Pe)=>je?Ft[Pe].nah-Ft[be].nah:Ft[Pe].dauer-Ft[be].dauer||Ft[Pe].nah-Ft[be].nah);for(let be=0;be<mn.length&&ss<ni&&Xt-Rp>es;be++){let Pe=Ft[mn[be]];if(Ix(Pe)&&wx(Pe)&&(Pe.zeigen=!0,Pe.seit=Xt,Pe.schieb=0,Pe.dimm=1,Pe.fin=Pi,Pe.finPlatz=-1,Pe.vzMin=je?.1:-.02,ss++,Rp=Xt,rl>.2&&Xt-Bg>.28&&(Bg=Xt,nn.ereignis("tipp",mn[be])),!F)){let Ie=null;for(let An=0;An<Zi;An++){let vi=Ft[An];!vi.zeigen&&vi.t===0&&(!Ie||vi.g-vi.reise>Ie.g-Ie.reise)&&(Ie=vi)}Ie&&Ie.g-Ie.reise>Pe.g-Pe.reise&&([Pe.g,Ie.g]=[Ie.g,Pe.g],[Pe.reise,Ie.reise]=[Ie.reise,Pe.reise])}}}Ft.forEach(mn=>{mn.vorn=0}),fs.forEach(mn=>{let be=Ft[mn];be.dimmZ=1,be.schiebZ=0});{let mn=fs.filter(be=>Ft[be].lbl>.03&&Ft[be].schild&&Ft[be].schild.da);mn.forEach(be=>{let Pe=Ft[be],Ie=Pe.schild,An=Ie.breit*(Ie.k||1)/2+14,vi=11*(Ie.k||1)+14;Math.abs($s-Ie.x)<An&&Math.abs(Ha-Ie.y)<vi&&(Pe.dimmZ=0,Pe.t>0&&(Pe.wegF=!0))});for(let be=0;be<mn.length;be++)for(let Pe=be+1;Pe<mn.length;Pe++){let Ie=Ft[mn[be]],An=Ft[mn[Pe]],vi=Ie.schild,Ts=An.schild,Mn=vi.y-(Ie.schieb||0),Nt=Ts.y-(An.schieb||0),sn=Ie.t>0&&Xt-(Ie.tBew||-9)<.4,Ve=An.t>0&&Xt-(An.tBew||-9)<.4,Ke=sn||Ve;if(Math.abs(vi.x-Ts.x)>(vi.breit*(vi.k||1)+Ts.breit*(Ts.k||1))/2+(Ke?34:12)||Math.abs(Mn-Nt)>=(Ke?62:44))continue;if(Ke){(sn&&Ve?Ie.t>An.t?Ie:An:sn?An:Ie).dimmZ=0;continue}let Ne=(44-Math.abs(Mn-Nt))/2,rt=Mn<=Nt?Ie:An,It=rt===Ie?An:Ie;if(rt.schiebZ-=Ne,It.schiebZ+=Ne,Math.abs(vi.y-Ts.y)<(je?21:34)&&Math.abs(vi.x-Ts.x)<(vi.breit*(vi.k||1)+Ts.breit*(Ts.k||1))/2+(je?-4:10)){let ot=Ie.seit>An.seit?Ie:An;ot.dimmZ=0,je||(ot.dimm=Math.min(ot.dimm===void 0?1:ot.dimm,.5))}}fs.forEach(be=>{let Pe=Ft[be];Pe.t>0&&Pe.wegF?Pe.dimmZ=0:Pe.t===0&&(Pe.wegF=!1)})}tu=0,fs.forEach(mn=>{let be=Ft[mn];be.dimm=(be.dimm===void 0?1:be.dimm)+(be.dimmZ-(be.dimm===void 0?1:be.dimm))*(1-Math.exp(-u*(be.dimmZ<be.dimm?15:9))),be.schieb=(be.schieb||0)+(be.schiebZ-(be.schieb||0))*(1-Math.exp(-u*5));let Pe=be.zeigen?(be.t>0?1:be.fin?x(-.35,-.05,be.vz):x(be.vzMin===void 0?.1:be.vzMin,(be.vzMin===void 0?.1:be.vzMin)+.2,be.vz))*x(.3,.7,sl):0;if(be.lbl+=(Pe-be.lbl)*Fe,be.t>0){let Ie=be.sx>-900?Math.hypot(be.sx-$s,be.sy-Ha):0;(be.d0===null||be.d0===void 0)&&(be.d0=Math.max(Ie,40));let An=Math.min(x(.08,.26,Ie/be.d0),x(22,58,Ie))*(1-x(.9,.975,be.t));An*=1-x(.15,.5,Ss.copy(be.ort).distanceTo(qe.position)-Ki.distanceTo(qe.position)),be.lbl=Math.min(be.lbl,An),be.zug=1-An}else be.d0=null,be.zug=0;be.vorn=be.lbl,be.zeigen&&be.t>0&&(be.mit=!0),be.mit&&be.t<.985&&(tu=Math.max(tu,x(.8,.985,be.t))),be.mit&&be.t>=.95?(be.mit=!1,ji>0&&!be.wTon&&(be.wTon=!0,Sp=Xt,nn.ereignis("wunsch",mn))):be.t===0&&(be.mit=!1,be.wTon=!1)})}Is.attributes.position.needsUpdate=!0,Is.attributes.aA.needsUpdate=!0,Is.attributes.aG.needsUpdate=!0,Is.attributes.aS.needsUpdate=!0,zl.striche.material.uniforms.uStrich.value=pn,(ut||Yt.m.visible)&&["position","aTan","aA","aB"].forEach(ni=>{Yt.g.attributes[ni].needsUpdate=!0}),Yt.m.visible=ut,kt>Ch&&Ch>=0&&ji>0&&Xt-yg>.075&&(yg=Xt,nn.ereignis("idee",kt/Zi)),Ch=kt}else Ch=We<=-.02?0:Zi,sl=0,xx=-1,Kl=-9,tu=0,rl=0,ar.set(0,0,0),$l*=Math.exp(-u*1.6),M<Oe&&($l=0),dt=$l,ca.m.visible&&(ca.m.visible=!1,ca.aa.fill(0),Ft.forEach(mh)),fs.forEach(dn=>{let pn=Ft[dn];pn.zeigen=!1,pn.lbl=0,pn.mit=!1,pn.zug=0});zl.punkte.visible=zl.striche.visible=nt;{let dn=nt&&sl>.5&&!l;dn!==Rg&&(Rg=dn,i.classList.toggle("lw-o-wolke",dn))}ol!==null&&ol<q.ring[0]&&M>=q.ring[0]&&M<q.eng[0]&&ji>0&&(wp=Xt,nn.ereignis("ring")),ol!==null&&ol<q.eng[0]+.003&&M>=q.eng[0]+.003&&ji>0&&nn.ereignis("enger"),ol!==null&&ol<q.zuend&&M>=q.zuend&&ji>0&&(xa=Xt,De.uWelle0.value.set(nu.x,nu.y,nu.z,Xt),nn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),ol=M;let _t=Xt-xa,Ot=xa>0&&_t>=0&&_t<4,Ct=Ot?(1-Math.exp(-_t*30))*Math.exp(-_t*3):0,Me=Xt-wp,vn=wp>0&&Me>=0&&Me<3&&M<q.zuend?(1-Math.exp(-Me*20))*Math.exp(-Me*2.4):0,Lt=qn.material.uniforms;qn.visible=al>.002&&Jr<1&&M<q.zuend+.004,qn.visible&&(qn.position.copy(Ki),Lt.uR.value=Ph,Lt.uB.value=(l?.019:.0165)*(1-.4*Es)+.005,Lt.uA.value=x(0,.22,al)*(.8+2*Es*Es+.55*vn)*(1-Jr),Lt.uEng.value=Es,Lt.uInnen.value=.1*al+1.25*Math.pow(Es,1.5));let kn=Li.material.uniforms;if(Li.visible=Ot||Es>.02&&Jr<1,Li.visible){let dn=Ot?nu:Ki,pn=2*Math.max(.5,Ss.copy(dn).sub(qe.position).dot($r))*f/innerHeight;Li.position.copy(dn),kn.uPx.value=l?620:900,Li.scale.setScalar(kn.uPx.value*pn),kn.uA.value=Ot?_t:-1,kn.uEng.value=Es*Es*(1-Jr)}if(Di.visible=Ot&&_t<1,Di.visible){let dn=Di.material.uniforms;Di.position.copy(nu),dn.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-_t*4.5)),dn.uB.value=.012+.03*_t,dn.uA.value=Math.exp(-_t*5.5)*.55*(1-Math.exp(-_t*40))}let $e=en.material.uniforms,wn=M>q.zuend,Sn=0,bi=-1,En=0,Tn=0;if(a&&(Tp+=((So===null?0:(w-So)/Math.max(u,.004))-Tp)*(1-Math.exp(-u*9))),hi.forEach(function(dn,pn){let Fn=wt(pn),Yt=wn?v((w-(Fn-He))/He,0,1):0;dn.z.set(Yt*Yt*(3-2*Yt)*.55+Yt*.45,x(Fn+.05,Fn+1.05,w),x(Fn-He+.3,Fn-.2,w)*(1-x(Fn+.9,Fn+2.7,w)),wn?x(Fn-He,Fn-He+.32,w):0);let ni=a?Fn-(dn.vor||0):Fn,Fe=wn?x(ni,ni+.32,w):0;if(Sn+=Fe,a){if(w<ni-.3||!wn)dn.tonDa=!1,dn.blitzZeit=-99,dn.tAn=-99;else if(!dn.tonDa)if(So!==null&&So<ni&&ji>0){let gi=Math.min(Tp,(w-So)/Math.max(u,.004)*1.5),qt=w>=ni?0:gi>1e-4?(ni-w)/gi:9;if(qt<.11){let Ui=nn.muendung?nn.muendung(pn,qt):null;(Ui!==null||qt===0)&&(dn.tonDa=!0,dn.blitzZeit=Xt+(Ui||0),dn.tAn=-99)}}else w>=ni&&(dn.tonDa=!0)}else So!==null&&So<Fn&&w>=Fn&&ji>0&&wn?(dn.blitzZeit=Xt,dn.tAn=-99,nn.ereignis("muendung",pn)):w<Fn-.05&&(dn.blitzZeit=-99,dn.tAn=-99);let F=Xt-dn.blitzZeit,Re=dn.blitzZeit>0&&F>=0&&F<4,je=Re?Math.exp(-F*2.1)*(1-Math.exp(-F*16)):0,Jn=a&&dn.pT?-dn.pT.y:Fn-ke,xn=Re?Jn+F*2.6:99;if(dn.blitz=wn?.45*Math.exp(-Math.pow((w-ni)/.38,2))+.9*je:0,Re&&xn>=w-.05&&dn.tAn<0&&(dn.tAn=Xt),$e.uKom.value[pn].set(Jn,Fe,xn,Re?Math.exp(-F*.9)*(1-Math.exp(-F*25))*(1-x(w-.1,w+.3,xn))*1.1:0),dn.tAn>0){let gi=Xt-dn.tAn;gi<2.5&&(Tn=Math.max(Tn,(1-Math.exp(-gi*14))*Math.exp(-gi*2.4)))}dn.blitz>En&&(En=dn.blitz,bi=pn)}),So=w,Xi.visible=wn&&w>wt(0)-He-.05&&w<wt(fe-1)+2.8,la.visible=En>.01,la.visible){let dn=hi[bi],pn=a&&dn.pT?dn.pT:dn.p[3],Fn=la.material.uniforms,Yt=2*Math.max(.5,Ss.copy(pn).sub(qe.position).dot($r))*f/innerHeight;Fn.uStark.value=Math.min(.9,.75*En),Fn.uUnruhe.value=.15,Fn.uGlimm.value=0,Fn.uSplit.value.set(9,0),Fn.uBunt.value=0,Fn.uWeich.value=1,Ol(la,pn,1.4+1.4*En,(15+26*En)*(l?.7:1),Yt)}let Ti=2*Math.max(.5,Math.hypot(qe.position.x,qe.position.z))*f/innerHeight;en.visible=M>=q.zuend-.001&&w>z+.005&&w<30,en.visible&&($e.uKern.value=(l?1.3:1.55)*Ti,$e.uEnde.value=w,$e.uAn.value=1,$e.uZuend.value=Ot?Math.exp(-_t*5)*.6:0,$e.uBreit.value=Math.min(1.8,(($e.uKern.value*(1+fe*$e.uSchritt.value)*2.7+2*Ti)*2+4*Ti)*2.8*3.4));let Ji=Ae/Zi,Qs=x(z,O,w),js=1-x(.5,.9,Ji),Ai=Math.abs(ji);Mp-=u,(Mp<=0||Ai>.02&&Mg<=.02&&Xt-Rh>.7)&&js>0&&te>.9&&(Rh=Xt,yp=Xt*7.31%1,Mp=3+Xt*3.7%1*1.4),Mg=Ai;let or=Xt-Rh;le.uSplit.value.set(js>0?or:9,yp);let ws=Xt-Sp,ln=Math.max(tu,ws>=0&&ws<3.5?Math.exp(-ws*2.3):0)*1.45;le.uGlimm.value=(Math.exp(-or*5)*.55+Math.min(.6,Ai*7))*(.35+.65*js)+dt*.7+De.uPuls.value*.5+Ze*1.4+ln*1.05+vn*.9+Es*Es*(1-Jr)*.8+Ct*1.2+Tn*.9,le.uGlimm.value+=.7*x(.92,1,Ji)*(1-Jr),le.uUnruhe.value=(1-.62*Ji)*(1-.5*Qs)+Es*(1-Jr)*.5,le.uFlach.value=Se,le.uStark.value=te*(1-x(-.2,4,w)*.85);let lr=x(q.zuend-.0015,q.zuend+.0025,M),Er=1-.5*Math.pow(Es,1.4),ds=x(.92,1,Ji)*(1-lr),Qr=(ve<.05?de:2.4+4.6*Ji+.6*Qs+dt*.9)*(1+.9*Ze+.36*ln+.3*vn+.25*Tn),is=(13+37*Ji+14*Qs)*(1+dt*.12+1.5*Ze+.42*ln+.3*vn+.18*Tn)*(l?.65:1)*Er*(1+.3*ds),ya=(2.2+.22*Sn)*(1+.35*Tn)*(l?.85:1),rn=(13+1.6*Sn)*(1+.45*Tn+.35*Ct)*(l?.75:1);Ol(_r,Ki,Qr+(ya-Qr)*lr,is+(rn-is)*lr,Y),_r.visible=le.uStark.value>.002,le.uWarm.value=x(0,.3,Ji)*(1-lr)*(1-.6*Es),De.uFunkeL.value.set(Ki.x,Ki.y,Ki.z,le.uStark.value*(.6+.9*Ji+.5*vn+.5*Es*(1-Jr)+1.6*Ct+.6*Tn)),De.uRingL.value.set(Ki.x,Ki.y,Ki.z,Ph),De.uRingHell.value=qn.visible?x(0,.5,al)*(.35+2*Es)*(1-Jr):0,De.uStrahlL.value.set(z,w,en.visible?(.42+.085*Sn)*(1+1.5*Ct):0,$e.uKern.value*(1+$e.uSchritt.value*Sn)*2.7+2*Ti),zg=Sn}Vt.forEach(function(u){let M=u.b/2+.04,w=u.h/2+.04,f=[],L=[];[[0,w,M,w,0,.25],[M,w,M,-w,.25,.7],[M,-w,0,-w,.7,1]].forEach(le=>{[1,-1].forEach(te=>{f.push(le[0]*te,le[1],0,le[2]*te,le[3],0),L.push(le[4],le[5])})});let Y=new ei;Y.setAttribute("position",new Vn(f,3)),Y.setAttribute("aL",new Vn(L,1));let K=new Cr(Y,Be.material.clone());K.renderOrder=16,K.frustumCulled=!1,u.gruppe.add(K),u.rahmen=K.material.uniforms});let kg=ye.farben.map(function(u,M){let w=jc("<b>"+u[0]+"</b><i>"+u[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let f={};return V(Ge(M)).getRGB(f,Oi),w.el.style.setProperty("--lw-f","rgb("+[f.r,f.g,f.b].map(L=>Math.round((L*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),Jl=[],Up=[],Og=new Float32Array(ue),Fp=new Float32Array(ue),Np=g(),Uh=g(),$i=g(),Va=g();for(let u=0;u<ue;u++)Jl.push(g()),Up.push({x:0,y:0,w:0});let ou=new ei,Hg=new Float32Array(ue*6),Bp=new Float32Array(ue*2);ou.setAttribute("position",new Kt(Hg,3).setUsage(Or)),ou.setAttribute("aA",new Kt(Bp,1).setUsage(Or));let Fh=new Cr(ou,new In(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},xt)));Fh.frustumCulled=!1,Fh.renderOrder=5,ct.add(Fh);let zp=-1,Vg=0,Nh=1.4,Bh=null;function Gg(){let u=Math.tan(Vl*Math.PI/360),M=qe.aspect<.8;!Bh&&go&&(Bh=go.closest(".lw-text"));let w=Bh?Bh.offsetTop:0;return(w>20?1-2*Math.max(M?120:96,w-(M?26:58))/innerHeight:M?.7:.53)*6.2*u}function Nx(u,M){let w=Math.tan(qe.fov*Math.PI/360),[f,L]=Vt,Y=Nn,K=M>4.7&&M<L.oben_s-3||!!Y&&M>L.unten_s+4.6&&M<Y.oben_s-2.4,le=tt&&!l?x(Te+.62,Te+.9,M)*(1-x(Te+1.9,Te+2.3,M)):0;if(K){qe.getWorldDirection($r),Np.setFromMatrixColumn(qe.matrixWorld,0),Uh.setFromMatrixColumn(qe.matrixWorld,1);let ve=0;for(let st=0;st<ue;st++){let nt=Up[st];Ra(st,M,Gr,Jl[st],Va),nt.w=2*Math.max(.5,Ss.copy(Jl[st]).sub(qe.position).dot($r))*w/innerHeight,Ss.copy(Jl[st]).project(qe),nt.x=(Ss.x*.5+.5)*innerWidth,nt.y=(-Ss.y*.5+.5)*innerHeight,ve=Math.max(ve,nt.y),Ra(st,M+.85,Gr,$i,Va),$i.project(qe),Og[st]=($i.x*.5+.5)*innerWidth}let Ze=ve+(l?46:70);for(let st=0;st<ue;st++)Fp[st]=v(Og[st],70,innerWidth-70);let We=1-x(Te+2.6,Te+4.2,M);for(let st=0;st<ue;st++){let nt=kg[st],Ae=Up[st],dt=oe(st),Un=l?4.9+.5*st:5+.29*st,kt,ut;if(l)kt=x(dt-.83,dt-.63,M)*(st<ue-1?1-x(dt-.05,dt+.13,M):1-x(dt+.35,dt+.7,M)),ut=x(dt-.83,dt-.63,M);else{kt=x(dt-.95,dt-.45,M)*We,ut=x(dt-.4,dt-.15,M)*(st<ue-1?1-x(dt+cn-.65,dt+cn-.42,M):tt?1-x(Te+.3,Te+.5,M):1)*(1-x(Te+1.6,Te+2.6,M)),ut=Math.max(ut,le);let Me=v(Math.round((M-Zt)/cn),0,ue-1),vn=x(Zt-1.2,Zt-.7,M)*(1-x(Te+(tt?.3:.4),Te+(tt?.7:1.2),M));st!==Me&&(kt*=1-.55*vn)}let _t=st===f.leit?f:L,Ot=st===f.leit?x(ns+.05,ns+1.05,M)*(1-x(f.oben_s-3.9,f.oben_s-2.7,M)):st===L.leit?x(f.unten_s+5.2,f.unten_s+6.2,M)*(1-x(L.oben_s-3.9,L.oben_s-2.7,M)):0;if(Y&&st===Y.leit){let Me=x(L.unten_s+5.2,L.unten_s+6.2,M)*(1-x(Y.oben_s-3.9,Y.oben_s-2.7,M));Me>Ot&&(Ot=Me,_t=Y)}kt=Math.max(kt,Ot),ut=Math.max(ut,x(.5,1,Ot));{let Me=Ot>.02?_t.leitText:tt&&(l||M>Te+.56)?tt[st]:ye.farben[st][1];nt.platz.textContent!==Me&&(nt.el.classList.toggle("lw-leit",Ot>.02),nt.el.classList.toggle("lw-konz",!!tt&&Me===tt[st]),nt.platz.textContent=Me,nt.breit=Math.max(nt.el.offsetWidth,nt.platz.offsetWidth)+8||0)}nt.sicht=kt,nt.ort.copy(Jl[st]).addScaledVector(Np,(Fp[st]-Ae.x)*Ae.w).addScaledVector(Uh,(Ae.y-Ze)*Ae.w),Math.abs(ut-nt.platzA)>.004&&(nt.platzA=ut,nt.platz.style.opacity=ut.toFixed(3));let Ct=(Ze-15-Ae.y-10)/Math.max(1,Ze-Ae.y);Ss.copy(Jl[st]).addScaledVector(Uh,-10*Ae.w),$i.copy(Ss).addScaledVector(Np,(Fp[st]-Ae.x)*Ae.w*Ct).addScaledVector(Uh,-(Ze-15-Ae.y-10)*Ae.w),Hg.set([Ss.x,Ss.y,Ss.z,$i.x,$i.y,$i.z],st*6),Bp[st*2]=kt*.22,Bp[st*2+1]=kt*.8}ou.attributes.position.needsUpdate=!0,ou.attributes.aA.needsUpdate=!0}else for(let ve=0;ve<ue;ve++)kg[ve].sicht=0;Fh.visible=!1;let te=v(Math.floor((M-Zt)/cn)+1,0,ue);te>zp&&zp>=0&&ji>0&&Xt-Vg>.09&&(Vg=Xt,nn.ereignis("bahn",te-1)),zp=te;let Se=x(we-1.5,we+1.2,M),de=ua.material.uniforms;if(ua.visible=Se>.001,ua.visible){qe.getWorldDirection($r);let ve=2*Math.max(.5,Ss.copy(jo).sub(qe.position).dot($r))*w/innerHeight;Nh+=(Gg()-Nh)*(1-Math.exp(-u*5)),de.uStark.value=Se,de.uGlimm.value=De.uPuls.value*.7,de.uUnruhe.value=.8-.1*Wl,de.uBunt.value=.6+.1*Wl,Ol(ua,jo,3.2+Wl*1.5+De.uPuls.value*1.2,(24+Wl*13)*(l?.7:1),ve)}}let Wg=ht?Wi(ht.licht):null,Js={t:0},Ql=ht?ht.baue({szene:ct,kamera:qe,renderer:se,U:De,KUNDE:qs,LEICHT:l,ADD:xt,weich:x,klemme:v,tafel:Wi,v3:g,spektrum:V,zuf:T,BAHN_X:At,S_ST:di,ZONE:Nn,L3:Wn,wurzel:e,html:i,Klang:nn,schild:jc,leuchten:Ci,korn:Ks,param:n,bandOrt:(u,M,w,f)=>Ra(u,M,Gr,w,f)}):null;window.addEventListener("resize",_p),_p(),wh();let lu=r==="z"||r==="z1"||r==="z3"?1:r==="zz"||r==="z2"||r==="z4"||a?2:0,cu=null,zh=-1,kp=lu?(function(){let u=document.createElement("canvas"),M=u.getContext("2d");if(!M)return null;let w=getComputedStyle(t).zIndex;u.setAttribute("aria-hidden","true"),u.className="lw-funken",u.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",u);let f=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],L=f.map(function(ut){let _t=document.createElement("canvas"),Ot=96,Ct=Ot/2,Me=_t.getContext("2d");_t.width=_t.height=Ot;let vn=function(Lt,kn,$e,wn,Sn){let bi=Me.createRadialGradient(0,0,0,0,0,$e);bi.addColorStop(0,wn),bi.addColorStop(.3,Sn),bi.addColorStop(1,"rgba(0,0,0,0)"),Me.save(),Me.translate(Ct,Ct),Me.scale(Lt,kn),Me.fillStyle=bi,Me.beginPath(),Me.arc(0,0,$e,0,6.2832),Me.fill(),Me.restore()};return Me.globalCompositeOperation="lighter",vn(1,1,Ct*.5,"#ffffff",ut),vn(1,.085,Ct,"#ffffff",ut),vn(.085,1,Ct,"#ffffff",ut),_t}),Y=[],K=1,le=0,te=0,Se=!0,de=0,ve=Math.random(),Ze=0,We=0,st=0,nt=function(){K=Math.min(l?1.25:1.5,window.devicePixelRatio||1),le=innerWidth,te=innerHeight,u.width=Math.round(le*K),u.height=Math.round(te*K),Se=!0};nt(),window.addEventListener("resize",nt);let Ae=(ut,_t)=>ut+(_t-ut)*Math.random(),dt=(lu===2?120:64)*(l?.6:1),Un=lu===2?1.3:1;function kt(ut,_t){let Ot=ut[2]-ut[0],Ct=ut[3]-ut[1],Me=_t%1*2*(Ot+Ct);return Me<Ot?[Me-Ot/2,-Ct/2]:Me<Ot+Ct?[Ot/2,Me-Ot-Ct/2]:Me<2*Ot+Ct?[Ot/2-(Me-Ot-Ct),Ct/2]:[-Ot/2,Ct/2-(Me-2*Ot-Ct)]}return{stoss(ut){let _t=ut[2]-ut[0],Ot=ut[3]-ut[1],Ct=Math.hypot(_t,Ot)/2;We=(ut[0]+ut[2])/2,st=(ut[1]+ut[3])/2;for(let Me=0;Me<dt;Me++){let vn=Math.random()*6.2832,Lt=Ae(.42,1.12)*Ct*(Math.random()<.2?1.2:1),kn=Ae(1.7,2.6);Y.push({x:Math.cos(vn)*_t*.04,y:Math.sin(vn)*Ot*.04,vx:Math.cos(vn)*Lt*kn,vy:Math.sin(vn)*Lt*kn*.8-Ae(0,30),zug:kn,fall:Ae(18,46)*Un,r:Ae(8,17)*(Math.random()<.14?1.6:1)*Un*(l?.8:1),alt:-Ae(0,.12),leben:Ae(1.3,2.5),f:Me%f.length,ph:Math.random()*6.28,fl:Ae(7,15),a:Ae(.65,1)})}},bild(ut,_t,Ot){if(_t&&(We=(_t[0]+_t[2])/2,st=(_t[1]+_t[3])/2),_t&&Ot){if(de-=ut,de<=0){de=(lu===2?.1:.2)*Ae(.5,1.5);let Ct;if(Math.random()<.45){let Me=Math.random()*6.2832,vn=l?12.5:14.4,Lt=Math.min(_t[2]-_t[0],vn*22)/2+Ae(6,22),kn=vn*1.25+Ae(6,16);Ct=[Math.cos(Me)*Lt,(_t[3]-_t[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-vn*1.25+Math.sin(Me)*kn]}else Ct=kt(_t,Math.random());Y.push({x:Ct[0],y:Ct[1],vx:Ct[0]*.012,vy:Ct[1]*.012-4,zug:1,fall:0,r:Ae(8,15)*Un*(l?.8:1),alt:0,leben:Ae(1,1.7),f:Math.floor(Math.random()*f.length),ph:Math.random()*6.28,fl:Ae(5,9),a:Ae(.6,.95)})}if(lu===2&&(ve=(ve+ut/4.4)%1,Ze-=ut,Ze<=0)){Ze=.014;let Ct=kt(_t,ve);Y.push({x:Ct[0],y:Ct[1],vx:0,vy:0,zug:1,fall:0,r:Ae(9,15),alt:0,leben:Ae(.4,.7),f:Math.random()<.5?7:Math.floor(ve*7),ph:0,fl:0,a:.85})}}if(!Y.length){Se||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,u.width,u.height),Se=!0);return}Se=!1,M.setTransform(K,0,0,K,0,0),M.clearRect(0,0,le,te),M.globalCompositeOperation="lighter",Y.length>320&&Y.splice(0,Y.length-320);for(let Ct=Y.length-1;Ct>=0;Ct--){let Me=Y[Ct];if(Me.alt+=ut,Me.alt>=Me.leben){Y.splice(Ct,1);continue}if(Me.alt<0)continue;let vn=Math.exp(-ut*Me.zug);Me.vx*=vn,Me.vy=Me.vy*vn+Me.fall*ut,Me.x+=Me.vx*ut,Me.y+=Me.vy*ut;let Lt=Me.alt/Me.leben,kn=Me.a*Math.min(1,Me.alt*14)*(Lt>.55?1-(Lt-.55)/.45:1)*(Me.fl?.62+.38*Math.sin(Me.ph+Me.alt*Me.fl):1),$e=Me.r*(1-.35*Lt);kn<=.01||(M.globalAlpha=kn,M.drawImage(L[Me.f],We+Me.x-$e,st+Me.y-$e,$e*2,$e*2))}M.globalAlpha=1}}})():null,Op=new Tl,uu=P,Hp=!0,Vp=!document.hidden,Xt=0,hu=null,kh=-99,Gp=null,Oh=0,qg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Vp=!document.hidden,Vp&&(Op.getDelta(),Hh(1500),yn.letzt=0,requestAnimationFrame(Zp))}),window.addEventListener("resize",function(){Hh(1500)});let Wp=g(),_a=g(),fu=g(),qp=g(),Eo=new Hi,Bx=new Hi,zx=new Hi,kx=new sr,Xp=g(),Ox=new Hi;function Hx(u,M){let w=1-x(-1.5,1.5,u),f=M&&ti<q.zuend?1-x(Oe+.0015,q.zuend-.005,ti):0,L=M?1-f:1;qr.a.material.uniforms.uDa.value=L,qr.b.visible=f>.002,qr.b.material.uniforms.uDa.value=f,ho.a.visible=w*L>.001,ho.a.material.uniforms.uHell.value=w*L,ho.b.visible=w*f>.002,ho.b.material.uniforms.uHell.value=w*f,f>.002&&(Xp.set(0,-u,0),[qr.b,ho.b].forEach(function(Y){Y.quaternion.copy(Yl),Y.position.copy(Xp).applyQuaternion(Yl).negate().add(Xp)})),La.quaternion.copy(M?Yl:Ox)}function Zp(){if(!Vp)return;requestAnimationFrame(Zp);let u=Math.min(Op.getDelta(),.05);if(br)return;Xt+=u,ti<0?(Bs=vo,$c=Bs):Bs+=(vo-Bs)*(1-Math.exp(-u*6.5)),Math.abs(vo-Bs)<2e-5&&(Bs=vo),ti=et(Bs),bh=Gt(Bs),ji+=((Bs-$c)/Math.max(u,.001)-ji)*(1-Math.exp(-u*8)),$c=Bs;let M=Wg?Wg(bh):0,w=Dr(ti)+M,f=Yr(ti)+M;D(f,Hp?9:u),Oh+=((f-(Gp===null?f:Gp))/Math.max(u,.001)-Oh)*(1-Math.exp(-u*10)),Gp=f,De.uZug.value=v(Oh*.11,-1.3,1.3),De.uFront.value=f,De.uZeit.value=Xt,Ks.uniforms.uZeit.value=Xt%10,De.uPuls.value*=Math.exp(-u*2.2),De.uFluss.value+=u*(.85+1.25*Math.max(0,Oh)),De.uNebel.value=1-x(-3,2,f),La.visible=De.uNebel.value>.001,ma+=(xo-ma)*(1-Math.exp(-u*3.5)),za+=(_o-za)*(1-Math.exp(-u*3.5)),il+=((yo?1:0)-il)*(1-Math.exp(-u*5)),De.uMausAn.value=il,yo&&De.uMaus.value.set(xo,-_o),Mo*=Math.exp(-u*1.4),Jc+=(Mo-Jc)*(1-Math.exp(-u*5));let L=v(ma+Jc,-1.4,1.4);ux(Bs,L),cx(),hu===null?f>=0&&i.classList.add("lw-gebrochen"):hu<0&&f>=0?(kh=Xt,i.classList.add("lw-gebrochen"),De.uWelle0.value.set(zn.x,zn.y,zn.z,Xt),nn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):f<-.3&&hu>=-.3&&i.classList.remove("lw-gebrochen"),hu=f,qg!==null&&(kh=Xt-qg,De.uWelle0.value.set(zn.x,zn.y,zn.z,kh));let Y=Xt-kh,K=Y<6?Math.exp(-Y*1.7):0,le=Y<2?Math.exp(-Y*11):0,te=Y<3?Math.exp(-Y*2.4)*(1-Math.exp(-Y*22)):0,Se=x(-2,-1.3,f),de=x(-1.5,-1,f)*(1-x(14,22,f)),ve=.44*(1-x(-1.6,-.9,f)),Ze=Math.exp(-Math.pow((f+.86)/.1,2));Be.material.uniforms.uZeichne.value=Se,Be.material.uniforms.uAn.value=1-x(12,20,f)*.9+Ze*1.5,Be.visible=Se>0&&f<24,J.uniforms.uLicht.value=de,Ee.uniforms.uLicht.value=de,J.uniforms.uBruch.value=K,J.uniforms.uGlut.value=x(vt-2.5,vt+.1,f)*(1-x(10,20,f)*.7)+K*1.2,J.uniforms.uFarbig.value=x(-.1,.3,f),xe.visible=Xe.visible=de>.002,Ei.material.uniforms.uInnen.value=v((f-vt)/-vt,0,1)*1.15,Ei.visible=f>vt&&f<26;let We=x(-2,-1.3,f)*(1-x(.6,3.5,f)),st=P+(Math.sin(Xt*.5)*.012+ma*.13)*We;Math.abs(st-uu)>1e-5&&(uu+=(st-uu)*(1-Math.exp(-u*7)),zi(uu)),fo.rotation.z=uu-P+ve,fo.rotation.x=za*.1*We,fo.rotation.y=Math.sin(Xt*.3)*.03+ma*.06*We,Dn.material.uniforms.uBruch.value=K,Dn.material.uniforms.uGrell.value=le,Dn.material.uniforms.uRest.value=x(-.05,.4,f)*(1-x(3,7,f)),Dn.visible=f>-.1&&f<8,Mi.material.uniforms.uR.value=Y*.16,Mi.material.uniforms.uA.value=Y<5?Math.exp(-Y*1.1)*1.4:0,Mi.visible=Y<5,De.bandHell.value=1+K*.9;let nt=-1,Ae=-1,dt=0,Un=0;if(Vt.forEach(($e,wn)=>{let Sn=v((f-$e.oben_s)/($e.unten_s+.4-$e.oben_s),0,1),bi=x($e.s+1,$e.s+2.6,w),En=x($e.oben_s-2.2,$e.oben_s-.3,f);$e.auf=Sn,$e.fern=bi,$e.flaeche.uAuf.value=Sn,$e.schein.uAn.value=x(.1,1,Sn),$e.rahmen.uZeichne.value=En,$e.rahmen.uAn.value=1-.8*x(.05,.9,Sn),$e.gruppe.visible=En>0&&w<$e.s+9,Sn>.985&&bi<.03&&(nt=wn),Sn>.3&&bi<.6&&(Ae=wn),Sn>.805&&!$e.fertig?($e.fertig=!0,hu!==null&&ji>1e-5&&($e.moment=Xt,De.uWelle0.value.set(At,-$e.s,0,Xt),De.uWelle1.value.set(At,-$e.s,0,Xt),nn.ereignis("werk",wn),zh=wn)):Sn<.5&&($e.fertig=!1);let Tn=Xt-$e.moment,Ti=Tn<3?Math.exp(-Tn*3.2)*(1-Math.exp(-Tn*30)):0;$e.flaeche.uBlitz.value=Ti,$e.schein.uAn.value*=1+2.6*Ti,$e.ring.visible=Tn<4.5,$e.ring.visible&&($e.ring.material.uniforms.uR.value=Tn*.2+.12,$e.ring.material.uniforms.uA.value=Math.exp(-Tn*1.2)*1.1),dt=Math.max(dt,Ti),Un=Math.max(Un,Tn<3?Math.exp(-Tn*2.6)*(1-Math.exp(-Tn*22)):0);let Ji=nt===wn?1:0;$e.gruppe.rotation.y+=(ma*.09*Ji-$e.gruppe.rotation.y)*(1-Math.exp(-u*4)),$e.gruppe.rotation.x+=(za*.06*Ji-$e.gruppe.rotation.x)*(1-Math.exp(-u*4))}),f>bn[0]-9&&!da.length&&(da=el.map($e=>fa($e,0))),nt===0&&da.length){Hl+=u;let $e=Vt[0].flaeche;Hl>4.2?($e.uBild.value=da[tl],tl=(tl+1)%da.length,$e.uBild2.value=da[tl],$e.uMisch.value=0,Hl=0):$e.uBild2.value!==Ua&&($e.uMisch.value=x(3,4.2,Hl))}if(f>bn[1]-12&&ui(),bs){let $e=Vt[1].auf>.5&&Vt[1].fern<.6;if($e&&bs.paused){let Sn=bs.play();Sn&&Sn.catch&&Sn.catch(function(){})}else!$e&&!bs.paused&&bs.pause();let wn=Vt[1].flaeche;wn.uMisch.value+=((Fa&&$e?1:0)-wn.uMisch.value)*(1-Math.exp(-u*3))}let kt=xa>0&&Xt-xa>=0&&Xt-xa<2?Math.exp(-(Xt-xa)*9)*.6:0;Ci.strength=.5+.22*x(.3,1,ti)+le*.9+K*.2+dt*.45+kt*.5,Ks.uniforms.uSaum.value=7e-4*x(-.5,.5,f)+K*.012+Math.min(.004,Math.abs(ji)*.02)*x(-.6,.4,f);let ut=Xm(w),_t=Xt-xa,Ot=xa>0&&_t>=0&&_t<3?Math.exp(-_t*2.6)*(1-Math.exp(-_t*22)):0,Ct=Mr(w)+te*1.3+Un*.55+Ot*.45,Me=nl(w)+L*.3*ut+Math.sin(Xt*.17)*.015*ut,vn=Vm(w)-za*.5*ut+Math.sin(Xt*.23)*.03*ut;if(_a.set(qm(w)+Math.sin(Me)*Ct,-w+vn,Math.cos(Me)*Ct),ql.set(Wm(w)+L*.42*ut,-w-Gm(w)-x(we-6,we-1,w)*Nh-za*.2*ut,0),te>.001&&(_a.x+=Math.sin(Y*41)*.05*te,_a.y+=Math.cos(Y*53)*.05*te),Ot>.001&&(_a.x+=Math.sin(_t*37)*.025*Ot,_a.y+=Math.cos(_t*47)*.03*Ot),l){let $e=Vt[0],wn=x(ns-.2,ns+1.3,f)*(1-x($e.oben_s-7,$e.oben_s-3.2,f))*1.05;_a.x-=wn,ql.x-=wn}{let $e=x(.15,.85,me(ti)),wn=ti>=Oe,Sn=$e*il*(1-x(q.eng[0],q.zuend-.002,ti));Eo.identity(),qp.set(0,1,0),$e>.001&&ti<q.zuend&&(fu.set(0,-f,0),wn||Eo.slerp(Bx.copy(Yl).invert(),$e),Eo.multiply(zx.setFromEuler(kx.set(za*.05*Sn,ma*.07*Sn,0))),_a.sub(fu).applyQuaternion(Eo).add(fu),ql.sub(fu).applyQuaternion(Eo).add(fu),qp.applyQuaternion(Eo)),Hx(f,wn)}qe.position.copy(_a),qe.up.copy(qp),qe.lookAt(ql),La.position.copy(_a),De.uFokus.value=_a.distanceTo(ql);let Lt=x(q.zuend-.004,q.zuend+.004,ti)*(1-x(pe-.01,pe+.02,ti));qe.rotateZ(v(ji*1.4,-.07,.07)*(1-.7*x(1,6,w))*(1-Lt)-L*.055*ut*(1-.6*Lt));let kn=Vl+v(Math.abs(ji)*70,0,7)+te*6+Un*3.5+Ot*2.5;Math.abs(qe.fov-kn)>.01&&(qe.fov+=(kn-qe.fov)*(1-Math.exp(-u*6)),qe.updateProjectionMatrix()),Ql&&(Js.t=bh,Js.dt=u,Js.zeit=Xt,Js.front=f,Js.tau=w,Js.neig=L,Js.zx=ma,Js.zy=za,Js.tempo=ji,Js.pp=Bs,Js.p=ti,Js.hoch=qe.aspect<.8,Js.seit=qe.aspect,Js.ton=nn,Ql.bild(Js)),qe.updateMatrixWorld(),Fx(u,ti,f),Nx(u,f);for(let $e=0;$e<Xl.length;$e++){let wn=Xl[$e];wn.wo&&wn.zeige(wn.wo())}if(cu=null,pp.forEach(($e,wn)=>{let Sn=Vt[wn],bi=Ae===wn;if(bi){Sn.gruppe.updateMatrixWorld();let En=1e9,Tn=1e9,Ti=-1e9,Ji=-1e9;for(let Qs=0;Qs<4;Qs++){Wp.set((Qs%2?.5:-.5)*Sn.b,(Qs<2?.5:-.5)*Sn.h,0).applyMatrix4(Sn.gruppe.matrixWorld).project(qe);let js=(Wp.x*.5+.5)*innerWidth,Ai=(-Wp.y*.5+.5)*innerHeight;En=Math.min(En,js),Tn=Math.min(Tn,Ai),Ti=Math.max(Ti,js),Ji=Math.max(Ji,Ai)}$e.style.left=En+"px",$e.style.top=Tn+"px",$e.style.width=Ti-En+"px",$e.style.height=Ji-Tn+"px",cu=[En,Tn,Ti,Ji]}$e.hidden===bi&&($e.hidden=!bi,!bi&&Oa&&Oa.classList.remove("lw-tauchen"))}),kp&&(zh>=0&&(cu&&Ae===zh&&kp.stoss(cu),zh=-1),kp.bild(u,cu,Ae>=0&&Vt[Ae].fertig&&!br)),Yc){let $e=performance.now(),wn=$e-tg,Sn=!fp&&ti<.02,bi=$e<dp&&wn>250,En=sl>.5&&ti<Oe,Tn=(Sn||bi||wn>(En?900:1800)&&ti<vh-.04)&&!br&&ti<vh-.005;if(Yc.classList.toggle("lw-an",Tn),Yc.classList.toggle("lw-gross",Sn||bi||En&&wn>2600),hp){let Ti=Sn?"Nach unten scrollen":Ae>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";hp.textContent!==Ti&&(hp.textContent=Ti)}}ti<vh-.01&&(ga*=Math.exp(-u*.8)),nn.stille(ga),nn.takt(u,ti,ji,f>=0,x(.86,vh+.02,ti)),xe.visible&&(Yi.forEach($e=>{$e.userData.s=$e.visible,$e.visible=!1}),se.setRenderTarget(N),se.clear(),se.render(ct,qe),se.setRenderTarget(null),Yi.forEach($e=>{$e.visible=$e.userData.s})),Gi.render(u),Hp&&(Hp=!1,i.classList.add("lw-bereit"),Hh(l?5e3:3500),setTimeout(function(){da.length||(da=el.map((wn,Sn)=>fa(wn,Sn*450)))},3200)),Vx()}let yn={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function Hh(u){yn.ruhBis=Math.max(yn.ruhBis,performance.now()+u),yn.t=0,yn.n=0}function Yp(u){let M=yn.stufe,w=Qe[M],f=Qe[u],L=performance.now();if(u>M&&L-yn.hochZeit<2e4&&(yn.gesperrt[M]=!0),u<M&&(yn.hochZeit=L),yn.stufe=u,yn.gut=0,yn.schlecht=0,yn.wechsel++,i.setAttribute("data-lw-stufe",u),De.uMenge.value=f.menge,f.pr!==w.pr||f.schein!==w.schein){Tt=f.schein,se.setPixelRatio(f.pr);let Y=ti;_p(),ti=Y,$c=Y}Hh(1500)}function Vx(){let u=performance.now(),M=yn.letzt?(u-yn.letzt)/1e3:0;if(yn.letzt=u,!M||u<yn.ruhBis){yn.t=0,yn.n=0;return}if(M>.2){yn.t=0,yn.n=0;return}if(yn.t+=M,yn.n++,yn.t<2)return;let w=yn.n/yn.t;yn.bps=w,yn.t=0,yn.n=0,yn.pruef&&(w<yn.pruef*1.1&&(yn.fest=!0),yn.pruef=0),w<(l?42:30)?(yn.gut=0,++yn.schlecht>=(l?2:3)&&yn.stufe<Qe.length-1&&!yn.fest&&(Yp(yn.stufe+1),yn.pruef=w)):w>50?(yn.schlecht=0,++yn.gut>=(l?8:5)&&yn.stufe>0&&!yn.gesperrt[yn.stufe-1]&&(yn.fest=!1,Yp(yn.stufe-1))):(yn.schlecht=0,yn.gut=0)}n.has("p")&&(Ur=v(parseFloat(n.get("p"))||0,0,On),vo=Ur,Kc=et(Ur));let Kp=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Gx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Kp&&Ur===null){let u=Ns.find(M=>M.ort===Kp[1])||Ns.find(M=>M.ort===Gx[Kp[1]]);u&&u.von>0&&(_h((u.von+u.bis)/2,!0),wh(),fp=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:ti,pp:Bs,t3:bh,ppMax:On,pS:Et,ort:Ym(Math.max(0,Bs)),tau:Dr(Math.max(0,ti)),front:De.uFront.value,leicht:l,abstand:mo,ton:nn.zustand(),pegel:nn.pegel(),voraus:nn.voraus?nn.voraus():null,tonAn:nn.laeuft(),leiser:nn.leiser(),neigung:ma+Jc,sEin:vt,funke:[Ki.x,Ki.y,Ki.z],punktOk:_x}},wolke:function(){return Ft.filter(u=>u.versteckt&&u.sx>-900).map(u=>[Math.round(u.sx),Math.round(u.sy),u.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return fs.map(u=>[+Ft[u].vz.toFixed(2),+(Ft[u].g-Ft[u].reise).toFixed(3),+Ft[u].t.toFixed(2),Math.round(Ft[u].sx),Math.round(Ft[u].sy),Ft[u].zeigen?1:0,+Ft[u].lbl.toFixed(2),+(Ft[u].nah||0).toFixed(2),(Ft[u].spruch||"").replace(/<[^>]+>/g,""),+(Ft[u].bew||0).toFixed(2),Ft[u].schweif])},wolkeStand:function(){return{g:(Yr(Math.max(0,ti))-Ht)/(yt-Ht),geburt:me(Math.max(0,ti)),wunschLetzt:Kl,wunschAb:Sp,zeit:Xt,roh:ug(Math.max(0,ti)),dehnF:Kr.f}},roh:function(u){return ug(u)},kand:function(){let u={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+rl.toFixed(2)};return fs.forEach(M=>{let w=Ft[M];if(w.zeigen){u.zeigen++;return}if(w.t>0){u.fliegt++;return}if(w.sperre>Xt){u.sperre++;return}if(!(w.g-w.reise-Ep>.035)){u.baldLos++;return}if(!Ip(w,!0)){u.platz++;return}u.ok++}),u},sprueche:function(){let u=[];return fs.forEach(M=>{let w=Ft[M],f=w.schild;if(!f||!f.da)return;let L=+f.el.style.opacity;if(!(L>.05))return;let Y=f.el.getBoundingClientRect();u.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+L.toFixed(2),x0:Math.round(Y.left),y0:Math.round(Y.top),x1:Math.round(Y.right),y1:Math.round(Y.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:u,satzOben:Math.round(Sr),funke:[Math.round($s),Math.round(Ha)],tempo:+rl.toFixed(3),g:+Ep.toFixed(3),winkel:+gg.toFixed(3),punkte:Ft.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+al.toFixed(3),kEng:+Es.toFixed(3),koll:+Jr.toFixed(3),rRing:+Ph.toFixed(3),ring:qn.visible,front:+De.uFront.value.toFixed(3),sZuend:z,zuendZeit:xa,strahl:en.visible,eingemuendet:+zg.toFixed(2),funke:[_r.visible,+_r.material.uniforms.uStark.value.toFixed(3),+_r.scale.x.toFixed(4)],zufluesse:hi.map(u=>[+wt(u.j).toFixed(2),+u.z.x.toFixed(2),+u.blitz.toFixed(2)]),uKom:en.material.uniforms.uKom.value.map(u=>u.toArray().map(M=>+M.toFixed(2))),hand:ti>=Oe,umweltGedreht:qr.b.visible?+qr.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let u=Qe[yn.stufe];return{stufe:yn.stufe,von:Qe.length,pr:u.pr,schein:u.schein,menge:u.menge,bps:Math.round(yn.bps),wechsel:yn.wechsel,gesperrt:Object.keys(yn.gesperrt).join(",")}},stufe:function(u){return Yp(v(u|0,0,Qe.length-1)),Qe[yn.stufe]},szene:ct,oeffne:ng,zu:Mh,klang:nn,schild:jc,schilder:Xl,kamera:qe,zeiger:function(u,M){xo=u,_o=M,yo=!0,gp=!0,ig+=.05},setze:function(u,M){if(u===null){Ur=null,wh();return}Ur=v(+u||0,0,On),vo=Ur,Kc=et(Ur),M&&(Bs=Ur,ti=Kc,$c=Ur)}},(function(){let M=[],w=[],f=null;try{ct.traverse(function(L){L.visible||(M.push(L),L.visible=!0),L.frustumCulled&&(w.push(L),L.frustumCulled=!1)}),f=new as(32,32,{type:Gs}),se.setRenderTarget(f),se.render(ct,qe)}catch(L){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",L)}finally{try{se.setRenderTarget(null),f&&f.dispose()}catch{}M.forEach(function(L){L.visible=!1}),w.forEach(function(L){L.frustumCulled=!0})}})(),requestAnimationFrame(Zp)})();
