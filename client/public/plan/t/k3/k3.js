(()=>{var qf=0,ou=1,Xf=2;var Md=1,Zr=2,ni=3,Ti=0,dn=1,bn=2,Wn=0,Ps=1,Us=2,au=3,lu=4,Yf=5,qi=100,Zf=101,$f=102,Jf=103,Kf=104,Qf=200,jf=201,ep=202,tp=203,Ul=204,Nl=205,np=206,ip=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,Fl=0,Bl=1,kl=2,Ns=3,Ol=4,zl=5,Hl=6,Vl=7,Sd=0,up=1,dp=2,qn=0,nh=1,ih=2,sh=3,ns=4,fp=5,rh=6,oh=7,cu="attached",pp="detached",Td=300,Fs=301,Bs=302,Gl=303,Wl=304,ya=306,Lr=1e3,Zi=1001,ql=1002,wn=1003,mp=1004;var go=1005;var Vn=1006,ja=1007;var ii=1008;var oi=1009,Ed=1010,Ad=1011,Dr=1012,ah=1013,$i=1014,Gn=1015,ln=1016,lh=1017,ch=1018,ks=1020,Rd=35902,Cd=1021,Pd=1022,An=1023,Id=1024,Ld=1025,Is=1026,Os=1027,Dd=1028,hh=1029,Ud=1030,uh=1031;var dh=1033,Vo=33776,Go=33777,Wo=33778,qo=33779,Xl=35840,Yl=35841,Zl=35842,$l=35843,Jl=36196,Kl=37492,Ql=37496,jl=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,Xo=36492,fc=36494,pc=36495,Nd=36283,mc=36284,gc=36285,yc=36286;var Yo=2300,_c=2301,el=2302,hu=2400,uu=2401,du=2402;var gp=3200,yp=3201;var Fd=0,_p=1,Si="",Ot="srgb",Ks="srgb-linear",_a="linear",bt="srgb";var fs=7680;var fu=519,xp=512,vp=513,bp=514,Bd=515,wp=516,Mp=517,Sp=518,Tp=519,pu=35044;var mu="300 es",si=2e3,Zo=2001,Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gu=1234567,Er=Math.PI/180,zs=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function fh(i,e){return(i%e+e)%e}function Ep(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ap(i,e,t){return i!==e?(t-i)/(e-i):0}function Ar(i,e,t){return(1-t)*i+t*e}function Rp(i,e,t,n){return Ar(i,e,1-Math.exp(-t*n))}function Cp(i,e=1){return e-Math.abs(fh(i,e*2)-e)}function Pp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dp(i,e){return i+Math.random()*(e-i)}function Up(i){return i*(.5-Math.random())}function Np(i){i!==void 0&&(gu=i);let e=gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fp(i){return i*Er}function Bp(i){return i*zs}function kp(i){return(i&i-1)===0&&i!==0}function Op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),p=o((e-n)/2),m=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function As(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var is={DEG2RAD:Er,RAD2DEG:zs,generateUUID:Pi,clamp:Vt,euclideanModulo:fh,mapLinear:Ep,inverseLerp:Ap,lerp:Ar,damp:Rp,pingpong:Cp,smoothstep:Pp,smootherstep:Ip,randInt:Lp,randFloat:Dp,randFloatSpread:Up,seededRandom:Np,degToRad:Fp,radToDeg:Bp,isPowerOfTwo:kp,ceilPowerOfTwo:Op,floorPowerOfTwo:zp,setQuaternionFromProperEuler:Hp,normalize:sn,denormalize:As},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],m=n[5],_=n[8],v=s[0],y=s[3],g=s[6],b=s[1],M=s[4],x=s[7],L=s[2],A=s[5],C=s[8];return r[0]=o*v+a*b+l*L,r[3]=o*y+a*M+l*A,r[6]=o*g+a*x+l*C,r[1]=c*v+h*b+f*L,r[4]=c*y+h*M+f*A,r[7]=c*g+h*x+f*C,r[2]=p*v+m*b+_*L,r[5]=p*y+m*M+_*A,r[8]=p*g+m*x+_*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,p=a*l-h*r,m=c*r-o*l,_=t*f+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=p*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tl=new lt;function kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vp(){let i=$o("canvas");return i.style.display="block",i}var yu={};function Sr(i){i in yu||(yu[i]=!0,console.warn(i))}function Gp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Wp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var mt={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?_a:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _u=[.64,.33,.3,.6,.15,.06],xu=[.2126,.7152,.0722],vu=[.3127,.329],bu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[Ks]:{primaries:_u,whitePoint:vu,transfer:_a,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:xu,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:_u,whitePoint:vu,transfer:bt,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:xu,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});var ps,xc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=$o("canvas")),ps.width=e.width,ps.height=e.height;let n=ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xp=0,Jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yp=0,fn=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=Vn,o=ii,a=An,l=oi,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Pi(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Td;fn.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],m=l[5],_=l[9],v=l[2],y=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(_-y)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(_+y)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(m+1)/2,L=(g+1)/2,A=(h+p)/4,C=(f+v)/4,U=(_+y)/4;return M>x&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=C/n):x>L?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=U/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=C/r,s=U/r),this.set(n,s,r,t),this}let b=Math.sqrt((y-_)*(y-_)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(y-_)/b,this.y=(f-v)/b,this.z=(p-h)/b,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Jo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ko=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[o+0],m=r[o+1],_=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=_,e[t+3]=v;return}if(f!==v||l!==p||c!==m||h!==_){let y=1-a,g=l*p+c*m+h*_+f*v,b=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let L=Math.sqrt(M),A=Math.atan2(L,g*b);y=Math.sin(y*A)/L,a=Math.sin(a*A)/L}let x=a*b;if(l=l*y+p*x,c=c*y+m*x,h=h*y+_*x,f=f*y+v*x,y===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],p=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+h*f+l*m-c*p,e[t+1]=l*_+h*p+c*f-a*m,e[t+2]=c*_+h*m+a*p-l*f,e[t+3]=h*_-a*f-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),p=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*m*_,this._y=c*m*f-p*h*_,this._z=c*h*_+p*m*f,this._w=c*h*f-p*m*_;break;case"YXZ":this._x=p*h*f+c*m*_,this._y=c*m*f-p*h*_,this._z=c*h*_-p*m*f,this._w=c*h*f+p*m*_;break;case"ZXY":this._x=p*h*f-c*m*_,this._y=c*m*f+p*h*_,this._z=c*h*_+p*m*f,this._w=c*h*f-p*m*_;break;case"ZYX":this._x=p*h*f-c*m*_,this._y=c*m*f+p*h*_,this._z=c*h*_-p*m*f,this._w=c*h*f+p*m*_;break;case"YZX":this._x=p*h*f+c*m*_,this._y=c*m*f+p*h*_,this._z=c*h*_-p*m*f,this._w=c*h*f-p*m*_;break;case"XZY":this._x=p*h*f-c*m*_,this._y=c*m*f-p*h*_,this._z=c*h*_+p*m*f,this._w=c*h*f+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=n+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new N,Mu=new dt,Ai=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),_o.subVectors(this.max,xr),ms.subVectors(e.a,xr),gs.subVectors(e.b,xr),ys.subVectors(e.c,xr),_i.subVectors(gs,ms),xi.subVectors(ys,gs),ki.subVectors(ms,ys);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-ki.z,ki.y,_i.z,0,-_i.x,xi.z,0,-xi.x,ki.z,0,-ki.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-ki.y,ki.x,0];return!sl(t,ms,gs,ys,_o)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,ms,gs,ys,_o))?!1:(xo.crossVectors(_i,xi),t=[xo.x,xo.y,xo.z],sl(t,ms,gs,ys,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Kn=[new N,new N,new N,new N,new N,new N,new N,new N],Ln=new N,yo=new Ai,ms=new N,gs=new N,ys=new N,_i=new N,xi=new N,ki=new N,xr=new N,_o=new N,xo=new N,Oi=new N;function sl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Zp=new Ai,vr=new N,rl=new N,Ji=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(rl)),this.expandByPoint(vr.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new N,ol=new N,vo=new N,vi=new N,al=new N,bo=new N,ll=new N,Ur=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ol.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vo),a=vi.dot(this.direction),l=-vi.dot(vo),c=vi.lengthSq(),h=Math.abs(1-o*o),f,p,m,_;if(h>0)if(f=o*l-a,p=o*a-l,_=r*h,f>=0)if(p>=-_)if(p<=_){let v=1/h;f*=v,p*=v,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-_?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=_?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ol).addScaledVector(vo,p),m}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){al.subVectors(t,e),bo.subVectors(n,e),ll.crossVectors(al,bo);let o=this.direction.dot(ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,e);let l=a*this.direction.dot(bo.crossVectors(vi,bo));if(l<0)return null;let c=a*this.direction.dot(al.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(ll);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,p,m,_,v,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,p,m,_,v,y)}set(e,t,n,s,r,o,a,l,c,h,f,p,m,_,v,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=p,g[3]=m,g[7]=_,g[11]=v,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*h,m=o*f,_=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+_*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,m=l*f,_=c*h,v=c*f;t[0]=p+v*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-_,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,m=l*f,_=c*h,v=c*f;t[0]=p-v*a,t[4]=-o*f,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,m=o*f,_=a*h,v=a*f;t[0]=l*h,t[4]=_*c-m,t[8]=p*c+v,t[1]=l*f,t[5]=v*c+p,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*c,_=a*l,v=a*c;t[0]=l*h,t[4]=v-p*f,t[8]=_*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*f+_,t[10]=p-v*f}else if(e.order==="XZY"){let p=o*l,m=o*c,_=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+v,t[5]=o*h,t[9]=m*f-_,t[2]=_*f-m,t[6]=a*h,t[10]=v*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($p,e,Jp)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),bi.crossVectors(n,_n),bi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),bi.crossVectors(n,_n)),bi.normalize(),wo.crossVectors(_n,bi),s[0]=bi.x,s[4]=wo.x,s[8]=_n.x,s[1]=bi.y,s[5]=wo.y,s[9]=_n.y,s[2]=bi.z,s[6]=wo.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],m=n[13],_=n[2],v=n[6],y=n[10],g=n[14],b=n[3],M=n[7],x=n[11],L=n[15],A=s[0],C=s[4],U=s[8],T=s[12],w=s[1],P=s[5],O=s[9],V=s[13],q=s[2],te=s[6],X=s[10],ce=s[14],$=s[3],ye=s[7],Me=s[11],Ie=s[15];return r[0]=o*A+a*w+l*q+c*$,r[4]=o*C+a*P+l*te+c*ye,r[8]=o*U+a*O+l*X+c*Me,r[12]=o*T+a*V+l*ce+c*Ie,r[1]=h*A+f*w+p*q+m*$,r[5]=h*C+f*P+p*te+m*ye,r[9]=h*U+f*O+p*X+m*Me,r[13]=h*T+f*V+p*ce+m*Ie,r[2]=_*A+v*w+y*q+g*$,r[6]=_*C+v*P+y*te+g*ye,r[10]=_*U+v*O+y*X+g*Me,r[14]=_*T+v*V+y*ce+g*Ie,r[3]=b*A+M*w+x*q+L*$,r[7]=b*C+M*P+x*te+L*ye,r[11]=b*U+M*O+x*X+L*Me,r[15]=b*T+M*V+x*ce+L*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],m=e[14],_=e[3],v=e[7],y=e[11],g=e[15];return _*(+r*l*f-s*c*f-r*a*p+n*c*p+s*a*m-n*l*m)+v*(+t*l*m-t*c*p+r*o*p-s*o*m+s*c*h-r*l*h)+y*(+t*c*f-t*a*m-r*o*f+n*o*m+r*a*h-n*c*h)+g*(-s*a*h-t*l*f+t*a*p+s*o*f-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],m=e[11],_=e[12],v=e[13],y=e[14],g=e[15],b=f*y*c-v*p*c+v*l*m-a*y*m-f*l*g+a*p*g,M=_*p*c-h*y*c-_*l*m+o*y*m+h*l*g-o*p*g,x=h*v*c-_*f*c+_*a*m-o*v*m-h*a*g+o*f*g,L=_*f*l-h*v*l-_*a*p+o*v*p+h*a*y-o*f*y,A=t*b+n*M+s*x+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=b*C,e[1]=(v*p*r-f*y*r-v*s*m+n*y*m+f*s*g-n*p*g)*C,e[2]=(a*y*r-v*l*r+v*s*c-n*y*c-a*s*g+n*l*g)*C,e[3]=(f*l*r-a*p*r-f*s*c+n*p*c+a*s*m-n*l*m)*C,e[4]=M*C,e[5]=(h*y*r-_*p*r+_*s*m-t*y*m-h*s*g+t*p*g)*C,e[6]=(_*l*r-o*y*r-_*s*c+t*y*c+o*s*g-t*l*g)*C,e[7]=(o*p*r-h*l*r+h*s*c-t*p*c-o*s*m+t*l*m)*C,e[8]=x*C,e[9]=(_*f*r-h*v*r-_*n*m+t*v*m+h*n*g-t*f*g)*C,e[10]=(o*v*r-_*a*r+_*n*c-t*v*c-o*n*g+t*a*g)*C,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*m-t*a*m)*C,e[12]=L*C,e[13]=(h*v*s-_*f*s+_*n*p-t*v*p-h*n*y+t*f*y)*C,e[14]=(_*a*s-o*v*s-_*n*l+t*v*l+o*n*y-t*a*y)*C,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*p+t*a*p)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,p=r*c,m=r*h,_=r*f,v=o*h,y=o*f,g=a*f,b=l*c,M=l*h,x=l*f,L=n.x,A=n.y,C=n.z;return s[0]=(1-(v+g))*L,s[1]=(m+x)*L,s[2]=(_-M)*L,s[3]=0,s[4]=(m-x)*A,s[5]=(1-(p+g))*A,s[6]=(y+b)*A,s[7]=0,s[8]=(_+M)*C,s[9]=(y-b)*C,s[10]=(1-(p+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let c=1/r,h=1/o,f=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,t.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=si){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),m,_;if(a===si)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Zo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si){let l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(o-r),p=(t+e)*c,m=(n+s)*h,_,v;if(a===si)_=(o+r)*f,v=-2*f;else if(a===Zo)_=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new N,Dn=new nt,$p=new N(0,0,0),Jp=new N(1,1,1),bi=new N,wo=new N,_n=new N,Su=new nt,Tu=new dt,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kp=0,Eu=new N,xs=new dt,jn=new nt,Mo=new N,br=new N,Qp=new N,jp=new dt,Au=new N(1,0,0),Ru=new N(0,1,0),Cu=new N(0,0,1),Pu={type:"added"},e0={type:"removed"},vs={type:"childadded",child:null},cl={type:"childremoved",child:null},Qt=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Xn,n=new dt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new lt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Au,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return Eu.copy(e).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Au,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mo.copy(e):Mo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(br,Mo,this.up):jn.lookAt(Mo,br,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(jn),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e0),cl.child=e,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,Qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new N(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new N,ei=new N,hl=new N,ti=new N,bs=new N,ws=new N,Iu=new N,ul=new N,dl=new N,fl=new N,pl=new yt,ml=new yt,gl=new yt,Xi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),ei.subVectors(n,t),hl.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(ei),l=Un.dot(hl),c=ei.dot(ei),h=ei.dot(hl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(c*l-a*h)*p,_=(o*h-a*l)*p;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),ei.subVectors(e,t),Un.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Un.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),ws.subVectors(r,n),ul.subVectors(e,n);let l=bs.dot(ul),c=ws.dot(ul);if(l<=0&&c<=0)return t.copy(n);dl.subVectors(e,s);let h=bs.dot(dl),f=ws.dot(dl);if(h>=0&&f<=h)return t.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(bs,o);fl.subVectors(e,r);let m=bs.dot(fl),_=ws.dot(fl);if(_>=0&&m<=_)return t.copy(r);let v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(ws,a);let y=h*_-m*f;if(y<=0&&f-h>=0&&m-_>=0)return Iu.subVectors(r,s),a=(f-h)/(f-h+(m-_)),t.copy(s).addScaledVector(Iu,a);let g=1/(y+v+p);return o=v*g,a=p*g,t.copy(n).addScaledVector(bs,o).addScaledVector(ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},So={h:0,s:0,l:0};function yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=fh(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yl(o,r,e+1/3),this.g=yl(o,r,e),this.b=yl(o,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return mt.fromWorkingColorSpace(tn.copy(this),e),Math.round(Vt(tn.r*255,0,255))*65536+Math.round(Vt(tn.g*255,0,255))*256+Math.round(Vt(tn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ot){mt.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(So);let n=Ar(wi.h,So.h,t),s=Ar(wi.s,So.s,t),r=Ar(wi.l,So.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Xe;Xe.NAMES=Od;var t0=0,Ki=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Pi(),this.name="",this.blending=Ps,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Nl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ul&&(n.blendSrc=this.blendSrc),this.blendDst!==Nl&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends Ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new N,To=new le,Zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pu,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=As(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=As(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=As(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=As(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=As(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pu&&(e.usage=this.usage),e}};var Qo=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jo=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},n0=0,En=new nt,_l=new Qt,Ms=new N,xn=new Ai,wr=new Ai,Yt=new N,Ut=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kd(e)?jo:Qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(xn.min,wr.min),xn.expandByPoint(Yt),Yt.addVectors(xn.max,wr.max),xn.expandByPoint(Yt)):(xn.expandByPoint(wr.min),xn.expandByPoint(wr.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(e,c),Yt.add(Ms)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new N,l[U]=new N;let c=new N,h=new N,f=new N,p=new le,m=new le,_=new le,v=new N,y=new N;function g(U,T,w){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,w),p.fromBufferAttribute(r,U),m.fromBufferAttribute(r,T),_.fromBufferAttribute(r,w),h.sub(c),f.sub(c),m.sub(p),_.sub(p);let P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(P),y.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(P),a[U].add(v),a[T].add(v),a[w].add(v),l[U].add(y),l[T].add(y),l[w].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,T=b.length;U<T;++U){let w=b[U],P=w.start,O=w.count;for(let V=P,q=P+O;V<q;V+=3)g(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let M=new N,x=new N,L=new N,A=new N;function C(U){L.fromBufferAttribute(s,U),A.copy(L);let T=a[U];M.copy(T),M.sub(L.multiplyScalar(L.dot(T))).normalize(),x.crossVectors(A,T);let P=x.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,P)}for(let U=0,T=b.length;U<T;++U){let w=b[U],P=w.start,O=w.count;for(let V=P,q=P+O;V<q;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let p=0,m=e.count;p<m;p+=3){let _=e.getX(p+0),v=e.getX(p+1),y=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,y),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,y),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),m=0,_=0;for(let v=0,y=l.length;v<y;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let g=0;g<h;g++)p[_++]=c[m++]}return new Zt(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],m=e(p,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,m=f.length;p<m;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new nt,zi=new Ur,Eo=new Ji,Du=new N,Ao=new N,Ro=new N,Co=new N,xl=new N,Po=new N,Uu=new N,Io=new N,St=class extends Qt{constructor(e=new Ut,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(xl.fromBufferAttribute(f,e),o?Po.addScaledVector(xl,h):Po.addScaledVector(xl.sub(t),h))}t.add(Po)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(Eo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Eo,Du)===null||zi.origin.distanceToSquared(Du)>(e.far-e.near)**2))&&(Lu.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=p.length;_<v;_++){let y=p[_],g=o[y.materialIndex],b=Math.max(y.start,m.start),M=Math.min(a.count,Math.min(y.start+y.count,m.start+m.count));for(let x=b,L=M;x<L;x+=3){let A=a.getX(x),C=a.getX(x+1),U=a.getX(x+2);s=Lo(this,g,e,n,c,h,f,A,C,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let y=_,g=v;y<g;y+=3){let b=a.getX(y),M=a.getX(y+1),x=a.getX(y+2);s=Lo(this,o,e,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=p.length;_<v;_++){let y=p[_],g=o[y.materialIndex],b=Math.max(y.start,m.start),M=Math.min(l.count,Math.min(y.start+y.count,m.start+m.count));for(let x=b,L=M;x<L;x+=3){let A=x,C=x+1,U=x+2;s=Lo(this,g,e,n,c,h,f,A,C,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let y=_,g=v;y<g;y+=3){let b=y,M=y+1,x=y+2;s=Lo(this,o,e,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function i0(i,e,t,n,s,r,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ti,a),l===null)return null;Io.copy(a),Io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:i}}function Lo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ao),i.getVertexPosition(l,Ro),i.getVertexPosition(c,Co);let h=i0(i,e,t,n,Ao,Ro,Co,Uu);if(h){let f=new N;Xi.getBarycoord(Uu,Ao,Ro,Co,f),s&&(h.uv=Xi.getInterpolatedAttribute(s,a,l,c,f,new le)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,a,l,c,f,new le)),o&&(h.normal=Xi.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new N,materialIndex:0};Xi.getNormal(Ao,Ro,Co,p.normal),h.face=p,h.barycoord=f}return h}var Qi=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,m=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2));function _(v,y,g,b,M,x,L,A,C,U,T){let w=x/C,P=L/U,O=x/2,V=L/2,q=A/2,te=C+1,X=U+1,ce=0,$=0,ye=new N;for(let Me=0;Me<X;Me++){let Ie=Me*P-V;for(let Ye=0;Ye<te;Ye++){let ot=Ye*w-O;ye[v]=ot*b,ye[y]=Ie*M,ye[g]=q,c.push(ye.x,ye.y,ye.z),ye[v]=0,ye[y]=0,ye[g]=A>0?1:-1,h.push(ye.x,ye.y,ye.z),f.push(Ye/C),f.push(1-Me/U),ce+=1}}for(let Me=0;Me<U;Me++)for(let Ie=0;Ie<C;Ie++){let Ye=p+Ie+te*Me,ot=p+Ie+te*(Me+1),j=p+(Ie+1)+te*(Me+1),de=p+(Ie+1)+te*Me;l.push(Ye,ot,de),l.push(ot,j,de),$+=6}a.addGroup(m,$,T),m+=$,p+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Hs(i[t]);for(let s in n)e[s]=n[s]}return e}function s0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Ii={clone:Hs,merge:rn},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ea=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new N,Nu=new le,Fu=new le,Nt=class extends ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,Fu),t.subVectors(Fu,Nu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=-90,Ts=1,wc=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(Ss,Ts,e,t);s.layers=this.layers,this.add(s);let r=new Nt(Ss,Ts,e,t);r.layers=this.layers,this.add(r);let o=new Nt(Ss,Ts,e,t);o.layers=this.layers,this.add(o);let a=new Nt(Ss,Ts,e,t);a.layers=this.layers,this.add(a);let l=new Nt(Ss,Ts,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Ss,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,p,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ta=class extends fn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mc=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Wn});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=Vn),new wc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},vl=new N,a0=new N,l0=new lt,vn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vl.subVectors(n,t).cross(a0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||l0.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new Ji,Do=new N,Fr=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],_=s[9],v=s[10],y=s[11],g=s[12],b=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,p-c,y-m,x-g).normalize(),n[1].setComponents(l+r,p+c,y+m,x+g).normalize(),n[2].setComponents(l+o,p+h,y+_,x+b).normalize(),n[3].setComponents(l-o,p-h,y-_,x-b).normalize(),n[4].setComponents(l-a,p-f,y-v,x-M).normalize(),t===si)n[5].setComponents(l+a,p+f,y+v,x+M).normalize();else if(t===Zo)n[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function c0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<f.length;m++){let _=f[p],v=f[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,f[p]=v)}f.length=p+1;for(let m=0,_=f.length;m<_;m++){let v=f[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var nn=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,p=t/l,m=[],_=[],v=[],y=[];for(let g=0;g<h;g++){let b=g*p-o;for(let M=0;M<c;M++){let x=M*f-r;_.push(x,-b,0),v.push(0,0,1),y.push(M/a),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let M=b+c*g,x=b+c*(g+1),L=b+1+c*(g+1),A=b+1+c*g;m.push(M,x,A),m.push(x,L,A)}this.setIndex(m),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,U0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",H0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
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
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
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
#endif`,lm=`struct PhysicalMaterial {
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
}`,cm=`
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zm=`float getShadowMask() {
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
}`,$m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:d0,alphamap_pars_fragment:f0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:y0,batching_pars_vertex:_0,batching_vertex:x0,begin_vertex:v0,beginnormal_vertex:b0,bsdfs:w0,iridescence_fragment:M0,bumpmap_pars_fragment:S0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:I0,color_vertex:L0,common:D0,cube_uv_reflection_fragment:U0,defaultnormal_vertex:N0,displacementmap_pars_vertex:F0,displacementmap_vertex:B0,emissivemap_fragment:k0,emissivemap_pars_fragment:O0,colorspace_fragment:z0,colorspace_pars_fragment:H0,envmap_fragment:V0,envmap_common_pars_fragment:G0,envmap_pars_fragment:W0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:nm,envmap_vertex:X0,fog_vertex:Y0,fog_pars_vertex:Z0,fog_fragment:$0,fog_pars_fragment:J0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:Q0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:em,lights_pars_begin:tm,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:rm,lights_phong_pars_fragment:om,lights_physical_fragment:am,lights_physical_pars_fragment:lm,lights_fragment_begin:cm,lights_fragment_maps:hm,lights_fragment_end:um,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:ym,map_particle_fragment:_m,map_particle_pars_fragment:xm,metalnessmap_fragment:vm,metalnessmap_pars_fragment:bm,morphinstance_vertex:wm,morphcolor_vertex:Mm,morphnormal_vertex:Sm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Em,normal_fragment_begin:Am,normal_fragment_maps:Rm,normal_pars_fragment:Cm,normal_pars_vertex:Pm,normal_vertex:Im,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Fm,opaque_fragment:Bm,packing:km,premultiplied_alpha_fragment:Om,project_vertex:zm,dithering_fragment:Hm,dithering_pars_fragment:Vm,roughnessmap_fragment:Gm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Xm,shadowmap_vertex:Ym,shadowmask_pars_fragment:Zm,skinbase_vertex:$m,skinning_pars_vertex:Jm,skinning_vertex:Km,skinnormal_vertex:Qm,specularmap_fragment:jm,specularmap_pars_fragment:eg,tonemapping_fragment:tg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:og,uv_vertex:ag,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:dg,cube_vert:fg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distanceRGBA_vert:yg,distanceRGBA_frag:_g,equirect_vert:xg,equirect_frag:vg,linedashed_vert:bg,linedashed_frag:wg,meshbasic_vert:Mg,meshbasic_frag:Sg,meshlambert_vert:Tg,meshlambert_frag:Eg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Pg,meshphong_vert:Ig,meshphong_frag:Lg,meshphysical_vert:Dg,meshphysical_frag:Ug,meshtoon_vert:Ng,meshtoon_frag:Fg,points_vert:Bg,points_frag:kg,shadow_vert:Og,shadow_frag:zg,sprite_vert:Hg,sprite_frag:Vg},Ee={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Hn={basic:{uniforms:rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:rn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:rn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:rn([Ee.points,Ee.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:rn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:rn([Ee.common,Ee.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:rn([Ee.sprite,Ee.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:rn([Ee.common,Ee.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:rn([Ee.lights,Ee.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Hn.physical={uniforms:rn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Uo={r:0,b:0,g:0},Vi=new Xn,Gg=new nt;function Wg(i,e,t,n,s,r,o){let a=new Xe(0),l=r===!0?0:1,c,h,f=null,p=0,m=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function v(b){let M=!1,x=_(b);x===null?g(a,l):x&&x.isColor&&(g(x,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,M){let x=_(M);x&&(x.isCubeTexture||x.mapping===ya)?(h===void 0&&(h=new St(new Qi(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Hs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(M.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(Vi)),h.material.toneMapped=mt.getTransfer(x.colorSpace)!==bt,(f!==x||p!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,p=x.version,m=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new St(new nn(2,2),new Gt({name:"BackgroundMaterial",uniforms:Hs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=mt.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||p!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,p=x.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function g(b,M){b.getRGB(Uo,zd(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,g(a,l)},render:v,addToRenderList:y}}function qg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(w,P,O,V,q){let te=!1,X=f(V,O,P);r!==X&&(r=X,c(r.object)),te=m(w,V,O,q),te&&_(w,V,O,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,x(w,P,O,V),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,P,O){let V=O.wireframe===!0,q=n[w.id];q===void 0&&(q={},n[w.id]=q);let te=q[P.id];te===void 0&&(te={},q[P.id]=te);let X=te[V];return X===void 0&&(X=p(l()),te[V]=X),X}function p(w){let P=[],O=[],V=[];for(let q=0;q<t;q++)P[q]=0,O[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:V,object:w,attributes:{},index:null}}function m(w,P,O,V){let q=r.attributes,te=P.attributes,X=0,ce=O.getAttributes();for(let $ in ce)if(ce[$].location>=0){let Me=q[$],Ie=te[$];if(Ie===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Ie=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Ie=w.instanceColor)),Me===void 0||Me.attribute!==Ie||Ie&&Me.data!==Ie.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function _(w,P,O,V){let q={},te=P.attributes,X=0,ce=O.getAttributes();for(let $ in ce)if(ce[$].location>=0){let Me=te[$];Me===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Me=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Me=w.instanceColor));let Ie={};Ie.attribute=Me,Me&&Me.data&&(Ie.data=Me.data),q[$]=Ie,X++}r.attributes=q,r.attributesNum=X,r.index=V}function v(){let w=r.newAttributes;for(let P=0,O=w.length;P<O;P++)w[P]=0}function y(w){g(w,0)}function g(w,P){let O=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;O[w]=1,V[w]===0&&(i.enableVertexAttribArray(w),V[w]=1),q[w]!==P&&(i.vertexAttribDivisor(w,P),q[w]=P)}function b(){let w=r.newAttributes,P=r.enabledAttributes;for(let O=0,V=P.length;O<V;O++)P[O]!==w[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function M(w,P,O,V,q,te,X){X===!0?i.vertexAttribIPointer(w,P,O,q,te):i.vertexAttribPointer(w,P,O,V,q,te)}function x(w,P,O,V){v();let q=V.attributes,te=O.getAttributes(),X=P.defaultAttributeValues;for(let ce in te){let $=te[ce];if($.location>=0){let ye=q[ce];if(ye===void 0&&(ce==="instanceMatrix"&&w.instanceMatrix&&(ye=w.instanceMatrix),ce==="instanceColor"&&w.instanceColor&&(ye=w.instanceColor)),ye!==void 0){let Me=ye.normalized,Ie=ye.itemSize,Ye=e.get(ye);if(Ye===void 0)continue;let ot=Ye.buffer,j=Ye.type,de=Ye.bytesPerElement,be=j===i.INT||j===i.UNSIGNED_INT||ye.gpuType===ah;if(ye.isInterleavedBufferAttribute){let me=ye.data,we=me.stride,Fe=ye.offset;if(me.isInstancedInterleavedBuffer){for(let Be=0;Be<$.locationSize;Be++)g($.location+Be,me.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Be=0;Be<$.locationSize;Be++)y($.location+Be);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Be=0;Be<$.locationSize;Be++)M($.location+Be,Ie/$.locationSize,j,Me,we*de,(Fe+Ie/$.locationSize*Be)*de,be)}else{if(ye.isInstancedBufferAttribute){for(let me=0;me<$.locationSize;me++)g($.location+me,ye.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let me=0;me<$.locationSize;me++)y($.location+me);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let me=0;me<$.locationSize;me++)M($.location+me,Ie/$.locationSize,j,Me,Ie*de,Ie/$.locationSize*me*de,be)}}else if(X!==void 0){let Me=X[ce];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv($.location,Me);break;case 3:i.vertexAttrib3fv($.location,Me);break;case 4:i.vertexAttrib4fv($.location,Me);break;default:i.vertexAttrib1fv($.location,Me)}}}}b()}function L(){U();for(let w in n){let P=n[w];for(let O in P){let V=P[O];for(let q in V)h(V[q].object),delete V[q];delete P[O]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let O in P){let V=P[O];for(let q in V)h(V[q].object),delete V[q];delete P[O]}delete n[w.id]}function C(w){for(let P in n){let O=n[P];if(O[w.id]===void 0)continue;let V=O[w.id];for(let q in V)h(V[q].object),delete V[q];delete O[w.id]}}function U(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:y,disableUnusedAttributes:b}}function Xg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_];t.update(m,n,1)}function l(c,h,f,p){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],h[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,f);let _=0;for(let v=0;v<f;v++)_+=h[v]*p[v];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==An&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let U=C===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==oi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Gn&&!U)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:L,maxSamples:A}}function Zg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,m){let _=f.clippingPlanes,v=f.clipIntersection,y=f.clipShadows,g=i.get(f);if(!s||_===null||_.length===0||r&&!y)r?h(null):c();else{let b=r?0:n,M=b*4,x=g.clippingState||null;l.value=x,x=h(_,p,M,m);for(let L=0;L!==M;++L)x[L]=t[L];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,p,m,_){let v=f!==null?f.length:0,y=null;if(v!==0){if(y=l.value,_!==!0||y===null){let g=m+v*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(y===null||y.length<g)&&(y=new Float32Array(g));for(let M=0,x=m;M!==v;++M,x+=4)o.copy(f[M]).applyMatrix4(b,a),o.normal.toArray(y,x),y[x+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,y}}function $g(i){let e=new WeakMap;function t(o,a){return a===Gl?o.mapping=Fs:a===Wl&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gl||a===Wl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Mc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vs=class extends ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rs=4,Bu=[.125,.215,.35,.446,.526,.582],Yi=20,bl=new Vs,ku=new Xe,wl=null,Ml=0,Sl=0,Tl=!1,Wi=(1+Math.sqrt(5))/2,Es=1/Wi,Ou=[new N(-Wi,Es,0),new N(Wi,Es,0),new N(-Es,0,Wi),new N(Es,0,Wi),new N(0,Wi,-Es),new N(0,Wi,Es),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Gs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){wl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wl,Ml,Sl),this._renderer.xr.enabled=Tl,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:ln,format:An,colorSpace:Ks,depthBuffer:!1},s=zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jg(r)),this._blurMaterial=Kg(r,e,t)}return s}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,bl)}_sceneToCubeUV(e,t,n,s){let a=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(ku),h.toneMapping=qn,h.autoClear=!1;let m=new on({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),_=new St(new Qi,m),v=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,v=!0):(m.color.copy(ku),v=!0);for(let g=0;g<6;g++){let b=g%3;b===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):b===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let M=this._cubeSize;No(s,b*M,g>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fs||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;No(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,bl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ou[(s-r-1)%Ou.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new St(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Yi-1),v=r/_,y=isFinite(r)?1+Math.floor(h*v):Yi;y>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Yi}`);let g=[],b=0;for(let C=0;C<Yi;++C){let U=C/v,T=Math.exp(-U*U/2);g.push(T),C===0?b+=T:C<y&&(b+=2*T)}for(let C=0;C<g.length;C++)g[C]=g[C]/b;p.envMap.value=e.texture,p.samples.value=y,p.weights.value=g,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=_,p.mipInt.value=M-n;let x=this._sizeLods[s],L=3*x*(s>M-Rs?s-M+Rs:0),A=4*(this._cubeSize-x);No(t,L,A,3*x,2*x),l.setRenderTarget(t),l.render(f,bl)}};function Jg(i){let e=[],t=[],n=[],s=i,r=i-Rs+1+Bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Rs?l=Bu[o-i+Rs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,_=6,v=3,y=2,g=1,b=new Float32Array(v*_*m),M=new Float32Array(y*_*m),x=new Float32Array(g*_*m);for(let A=0;A<m;A++){let C=A%3*2/3-1,U=A>2?0:-1,T=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];b.set(T,v*_*A),M.set(p,y*_*A);let w=[A,A,A,A,A,A];x.set(w,g*_*A)}let L=new Ut;L.setAttribute("position",new Zt(b,v)),L.setAttribute("uv",new Zt(M,y)),L.setAttribute("faceIndex",new Zt(x,g)),e.push(L),s>Rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zu(i,e,t){let n=new zt(i,e,t);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Kg(i,e,t){let n=new Float32Array(Yi),s=new N(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ph(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Hu(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Vu(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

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
	`}function Qg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Gl||l===Wl,h=l===Fs||l===Bs;if(c||h){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Gs(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Gs(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ey(i,e,t,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let _ in p.attributes)e.remove(p.attributes[_]);for(let _ in p.morphAttributes){let v=p.morphAttributes[_];for(let y=0,g=v.length;y<g;y++)e.remove(v[y])}p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let _ in p)e.update(p[_],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let _ in m){let v=m[_];for(let y=0,g=v.length;y<g;y++)e.update(v[y],i.ARRAY_BUFFER)}}function c(f){let p=[],m=f.index,_=f.attributes.position,v=0;if(m!==null){let b=m.array;v=m.version;for(let M=0,x=b.length;M<x;M+=3){let L=b[M+0],A=b[M+1],C=b[M+2];p.push(L,A,A,C,C,L)}}else if(_!==void 0){let b=_.array;v=_.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let L=M+0,A=M+1,C=M+2;p.push(L,A,A,C,C,L)}}else return;let y=new(kd(p)?jo:Qo)(p,1);y.version=v;let g=r.get(f);g&&e.remove(g),r.set(f,y)}function h(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function ty(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*o),t.update(m,n,1)}function c(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,p*o,_),t.update(m,n,_))}function h(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,_);let y=0;for(let g=0;g<_;g++)y+=m[g];t.update(y,n,1)}function f(p,m,_,v){if(_===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<p.length;g++)c(p[g]/o,m[g],v[g]);else{y.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,v,0,_);let g=0;for(let b=0;b<_;b++)g+=m[b]*v[b];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ny(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function iy(i,e,t){let n=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let T=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;m===!0&&(M=1),_===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,L=1;x>e.maxTextureSize&&(L=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*L*4*f),C=new Ko(A,x,L,f);C.type=Gn,C.needsUpdate=!0;let U=M*4;for(let w=0;w<f;w++){let P=y[w],O=g[w],V=b[w],q=x*L*4*w;for(let te=0;te<P.count;te++){let X=te*U;m===!0&&(s.fromBufferAttribute(P,te),A[q+X+0]=s.x,A[q+X+1]=s.y,A[q+X+2]=s.z,A[q+X+3]=0),_===!0&&(s.fromBufferAttribute(O,te),A[q+X+4]=s.x,A[q+X+5]=s.y,A[q+X+6]=s.z,A[q+X+7]=0),v===!0&&(s.fromBufferAttribute(V,te),A[q+X+8]=s.x,A[q+X+9]=s.y,A[q+X+10]=s.z,A[q+X+11]=V.itemSize===4?s.w:1)}}p={count:f,texture:C,size:new le(x,L)},n.set(a,p),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function sy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var na=class extends fn{constructor(e,t,n,s,r,o,a,l,c,h=Is){if(h!==Is&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Is&&(n=$i),n===void 0&&h===Os&&(n=ks),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vd=new fn,Gu=new na(1,1),Gd=new Ko,Wd=new bc,qd=new ta,Wu=[],qu=[],Xu=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function Qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xa(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),qt(t,n)}}function hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),qt(t,n)}}function uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),qt(t,n)}}function dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gu.compareFunction=Bd,r=Gu):r=Vd,t.setTexture2D(e||r,s)}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wd,s)}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qd,s)}function My(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gd,s)}function Sy(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return yy;case 36295:return _y;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return My}}function Ty(i,e){i.uniform1fv(this.addr,e)}function Ey(i,e){let t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ay(i,e){let t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ry(i,e){let t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Cy(i,e){let t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Py(i,e){let t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Iy(i,e){let t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ly(i,e){i.uniform1iv(this.addr,e)}function Dy(i,e){i.uniform2iv(this.addr,e)}function Uy(i,e){i.uniform3iv(this.addr,e)}function Ny(i,e){i.uniform4iv(this.addr,e)}function Fy(i,e){i.uniform1uiv(this.addr,e)}function By(i,e){i.uniform2uiv(this.addr,e)}function ky(i,e){i.uniform3uiv(this.addr,e)}function Oy(i,e){i.uniform4uiv(this.addr,e)}function zy(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Vd,r[o])}function Hy(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wd,r[o])}function Vy(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qd,r[o])}function Gy(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gd,r[o])}function Wy(i){switch(i){case 5126:return Ty;case 35664:return Ey;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Uy;case 35669:case 35673:return Ny;case 5125:return Fy;case 36294:return By;case 36295:return ky;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}var Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sy(t.type)}},Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wy(t.type)}},Ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},El=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function qy(i,e,t){let n=i.name,s=n.length;for(El.lastIndex=0;;){let r=El.exec(n),o=El.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$u(t,c===void 0?new Sc(a,i,e):new Tc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Ec(a),$u(t,f)),t=f}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Xy=37297,Yy=0;function Zy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ku=new lt;function $y(i){mt._getMatrix(Ku,mt.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case _a:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Zy(i.getShaderSource(e),o)}else return s}function Jy(i,e){let t=$y(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ky(i,e){let t;switch(e){case nh:t="Linear";break;case ih:t="Reinhard";break;case sh:t="Cineon";break;case ns:t="ACESFilmic";break;case rh:t="AgX";break;case oh:t="Neutral";break;case fp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fo=new N;function Qy(){mt.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function e_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Tr(i){return i!==""}function ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ed(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(n_,s_)}var i_=new Map;function s_(i,e){let t=ut[e];if(t===void 0){let n=i_.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ac(t)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(r_,o_)}function o_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function a_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Md?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function l_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Bs:e="ENVMAP_TYPE_CUBE";break;case ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function c_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bs&&(e="ENVMAP_MODE_REFRACTION"),e}function h_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sd:e="ENVMAP_BLENDING_MULTIPLY";break;case up:e="ENVMAP_BLENDING_MIX";break;case dp:e="ENVMAP_BLENDING_ADD";break}return e}function u_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function d_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=a_(t),c=l_(t),h=c_(t),f=h_(t),p=u_(t),m=jy(t),_=e_(r),v=s.createProgram(),y,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Tr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Tr).join(`
`),g.length>0&&(g+=`
`)):(y=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),g=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?ut.tonemapping_pars_fragment:"",t.toneMapping!==qn?Ky("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Jy("linearToOutputTexel",t.outputColorSpace),Qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),o=Ac(o),o=ju(o,t),o=ed(o,t),a=Ac(a),a=ju(a,t),a=ed(a,t),o=td(o),a=td(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=b+y+o,x=b+g+a,L=Ju(s,s.VERTEX_SHADER,M),A=Ju(s,s.FRAGMENT_SHADER,x);s.attachShader(v,L),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(v).trim(),V=s.getShaderInfoLog(L).trim(),q=s.getShaderInfoLog(A).trim(),te=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,A);else{let ce=Qu(s,L,"vertex"),$=Qu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+ce+`
`+$)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||q==="")&&(X=!1);X&&(P.diagnostics={runnable:te,programLog:O,vertexShader:{log:V,prefix:y},fragmentShader:{log:q,prefix:g}})}s.deleteShader(L),s.deleteShader(A),U=new Ds(s,v),T=t_(s,v)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,Xy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}var f_=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cc(e),t.set(e,n)),n}},Cc=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function p_(i,e,t,n,s,r,o){let a=new Nr,l=new Rc,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function y(T,w,P,O,V){let q=O.fog,te=V.geometry,X=T.isMeshStandardMaterial?O.environment:null,ce=(T.isMeshStandardMaterial?t:e).get(T.envMap||X),$=ce&&ce.mapping===ya?ce.image.height:null,ye=_[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let Me=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ie=Me!==void 0?Me.length:0,Ye=0;te.morphAttributes.position!==void 0&&(Ye=1),te.morphAttributes.normal!==void 0&&(Ye=2),te.morphAttributes.color!==void 0&&(Ye=3);let ot,j,de,be;if(ye){let it=Hn[ye];ot=it.vertexShader,j=it.fragmentShader}else ot=T.vertexShader,j=T.fragmentShader,l.update(T),de=l.getVertexShaderID(T),be=l.getFragmentShaderID(T);let me=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Fe=V.isInstancedMesh===!0,Be=V.isBatchedMesh===!0,$e=!!T.map,se=!!T.matcap,ue=!!ce,I=!!T.aoMap,Ue=!!T.lightMap,he=!!T.bumpMap,Re=!!T.normalMap,xe=!!T.displacementMap,Ge=!!T.emissiveMap,Ae=!!T.metalnessMap,R=!!T.roughnessMap,S=T.anisotropy>0,H=T.clearcoat>0,ee=T.dispersion>0,re=T.iridescence>0,ne=T.sheen>0,Ne=T.transmission>0,Se=S&&!!T.anisotropyMap,Le=H&&!!T.clearcoatMap,ht=H&&!!T.clearcoatNormalMap,fe=H&&!!T.clearcoatRoughnessMap,De=re&&!!T.iridescenceMap,He=re&&!!T.iridescenceThicknessMap,Je=ne&&!!T.sheenColorMap,F=ne&&!!T.sheenRoughnessMap,G=!!T.specularMap,K=!!T.specularColorMap,ie=!!T.specularIntensityMap,D=Ne&&!!T.transmissionMap,Q=Ne&&!!T.thicknessMap,z=!!T.gradientMap,J=!!T.alphaMap,pe=T.alphaTest>0,oe=!!T.alphaHash,Te=!!T.extensions,We=qn;T.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(We=i.toneMapping);let Ke={shaderID:ye,shaderType:T.type,shaderName:T.name,vertexShader:ot,fragmentShader:j,defines:T.defines,customVertexShaderID:de,customFragmentShaderID:be,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:Be,batchingColor:Be&&V._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&V.instanceColor!==null,instancingMorph:Fe&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Ks,alphaToCoverage:!!T.alphaToCoverage,map:$e,matcap:se,envMap:ue,envMapMode:ue&&ce.mapping,envMapCubeUVHeight:$,aoMap:I,lightMap:Ue,bumpMap:he,normalMap:Re,displacementMap:p&&xe,emissiveMap:Ge,normalMapObjectSpace:Re&&T.normalMapType===_p,normalMapTangentSpace:Re&&T.normalMapType===Fd,metalnessMap:Ae,roughnessMap:R,anisotropy:S,anisotropyMap:Se,clearcoat:H,clearcoatMap:Le,clearcoatNormalMap:ht,clearcoatRoughnessMap:fe,dispersion:ee,iridescence:re,iridescenceMap:De,iridescenceThicknessMap:He,sheen:ne,sheenColorMap:Je,sheenRoughnessMap:F,specularMap:G,specularColorMap:K,specularIntensityMap:ie,transmission:Ne,transmissionMap:D,thicknessMap:Q,gradientMap:z,opaque:T.transparent===!1&&T.blending===Ps&&T.alphaToCoverage===!1,alphaMap:J,alphaTest:pe,alphaHash:oe,combine:T.combine,mapUv:$e&&v(T.map.channel),aoMapUv:I&&v(T.aoMap.channel),lightMapUv:Ue&&v(T.lightMap.channel),bumpMapUv:he&&v(T.bumpMap.channel),normalMapUv:Re&&v(T.normalMap.channel),displacementMapUv:xe&&v(T.displacementMap.channel),emissiveMapUv:Ge&&v(T.emissiveMap.channel),metalnessMapUv:Ae&&v(T.metalnessMap.channel),roughnessMapUv:R&&v(T.roughnessMap.channel),anisotropyMapUv:Se&&v(T.anisotropyMap.channel),clearcoatMapUv:Le&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:ht&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:He&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:F&&v(T.sheenRoughnessMap.channel),specularMapUv:G&&v(T.specularMap.channel),specularColorMapUv:K&&v(T.specularColorMap.channel),specularIntensityMapUv:ie&&v(T.specularIntensityMap.channel),transmissionMapUv:D&&v(T.transmissionMap.channel),thicknessMapUv:Q&&v(T.thicknessMap.channel),alphaMapUv:J&&v(T.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Re||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!te.attributes.uv&&($e||J),fog:!!q,useFog:T.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:we,skinning:V.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Ye,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:$e&&T.map.isVideoTexture===!0&&mt.getTransfer(T.map.colorSpace)===bt,decodeVideoTextureEmissive:Ge&&T.emissiveMap.isVideoTexture===!0&&mt.getTransfer(T.emissiveMap.colorSpace)===bt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===bn,flipSided:T.side===dn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Te&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&T.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function g(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)w.push(P),w.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(b(w,T),M(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function b(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function M(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let w=_[T.type],P;if(w){let O=Hn[w];P=Ii.clone(O.uniforms)}else P=T.uniforms;return P}function L(T,w){let P;for(let O=0,V=h.length;O<V;O++){let q=h[O];if(q.cacheKey===w){P=q,++P.usedTimes;break}}return P===void 0&&(P=new d_(i,w,T,r),h.push(P)),P}function A(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function C(T){l.remove(T)}function U(){l.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:x,acquireProgram:L,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:U}}function m_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,p,m,_,v,y){let g=i[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:m,groupOrder:_,renderOrder:f.renderOrder,z:v,group:y},i[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=m,g.groupOrder=_,g.renderOrder=f.renderOrder,g.z=v,g.group=y),e++,g}function a(f,p,m,_,v,y){let g=o(f,p,m,_,v,y);m.transmission>0?n.push(g):m.transparent===!0?s.push(g):t.push(g)}function l(f,p,m,_,v,y){let g=o(f,p,m,_,v,y);m.transmission>0?n.unshift(g):m.transparent===!0?s.unshift(g):t.unshift(g)}function c(f,p){t.length>1&&t.sort(f||g_),n.length>1&&n.sort(p||id),s.length>1&&s.sort(p||id)}function h(){for(let f=e,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function y_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new sd,i.set(n,[o])):s>=r.length?(o=new sd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function __(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function x_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var v_=0;function b_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function w_(i){let e=new __,t=x_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new nt,o=new nt;function a(c){let h=0,f=0,p=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,_=0,v=0,y=0,g=0,b=0,M=0,x=0,L=0,A=0,C=0;c.sort(b_);for(let T=0,w=c.length;T<w;T++){let P=c[T],O=P.color,V=P.intensity,q=P.distance,te=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*V,f+=O.g*V,p+=O.b*V;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],V);C++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ce=P.shadow,$=t.get(P);$.shadowIntensity=ce.intensity,$.shadowBias=ce.bias,$.shadowNormalBias=ce.normalBias,$.shadowRadius=ce.radius,$.shadowMapSize=ce.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=X,m++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(O).multiplyScalar(V),X.distance=q,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;let ce=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,ce.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=ce.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=ce.intensity,$.shadowBias=ce.bias,$.shadowNormalBias=ce.normalBias,$.shadowRadius=ce.radius,$.shadowMapSize=ce.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=te,x++}v++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(O).multiplyScalar(V),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=X,y++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ce=P.shadow,$=t.get(P);$.shadowIntensity=ce.intensity,$.shadowBias=ce.bias,$.shadowNormalBias=ce.normalBias,$.shadowRadius=ce.radius,$.shadowMapSize=ce.mapSize,$.shadowCameraNear=ce.camera.near,$.shadowCameraFar=ce.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=te,n.pointShadowMatrix[_]=P.shadow.matrix,M++}n.point[_]=X,_++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(V),X.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[g]=X,g++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let U=n.hash;(U.directionalLength!==m||U.pointLength!==_||U.spotLength!==v||U.rectAreaLength!==y||U.hemiLength!==g||U.numDirectionalShadows!==b||U.numPointShadows!==M||U.numSpotShadows!==x||U.numSpotMaps!==L||U.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,U.directionalLength=m,U.pointLength=_,U.spotLength=v,U.rectAreaLength=y,U.hemiLength=g,U.numDirectionalShadows=b,U.numPointShadows=M,U.numSpotShadows=x,U.numSpotMaps=L,U.numLightProbes=C,n.version=v_++)}function l(c,h){let f=0,p=0,m=0,_=0,v=0,y=h.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){let M=c[g];if(M.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),f++}else if(M.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(y),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),m++}else if(M.isRectAreaLight){let x=n.rectArea[_];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(y),o.identity(),r.copy(M.matrixWorld),r.premultiply(y),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(y),p++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(y),v++}}}return{setup:a,setupView:l,state:n}}function rd(i){let e=new w_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function M_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new rd(i),e.set(s,[a])):r>=o.length?(a=new rd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Pc=class extends Ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
}`;function E_(i,e,t){let n=new Fr,s=new le,r=new le,o=new yt,a=new Pc({depthPacking:yp}),l=new Ic,c={},h=t.maxTextureSize,f={[Ti]:dn,[dn]:Ti,[bn]:bn},p=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:S_,fragmentShader:T_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new Ut;_.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new St(_,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let g=this.type;this.render=function(A,C,U){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||A.length===0)return;let T=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Wn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=g!==ni&&this.type===ni,q=g===ni&&this.type!==ni;for(let te=0,X=A.length;te<X;te++){let ce=A[te],$=ce.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ye=$.getFrameExtents();if(s.multiply(ye),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ye.x),s.x=r.x*ye.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ye.y),s.y=r.y*ye.y,$.mapSize.y=r.y)),$.map===null||V===!0||q===!0){let Ie=this.type!==ni?{minFilter:wn,magFilter:wn}:{};$.map!==null&&$.map.dispose(),$.map=new zt(s.x,s.y,Ie),$.map.texture.name=ce.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let Me=$.getViewportCount();for(let Ie=0;Ie<Me;Ie++){let Ye=$.getViewport(Ie);o.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),O.viewport(o),$.updateMatrices(ce,Ie),n=$.getFrustum(),x(C,U,$.camera,ce,this.type)}$.isPointLightShadow!==!0&&this.type===ni&&b($,U),$.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(T,w,P)};function b(A,C){let U=e.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zt(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,U,p,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,U,m,v,null)}function M(A,C,U,T){let w=null,P=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)w=P;else if(w=U.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let O=w.uuid,V=C.uuid,q=c[O];q===void 0&&(q={},c[O]=q);let te=q[V];te===void 0&&(te=w.clone(),q[V]=te,C.addEventListener("dispose",L)),w=te}if(w.visible=C.visible,w.wireframe=C.wireframe,T===ni?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:f[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=i.properties.get(w);O.light=U}return w}function x(A,C,U,T,w){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===ni)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let V=e.update(A),q=A.material;if(Array.isArray(q)){let te=V.groups;for(let X=0,ce=te.length;X<ce;X++){let $=te[X],ye=q[$.materialIndex];if(ye&&ye.visible){let Me=M(A,ye,T,w);A.onBeforeShadow(i,A,C,U,V,Me,$),i.renderBufferDirect(U,null,V,Me,A,$),A.onAfterShadow(i,A,C,U,V,Me,$)}}}else if(q.visible){let te=M(A,q,T,w);A.onBeforeShadow(i,A,C,U,V,te,null),i.renderBufferDirect(U,null,V,te,A,null),A.onAfterShadow(i,A,C,U,V,te,null)}}let O=A.children;for(let V=0,q=O.length;V<q;V++)x(O[V],C,U,T,w)}function L(A){A.target.removeEventListener("dispose",L);for(let U in c){let T=c[U],w=A.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var A_={[Fl]:Bl,[kl]:Hl,[Ol]:Vl,[Ns]:zl,[Bl]:Fl,[Hl]:kl,[Vl]:Ol,[zl]:Ns};function R_(i,e){function t(){let D=!1,Q=new yt,z=null,J=new yt(0,0,0,0);return{setMask:function(pe){z!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),z=pe)},setLocked:function(pe){D=pe},setClear:function(pe,oe,Te,We,Ke){Ke===!0&&(pe*=We,oe*=We,Te*=We),Q.set(pe,oe,Te,We),J.equals(Q)===!1&&(i.clearColor(pe,oe,Te,We),J.copy(Q))},reset:function(){D=!1,z=null,J.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,z=null,J=null,pe=null;return{setReversed:function(oe){if(Q!==oe){let Te=e.get("EXT_clip_control");Q?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT);let We=pe;pe=null,this.setClear(We)}Q=oe},getReversed:function(){return Q},setTest:function(oe){oe?me(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(oe){z!==oe&&!D&&(i.depthMask(oe),z=oe)},setFunc:function(oe){if(Q&&(oe=A_[oe]),J!==oe){switch(oe){case Fl:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=oe}},setLocked:function(oe){D=oe},setClear:function(oe){pe!==oe&&(Q&&(oe=1-oe),i.clearDepth(oe),pe=oe)},reset:function(){D=!1,z=null,J=null,pe=null,Q=!1}}}function s(){let D=!1,Q=null,z=null,J=null,pe=null,oe=null,Te=null,We=null,Ke=null;return{setTest:function(it){D||(it?me(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(it){Q!==it&&!D&&(i.stencilMask(it),Q=it)},setFunc:function(it,At,Kt){(z!==it||J!==At||pe!==Kt)&&(i.stencilFunc(it,At,Kt),z=it,J=At,pe=Kt)},setOp:function(it,At,Kt){(oe!==it||Te!==At||We!==Kt)&&(i.stencilOp(it,At,Kt),oe=it,Te=At,We=Kt)},setLocked:function(it){D=it},setClear:function(it){Ke!==it&&(i.clearStencil(it),Ke=it)},reset:function(){D=!1,Q=null,z=null,J=null,pe=null,oe=null,Te=null,We=null,Ke=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,m=[],_=null,v=!1,y=null,g=null,b=null,M=null,x=null,L=null,A=null,C=new Xe(0,0,0),U=0,T=!1,w=null,P=null,O=null,V=null,q=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ce=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ce>=1):$.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ce>=2);let ye=null,Me={},Ie=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),ot=new yt().fromArray(Ie),j=new yt().fromArray(Ye);function de(D,Q,z,J){let pe=new Uint8Array(4),oe=i.createTexture();i.bindTexture(D,oe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<z;Te++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(Q+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return oe}let be={};be[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(Ns),he(!1),Re(ou),me(i.CULL_FACE),I(Wn);function me(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function we(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Fe(D,Q){return f[D]!==Q?(i.bindFramebuffer(D,Q),f[D]=Q,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Q),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Be(D,Q){let z=m,J=!1;if(D){z=p.get(Q),z===void 0&&(z=[],p.set(Q,z));let pe=D.textures;if(z.length!==pe.length||z[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Te=pe.length;oe<Te;oe++)z[oe]=i.COLOR_ATTACHMENT0+oe;z.length=pe.length,J=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,J=!0);J&&i.drawBuffers(z)}function $e(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let se={[qi]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};se[Jf]=i.MIN,se[Kf]=i.MAX;let ue={[Qf]:i.ZERO,[jf]:i.ONE,[ep]:i.SRC_COLOR,[Ul]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[Nl]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function I(D,Q,z,J,pe,oe,Te,We,Ke,it){if(D===Wn){v===!0&&(we(i.BLEND),v=!1);return}if(v===!1&&(me(i.BLEND),v=!0),D!==Yf){if(D!==y||it!==T){if((g!==qi||x!==qi)&&(i.blendEquation(i.FUNC_ADD),g=qi,x=qi),it)switch(D){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,M=null,L=null,A=null,C.set(0,0,0),U=0,y=D,T=it}return}pe=pe||Q,oe=oe||z,Te=Te||J,(Q!==g||pe!==x)&&(i.blendEquationSeparate(se[Q],se[pe]),g=Q,x=pe),(z!==b||J!==M||oe!==L||Te!==A)&&(i.blendFuncSeparate(ue[z],ue[J],ue[oe],ue[Te]),b=z,M=J,L=oe,A=Te),(We.equals(C)===!1||Ke!==U)&&(i.blendColor(We.r,We.g,We.b,Ke),C.copy(We),U=Ke),y=D,T=!1}function Ue(D,Q){D.side===bn?we(i.CULL_FACE):me(i.CULL_FACE);let z=D.side===dn;Q&&(z=!z),he(z),D.blending===Ps&&D.transparent===!1?I(Wn):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let J=D.stencilWrite;a.setTest(J),J&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ge(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(D){w!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),w=D)}function Re(D){D!==qf?(me(i.CULL_FACE),D!==P&&(D===ou?i.cullFace(i.BACK):D===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),P=D}function xe(D){D!==O&&(X&&i.lineWidth(D),O=D)}function Ge(D,Q,z){D?(me(i.POLYGON_OFFSET_FILL),(V!==Q||q!==z)&&(i.polygonOffset(Q,z),V=Q,q=z)):we(i.POLYGON_OFFSET_FILL)}function Ae(D){D?me(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function R(D){D===void 0&&(D=i.TEXTURE0+te-1),ye!==D&&(i.activeTexture(D),ye=D)}function S(D,Q,z){z===void 0&&(ye===null?z=i.TEXTURE0+te-1:z=ye);let J=Me[z];J===void 0&&(J={type:void 0,texture:void 0},Me[z]=J),(J.type!==D||J.texture!==Q)&&(ye!==z&&(i.activeTexture(z),ye=z),i.bindTexture(D,Q||be[D]),J.type=D,J.texture=Q)}function H(){let D=Me[ye];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Je(D){ot.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ot.copy(D))}function F(D){j.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),j.copy(D))}function G(D,Q){let z=c.get(Q);z===void 0&&(z=new WeakMap,c.set(Q,z));let J=z.get(D);J===void 0&&(J=i.getUniformBlockIndex(Q,D.name),z.set(D,J))}function K(D,Q){let J=c.get(Q).get(D);l.get(Q)!==J&&(i.uniformBlockBinding(Q,J,D.__bindingPointIndex),l.set(Q,J))}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ye=null,Me={},f={},p=new WeakMap,m=[],_=null,v=!1,y=null,g=null,b=null,M=null,x=null,L=null,A=null,C=new Xe(0,0,0),U=0,T=!1,w=null,P=null,O=null,V=null,q=null,ot.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:we,bindFramebuffer:Fe,drawBuffers:Be,useProgram:$e,setBlending:I,setMaterial:Ue,setFlipSided:he,setCullFace:Re,setLineWidth:xe,setPolygonOffset:Ge,setScissorTest:Ae,activeTexture:R,bindTexture:S,unbindTexture:H,compressedTexImage2D:ee,compressedTexImage3D:re,texImage2D:De,texImage3D:He,updateUBOMapping:G,uniformBlockBinding:K,texStorage2D:ht,texStorage3D:fe,texSubImage2D:ne,texSubImage3D:Ne,compressedTexSubImage2D:Se,compressedTexSubImage3D:Le,scissor:Je,viewport:F,reset:ie}}function od(i,e,t,n){let s=C_(n);switch(t){case Cd:return i*e;case Id:return i*e;case Ld:return i*e*2;case Dd:return i*e/s.components*s.byteLength;case hh:return i*e/s.components*s.byteLength;case Ud:return i*e*2/s.components*s.byteLength;case uh:return i*e*2/s.components*s.byteLength;case Pd:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case dh:return i*e*4/s.components*s.byteLength;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case $l:return Math.max(i,16)*Math.max(e,8)/4;case Xl:case Zl:return Math.max(i,8)*Math.max(e,8)/2;case Jl:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case fc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nd:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C_(i){switch(i){case oi:case Ed:return{byteLength:1,components:1};case Dr:case Ad:case ln:return{byteLength:2,components:1};case lh:case ch:return{byteLength:2,components:4};case $i:case ah:case Gn:return{byteLength:4,components:1};case Rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function P_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return m?new OffscreenCanvas(R,S):$o("canvas")}function v(R,S,H){let ee=1,re=Ae(R);if((re.width>H||re.height>H)&&(ee=H/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ne=Math.floor(ee*re.width),Ne=Math.floor(ee*re.height);f===void 0&&(f=_(ne,Ne));let Se=S?_(ne,Ne):f;return Se.width=ne,Se.height=Ne,Se.getContext("2d").drawImage(R,0,0,ne,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ne+"x"+Ne+")."),Se}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function y(R){return R.generateMipmaps}function g(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,S,H,ee,re=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ne=S;if(S===i.RED&&(H===i.FLOAT&&(ne=i.R32F),H===i.HALF_FLOAT&&(ne=i.R16F),H===i.UNSIGNED_BYTE&&(ne=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.R8UI),H===i.UNSIGNED_SHORT&&(ne=i.R16UI),H===i.UNSIGNED_INT&&(ne=i.R32UI),H===i.BYTE&&(ne=i.R8I),H===i.SHORT&&(ne=i.R16I),H===i.INT&&(ne=i.R32I)),S===i.RG&&(H===i.FLOAT&&(ne=i.RG32F),H===i.HALF_FLOAT&&(ne=i.RG16F),H===i.UNSIGNED_BYTE&&(ne=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RG8UI),H===i.UNSIGNED_SHORT&&(ne=i.RG16UI),H===i.UNSIGNED_INT&&(ne=i.RG32UI),H===i.BYTE&&(ne=i.RG8I),H===i.SHORT&&(ne=i.RG16I),H===i.INT&&(ne=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),H===i.UNSIGNED_INT&&(ne=i.RGB32UI),H===i.BYTE&&(ne=i.RGB8I),H===i.SHORT&&(ne=i.RGB16I),H===i.INT&&(ne=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),H===i.UNSIGNED_INT&&(ne=i.RGBA32UI),H===i.BYTE&&(ne=i.RGBA8I),H===i.SHORT&&(ne=i.RGBA16I),H===i.INT&&(ne=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),S===i.RGBA){let Ne=re?_a:mt.getTransfer(ee);H===i.FLOAT&&(ne=i.RGBA32F),H===i.HALF_FLOAT&&(ne=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ne=Ne===bt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(R,S){let H;return R?S===null||S===$i||S===ks?H=i.DEPTH24_STENCIL8:S===Gn?H=i.DEPTH32F_STENCIL8:S===Dr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$i||S===ks?H=i.DEPTH_COMPONENT24:S===Gn?H=i.DEPTH_COMPONENT32F:S===Dr&&(H=i.DEPTH_COMPONENT16),H}function L(R,S){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==wn&&R.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){let S=R.target;S.removeEventListener("dispose",A),U(S),S.isVideoTexture&&h.delete(S)}function C(R){let S=R.target;S.removeEventListener("dispose",C),w(S)}function U(R){let S=n.get(R);if(S.__webglInit===void 0)return;let H=R.source,ee=p.get(H);if(ee){let re=ee[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&T(R),Object.keys(ee).length===0&&p.delete(H)}n.remove(R)}function T(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let H=R.source,ee=p.get(H);delete ee[S.__cacheKey],o.memory.textures--}function w(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let re=0;re<S.__webglFramebuffer[ee].length;re++)i.deleteFramebuffer(S.__webglFramebuffer[ee][re]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=R.textures;for(let ee=0,re=H.length;ee<re;ee++){let ne=n.get(H[ee]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(H[ee])}n.remove(R)}let P=0;function O(){P=0}function V(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function q(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function te(R,S){let H=n.get(R);if(R.isVideoTexture&&xe(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){let ee=R.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,R,S);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function X(R,S){let H=n.get(R);if(R.version>0&&H.__version!==R.version){j(H,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function ce(R,S){let H=n.get(R);if(R.version>0&&H.__version!==R.version){j(H,R,S);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function $(R,S){let H=n.get(R);if(R.version>0&&H.__version!==R.version){de(H,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let ye={[Lr]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[ql]:i.MIRRORED_REPEAT},Me={[wn]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Ie={[xp]:i.NEVER,[Tp]:i.ALWAYS,[vp]:i.LESS,[Bd]:i.LEQUAL,[bp]:i.EQUAL,[Sp]:i.GEQUAL,[wp]:i.GREATER,[Mp]:i.NOTEQUAL};function Ye(R,S){if(S.type===Gn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Vn||S.magFilter===ja||S.magFilter===go||S.magFilter===ii||S.minFilter===Vn||S.minFilter===ja||S.minFilter===go||S.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ye[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ye[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ye[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Me[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Me[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ie[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===wn||S.minFilter!==go&&S.minFilter!==ii||S.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ot(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));let ee=S.source,re=p.get(ee);re===void 0&&(re={},p.set(ee,re));let ne=q(S);if(ne!==R.__cacheKey){re[ne]===void 0&&(re[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),re[ne].usedTimes++;let Ne=re[R.__cacheKey];Ne!==void 0&&(re[R.__cacheKey].usedTimes--,Ne.usedTimes===0&&T(S)),R.__cacheKey=ne,R.__webglTexture=re[ne].texture}return H}function j(R,S,H){let ee=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=i.TEXTURE_3D);let re=ot(R,S),ne=S.source;t.bindTexture(ee,R.__webglTexture,i.TEXTURE0+H);let Ne=n.get(ne);if(ne.version!==Ne.__version||re===!0){t.activeTexture(i.TEXTURE0+H);let Se=mt.getPrimaries(mt.workingColorSpace),Le=S.colorSpace===Si?null:mt.getPrimaries(S.colorSpace),ht=S.colorSpace===Si||Se===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let fe=v(S.image,!1,s.maxTextureSize);fe=Ge(S,fe);let De=r.convert(S.format,S.colorSpace),He=r.convert(S.type),Je=M(S.internalFormat,De,He,S.colorSpace,S.isVideoTexture);Ye(ee,S);let F,G=S.mipmaps,K=S.isVideoTexture!==!0,ie=Ne.__version===void 0||re===!0,D=ne.dataReady,Q=L(S,fe);if(S.isDepthTexture)Je=x(S.format===Os,S.type),ie&&(K?t.texStorage2D(i.TEXTURE_2D,1,Je,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Je,fe.width,fe.height,0,De,He,null));else if(S.isDataTexture)if(G.length>0){K&&ie&&t.texStorage2D(i.TEXTURE_2D,Q,Je,G[0].width,G[0].height);for(let z=0,J=G.length;z<J;z++)F=G[z],K?D&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,F.width,F.height,De,He,F.data):t.texImage2D(i.TEXTURE_2D,z,Je,F.width,F.height,0,De,He,F.data);S.generateMipmaps=!1}else K?(ie&&t.texStorage2D(i.TEXTURE_2D,Q,Je,fe.width,fe.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,De,He,fe.data)):t.texImage2D(i.TEXTURE_2D,0,Je,fe.width,fe.height,0,De,He,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){K&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Q,Je,G[0].width,G[0].height,fe.depth);for(let z=0,J=G.length;z<J;z++)if(F=G[z],S.format!==An)if(De!==null)if(K){if(D)if(S.layerUpdates.size>0){let pe=od(F.width,F.height,S.format,S.type);for(let oe of S.layerUpdates){let Te=F.data.subarray(oe*pe/F.data.BYTES_PER_ELEMENT,(oe+1)*pe/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,oe,F.width,F.height,1,De,Te)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,F.width,F.height,fe.depth,De,F.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,Je,F.width,F.height,fe.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,F.width,F.height,fe.depth,De,He,F.data):t.texImage3D(i.TEXTURE_2D_ARRAY,z,Je,F.width,F.height,fe.depth,0,De,He,F.data)}else{K&&ie&&t.texStorage2D(i.TEXTURE_2D,Q,Je,G[0].width,G[0].height);for(let z=0,J=G.length;z<J;z++)F=G[z],S.format!==An?De!==null?K?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,F.width,F.height,De,F.data):t.compressedTexImage2D(i.TEXTURE_2D,z,Je,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?D&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,F.width,F.height,De,He,F.data):t.texImage2D(i.TEXTURE_2D,z,Je,F.width,F.height,0,De,He,F.data)}else if(S.isDataArrayTexture)if(K){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Q,Je,fe.width,fe.height,fe.depth),D)if(S.layerUpdates.size>0){let z=od(fe.width,fe.height,S.format,S.type);for(let J of S.layerUpdates){let pe=fe.data.subarray(J*z/fe.data.BYTES_PER_ELEMENT,(J+1)*z/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,fe.width,fe.height,1,De,He,pe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,De,He,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,fe.width,fe.height,fe.depth,0,De,He,fe.data);else if(S.isData3DTexture)K?(ie&&t.texStorage3D(i.TEXTURE_3D,Q,Je,fe.width,fe.height,fe.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,De,He,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Je,fe.width,fe.height,fe.depth,0,De,He,fe.data);else if(S.isFramebufferTexture){if(ie)if(K)t.texStorage2D(i.TEXTURE_2D,Q,Je,fe.width,fe.height);else{let z=fe.width,J=fe.height;for(let pe=0;pe<Q;pe++)t.texImage2D(i.TEXTURE_2D,pe,Je,z,J,0,De,He,null),z>>=1,J>>=1}}else if(G.length>0){if(K&&ie){let z=Ae(G[0]);t.texStorage2D(i.TEXTURE_2D,Q,Je,z.width,z.height)}for(let z=0,J=G.length;z<J;z++)F=G[z],K?D&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,De,He,F):t.texImage2D(i.TEXTURE_2D,z,Je,De,He,F);S.generateMipmaps=!1}else if(K){if(ie){let z=Ae(fe);t.texStorage2D(i.TEXTURE_2D,Q,Je,z.width,z.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,He,fe)}else t.texImage2D(i.TEXTURE_2D,0,Je,De,He,fe);y(S)&&g(ee),Ne.__version=ne.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function de(R,S,H){if(S.image.length!==6)return;let ee=ot(R,S),re=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let ne=n.get(re);if(re.version!==ne.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);let Ne=mt.getPrimaries(mt.workingColorSpace),Se=S.colorSpace===Si?null:mt.getPrimaries(S.colorSpace),Le=S.colorSpace===Si||Ne===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ht=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,De=[];for(let J=0;J<6;J++)!ht&&!fe?De[J]=v(S.image[J],!0,s.maxCubemapSize):De[J]=fe?S.image[J].image:S.image[J],De[J]=Ge(S,De[J]);let He=De[0],Je=r.convert(S.format,S.colorSpace),F=r.convert(S.type),G=M(S.internalFormat,Je,F,S.colorSpace),K=S.isVideoTexture!==!0,ie=ne.__version===void 0||ee===!0,D=re.dataReady,Q=L(S,He);Ye(i.TEXTURE_CUBE_MAP,S);let z;if(ht){K&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Q,G,He.width,He.height);for(let J=0;J<6;J++){z=De[J].mipmaps;for(let pe=0;pe<z.length;pe++){let oe=z[pe];S.format!==An?Je!==null?K?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,oe.width,oe.height,Je,oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,G,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,oe.width,oe.height,Je,F,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,G,oe.width,oe.height,0,Je,F,oe.data)}}}else{if(z=S.mipmaps,K&&ie){z.length>0&&Q++;let J=Ae(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Q,G,J.width,J.height)}for(let J=0;J<6;J++)if(fe){K?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,De[J].width,De[J].height,Je,F,De[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,G,De[J].width,De[J].height,0,Je,F,De[J].data);for(let pe=0;pe<z.length;pe++){let Te=z[pe].image[J].image;K?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Te.width,Te.height,Je,F,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,G,Te.width,Te.height,0,Je,F,Te.data)}}else{K?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Je,F,De[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,G,Je,F,De[J]);for(let pe=0;pe<z.length;pe++){let oe=z[pe];K?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Je,F,oe.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,G,Je,F,oe.image[J])}}}y(S)&&g(i.TEXTURE_CUBE_MAP),ne.__version=re.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function be(R,S,H,ee,re,ne){let Ne=r.convert(H.format,H.colorSpace),Se=r.convert(H.type),Le=M(H.internalFormat,Ne,Se,H.colorSpace),ht=n.get(S),fe=n.get(H);if(fe.__renderTarget=S,!ht.__hasExternalTextures){let De=Math.max(1,S.width>>ne),He=Math.max(1,S.height>>ne);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ne,Le,De,He,S.depth,0,Ne,Se,null):t.texImage2D(re,ne,Le,De,He,0,Ne,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Re(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,re,fe.__webglTexture,0,he(S)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,re,fe.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(R,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ee=S.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,ne=x(S.stencilBuffer,re),Ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=he(S);Re(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ne,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ne,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,R)}else{let ee=S.textures;for(let re=0;re<ee.length;re++){let ne=ee[re],Ne=r.convert(ne.format,ne.colorSpace),Se=r.convert(ne.type),Le=M(ne.internalFormat,Ne,Se,ne.colorSpace),ht=he(S);H&&Re(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Le,S.width,S.height):Re(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Le,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Le,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),te(S.depthTexture,0);let re=ee.__webglTexture,ne=he(S);if(S.depthTexture.format===Is)Re(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(S.depthTexture.format===Os)Re(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Fe(R){let S=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ee=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){let re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=ee}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");we(S.__webglFramebuffer,R)}else if(H){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=i.createRenderbuffer(),me(S.__webglDepthbuffer[ee],R,!1);else{let re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),me(S.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(R,S,H){let ee=n.get(R);S!==void 0&&be(ee.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Fe(R)}function $e(R){let S=R.texture,H=n.get(R),ee=n.get(S);R.addEventListener("dispose",C);let re=R.textures,ne=R.isWebGLCubeRenderTarget===!0,Ne=re.length>1;if(Ne||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=S.version,o.memory.textures++),ne){H.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[Se]=[];for(let Le=0;Le<S.mipmaps.length;Le++)H.__webglFramebuffer[Se][Le]=i.createFramebuffer()}else H.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Se=0;Se<S.mipmaps.length;Se++)H.__webglFramebuffer[Se]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let Se=0,Le=re.length;Se<Le;Se++){let ht=n.get(re[Se]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Re(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Se=0;Se<re.length;Se++){let Le=re[Se];H.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Se]);let ht=r.convert(Le.format,Le.colorSpace),fe=r.convert(Le.type),De=M(Le.internalFormat,ht,fe,Le.colorSpace,R.isXRRenderTarget===!0),He=he(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,De,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,H.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),me(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,S);for(let Se=0;Se<6;Se++)if(S.mipmaps&&S.mipmaps.length>0)for(let Le=0;Le<S.mipmaps.length;Le++)be(H.__webglFramebuffer[Se][Le],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le);else be(H.__webglFramebuffer[Se],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);y(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let Se=0,Le=re.length;Se<Le;Se++){let ht=re[Se],fe=n.get(ht);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),Ye(i.TEXTURE_2D,ht),be(H.__webglFramebuffer,R,ht,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),y(ht)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ee.__webglTexture),Ye(Se,S),S.mipmaps&&S.mipmaps.length>0)for(let Le=0;Le<S.mipmaps.length;Le++)be(H.__webglFramebuffer[Le],R,S,i.COLOR_ATTACHMENT0,Se,Le);else be(H.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Se,0);y(S)&&g(Se),t.unbindTexture()}R.depthBuffer&&Fe(R)}function se(R){let S=R.textures;for(let H=0,ee=S.length;H<ee;H++){let re=S[H];if(y(re)){let ne=b(R),Ne=n.get(re).__webglTexture;t.bindTexture(ne,Ne),g(ne),t.unbindTexture()}}}let ue=[],I=[];function Ue(R){if(R.samples>0){if(Re(R)===!1){let S=R.textures,H=R.width,ee=R.height,re=i.COLOR_BUFFER_BIT,ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(R),Se=S.length>1;if(Se)for(let Le=0;Le<S.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Le=0;Le<S.length;Le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ht=n.get(S[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,H,ee,0,0,H,ee,re,i.NEAREST),l===!0&&(ue.length=0,I.length=0,ue.push(i.COLOR_ATTACHMENT0+Le),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ue.push(ne),I.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Le=0;Le<S.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ht=n.get(S[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ht,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function he(R){return Math.min(s.maxSamples,R.samples)}function Re(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xe(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ge(R,S){let H=R.colorSpace,ee=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Ks&&H!==Si&&(mt.getTransfer(H)===bt?(ee!==An||re!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=te,this.setTexture2DArray=X,this.setTexture3D=ce,this.setTextureCube=$,this.rebindTextures=Be,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re}function I_(i,e){function t(n,s=Si){let r,o=mt.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ed)return i.BYTE;if(n===Ad)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===ah)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===Cd)return i.ALPHA;if(n===Pd)return i.RGB;if(n===An)return i.RGBA;if(n===Id)return i.LUMINANCE;if(n===Ld)return i.LUMINANCE_ALPHA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===Dd)return i.RED;if(n===hh)return i.RED_INTEGER;if(n===Ud)return i.RG;if(n===uh)return i.RG_INTEGER;if(n===dh)return i.RGBA_INTEGER;if(n===Vo||n===Go||n===Wo||n===qo)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===Yl||n===Zl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Kl||n===Ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===Kl)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jl||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===fc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nd||n===mc||n===gc||n===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lc=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},st=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},L_={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let y=t.getJointPose(v,n),g=this._getHandJoint(c,v);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new fn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:D_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,m=null,_=null,v=new Dc,y=t.getContextAttributes(),g=null,b=null,M=[],x=[],L=new le,A=null,C=new Nt;C.viewport=new yt;let U=new Nt;U.viewport=new yt;let T=[C,U],w=new Lc,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let de=M[j];return de===void 0&&(de=new Rr,M[j]=de),de.getTargetRaySpace()},this.getControllerGrip=function(j){let de=M[j];return de===void 0&&(de=new Rr,M[j]=de),de.getGripSpace()},this.getHand=function(j){let de=M[j];return de===void 0&&(de=new Rr,M[j]=de),de.getHandSpace()};function V(j){let de=x.indexOf(j.inputSource);if(de===-1)return;let be=M[de];be!==void 0&&(be.update(j.inputSource,j.frame,c||o),be.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",te);for(let j=0;j<M.length;j++){let de=x[j];de!==null&&(x[j]=null,M[j].disconnect(de))}P=null,O=null,v.reset(),e.setRenderTarget(g),m=null,p=null,f=null,s=null,b=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",q),s.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new zt(m.framebufferWidth,m.framebufferHeight,{format:An,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let de=null,be=null,me=null;y.depth&&(me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?Os:Is,be=y.stencil?ks:$i);let we={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(we),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new zt(p.textureWidth,p.textureHeight,{format:An,type:oi,depthTexture:new na(p.textureWidth,p.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function te(j){for(let de=0;de<j.removed.length;de++){let be=j.removed[de],me=x.indexOf(be);me>=0&&(x[me]=null,M[me].disconnect(be))}for(let de=0;de<j.added.length;de++){let be=j.added[de],me=x.indexOf(be);if(me===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=x.length){x.push(be),me=Fe;break}else if(x[Fe]===null){x[Fe]=be,me=Fe;break}if(me===-1)break}let we=M[me];we&&we.connect(be)}}let X=new N,ce=new N;function $(j,de,be){X.setFromMatrixPosition(de.matrixWorld),ce.setFromMatrixPosition(be.matrixWorld);let me=X.distanceTo(ce),we=de.projectionMatrix.elements,Fe=be.projectionMatrix.elements,Be=we[14]/(we[10]-1),$e=we[14]/(we[10]+1),se=(we[9]+1)/we[5],ue=(we[9]-1)/we[5],I=(we[8]-1)/we[0],Ue=(Fe[8]+1)/Fe[0],he=Be*I,Re=Be*Ue,xe=me/(-I+Ue),Ge=xe*-I;if(de.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ge),j.translateZ(xe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),we[10]===-1)j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let Ae=Be+xe,R=$e+xe,S=he-Ge,H=Re+(me-Ge),ee=se*$e/R*Ae,re=ue*$e/R*Ae;j.projectionMatrix.makePerspective(S,H,ee,re,Ae,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ye(j,de){de===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(de.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let de=j.near,be=j.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(be=v.depthFar)),w.near=U.near=C.near=de,w.far=U.far=C.far=be,(P!==w.near||O!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,O=w.far),C.layers.mask=j.layers.mask|2,U.layers.mask=j.layers.mask|4,w.layers.mask=C.layers.mask|U.layers.mask;let me=j.parent,we=w.cameras;ye(w,me);for(let Fe=0;Fe<we.length;Fe++)ye(we[Fe],me);we.length===2?$(w,C,U):w.projectionMatrix.copy(C.projectionMatrix),Me(j,w,me)};function Me(j,de,be){be===null?j.matrix.copy(de.matrixWorld):(j.matrix.copy(be.matrixWorld),j.matrix.invert(),j.matrix.multiply(de.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=zs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Ie=null;function Ye(j,de){if(h=de.getViewerPose(c||o),_=de,h!==null){let be=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let me=!1;be.length!==w.cameras.length&&(w.cameras.length=0,me=!0);for(let Fe=0;Fe<be.length;Fe++){let Be=be[Fe],$e=null;if(m!==null)$e=m.getViewport(Be);else{let ue=f.getViewSubImage(p,Be);$e=ue.viewport,Fe===0&&(e.setRenderTargetTextures(b,ue.colorTexture,p.ignoreDepthValues?void 0:ue.depthStencilTexture),e.setRenderTarget(b))}let se=T[Fe];se===void 0&&(se=new Nt,se.layers.enable(Fe),se.viewport=new yt,T[Fe]=se),se.matrix.fromArray(Be.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Be.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set($e.x,$e.y,$e.width,$e.height),Fe===0&&(w.matrix.copy(se.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),me===!0&&w.cameras.push(se)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let Fe=f.getDepthInformation(be[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(e,Fe,s.renderState)}}for(let be=0;be<M.length;be++){let me=x[be],we=M[be];me!==null&&we!==void 0&&we.update(me,de,c||o)}Ie&&Ie(j,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),_=null}let ot=new Hd;ot.setAnimationLoop(Ye),this.setAnimationLoop=function(j){Ie=j},this.dispose=function(){}}},Gi=new Xn,N_=new nt;function F_(i,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,zd(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function s(y,g,b,M,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(y,g):g.isMeshToonMaterial?(r(y,g),f(y,g)):g.isMeshPhongMaterial?(r(y,g),h(y,g)):g.isMeshStandardMaterial?(r(y,g),p(y,g),g.isMeshPhysicalMaterial&&m(y,g,x)):g.isMeshMatcapMaterial?(r(y,g),_(y,g)):g.isMeshDepthMaterial?r(y,g):g.isMeshDistanceMaterial?(r(y,g),v(y,g)):g.isMeshNormalMaterial?r(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&a(y,g)):g.isPointsMaterial?l(y,g,b,M):g.isSpriteMaterial?c(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===dn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===dn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let b=e.get(g),M=b.envMap,x=b.envMapRotation;M&&(y.envMap.value=M,Gi.copy(x),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),y.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(Gi)),y.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function a(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function l(y,g,b,M){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*b,y.scale.value=M*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function h(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function f(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function p(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function m(y,g,b){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=b.texture,y.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function _(y,g){g.matcap&&(y.matcap.value=g.matcap)}function v(y,g){let b=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(b.matrixWorld),y.nearDistance.value=b.shadow.camera.near,y.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(_(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",y));let L=M.program;n.updateUBOMapping(b,L);let A=e.render.frame;r[b.id]!==A&&(p(b),r[b.id]=A)}function h(b){let M=f();b.__bindingPointIndex=M;let x=i.createBuffer(),L=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let M=s[b.id],x=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,C=x.length;A<C;A++){let U=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,w=U.length;T<w;T++){let P=U[T];if(m(P,A,T,L)===!0){let O=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],q=0;for(let te=0;te<V.length;te++){let X=V[te],ce=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+q,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,q),q+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,M,x,L){let A=b.value,C=M+"_"+x;if(L[C]===void 0)return typeof A=="number"||typeof A=="boolean"?L[C]=A:L[C]=A.clone(),!0;{let U=L[C];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return L[C]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function _(b){let M=b.uniforms,x=0,L=16;for(let C=0,U=M.length;C<U;C++){let T=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,P=T.length;w<P;w++){let O=T[w],V=Array.isArray(O.value)?O.value:[O.value];for(let q=0,te=V.length;q<te;q++){let X=V[q],ce=v(X),$=x%L,ye=$%ce.boundary,Me=$+ye;x+=ye,Me!==0&&L-Me<ce.storage&&(x+=L-Me),O.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=ce.storage}}}let A=x%L;return A>0&&(x+=L-A),b.__size=x,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function y(b){let M=b.target;M.removeEventListener("dispose",y);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Ws=class{constructor(e={}){let{canvas:t=Vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=new Uint32Array(4),v=new Int32Array(4),y=null,g=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=qn,this.toneMappingExposure=1;let x=this,L=!1,A=0,C=0,U=null,T=-1,w=null,P=new yt,O=new yt,V=null,q=new Xe(0),te=0,X=t.width,ce=t.height,$=1,ye=null,Me=null,Ie=new yt(0,0,X,ce),Ye=new yt(0,0,X,ce),ot=!1,j=new Fr,de=!1,be=!1,me=new nt,we=new nt,Fe=new N,Be=new yt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ue(){return U===null?$:1}let I=n;function Ue(E,B){return t.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",oe,!1),I===null){let B="webgl2";if(I=Ue(B,E),I===null)throw Ue(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let he,Re,xe,Ge,Ae,R,S,H,ee,re,ne,Ne,Se,Le,ht,fe,De,He,Je,F,G,K,ie,D;function Q(){he=new jg(I),he.init(),K=new I_(I,he),Re=new Yg(I,he,e,K),xe=new R_(I,he),Re.reverseDepthBuffer&&p&&xe.buffers.depth.setReversed(!0),Ge=new ny(I),Ae=new m_,R=new P_(I,he,xe,Ae,Re,K,Ge),S=new $g(x),H=new Qg(x),ee=new c0(I),ie=new qg(I,ee),re=new ey(I,ee,Ge,ie),ne=new sy(I,re,ee,Ge),Je=new iy(I,Re,R),fe=new Zg(Ae),Ne=new p_(x,S,H,he,Re,ie,fe),Se=new F_(x,Ae),Le=new y_,ht=new M_(he),He=new Wg(x,S,H,xe,ne,m,l),De=new E_(x,ne,Re),D=new B_(I,Ge,Re,xe),F=new Xg(I,he,Ge),G=new ty(I,he,Ge),Ge.programs=Ne.programs,x.capabilities=Re,x.extensions=he,x.properties=Ae,x.renderLists=Le,x.shadowMap=De,x.state=xe,x.info=Ge}Q();let z=new Uc(x,I);this.xr=z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=he.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=he.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(X,ce,!1))},this.getSize=function(E){return E.set(X,ce)},this.setSize=function(E,B,Y=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,ce=B,t.width=Math.floor(E*$),t.height=Math.floor(B*$),Y===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(X*$,ce*$).floor()},this.setDrawingBufferSize=function(E,B,Y){X=E,ce=B,$=Y,t.width=Math.floor(E*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Ie)},this.setViewport=function(E,B,Y,Z){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,B,Y,Z),xe.viewport(P.copy(Ie).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(Ye)},this.setScissor=function(E,B,Y,Z){E.isVector4?Ye.set(E.x,E.y,E.z,E.w):Ye.set(E,B,Y,Z),xe.scissor(O.copy(Ye).multiplyScalar($).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){xe.setScissorTest(ot=E)},this.setOpaqueSort=function(E){ye=E},this.setTransparentSort=function(E){Me=E},this.getClearColor=function(E){return E.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(E=!0,B=!0,Y=!0){let Z=0;if(E){let k=!1;if(U!==null){let _e=U.texture.format;k=_e===dh||_e===uh||_e===hh}if(k){let _e=U.texture.type,Ce=_e===oi||_e===$i||_e===Dr||_e===ks||_e===lh||_e===ch,ke=He.getClearColor(),Oe=He.getClearAlpha(),tt=ke.r,at=ke.g,ze=ke.b;Ce?(_[0]=tt,_[1]=at,_[2]=ze,_[3]=Oe,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=tt,v[1]=at,v[2]=ze,v[3]=Oe,I.clearBufferiv(I.COLOR,0,v))}else Z|=I.COLOR_BUFFER_BIT}B&&(Z|=I.DEPTH_BUFFER_BIT),Y&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Le.dispose(),ht.dispose(),Ae.dispose(),S.dispose(),H.dispose(),ne.dispose(),ie.dispose(),D.dispose(),Ne.dispose(),z.dispose(),z.removeEventListener("sessionstart",gr),z.removeEventListener("sessionend",jh),Bi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let E=Ge.autoReset,B=De.enabled,Y=De.autoUpdate,Z=De.needsUpdate,k=De.type;Q(),Ge.autoReset=E,De.enabled=B,De.autoUpdate=Y,De.needsUpdate=Z,De.type=k}function oe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Te(E){let B=E.target;B.removeEventListener("dispose",Te),We(B)}function We(E){Ke(E),Ae.remove(E)}function Ke(E){let B=Ae.get(E).programs;B!==void 0&&(B.forEach(function(Y){Ne.releaseProgram(Y)}),E.isShaderMaterial&&Ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Y,Z,k,_e){B===null&&(B=$e);let Ce=k.isMesh&&k.matrixWorld.determinant()<0,ke=Vf(E,B,Y,Z,k);xe.setMaterial(Z,Ce);let Oe=Y.index,tt=1;if(Z.wireframe===!0){if(Oe=re.getWireframeAttribute(Y),Oe===void 0)return;tt=2}let at=Y.drawRange,ze=Y.attributes.position,gt=at.start*tt,Tt=(at.start+at.count)*tt;_e!==null&&(gt=Math.max(gt,_e.start*tt),Tt=Math.min(Tt,(_e.start+_e.count)*tt)),Oe!==null?(gt=Math.max(gt,0),Tt=Math.min(Tt,Oe.count)):ze!=null&&(gt=Math.max(gt,0),Tt=Math.min(Tt,ze.count));let Rt=Tt-gt;if(Rt<0||Rt===1/0)return;ie.setup(k,Z,ke,Y,Oe);let un,xt=F;if(Oe!==null&&(un=ee.get(Oe),xt=G,xt.setIndex(un)),k.isMesh)Z.wireframe===!0?(xe.setLineWidth(Z.wireframeLinewidth*ue()),xt.setMode(I.LINES)):xt.setMode(I.TRIANGLES);else if(k.isLine){let qe=Z.linewidth;qe===void 0&&(qe=1),xe.setLineWidth(qe*ue()),k.isLineSegments?xt.setMode(I.LINES):k.isLineLoop?xt.setMode(I.LINE_LOOP):xt.setMode(I.LINE_STRIP)}else k.isPoints?xt.setMode(I.POINTS):k.isSprite&&xt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)xt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))xt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let qe=k._multiDrawStarts,Jn=k._multiDrawCounts,vt=k._multiDrawCount,In=Oe?ee.get(Oe).bytesPerElement:1,ds=Ae.get(Z).currentProgram.getUniforms();for(let yn=0;yn<vt;yn++)ds.setValue(I,"_gl_DrawID",yn),xt.render(qe[yn]/In,Jn[yn])}else if(k.isInstancedMesh)xt.renderInstances(gt,Rt,k.count);else if(Y.isInstancedBufferGeometry){let qe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Jn=Math.min(Y.instanceCount,qe);xt.renderInstances(gt,Rt,Jn)}else xt.render(gt,Rt)};function it(E,B,Y){E.transparent===!0&&E.side===bn&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,mo(E,B,Y),E.side=Ti,E.needsUpdate=!0,mo(E,B,Y),E.side=bn):mo(E,B,Y)}this.compile=function(E,B,Y=null){Y===null&&(Y=E),g=ht.get(Y),g.init(B),M.push(g),Y.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),E!==Y&&E.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights();let Z=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let _e=k.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){let ke=_e[Ce];it(ke,Y,k),Z.add(ke)}else it(_e,Y,k),Z.add(_e)}),M.pop(),g=null,Z},this.compileAsync=function(E,B,Y=null){let Z=this.compile(E,B,Y);return new Promise(k=>{function _e(){if(Z.forEach(function(Ce){Ae.get(Ce).currentProgram.isReady()&&Z.delete(Ce)}),Z.size===0){k(E);return}setTimeout(_e,10)}he.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let At=null;function Kt(E){At&&At(E)}function gr(){Bi.stop()}function jh(){Bi.start()}let Bi=new Hd;Bi.setAnimationLoop(Kt),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(E){At=E,z.setAnimationLoop(E),E===null?Bi.stop():Bi.start()},z.addEventListener("sessionstart",gr),z.addEventListener("sessionend",jh),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(B),B=z.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,U),g=ht.get(E,M.length),g.init(B),M.push(g),we.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(we),be=this.localClippingEnabled,de=fe.init(this.clippingPlanes,be),y=Le.get(E,b.length),y.init(),b.push(y),z.enabled===!0&&z.isPresenting===!0){let _e=x.xr.getDepthSensingMesh();_e!==null&&Qa(_e,B,-1/0,x.sortObjects)}Qa(E,B,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(ye,Me),se=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,se&&He.addToRenderList(y,E),this.info.render.frame++,de===!0&&fe.beginShadows();let Y=g.state.shadowsArray;De.render(Y,E,B),de===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=y.opaque,k=y.transmissive;if(g.setupLights(),B.isArrayCamera){let _e=B.cameras;if(k.length>0)for(let Ce=0,ke=_e.length;Ce<ke;Ce++){let Oe=_e[Ce];tu(Z,k,E,Oe)}se&&He.render(E);for(let Ce=0,ke=_e.length;Ce<ke;Ce++){let Oe=_e[Ce];eu(y,E,Oe,Oe.viewport)}}else k.length>0&&tu(Z,k,E,B),se&&He.render(E),eu(y,E,B);U!==null&&(R.updateMultisampleRenderTarget(U),R.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(x,E,B),ie.resetDefaultState(),T=-1,w=null,M.pop(),M.length>0?(g=M[M.length-1],de===!0&&fe.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,b.pop(),b.length>0?y=b[b.length-1]:y=null};function Qa(E,B,Y,Z){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){Z&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(we);let Ce=ne.update(E),ke=E.material;ke.visible&&y.push(E,Ce,ke,Y,Be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){let Ce=ne.update(E),ke=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Be.copy(Ce.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(we)),Array.isArray(ke)){let Oe=Ce.groups;for(let tt=0,at=Oe.length;tt<at;tt++){let ze=Oe[tt],gt=ke[ze.materialIndex];gt&&gt.visible&&y.push(E,Ce,gt,Y,Be.z,ze)}}else ke.visible&&y.push(E,Ce,ke,Y,Be.z,null)}}let _e=E.children;for(let Ce=0,ke=_e.length;Ce<ke;Ce++)Qa(_e[Ce],B,Y,Z)}function eu(E,B,Y,Z){let k=E.opaque,_e=E.transmissive,Ce=E.transparent;g.setupLightsView(Y),de===!0&&fe.setGlobalState(x.clippingPlanes,Y),Z&&xe.viewport(P.copy(Z)),k.length>0&&po(k,B,Y),_e.length>0&&po(_e,B,Y),Ce.length>0&&po(Ce,B,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function tu(E,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Z.id]===void 0&&(g.state.transmissionRenderTarget[Z.id]=new zt(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?ln:oi,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let _e=g.state.transmissionRenderTarget[Z.id],Ce=Z.viewport||P;_e.setSize(Ce.z,Ce.w);let ke=x.getRenderTarget();x.setRenderTarget(_e),x.getClearColor(q),te=x.getClearAlpha(),te<1&&x.setClearColor(16777215,.5),x.clear(),se&&He.render(Y);let Oe=x.toneMapping;x.toneMapping=qn;let tt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),g.setupLightsView(Z),de===!0&&fe.setGlobalState(x.clippingPlanes,Z),po(E,Y,Z),R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e),he.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let ze=0,gt=B.length;ze<gt;ze++){let Tt=B[ze],Rt=Tt.object,un=Tt.geometry,xt=Tt.material,qe=Tt.group;if(xt.side===bn&&Rt.layers.test(Z.layers)){let Jn=xt.side;xt.side=dn,xt.needsUpdate=!0,nu(Rt,Y,Z,un,xt,qe),xt.side=Jn,xt.needsUpdate=!0,at=!0}}at===!0&&(R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e))}x.setRenderTarget(ke),x.setClearColor(q,te),tt!==void 0&&(Z.viewport=tt),x.toneMapping=Oe}function po(E,B,Y){let Z=B.isScene===!0?B.overrideMaterial:null;for(let k=0,_e=E.length;k<_e;k++){let Ce=E[k],ke=Ce.object,Oe=Ce.geometry,tt=Z===null?Ce.material:Z,at=Ce.group;ke.layers.test(Y.layers)&&nu(ke,B,Y,Oe,tt,at)}}function nu(E,B,Y,Z,k,_e){E.onBeforeRender(x,B,Y,Z,k,_e),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(x,B,Y,Z,E,_e),k.transparent===!0&&k.side===bn&&k.forceSinglePass===!1?(k.side=dn,k.needsUpdate=!0,x.renderBufferDirect(Y,B,Z,k,E,_e),k.side=Ti,k.needsUpdate=!0,x.renderBufferDirect(Y,B,Z,k,E,_e),k.side=bn):x.renderBufferDirect(Y,B,Z,k,E,_e),E.onAfterRender(x,B,Y,Z,k,_e)}function mo(E,B,Y){B.isScene!==!0&&(B=$e);let Z=Ae.get(E),k=g.state.lights,_e=g.state.shadowsArray,Ce=k.state.version,ke=Ne.getParameters(E,k.state,_e,B,Y),Oe=Ne.getProgramCacheKey(ke),tt=Z.programs;Z.environment=E.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,tt===void 0&&(E.addEventListener("dispose",Te),tt=new Map,Z.programs=tt);let at=tt.get(Oe);if(at!==void 0){if(Z.currentProgram===at&&Z.lightsStateVersion===Ce)return su(E,ke),at}else ke.uniforms=Ne.getUniforms(E),E.onBeforeCompile(ke,x),at=Ne.acquireProgram(ke,Oe),tt.set(Oe,at),Z.uniforms=ke.uniforms;let ze=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=fe.uniform),su(E,ke),Z.needsLights=Wf(E),Z.lightsStateVersion=Ce,Z.needsLights&&(ze.ambientLightColor.value=k.state.ambient,ze.lightProbe.value=k.state.probe,ze.directionalLights.value=k.state.directional,ze.directionalLightShadows.value=k.state.directionalShadow,ze.spotLights.value=k.state.spot,ze.spotLightShadows.value=k.state.spotShadow,ze.rectAreaLights.value=k.state.rectArea,ze.ltc_1.value=k.state.rectAreaLTC1,ze.ltc_2.value=k.state.rectAreaLTC2,ze.pointLights.value=k.state.point,ze.pointLightShadows.value=k.state.pointShadow,ze.hemisphereLights.value=k.state.hemi,ze.directionalShadowMap.value=k.state.directionalShadowMap,ze.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ze.spotShadowMap.value=k.state.spotShadowMap,ze.spotLightMatrix.value=k.state.spotLightMatrix,ze.spotLightMap.value=k.state.spotLightMap,ze.pointShadowMap.value=k.state.pointShadowMap,ze.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=at,Z.uniformsList=null,at}function iu(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ds.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function su(E,B){let Y=Ae.get(E);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Vf(E,B,Y,Z,k){B.isScene!==!0&&(B=$e),R.resetTextureUnits();let _e=B.fog,Ce=Z.isMeshStandardMaterial?B.environment:null,ke=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ks,Oe=(Z.isMeshStandardMaterial?H:S).get(Z.envMap||Ce),tt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ze=!!Y.morphAttributes.position,gt=!!Y.morphAttributes.normal,Tt=!!Y.morphAttributes.color,Rt=qn;Z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Rt=x.toneMapping);let un=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xt=un!==void 0?un.length:0,qe=Ae.get(Z),Jn=g.state.lights;if(de===!0&&(be===!0||E!==w)){let Tn=E===w&&Z.id===T;fe.setState(Z,E,Tn)}let vt=!1;Z.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Jn.state.version||qe.outputColorSpace!==ke||k.isBatchedMesh&&qe.batching===!1||!k.isBatchedMesh&&qe.batching===!0||k.isBatchedMesh&&qe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&qe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&qe.instancing===!1||!k.isInstancedMesh&&qe.instancing===!0||k.isSkinnedMesh&&qe.skinning===!1||!k.isSkinnedMesh&&qe.skinning===!0||k.isInstancedMesh&&qe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&qe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&qe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&qe.instancingMorph===!1&&k.morphTexture!==null||qe.envMap!==Oe||Z.fog===!0&&qe.fog!==_e||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==fe.numPlanes||qe.numIntersection!==fe.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==at||qe.morphTargets!==ze||qe.morphNormals!==gt||qe.morphColors!==Tt||qe.toneMapping!==Rt||qe.morphTargetsCount!==xt)&&(vt=!0):(vt=!0,qe.__version=Z.version);let In=qe.currentProgram;vt===!0&&(In=mo(Z,B,k));let ds=!1,yn=!1,yr=!1,Ct=In.getUniforms(),zn=qe.uniforms;if(xe.useProgram(In.program)&&(ds=!0,yn=!0,yr=!0),Z.id!==T&&(T=Z.id,yn=!0),ds||w!==E){xe.buffers.depth.getReversed()?(me.copy(E.projectionMatrix),Wp(me),qp(me),Ct.setValue(I,"projectionMatrix",me)):Ct.setValue(I,"projectionMatrix",E.projectionMatrix),Ct.setValue(I,"viewMatrix",E.matrixWorldInverse);let gi=Ct.map.cameraPosition;gi!==void 0&&gi.setValue(I,Fe.setFromMatrixPosition(E.matrixWorld)),Re.logarithmicDepthBuffer&&Ct.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ct.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,yn=!0,yr=!0)}if(k.isSkinnedMesh){Ct.setOptional(I,k,"bindMatrix"),Ct.setOptional(I,k,"bindMatrixInverse");let Tn=k.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ct.setValue(I,"boneTexture",Tn.boneTexture,R))}k.isBatchedMesh&&(Ct.setOptional(I,k,"batchingTexture"),Ct.setValue(I,"batchingTexture",k._matricesTexture,R),Ct.setOptional(I,k,"batchingIdTexture"),Ct.setValue(I,"batchingIdTexture",k._indirectTexture,R),Ct.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Ct.setValue(I,"batchingColorTexture",k._colorsTexture,R));let _r=Y.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&Je.update(k,Y,In),(yn||qe.receiveShadow!==k.receiveShadow)&&(qe.receiveShadow=k.receiveShadow,Ct.setValue(I,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(zn.envMap.value=Oe,zn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(zn.envMapIntensity.value=B.environmentIntensity),yn&&(Ct.setValue(I,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&Gf(zn,yr),_e&&Z.fog===!0&&Se.refreshFogUniforms(zn,_e),Se.refreshMaterialUniforms(zn,Z,$,ce,g.state.transmissionRenderTarget[E.id]),Ds.upload(I,iu(qe),zn,R)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ds.upload(I,iu(qe),zn,R),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ct.setValue(I,"center",k.center),Ct.setValue(I,"modelViewMatrix",k.modelViewMatrix),Ct.setValue(I,"normalMatrix",k.normalMatrix),Ct.setValue(I,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Tn=Z.uniformsGroups;for(let gi=0,yi=Tn.length;gi<yi;gi++){let ru=Tn[gi];D.update(ru,In),D.bind(ru,In)}}return In}function Gf(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Wf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,B,Y){Ae.get(E.texture).__webglTexture=B,Ae.get(E.depthTexture).__webglTexture=Y;let Z=Ae.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){let Y=Ae.get(E);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Y=0){U=E,A=B,C=Y;let Z=!0,k=null,_e=!1,Ce=!1;if(E){let Oe=Ae.get(E);if(Oe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Oe.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Oe.__hasExternalTextures)R.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ze=E.depthTexture;if(Oe.__boundDepthTexture!==ze){if(ze!==null&&Ae.has(ze)&&(E.width!==ze.image.width||E.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let tt=E.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ce=!0);let at=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(at[B])?k=at[B][Y]:k=at[B],_e=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?k=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray(at)?k=at[Y]:k=at,P.copy(E.viewport),O.copy(E.scissor),V=E.scissorTest}else P.copy(Ie).multiplyScalar($).floor(),O.copy(Ye).multiplyScalar($).floor(),V=ot;if(xe.bindFramebuffer(I.FRAMEBUFFER,k)&&Z&&xe.drawBuffers(E,k),xe.viewport(P),xe.scissor(O),xe.setScissorTest(V),_e){let Oe=Ae.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Oe.__webglTexture,Y)}else if(Ce){let Oe=Ae.get(E.texture),tt=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,Y||0,tt)}T=-1},this.readRenderTargetPixels=function(E,B,Y,Z,k,_e,Ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(ke=ke[Ce]),ke){xe.bindFramebuffer(I.FRAMEBUFFER,ke);try{let Oe=E.texture,tt=Oe.format,at=Oe.type;if(!Re.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Z&&Y>=0&&Y<=E.height-k&&I.readPixels(B,Y,Z,k,K.convert(tt),K.convert(at),_e)}finally{let Oe=U!==null?Ae.get(U).__webglFramebuffer:null;xe.bindFramebuffer(I.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,B,Y,Z,k,_e,Ce){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(ke=ke[Ce]),ke){let Oe=E.texture,tt=Oe.format,at=Oe.type;if(!Re.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-Z&&Y>=0&&Y<=E.height-k){xe.bindFramebuffer(I.FRAMEBUFFER,ke);let ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ze),I.bufferData(I.PIXEL_PACK_BUFFER,_e.byteLength,I.STREAM_READ),I.readPixels(B,Y,Z,k,K.convert(tt),K.convert(at),0);let gt=U!==null?Ae.get(U).__webglFramebuffer:null;xe.bindFramebuffer(I.FRAMEBUFFER,gt);let Tt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Gp(I,Tt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_e),I.deleteBuffer(ze),I.deleteSync(Tt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,Y=0){E.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);let Z=Math.pow(2,-Y),k=Math.floor(E.image.width*Z),_e=Math.floor(E.image.height*Z),Ce=B!==null?B.x:0,ke=B!==null?B.y:0;R.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Ce,ke,k,_e),xe.unbindTexture()},this.copyTextureToTexture=function(E,B,Y=null,Z=null,k=0){E.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1],B=arguments[2],k=arguments[3]||0,Y=null);let _e,Ce,ke,Oe,tt,at,ze,gt,Tt,Rt=E.isCompressedTexture?E.mipmaps[k]:E.image;Y!==null?(_e=Y.max.x-Y.min.x,Ce=Y.max.y-Y.min.y,ke=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,tt=Y.min.y,at=Y.isBox3?Y.min.z:0):(_e=Rt.width,Ce=Rt.height,ke=Rt.depth||1,Oe=0,tt=0,at=0),Z!==null?(ze=Z.x,gt=Z.y,Tt=Z.z):(ze=0,gt=0,Tt=0);let un=K.convert(B.format),xt=K.convert(B.type),qe;B.isData3DTexture?(R.setTexture3D(B,0),qe=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),qe=I.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),qe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let Jn=I.getParameter(I.UNPACK_ROW_LENGTH),vt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),In=I.getParameter(I.UNPACK_SKIP_PIXELS),ds=I.getParameter(I.UNPACK_SKIP_ROWS),yn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Rt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Rt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oe),I.pixelStorei(I.UNPACK_SKIP_ROWS,tt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,at);let yr=E.isDataArrayTexture||E.isData3DTexture,Ct=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let zn=Ae.get(E),_r=Ae.get(B),Tn=Ae.get(zn.__renderTarget),gi=Ae.get(_r.__renderTarget);xe.bindFramebuffer(I.READ_FRAMEBUFFER,Tn.__webglFramebuffer),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let yi=0;yi<ke;yi++)yr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,k,at+yi),E.isDepthTexture?(Ct&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(B).__webglTexture,k,Tt+yi),I.blitFramebuffer(Oe,tt,_e,Ce,ze,gt,_e,Ce,I.DEPTH_BUFFER_BIT,I.NEAREST)):Ct?I.copyTexSubImage3D(qe,k,ze,gt,Tt+yi,Oe,tt,_e,Ce):I.copyTexSubImage2D(qe,k,ze,gt,Tt+yi,Oe,tt,_e,Ce);xe.bindFramebuffer(I.READ_FRAMEBUFFER,null),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ct?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(qe,k,ze,gt,Tt,_e,Ce,ke,un,xt,Rt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(qe,k,ze,gt,Tt,_e,Ce,ke,un,Rt.data):I.texSubImage3D(qe,k,ze,gt,Tt,_e,Ce,ke,un,xt,Rt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,ze,gt,_e,Ce,un,xt,Rt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,ze,gt,Rt.width,Rt.height,un,Rt.data):I.texSubImage2D(I.TEXTURE_2D,k,ze,gt,_e,Ce,un,xt,Rt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,In),I.pixelStorei(I.UNPACK_SKIP_ROWS,ds),I.pixelStorei(I.UNPACK_SKIP_IMAGES,yn),k===0&&B.generateMipmaps&&I.generateMipmap(qe),xe.unbindTexture()},this.copyTextureToTexture3D=function(E,B,Y=null,Z=null,k=0){return E.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,E=arguments[2],B=arguments[3],k=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,Y,Z,k)},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){A=0,C=0,U=null,xe.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var qs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ri=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ad=new N,ld=new yt,cd=new yt,k_=new N,hd=new nt,Bo=new N,Al=new Ji,ud=new nt,Rl=new Ur,Br=class extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cu,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bo),this.boundingBox.expandByPoint(Bo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bo),this.boundingSphere.expandByPoint(Bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(s),e.ray.intersectsSphere(Al)!==!1&&(ud.copy(s).invert(),Rl.copy(e.ray).applyMatrix4(ud),!(this.boundingBox!==null&&Rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ld.fromBufferAttribute(s.attributes.skinIndex,e),cd.fromBufferAttribute(s.attributes.skinWeight,e),ad.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=cd.getComponent(r);if(o!==0){let a=ld.getComponent(r);hd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(k_.copy(ad).applyMatrix4(hd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Xs=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nc=class extends fn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=wn,h=wn,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dd=new nt,O_=new nt,kr=class i{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:O_;dd.multiplyMatrices(a,t[r]),dd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nc(t,e,e,An,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xs),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}};var Ys=class extends fn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,m=(o-h)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new le:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,s=[],r=[],o=[],a=new N,l=new nt;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Vt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Vt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Or=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*f+this.aX,c=p*f+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fc=class extends Or{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,m*=h,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ko=new N,Cl=new mh,Pl=new mh,Il=new mh,Zs=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),c=ko);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(p),m),y=Math.pow(p.distanceToSquared(h),m);v<1e-4&&(v=1),_<1e-4&&(_=v),y<1e-4&&(y=v),Cl.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,_,v,y),Pl.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,_,v,y),Il.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,_,v,y)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Pl.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Il.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Cl.calc(l),Pl.calc(l),Il.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function z_(i,e){let t=1-i;return t*t*e}function H_(i,e){return 2*(1-i)*i*e}function V_(i,e){return i*i*e}function Cr(i,e,t,n){return z_(i,e)+H_(i,t)+V_(i,n)}function G_(i,e){let t=1-i;return t*t*t*e}function W_(i,e){let t=1-i;return 3*t*t*i*e}function q_(i,e){return 3*(1-i)*i*i*e}function X_(i,e){return i*i*i*e}function Pr(i,e,t,n,s){return G_(i,e)+W_(i,t)+q_(i,n)+X_(i,s)}var ia=class extends Rn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bc=class extends Rn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y),Pr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends Rn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Rn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends Rn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Rn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y),Cr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(fd(a,l.x,c.x,h.x,f.x),fd(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},la=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Zs,CubicBezierCurve:ia,CubicBezierCurve3:Bc,EllipseCurve:Or,LineCurve:sa,LineCurve3:kc,QuadraticBezierCurve:ra,QuadraticBezierCurve3:oa,SplineCurve:aa}),Oc=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new la[s.type]().fromJSON(s))}return this}},zr=class extends Oc{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sa(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ra(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ia(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Or(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ai=class i extends Ut{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Vt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new N,p=new le,m=new N,_=new N,v=new N,y=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:y=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,m.x=g*1,m.y=-y,m.z=g*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:y=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,m.x=g*1,m.y=-y,m.z=g*0,_.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(_)}for(let b=0;b<=t;b++){let M=n+b*h*s,x=Math.sin(M),L=Math.cos(M);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*x,f.y=e[A].y,f.z=e[A].x*L,o.push(f.x,f.y,f.z),p.x=b/t,p.y=A/(e.length-1),a.push(p.x,p.y);let C=l[3*A+0]*x,U=l[3*A+1],T=l[3*A+0]*L;c.push(C,U,T)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let x=M+b*e.length,L=x,A=x+e.length,C=x+e.length+1,U=x+1;r.push(L,A,U),r.push(C,U,A)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Pt=class i extends ai{constructor(e=1,t=1,n=4,s=8){let r=new zr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ca=class i extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let m=n+f/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pe=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],m=[],_=0,v=[],y=n/2,g=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(p,3)),this.setAttribute("uv",new pt(m,2));function b(){let x=new N,L=new N,A=0,C=(t-e)/n;for(let U=0;U<=r;U++){let T=[],w=U/r,P=w*(t-e)+e;for(let O=0;O<=s;O++){let V=O/s,q=V*l+a,te=Math.sin(q),X=Math.cos(q);L.x=P*te,L.y=-w*n+y,L.z=P*X,f.push(L.x,L.y,L.z),x.set(te,C,X).normalize(),p.push(x.x,x.y,x.z),m.push(V,1-w),T.push(_++)}v.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){let w=v[T][U],P=v[T+1][U],O=v[T+1][U+1],V=v[T][U+1];(e>0||T!==0)&&(h.push(w,P,V),A+=3),(t>0||T!==r-1)&&(h.push(P,O,V),A+=3)}c.addGroup(g,A,0),g+=A}function M(x){let L=_,A=new le,C=new N,U=0,T=x===!0?e:t,w=x===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,y*w,0),p.push(0,w,0),m.push(.5,.5),_++;let P=_;for(let O=0;O<=s;O++){let q=O/s*l+a,te=Math.cos(q),X=Math.sin(q);C.x=T*X,C.y=y*w,C.z=T*te,f.push(C.x,C.y,C.z),p.push(0,w,0),A.x=te*.5+.5,A.y=X*.5*w+.5,m.push(A.x,A.y),_++}for(let O=0;O<s;O++){let V=L+O,q=P+O;x===!0?h.push(q,q+1,V):h.push(q+1,q,V),U+=3}c.addGroup(g,U,x===!0?1:2),g+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hr=class extends zr{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zr().fromJSON(s))}return this}},Y_={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,p,m;if(n&&(r=Q_(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let _=t;_<s;_+=t)f=i[_],p=i[_+1],f<a&&(a=f),p<l&&(l=p),f>c&&(c=f),p>h&&(h=p);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Vr(r,o,t,a,l,m,0),o}};function Xd(i,e,t,n,s){let r,o;if(s===cx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=pd(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=pd(r,i[r],i[r+1],o);return o&&va(o,o.next)&&(Wr(o),o=o.next),o}function ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(va(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ix(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?$_(i,n,s,r):Z_(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Wr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=J_(ji(i),e,t),Vr(i,e,t,n,s,r,2)):o===2&&K_(i,e,t,n,s,r):Vr(ji(i),e,t,n,s,r,1);break}}}function Z_(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=p&&_.y>=f&&_.y<=m&&Cs(s,a,r,l,o,c,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function $_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Lt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,p=o.y,m=a<l?a<c?a:c:l<c?l:c,_=h<f?h<p?h:p:f<p?f:p,v=a>l?a>c?a:c:l>c?l:c,y=h>f?h>p?h:p:f>p?f:p,g=zc(m,_,e,t,n),b=zc(v,y,e,t,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=g&&x&&x.z<=b;){if(M.x>=m&&M.x<=v&&M.y>=_&&M.y<=y&&M!==s&&M!==o&&Cs(a,h,l,f,c,p,M.x,M.y)&&Lt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=m&&x.x<=v&&x.y>=_&&x.y<=y&&x!==s&&x!==o&&Cs(a,h,l,f,c,p,x.x,x.y)&&Lt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=v&&M.y>=_&&M.y<=y&&M!==s&&M!==o&&Cs(a,h,l,f,c,p,M.x,M.y)&&Lt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=b;){if(x.x>=m&&x.x<=v&&x.y>=_&&x.y<=y&&x!==s&&x!==o&&Cs(a,h,l,f,c,p,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function J_(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!va(s,r)&&Yd(s,n,n.next,r)&&Gr(s,r)&&Gr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Wr(n),Wr(n.next),n=i=r),n=n.next}while(n!==i);return ji(n)}function K_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ox(o,a)){let l=Zd(o,a);o=ji(o,o.next),l=ji(l,l.next),Vr(o,e,t,n,s,r,0),Vr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Q_(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Xd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(rx(c));for(s.sort(j_),r=0;r<s.length;r++)t=ex(s[r],t);return t}function j_(i,e){return i.x-e.x}function ex(i,e){let t=tx(i,e);if(!t)return e;let n=Zd(t,i);return ji(n,n.next),ji(t,t.next)}function tx(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let p=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Cs(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Gr(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&nx(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function nx(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function ix(i,e,t,n){let s=i;do s.z===0&&(s.z=zc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sx(s)}function sx(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function zc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Cs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ox(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ax(i,e)&&(Gr(i,e)&&Gr(e,i)&&lx(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||va(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function va(i,e){return i.x===e.x&&i.y===e.y}function Yd(i,e,t,n){let s=zo(Lt(i,e,t)),r=zo(Lt(i,e,n)),o=zo(Lt(t,n,i)),a=zo(Lt(t,n,e));return!!(s!==r&&o!==a||s===0&&Oo(i,t,e)||r===0&&Oo(i,n,e)||o===0&&Oo(t,i,n)||a===0&&Oo(t,e,n))}function Oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zo(i){return i>0?1:i<0?-1:0}function ax(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gr(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function lx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zd(i,e){let t=new Hc(i.i,i.x,i.y),n=new Hc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pd(i,e,t,n){let s=new Hc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ir=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];md(e),gd(n,e);let o=e.length;t.forEach(md);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,gd(n,t[l]);let a=Y_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function md(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ha=class i extends Ut{constructor(e=new Hr([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:hx,M,x=!1,L,A,C,U;g&&(M=g.getSpacedPoints(h),x=!0,p=!1,L=g.computeFrenetFrames(h,!1),A=new N,C=new N,U=new N),p||(y=0,m=0,_=0,v=0);let T=a.extractPoints(c),w=T.shape,P=T.holes;if(!Ir.isClockWise(w)){w=w.reverse();for(let se=0,ue=P.length;se<ue;se++){let I=P[se];Ir.isClockWise(I)&&(P[se]=I.reverse())}}let V=Ir.triangulateShape(w,P),q=w;for(let se=0,ue=P.length;se<ue;se++){let I=P[se];w=w.concat(I)}function te(se,ue,I){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ue,I)}let X=w.length,ce=V.length;function $(se,ue,I){let Ue,he,Re,xe=se.x-ue.x,Ge=se.y-ue.y,Ae=I.x-se.x,R=I.y-se.y,S=xe*xe+Ge*Ge,H=xe*R-Ge*Ae;if(Math.abs(H)>Number.EPSILON){let ee=Math.sqrt(S),re=Math.sqrt(Ae*Ae+R*R),ne=ue.x-Ge/ee,Ne=ue.y+xe/ee,Se=I.x-R/re,Le=I.y+Ae/re,ht=((Se-ne)*R-(Le-Ne)*Ae)/(xe*R-Ge*Ae);Ue=ne+xe*ht-se.x,he=Ne+Ge*ht-se.y;let fe=Ue*Ue+he*he;if(fe<=2)return new le(Ue,he);Re=Math.sqrt(fe/2)}else{let ee=!1;xe>Number.EPSILON?Ae>Number.EPSILON&&(ee=!0):xe<-Number.EPSILON?Ae<-Number.EPSILON&&(ee=!0):Math.sign(Ge)===Math.sign(R)&&(ee=!0),ee?(Ue=-Ge,he=xe,Re=Math.sqrt(S)):(Ue=xe,he=Ge,Re=Math.sqrt(S/2))}return new le(Ue/Re,he/Re)}let ye=[];for(let se=0,ue=q.length,I=ue-1,Ue=se+1;se<ue;se++,I++,Ue++)I===ue&&(I=0),Ue===ue&&(Ue=0),ye[se]=$(q[se],q[I],q[Ue]);let Me=[],Ie,Ye=ye.concat();for(let se=0,ue=P.length;se<ue;se++){let I=P[se];Ie=[];for(let Ue=0,he=I.length,Re=he-1,xe=Ue+1;Ue<he;Ue++,Re++,xe++)Re===he&&(Re=0),xe===he&&(xe=0),Ie[Ue]=$(I[Ue],I[Re],I[xe]);Me.push(Ie),Ye=Ye.concat(Ie)}for(let se=0;se<y;se++){let ue=se/y,I=m*Math.cos(ue*Math.PI/2),Ue=_*Math.sin(ue*Math.PI/2)+v;for(let he=0,Re=q.length;he<Re;he++){let xe=te(q[he],ye[he],Ue);me(xe.x,xe.y,-I)}for(let he=0,Re=P.length;he<Re;he++){let xe=P[he];Ie=Me[he];for(let Ge=0,Ae=xe.length;Ge<Ae;Ge++){let R=te(xe[Ge],Ie[Ge],Ue);me(R.x,R.y,-I)}}}let ot=_+v;for(let se=0;se<X;se++){let ue=p?te(w[se],Ye[se],ot):w[se];x?(C.copy(L.normals[0]).multiplyScalar(ue.x),A.copy(L.binormals[0]).multiplyScalar(ue.y),U.copy(M[0]).add(C).add(A),me(U.x,U.y,U.z)):me(ue.x,ue.y,0)}for(let se=1;se<=h;se++)for(let ue=0;ue<X;ue++){let I=p?te(w[ue],Ye[ue],ot):w[ue];x?(C.copy(L.normals[se]).multiplyScalar(I.x),A.copy(L.binormals[se]).multiplyScalar(I.y),U.copy(M[se]).add(C).add(A),me(U.x,U.y,U.z)):me(I.x,I.y,f/h*se)}for(let se=y-1;se>=0;se--){let ue=se/y,I=m*Math.cos(ue*Math.PI/2),Ue=_*Math.sin(ue*Math.PI/2)+v;for(let he=0,Re=q.length;he<Re;he++){let xe=te(q[he],ye[he],Ue);me(xe.x,xe.y,f+I)}for(let he=0,Re=P.length;he<Re;he++){let xe=P[he];Ie=Me[he];for(let Ge=0,Ae=xe.length;Ge<Ae;Ge++){let R=te(xe[Ge],Ie[Ge],Ue);x?me(R.x,R.y+M[h-1].y,M[h-1].x+I):me(R.x,R.y,f+I)}}}j(),de();function j(){let se=s.length/3;if(p){let ue=0,I=X*ue;for(let Ue=0;Ue<ce;Ue++){let he=V[Ue];we(he[2]+I,he[1]+I,he[0]+I)}ue=h+y*2,I=X*ue;for(let Ue=0;Ue<ce;Ue++){let he=V[Ue];we(he[0]+I,he[1]+I,he[2]+I)}}else{for(let ue=0;ue<ce;ue++){let I=V[ue];we(I[2],I[1],I[0])}for(let ue=0;ue<ce;ue++){let I=V[ue];we(I[0]+X*h,I[1]+X*h,I[2]+X*h)}}n.addGroup(se,s.length/3-se,0)}function de(){let se=s.length/3,ue=0;be(q,ue),ue+=q.length;for(let I=0,Ue=P.length;I<Ue;I++){let he=P[I];be(he,ue),ue+=he.length}n.addGroup(se,s.length/3-se,1)}function be(se,ue){let I=se.length;for(;--I>=0;){let Ue=I,he=I-1;he<0&&(he=se.length-1);for(let Re=0,xe=h+y*2;Re<xe;Re++){let Ge=X*Re,Ae=X*(Re+1),R=ue+Ue+Ge,S=ue+he+Ge,H=ue+he+Ae,ee=ue+Ue+Ae;Fe(R,S,H,ee)}}}function me(se,ue,I){l.push(se),l.push(ue),l.push(I)}function we(se,ue,I){Be(se),Be(ue),Be(I);let Ue=s.length/3,he=b.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);$e(he[0]),$e(he[1]),$e(he[2])}function Fe(se,ue,I,Ue){Be(se),Be(ue),Be(Ue),Be(ue),Be(I),Be(Ue);let he=s.length/3,Re=b.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);$e(Re[0]),$e(Re[1]),$e(Re[3]),$e(Re[1]),$e(Re[2]),$e(Re[3])}function Be(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function $e(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ux(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new la[s.type]().fromJSON(s)),new i(n,e.options)}},hx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,o),new le(a,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],p=e[s*3],m=e[s*3+1],_=e[s*3+2],v=e[r*3],y=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-f),new le(p,1-_),new le(v,1-g)]:[new le(a,1-l),new le(h,1-f),new le(m,1-_),new le(y,1-g)]}};function ux(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ua=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,p=(t-e)/s,m=new N,_=new le;for(let v=0;v<=s;v++){for(let y=0;y<=n;y++){let g=r+y/n*o;m.x=f*Math.cos(g),m.y=f*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,h.push(_.x,_.y)}f+=p}for(let v=0;v<s;v++){let y=v*(n+1);for(let g=0;g<n;g++){let b=g+y,M=b,x=b+n+1,L=b+n+2,A=b+1;a.push(M,x,A),a.push(x,L,A)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var an=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,p=new N,m=[],_=[],v=[],y=[];for(let g=0;g<=n;g++){let b=[],M=g/n,x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let L=0;L<=t;L++){let A=L/t;f.x=-e*Math.cos(s+A*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(s+A*r)*Math.sin(o+M*a),_.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),y.push(A+x,1-M),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let M=h[g][b+1],x=h[g][b],L=h[g+1][b],A=h[g+1][b+1];(g!==0||o>0)&&m.push(M,x,A),(g!==n-1||l<Math.PI)&&m.push(x,L,A)}this.setIndex(m),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ci=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,f=new N,p=new N;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let v=_/s*r,y=m/n*Math.PI*2;f.x=(e+t*Math.cos(y))*Math.cos(v),f.y=(e+t*Math.cos(y))*Math.sin(v),f.z=t*Math.sin(y),a.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let v=(s+1)*m+_-1,y=(s+1)*(m-1)+_-1,g=(s+1)*(m-1)+_,b=(s+1)*m+_;o.push(v,y,b),o.push(y,g,b)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qr=class i extends Ut{constructor(e=new oa(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new le,h=new N,f=[],p=[],m=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(p,3)),this.setAttribute("uv",new pt(m,2));function v(){for(let M=0;M<t;M++)y(M);y(r===!1?t:0),b(),g()}function y(M){h=e.getPointAt(M/t,h);let x=o.normals[M],L=o.binormals[M];for(let A=0;A<=s;A++){let C=A/s*Math.PI*2,U=Math.sin(C),T=-Math.cos(C);l.x=T*x.x+U*L.x,l.y=T*x.y+U*L.y,l.z=T*x.z+U*L.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let x=1;x<=s;x++){let L=(s+1)*(M-1)+(x-1),A=(s+1)*M+(x-1),C=(s+1)*M+x,U=(s+1)*(M-1)+x;_.push(L,A,U),_.push(A,C,U)}}function b(){for(let M=0;M<=t;M++)for(let x=0;x<=s;x++)c.x=M/t,c.y=x/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new la[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var da=class extends Gt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},$t=class extends Ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fd,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends $t{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ho(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function dx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends $s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:r=e,a=2*t-n;break;case du:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:o=e,l=2*n-t;break;case du:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),v=_*_,y=v*_,g=-p*y+2*p*v-p*_,b=(1+p)*y+(-1.5-2*p)*v+(-.5+p)*_+1,M=(-1-m)*y+(1.5+m)*v+.5*_,x=m*y-m*v;for(let L=0;L!==a;++L)r[L]=g*o[h+L]+b*o[c+L]+M*o[l+L]+x*o[f+L];return r}},Gc=class extends $s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Wc=class extends $s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case _c:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return el}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&dx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,p=f-n,m=f+n;for(let _=0;_!==n;++_){let v=t[f+_];if(v!==t[p+_]||v!==t[m+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=_c;var es=class extends Fn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Yo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Fn{};qc.prototype.ValueTypeName="color";var Xc=class extends Fn{};Xc.prototype.ValueTypeName="number";var Yc=class extends $s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)dt.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends Fn{InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Fn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Yo;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Fn{};Zc.prototype.ValueTypeName="vector";var $c=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},fx=new $c,Jc=class{constructor(e){this.manager=e!==void 0?e:fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ll=new nt,yd=new N,_d=new N,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kc=class extends Yr{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Js=class extends Xr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xd=new nt,Mr=new N,Dl=new N,Qc=class extends Yr{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),Dl.copy(n.position),Dl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dl),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd)}},pa=class extends Xr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},jc=class extends Yr{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},li=class extends Xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ma=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=vd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function vd(){return performance.now()}var gh="\\[\\]\\.:\\/",px=new RegExp("["+gh+"]","g"),yh="[^"+gh+"]",mx="[^"+gh.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",yh),yx=/(WCOD+)?/.source.replace("WCOD",mx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),vx=new RegExp("^"+gx+yx+_x+xx+"$"),bx=["material","materials","bones","map"],eh=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(px,"")}static parseTrackName(e){let t=vx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=eh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a1=new Float32Array(1);var bd=new nt,ga=class{constructor(e,t,n=0,s=1/0){this.ray=new Ur(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(e,t=!0,n=[]){return th(e,this,n,t),n.sort(wd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)th(e[s],this,n,t);return n.sort(wd),n}};function wd(i,e){return i.distance-e.distance}function th(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)th(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ba={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},wx=new Vs(-1,1,1,-1,0,1),_h=class extends Ut{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}},Mx=new _h,Li=class{constructor(e){this._mesh=new St(Mx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,wx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wa=class extends Mn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ii.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Li(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var $r=class extends Mn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ma=class extends Mn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Sa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wa(ba),this.copyPass.material.blending=Wn,this.clock=new ma}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$r!==void 0&&(o instanceof $r?n=!0:o instanceof Ma&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ta=class extends Mn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Xe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var $d={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var js=class i extends Mn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Xe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,o,{type:ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let p=new zt(r,o,{type:ln});p.texture.name="UnrealBloomPass.h"+f,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let m=new zt(r,o,{type:ln});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=$d;this.highPassUniforms=Ii.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new le(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ba;this.copyUniforms=Ii.clone(h.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Us,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Xe,this.oldClearAlpha=1,this.basic=new on,this.fsQuad=new Li(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};js.BlurDirectionX=new le(1,0);js.BlurDirectionY=new le(0,1);var Jd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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


			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ea=class extends Mn{constructor(){super();let e=Jd;this.uniforms=Ii.clone(e.uniforms),this.material=new da({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Li(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ih?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ns?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Qd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ut,c=0;for(let h=0;h<i.length;++h){let f=i[h],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let _=0;_<m.count;++_)f.push(m.getX(_)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Kd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let m=[];for(let v=0;v<o[h].length;++v)m.push(o[h][v][p]);let _=Kd(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Kd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Zt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let p=0,m=h.count;p<m;p++)for(let _=0;_<t;_++){let v=h.getComponent(p,_);a.setComponent(p+f,_,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function jd(i,e){let t=e.length,n=i.map((r,o)=>[...r,e[o]]);for(let r=0;r<t;r++){let o=r;for(let l=r+1;l<t;l++)Math.abs(n[l][r])>Math.abs(n[o][r])&&(o=l);[n[r],n[o]]=[n[o],n[r]];let a=n[r][r]||1e-12;for(let l=r+1;l<t;l++){let c=n[l][r]/a;for(let h=r;h<=t;h++)n[l][h]-=c*n[r][h]}}let s=new Array(t).fill(0);for(let r=t-1;r>=0;r--){let o=n[r][t];for(let a=r+1;a<t;a++)o-=n[r][a]*s[a];s[r]=o/(n[r][r]||1e-12)}return s}var Sx=new dt,ef=[-180,180],tf=new dt,xh=new N,Tx=is.degToRad,Jr=is.radToDeg,Aa=i=>i-360*Math.ceil((i-180)/360),Ra=class{joints;index;#t;#e=[];#i=[];brought=[];constructor(e){this.index=new Map(e.joints.map((n,s)=>[n.name,s])),this.joints=e.joints.map((n,s)=>{let r=n.parent===null?-1:this.index.get(n.parent);if(r>=s)throw new Error(`joint ${n.name} comes before its parent`);let o=new N(...n.position),a=r<0?o.clone():o.clone().sub(new N(...e.joints[r].position));return{name:n.name,index:s,parent:r,position:o,offset:a,dof:Object.entries(n.dof).map(([l,c])=>[l,new N(...c).normalize()]),limits:n.limits??{},ease:n.ease&&{of:this.index.get(n.ease.of),share:n.ease.share},keeps:n.keeps===void 0?void 0:this.index.get(n.keeps),driven:n.driven??!1}});let t=e.drivers?.shoulder_rhythm;if(t){this.#t=t;for(let n of["_r","_l"]){let s=this.index.get(t.arm+n),r=this.joints[this.child(s)].position.clone().sub(this.joints[s].position).normalize(),o=Object.entries(t.split).map(([c,h])=>{let[f,p]=c.split(".");return{joint:this.index.get(f+n),dof:p,part:h}}),a=[],l=new Set(o.map(c=>c.joint));for(let c=this.joints[s].parent;l.size;c=this.joints[c].parent)a.unshift(c),l.delete(c);this.#e.push({arm:s,bone:r,girdle:a,turns:o})}}for(let[n,s]of Object.entries(e.drivers?.with??{})){let[r,o]=n.split(".");for(let[a,l]of Object.entries(s)){let[c,h]=a.split(".");for(let f of["_r","_l"])this.brought.push({joint:r+f,dof:o,of:c+f,by:h,share:l})}}for(let n of e.drivers?.follow??[])for(let[s,r]of[["_r",1],["_l",-1]]){let o=this.index.get(n.joint+s),a=this.index.get(n.of+s),l=a;for(;l>=0&&l!==this.joints[o].parent;)l=this.joints[l].parent;if(l<0)throw new Error(`${n.joint+s} can only follow a joint below its own parent`);this.#i.push({joint:o,leader:a,point:new N(n.point[0]*r,n.point[1],n.point[2])})}}limit(e,t){return this.joints[e].limits[t]?.limit??ef}easy(e,t){return this.joints[e].limits[t]?.easy??ef}compose(e,t,n=new dt){n.identity();for(let[s,r]of this.joints[e].dof){let o=t?.[s];o&&n.multiply(tf.setFromAxisAngle(r,Tx(o)))}return n}solve(e){let t={...e};for(let{joint:n,dof:s,of:r,by:o,share:a}of this.brought){let l=t[n];t[n]={...l,[s]:(l?.[s]??0)+a*(e[r]?.[o]??0)}}return this.finish(this.joints.map(n=>this.compose(n.index,t[n.name])),t)}finish(e,t={}){if(this.#t)for(let n of this.#e){let s=this.#n(n,e[n.arm]),r=new Map;for(let{joint:o,dof:a,part:l}of n.turns){let c=r.get(o)??{...t[this.joints[o].name]};c[a]=(c[a]??0)+s*l,r.set(o,c)}for(let[o,a]of r)this.compose(o,a,e[o]);e[n.arm].premultiply(nf(n.girdle,e).invert())}for(let{joint:n,leader:s,point:r}of this.#i){let o=r.clone();for(let l=s;l!==this.joints[n].parent;l=this.joints[l].parent)o.sub(this.joints[l].position).applyQuaternion(e[l]).add(this.joints[l].position);let a=this.joints[n].position;e[n].setFromUnitVectors(r.clone().sub(a).normalize(),o.sub(a).normalize())}return this.settled(e)}settled(e,t){for(let{index:n,ease:s}of this.joints)s&&(!t||t.includes(s.of))&&e[n].slerpQuaternions(Sx,e[s.of],s.share);for(let{index:n,parent:s,keeps:r}of this.joints)r!==void 0&&e[n].copy(this.#r(e,s,r));return e}girdle(e){return this.#e.find(t=>t.arm===e)?.girdle??[]}turned(e){return this.#e.find(t=>t.arm===e)?.turns??[]}child(e){return this.joints.findIndex(t=>t.parent===e&&!t.ease&&t.keeps===void 0)}rhythm(e,t){let n=this.#e.find(s=>s.arm===this.index.get(e));return n&&this.#t?this.#n(n,t):0}world(e,t=[0,0,0]){let n=[],s=[];for(let r of this.joints)r.parent<0?(n.push(e[r.index].clone()),s.push(r.offset.clone().add(xh.set(...t)))):(n.push(n[r.parent].clone().multiply(e[r.index])),s.push(r.offset.clone().applyQuaternion(n[r.parent]).add(s[r.parent])));return{rotation:n,position:s}}anglesOf(e){let t={},n=new Set(this.#e.map(s=>s.arm));for(let s of this.joints)s.dof.length&&!s.driven&&!n.has(s.index)&&(t[s.name]=this.decompose(s.index,e[s.index]));for(let s of this.#e){let r=nf(s.girdle,e).multiply(e[s.arm]);t[this.joints[s.arm].name]=this.decompose(s.arm,r);let o=this.#t?this.#n(s,r):0;for(let{joint:a,dof:l,part:c}of s.turns){let h=t[this.joints[a].name];h&&(h[l]=(h[l]??0)-o*c)}}return t}decompose(e,t){let{dof:n}=this.joints[e],s=t.clone().normalize();if(n.length===1){let[o,a]=n[0];return{[o]:Aa(2*Jr(Math.atan2(a.x*s.x+a.y*s.y+a.z*s.z,s.w)))}}if(n.length===2)return Ex(n,s);let r=n.map(([o])=>o);if(r.length>3){let o=this.#s(e,s,r.slice(1));if(o.error<1e-12&&o.outside===0)return{[r[0]]:0,...o.angles}}return this.#s(e,s,r).angles}#s(e,t,n){let s=n.map(c=>this.limit(e,c)),r=null;for(let c of Ax(n.length)){let h=Px(this,e,t,n,c),f=Cx(this,e,t,n,h),p=h.reduce((_,v,y)=>_+Math.max(0,s[y][0]-v,v-s[y][1]),0);if((!r||f<r.error-1e-9||f<r.error+1e-9&&(p<r.outside-1e-6||p<=r.outside+1e-6&&sf(h)<sf(r.theta)))&&(r={theta:h,error:f,outside:p}),r&&r.error<1e-12&&r.outside===0)break}let{theta:o,error:a,outside:l}=r;return{angles:vh(n,o),error:a,outside:l}}#r(e,t,n){let s=new dt,r=[];for(;t!==n;)t>n?(s.multiply(tf.copy(e[t]).invert()),t=this.joints[t].parent):(r.push(n),n=this.joints[n].parent);for(let o of r.reverse())s.multiply(e[o]);return s}#n(e,t){let{from:n,share:s,limit:r}=this.#t,o=h=>is.clamp((h-n)*s,0,r),a=xh.copy(e.bone).applyQuaternion(t),l=Jr(Math.acos(is.clamp(e.bone.dot(a),-1,1))),c=Jr(Math.asin(is.clamp(-a.z,0,1)));return o(l)-2*o(c)}};function nf(i,e){return i.reduce((t,n)=>t.multiply(e[n]),new dt)}function Ex([[i,e],[t,n]],s){let{x:r,y:o,z:a,w:l}=s,c=xh.set(r,o,a),[h,f]=[c.dot(e),c.dot(n)],p=new N().crossVectors(e,n).dot(c)-e.dot(n)*l,m=Math.atan2(h-f,l+p),_=Math.atan2(h+f,l-p);return{[i]:Aa(Jr(_+m)),[t]:Aa(Jr(_-m))}}function sf(i){return Math.hypot(...i)}function Ax(i){let e=[0,-90,90,-150,150,-45,45],t=[[]];for(let n=0;n<i;n++)t=t.flatMap(s=>e.map(r=>[...s,r]));return t}function Rx(i,e){return 1-Math.abs(i.dot(e))}function Cx(i,e,t,n,s){return Rx(i.compose(e,vh(n,s)),t)}function vh(i,e){return Object.fromEntries(i.map((t,n)=>[t,e[n]]))}function Px(i,e,t,n,s){let r=[...s],o=r.length,a=l=>{let c=i.compose(e,vh(n,l)),h=c.dot(t)<0?-1:1;return[c.x-h*t.x,c.y-h*t.y,c.z-h*t.z,c.w-h*t.w]};for(let l=0;l<40;l++){let c=a(r),h=c.reduce((g,b)=>g+b*b,0);if(h<1e-24)break;let f=1e-4,p=r.map((g,b)=>{let M=[...r];return M[b]+=f,a(M).map((x,L)=>(x-c[L])/f)}),m=p.map(g=>p.map(b=>g.reduce((M,x,L)=>M+x*b[L],0))),_=p.map(g=>-g.reduce((b,M,x)=>b+M*c[x],0));for(let g=0;g<o;g++)m[g][g]+=1e-9;let v=jd(m,_),y=1;for(;y>1e-4;){let g=r.map((b,M)=>b+y*v[M]);if(a(g).reduce((b,M)=>b+M*M,0)<h){r.splice(0,o,...g);break}y/=2}if(y<=1e-4)break}return r.map(Aa)}var d=(i,e,t)=>new N(i,e,t),Kr=(i,e,t)=>i+(e-i)*t,wh=Math.PI/180,Ix=d(1,0,0),Lx=d(0,1,0),Dx=d(0,0,1),ge=i=>new dt().setFromAxisAngle(Ix,i*wh),Di=i=>new dt().setFromAxisAngle(Lx,i*wh),ve=i=>new dt().setFromAxisAngle(Dx,i*wh);var Et=(i,e)=>new dt().setFromUnitVectors(i.clone().normalize(),e.clone().normalize()),Ve=(i,e)=>e.clone().applyQuaternion(i);var bh={spine05:"root",spine04:"spine05",spine03:"spine04",spine02:"spine03",spine01:"spine02",neck01:"spine01",neck02:"neck01",neck03:"neck02",head:"neck03"};["L","R"].forEach(i=>{let e={clavicle:"spine01",shoulder01:"clavicle",upperarm01:"shoulder01",lowerarm01:"upperarm01",lowerarm02:"lowerarm01",wrist:"lowerarm02",upperleg01:"root",lowerleg01:"upperleg01",foot:"lowerleg01",toe:"foot"};for(let t in e)bh[t+"."+i]=bh[e[t]]!==void 0||e[t]==="root"||e[t].startsWith("spine")?e[t]:e[t]+"."+i;for(let t=1;t<6;t++)for(let n=1;n<4;n++)bh[`finger${t}-${n}.${i}`]=n===1?"wrist."+i:`finger${t}-${n-1}.${i}`});var Sh=new dt().setFromAxisAngle(d(1,0,0),Math.PI/2),Ux=Sh.clone().invert(),Ca=i=>d(i.x,i.z,-i.y),Pa=i=>d(i.x,-i.z,i.y),rf=i=>Ux.clone().multiply(i).multiply(Sh);var Ht=(i,e)=>i.clone().sub(e),er=(i,e)=>i.clone().add(e),Qr=i=>i.clone().invert(),tr=(i,e)=>d(0,0,0).crossVectors(i,e),jr=(i,e,t)=>{let n=t.clone().normalize(),s=i.clone().addScaledVector(n,-i.dot(n)),r=e.clone().addScaledVector(n,-e.dot(n));return s.length()<1e-4||r.length()<1e-4?new dt:(s.normalize(),r.normalize(),new dt().setFromAxisAngle(n,Math.atan2(tr(s,r).dot(n),s.dot(r))))},of=(i,e)=>{let t=tr(i,e).normalize(),n=tr(t,i).normalize();return new nt().makeBasis(i.clone().normalize(),n,t)},Nx=(i,e,t,n)=>new dt().setFromRotationMatrix(of(t,n).multiply(of(i,e).invert()));function af(i,e,t,n,s){let r=Ht(e,i),o=Math.min(r.length(),(t+n)*.9995),a=r.normalize(),l=(t*t-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(t*t-l*l,0)),h=s.clone().addScaledVector(a,-s.dot(a)).normalize();return i.clone().addScaledVector(a,l).addScaledVector(h,c)}var Fx=async i=>{let e=Uint8Array.from(atob(i),t=>t.charCodeAt(0));return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()};async function lf(i){let e=i.m,t=await Fx(i.b),n=e.n;u=new Uint8Array(t);let s=0,r=(M,x)=>{let L=M*x,A=new Uint16Array(L);for(let C=0;C<x;C++){let U=0;for(let T=0;T<M;T++){let w=C*M+T,P=u[s+w]<<8|u[s+L+w],O=P&1?-(P+1>>1):P>>1;U=U+O&65535,A[T*x+C]=U}}return s+=2*L,A},o=(M,x)=>{let L=new Uint8Array(n*M);for(let A=0;A<M;A++){let C=0;for(let U=0;U<n;U++)C=C+u[s++]&255,L[U*M+A]=C}return x?new Int8Array(L.buffer):L},a=r(n,3),l=r(e.t*3,1),c=o(4),h=o(4),f=o(3,1),p=o(3,1),m=o(3),_=o(3),v=o(2),y=new Float32Array(n*3);for(let M=0;M<n*3;M++)y[M]=e.lo[M%3]+a[M]/65535*(e.hi[M%3]-e.lo[M%3]);let g=new Ut,b=(M,x,L,A)=>g.setAttribute(M,new Zt(x,L,A));return g.setIndex(new Zt(l,1)),b("position",y,3),b("rest",y,3),b("normal",f,3,!0),b("swell",p,3,!0),b("skinIndex",c,4),b("skinWeight",h,4,!0),b("g3",m,3),b("w3",_,3,!0),b("shade",v,2,!0),new Mh(g,e)}var Mh=class{constructor(e,t){let n=t.meta;this.geo=e,this.groups=t.groups,this.J=new Ra(n),this.P=Object.fromEntries(this.J.joints.map(o=>[o.name,o.position])),this.i=o=>this.J.index.get(o),this.nodes=this.J.joints.map(o=>{let a=new Xs;return a.name=o.name,a.position.copy(o.offset),a}),this.J.joints.forEach((o,a)=>o.parent>=0&&this.nodes[o.parent].add(this.nodes[a]));let s=this.P,r=(o,a)=>s[o].distanceTo(s[a]);this.TH=r("thigh_l","shin_l"),this.SH=r("shin_l","foot_l"),this.UA=r("upper_arm_l","forearm_l"),this.FA=r("forearm_l","hand_l"),this.hipMid=er(s.thigh_l,s.thigh_r).multiplyScalar(.5),this.sole=t.lo[1],this.tall=t.hi[1]-t.lo[1],this.mesh=new Br(e),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.group=new st,this.group.quaternion.copy(Sh),this.group.add(this.mesh,this.nodes[0]),this.scale=1,this.mesh.bind(new kr(this.nodes,this.J.joints.map(o=>new nt().makeTranslation(-o.position.x,-o.position.y,-o.position.z))),new nt)}reach(e,t,n,s=5){this.group.updateMatrixWorld(!0),this.mesh.skeleton.update();let r=d(0,0,0),o=this.geo.attributes.position.count,a=-9;for(let l=0;l<o;l+=s)this.mesh.getVertexPosition(l,r),r.applyMatrix4(this.mesh.matrixWorld),!(n&&!n(r))&&(a=Math.max(a,r.clone().sub(e).dot(t)));return a}pose(e){let t=this.J,n=this.P,s=this.scale,r=this.i,o=t.joints.map(()=>new dt),a={},l=w=>Ca(w).multiplyScalar(1/s),c=e.T||0,h=e.C??c,f=e.neck??h,p=e.q?rf(e.q):new dt,m=w=>p.clone().multiply(new dt().setFromAxisAngle(d(1,0,0),w*Math.PI/180)),_=(w,P,O)=>{a[w]=P,o[r(w)].copy(Qr(a[O]||new dt).multiply(P))};_("pelvis",m(c),"root");let v="pelvis";[1,2,3,4,5].forEach(w=>{let P="spine_0"+w;_(P,m(Kr(c,h,w/5)),v),v=P}),["neck_01","neck_02","head"].forEach((w,P)=>{_(w,m(Kr(h,f,(P+1)/3)),v),v=w});let y=l(e.hip),g=Ht(y,er(n.pelvis,Ve(a.pelvis,Ht(this.hipMid,n.pelvis)))),b={},M=[["L","_l",1],["R","_r",-1]];for(let[w,P,O]of M){let V=e.feet[w],q=Be=>{let $e=Ca(Be);return $e.x*=O,$e},te=er(y,Ve(a.pelvis,Ht(n["thigh"+P],this.hipMid))),X=V.q?rf(V.q).multiply(new dt().setFromAxisAngle(d(0,1,0),-O*(e.toein??10)*Math.PI/180)):null,ce=l(V.p);X&&ce.add(Ve(X,d(0,n.foot_l.y-this.sole-.069/s,0)));let $=V.pole?q(V.pole):q(d(.25,-1,.1)),ye=af(te,ce,this.TH,this.SH,$),Me=n["thigh"+P],Ie=n["shin"+P],Ye=n["foot"+P],ot=Et(Ht(Ie,Me),Ht(ye,te)),j=Et(Ht(Ye,Ie),Ht(ce,ye)),de=er(te,ce).multiplyScalar(.5),be=Ht(ye,de),me=d(0,0,1),we=be.length()>.02?be:$;ot=jr(Ve(ot,me),we,Ht(ye,te)).multiply(ot),j=jr(Ve(j,me),we,Ht(ce,ye)).multiply(j),_("thigh"+P,ot,"pelvis"),_("shin"+P,j,"thigh"+P);let Fe=X||j.clone().multiply(new dt().setFromAxisAngle(d(1,0,0),(V.pt||0)*Math.PI/180));_("foot"+P,Fe,"shin"+P),_("toes"+P,Fe.clone().multiply(new dt().setFromAxisAngle(d(1,0,0),(V.toe||0)*Math.PI/180)),"foot"+P),b["knee."+w]=ye,b["foot."+w]=ce}let x=a.spine_05,L={},A=null,C=null;for(let w=0;w<4;w++){C=A?t.world(A,g.toArray()):t.world(o,g.toArray());for(let[P,O,V]of M){let q=e.hands[P],te=S=>{let H=Ca(S);return H.x*=V,H},X=C.position[r("upper_arm"+O)],ce=n["upper_arm"+O],$=n["forearm"+O],ye=n["hand"+O],Me=l(q.p),Ie=q.pole?Ve(e.poleWorld?new dt:x,te(q.pole)):Ve(x,te(d(.5,.6,-1))),Ye=af(X,Me,this.UA,this.FA,Ie),ot=Ht($,ce),j=Ht(ye,$),de=Ht(Me,Ye),be=tr(ot,j),me=tr(Ht(Ye,X),de),we,Fe;we=Et(ot,Ht(Ye,X)),Fe=Et(j,de),me.length()>.002&&(we=jr(Ve(we,be),me,Ht(Ye,X)).multiply(we),Fe=jr(Ve(Fe,be),me,de).multiply(Fe));let Be=Ht(n["index_01"+O],n["little_01"+O]),$e=Ht(n["middle_01"+O],ye),se=tr(Be,$e).multiplyScalar(-V),ue;if(q.flat)ue=Nx($e,se,te(q.flat.dir),te(q.flat.n));else{let S=q.grip?q.gripWorld?Ca(q.grip):te(q.grip):te(d(-1,0,0)),H=jr(Ve(Fe,Be),S,de).multiply(Fe);ue=H.clone();let ee=Ve(H,Be).normalize(),re=S.clone().normalize(),ne=Et(ee,re),Ne=2*Math.acos(Math.min(1,Math.abs(ne.w)))*180/Math.PI;ue=new dt().slerpQuaternions(new dt,ne,Math.min(1,(q.tip??28)/Math.max(Ne,.001))).multiply(H)}let I=Qr(Fe).multiply(ue),Ue=j.clone().normalize(),he=d(I.x,I.y,I.z).dot(Ue),Re=new dt(Ue.x*he,Ue.y*he,Ue.z*he,I.w).normalize(),xe=Fe.clone().multiply(Re);o[r("upper_arm"+O)].copy(Qr(x).multiply(we)),o[r("forearm"+O)].copy(Qr(we).multiply(Fe)),o[r("radius"+O)].copy(Re),o[r("hand"+O)].copy(Qr(xe).multiply(ue)),q.scap&&o[r("scapula"+O)].copy(t.compose(r("scapula"+O),{protraction:q.scap*20}));let Ge=q.flat?.05:q.curl??1,Ae=q.close||[62,78,48];["index","middle","ring","little"].forEach(S=>[1,2,3].forEach(H=>{let ee=`${S}_0${H}${O}`;o[r(ee)].copy(t.compose(r(ee),{flexion:Ae[H-1]*Ge}))}));let R=q.thumb||{flexion:22,abduction:28,rotation:30};o[r("thumb_01"+O)].copy(t.compose(r("thumb_01"+O),Object.fromEntries(Object.entries(R).map(([S,H])=>[S,H*Ge])))),o[r("thumb_02"+O)].copy(t.compose(r("thumb_02"+O),{flexion:32*Ge})),o[r("thumb_03"+O)].copy(t.compose(r("thumb_03"+O),{flexion:38*Ge})),b["elbow."+P]=Ye,b["kn."+P]=Ve(ue,Be).normalize(),b["pn."+P]=Ve(ue,se).normalize(),b["reach."+P]=Ht(Me,X).length()-this.UA-this.FA}A=t.finish(o.map(P=>P.clone()))}C=t.world(A,g.toArray()),this.nodes.forEach((w,P)=>{w.quaternion.copy(A[P]),P||w.position.copy(er(t.joints[0].position,g))}),this.group.scale.setScalar(s),this.group.updateMatrixWorld(!0);let U={};for(let w in b)U[w]=typeof b[w]=="number"?b[w]:w.startsWith("kn.")||w.startsWith("pn.")?Pa(b[w]):Pa(b[w]).multiplyScalar(s);let T=w=>Pa(C.position[r(w)]).multiplyScalar(s);for(let[w,P]of M)U["wrist."+w]=T("hand"+P),U["fist."+w]=er(T("middle_01"+P),Pa(b["pn."+w]).multiplyScalar(.022*s)),U["toe."+w]=T("toes"+P),U["upperarm01."+w]=T("upper_arm"+P);return U.head=T("head"),U.root=T("pelvis"),this.H=U,U}};var Bx=16738842,ci=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ys(n);return s.anisotropy=8,s},eo=(i,e,t=e)=>(i.wrapS=i.wrapT=Lr,i.repeat.set(e,t),i),cf=(i,e,t)=>ci(i,i,n=>{let s=n.createImageData(i,i);for(let r=0;r<i*i;r++){let o=e+Math.random()*(t-e);s.data.set([o,o,o,255],r*4)}n.putImageData(s,0,0)});function Ia(i,e,t,n,s=4){n=Math.min(n,i/2.02,e/2.02,t/2.02);let r=new Hr,o=i/2-n,a=e/2-n,l=Math.min(n,t/2.02);r.absarc(o,a,Math.max(n-l*0,1e-4)*0+Math.max(n-l,1e-4),0,Math.PI/2),r.absarc(-o,a,Math.max(n-l,1e-4),Math.PI/2,Math.PI),r.absarc(-o,-a,Math.max(n-l,1e-4),Math.PI,1.5*Math.PI),r.absarc(o,-a,Math.max(n-l,1e-4),1.5*Math.PI,2*Math.PI);let c=new ha(r,{depth:t-2*l,bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:s,curveSegments:s*2});return c.translate(0,0,-(t-2*l)/2),c}var Th;function Eh(){if(Th)return Th;let i=eo(cf(256,96,160),5),e=s=>new $t(s),t=eo(ci(128,128,(s,r)=>{s.fillStyle="#000",s.fillRect(0,0,r,r),s.fillStyle="#fff",[[32,32,1],[96,96,1],[96,32,-1],[32,96,-1]].forEach(([o,a,l])=>{s.save(),s.translate(o,a),s.rotate(l*Math.PI/4),s.beginPath(),s.ellipse(0,0,25,6,0,0,7),s.fill(),s.restore()})}),9,9),n=ci(512,512,(s,r)=>{s.fillStyle="#141416",s.fillRect(0,0,r,r),s.translate(r/2,r/2),s.lineWidth=15,s.strokeStyle="#ff6a1a",s.beginPath(),s.arc(0,0,236,0,7),s.stroke(),s.strokeStyle="#000",s.lineWidth=6,s.beginPath(),s.arc(0,0,112,0,7),s.stroke(),s.font="900 66px Archivo, Arial Black, sans-serif",s.textAlign="center",s.textBaseline="middle";let o=(a,l,c)=>{[...a].forEach((f,p)=>{s.save(),s.rotate(l+(p-(a.length-1)/2)*.29*c),s.translate(0,-172*c),s.fillStyle=a==="KamLife"&&p>2?"#ff6a1a":"#f4f1ee",s.fillText(f,0,0),s.restore()})};o("KamLife",0,1),o("20 KG",0,-1)});return n.colorSpace=Ot,Th={frame:e({color:1513499,roughness:.46,metalness:.75,bumpMap:i,bumpScale:.25}),steel:e({color:11119536,roughness:.27,metalness:1}),dark:e({color:855311,roughness:.62,metalness:.3}),cable:e({color:5987424,roughness:.4,metalness:.7}),pad:new Nn({color:1776155,roughness:.52,bumpMap:i,bumpScale:.9,sheen:.25,sheenRoughness:.5,sheenColor:new Xe(9076600)}),orange:e({color:Bx,roughness:.42,metalness:.05}),rubber:e({color:1250068,roughness:.78,bumpMap:i,bumpScale:.7}),tread:e({color:3355962,roughness:.36,metalness:.9,bumpMap:t,bumpScale:2.2}),disc:e({map:n,roughness:.5,metalness:.15})}}var Ui=class i{constructor(e){this.g=e,this.m=Eh()}add(e,t,n,s){let r=new St(e,this.m[t]);return r.castShadow=r.receiveShadow=!0,n&&r.position.copy(n),s&&r.quaternion.copy(s),this.g.add(r),r}box(e,t,n,s,r,o,a=.01){return this.add(Ia(e,t,n,a),s,r,o)}tube(e,t,n,s){let r=t.clone().sub(e),o=r.length();return this.add(new Pe(n,n,o,28),s,e.clone().add(t).multiplyScalar(.5),Et(d(0,1,0),r))}beam(e,t,n,s,r="frame"){let o=t.clone().sub(e),a=o.length(),l=o.normalize(),c=d(1,0,0),h=d(0,0,0).crossVectors(l,c).normalize();return this.add(Ia(n,s,a,.008,2),r,e.clone().add(t).multiplyScalar(.5),new dt().setFromRotationMatrix(new nt().makeBasis(c,h,l)))}cushion(e,t,n,s,r){let o=new st;this.g.add(o),o.position.copy(s),o.quaternion.copy(r);let a=new i(o);return a.box(e,n,t,"pad",d(0,n/2,0),null,.034),a.box(e+.006,.014,t+.006,"orange",d(0,n-.002,0),null,.006),a.box(e-.03,.02,t-.03,"frame",d(0,n+.013,0),null,.006),o}plate(e,t=.205,n=.042,s=1){let r=new st;r.position.x=e,this.g.add(r);let o=new i(r),a=[[.03,-n/2],[t*.5,-n/2],[t*.55,-n*.3],[t*.9,-n*.3],[t*.93,-n/2],[t*.985,-n/2],[t,-n*.36],[t,n*.36],[t*.985,n/2],[t*.93,n/2],[t*.9,n*.3],[t*.55,n*.3],[t*.5,n/2],[.03,n/2]].map(l=>new le(...l));return o.add(new ai(a,72),"dark",null,ve(90)),[-1,1].forEach(l=>{let c=o.add(new ua(t*.5,t*.915,72),"disc",d(l*n*.305,0,0),new dt().setFromAxisAngle(d(0,1,0),l*Math.PI/2).multiply(ve(90*l)));c.castShadow=!1}),o.add(new Pe(.036,.036,n+.006,32),"steel",null,ve(90)),r}};function La(i){let e=new st;i.add(e);let t=5.2,n=14,s=new $t({color:1249812,roughness:.62,metalness:.25}),r=ci(64,256,(a,l,c)=>{let h=a.createImageData(l,c);for(let f=0;f<c;f++)for(let p=0;p<l;p++){let m=Math.abs(p/(l-1)*2-1),_=Math.min(1,Math.min(f,c-1-f)/(c*.16)),v=Math.pow(1-m,2.4)*_*_*(3-2*_);h.data.set([255,255,255,v*255],(f*l+p)*4)}a.putImageData(h,0,0)}),o=[];for(let a=0;a<n;a++){let l=a/n*Math.PI*2,c=2*t*Math.tan(Math.PI/n),h=d(Math.sin(l)*t,-Math.cos(l)*t,1.9),f=ve(l*180/Math.PI),p=new St(Ia(c-.05,.1,3.7,.012,2),s);p.position.copy(h),p.quaternion.copy(f),p.receiveShadow=!0,e.add(p)}return[[-.5,1,0],[.5,0,0],[3.5,1,0],[4.5,1,0],[7.5,0,0],[8.5,1,0],[10.5,1,0],[11.5,0,0]].forEach(([a,l])=>{let c=a/n*Math.PI*2,h=t/Math.cos(Math.PI/n)-.2,f=d(Math.sin(c)*h,-Math.cos(c)*h,1.72),p=l?new Xe(1,.33,.07):new Xe(1,.93,.86),m=new St(new Pt(.018,2.7,4,12),new on({color:p.clone().multiplyScalar(l?5:4)}));m.quaternion.copy(ge(90)),m.position.copy(f),e.add(m);let _=new St(new nn(1.7,3.4),new on({map:r,color:p.clone().multiplyScalar(.34),transparent:!0,blending:Us,depthWrite:!1}));_.position.copy(f).multiplyScalar(.925),_.position.z=f.z,_.quaternion.copy(ve(c*180/Math.PI+180).multiply(ge(90))),e.add(_),o.push(m)}),e}function hf(i){let e=new st;i.add(e);let t=3.1,n=2.62,s=x=>new $t(x),r=ci(512,512,(x,L)=>{x.fillStyle="#6d5a4d",x.fillRect(0,0,L,L);for(let A=0;A<420;A++){let C=14+Math.random()*90,U=Math.random()*L,T=Math.random()*L,w=Math.random()>.5?"255,225,200":"0,0,0",P=x.createRadialGradient(U,T,0,U,T,C);P.addColorStop(0,`rgba(${w},.05)`),P.addColorStop(1,`rgba(${w},0)`),x.fillStyle=P,x.fillRect(U-C,T-C,2*C,2*C)}});r.colorSpace=Ot;let o=eo(ci(1024,1024,(x,L)=>{let C=L/8;for(let U=0;U<8;U++){let T=-Math.random()*400;for(;T<L;){let w=380+Math.random()*260,P=.72+Math.random()*.5;x.fillStyle=`rgb(${70*P|0},${41*P|0},${25*P|0})`,x.fillRect(T,U*C,w,C);for(let O=0;O<26;O++){let V=U*C+Math.random()*C;x.strokeStyle=`rgba(${Math.random()>.5?"255,190,130":"20,8,2"},${.05+Math.random()*.09})`,x.lineWidth=.6+Math.random()*1.8,x.beginPath(),x.moveTo(T,V),x.bezierCurveTo(T+w*.3,V+5-Math.random()*10,T+w*.6,V+5-Math.random()*10,T+w,V),x.stroke()}x.fillStyle="rgba(0,0,0,.75)",x.fillRect(T,U*C,2,C),T+=w}x.fillStyle="rgba(0,0,0,.75)",x.fillRect(0,U*C,L,2.4)}}),5);o.colorSpace=Ot;let a=s({map:r,roughness:.82}),l=s({color:9067064,roughness:.5}),c=s({color:2365973,roughness:.6}),h=s({color:4408138,roughness:.95}),f=s({color:8021590,roughness:.95,side:bn}),p=s({color:2050594,roughness:.5,side:bn}),m=s({color:9062954,roughness:.8}),_=(x,L,A,C)=>new on({color:new Xe(x,L,A).multiplyScalar(C)}),v=(x,L,A,C,U,T)=>{let w=new St(x,L);return w.position.set(A,C,U),T&&w.quaternion.copy(T),w.receiveShadow=!0,e.add(w),w},y=(x,L,A,C,U,T,w,P=.01)=>v(Ia(x,L,A,P,P>.03?6:2),C,U,T,w);[[0,t,0],[t,0,-90],[0,-t,180],[-t,0,90]].forEach(([x,L,A])=>{let C=ve(A).multiply(ge(90));v(new nn(2*t,n),a,x,L,n/2,C);let U=ve(A),T=Ve(U,d(0,-.012,0));v(new nn(2*t,.1),c,x+T.x,L+T.y,.05,C);let w=Ve(U,d(0,-.05,0));v(new nn(2*t-.1,.022),_(1,.42,.14,3.4),x+w.x,L+w.y,n-.16,C)});let g=v(new nn(2*t,2*t),s({map:o,roughness:.46}),0,0,0);g.userData.floor=1,y(2.3,3,.012,s({color:2367775,roughness:1,bumpMap:eo(cf(128,60,200),9),bumpScale:1.6}),0,.1,.001,.004),y(1.9,.78,.24,h,-1.35,t-.5,.27,.08),y(1.9,.22,.62,h,-1.35,t-.17,.44,.09),[-1,1].forEach(x=>y(.2,.78,.46,h,-1.35+x*.95,t-.5,.3,.08)),y(.42,.16,.4,s({color:12081702,roughness:.95}),-1.9,t-.4,.56,.07);let b=ci(1024,256,(x,L,A)=>{x.font="820 210px Archivo, Arial Black, sans-serif",x.textBaseline="middle";let C=x.measureText("Kam").width,U=x.measureText("Life").width,T=(L-C-U)/2;x.shadowBlur=34,x.shadowColor="#fff",x.fillStyle="#fff",x.fillText("Kam",T,A/2+8),x.shadowColor="#ff6a1a",x.fillStyle="#ff7a2a",x.fillText("Life",T+C,A/2+8)});b.colorSpace=Ot,[[1.1,t-.03,0],[-1.1,-t+.03,180],[t-.03,-.9,-90],[-t+.03,.9,90]].forEach(([x,L,A])=>v(new nn(1.5,.375),new on({map:b,transparent:!0,color:new Xe(1.5,1.5,1.5),depthWrite:!1}),x,L,1.72,ve(A).multiply(ge(90))));let M=ci(256,256,(x,L)=>{let A=x.createLinearGradient(0,0,0,L);A.addColorStop(0,"#1b2747"),A.addColorStop(1,"#c4703a"),x.fillStyle=A,x.fillRect(0,0,L,L),x.fillStyle="#0a0a10";for(let C=0;C<L;C+=22)x.fillRect(C,L-40-Math.random()*46,20,99);x.fillStyle="#ffcf8a";for(let C=0;C<26;C++)x.fillRect(Math.random()*L,L-8-Math.random()*46,3,3)});M.colorSpace=Ot,v(new nn(1.5,1.25),new on({map:M}),-t+.02,-.95,1.45,ve(90).multiply(ge(90))),y(.05,.05,1.3,c,-t+.04,-.95,1.45),[-1,1].forEach(x=>{let L=new nn(.56,1.95,48,1),A=L.attributes.position;for(let C=0;C<A.count;C++)A.setZ(C,.035*Math.sin(A.getX(C)*58));L.computeVertexNormals(),v(L,f,-t+.1,-.95+x*.93,1.18,ve(90).multiply(ge(90)))}),v(new Pe(.013,.013,2.6,12),c,-t+.1,-.95,2.17),y(.05,.86,2.05,l,t-.03,1.5,1.03),[.52,1.45].forEach(x=>y(.02,.6,x>1?.85:.7,c,t-.06,1.5,x)),v(new an(.03,16,12),_(.9,.7,.4,.6),t-.1,1.15,1),v(new Pe(.17,.12,.32,28),m,-t+.5,t-.5,.16,ge(90));for(let x=0;x<15;x++){let L=x*2.4,A=.6+x*37%10/16,C=.12+x*53%10/34,U=new nn(.075,1,1,9),T=U.attributes.position;for(let w=0;w<T.count;w++){let P=T.getY(w)+.5;T.setX(w,T.getX(w)*Math.sin(Math.PI*Math.min(1,P*.92+.08))),T.setZ(w,-C*P*P*1.6),T.setY(w,P*A)}U.computeVertexNormals(),v(U,p,-t+.5,t-.5,.3,ve(L*57).multiply(ge(90)))}return e}function Da(i){let e=new Ri,t=(r,o,a,l,c,h,f,p)=>{let m=new St(new Qi(l,c,h),new on({color:new Xe(f).multiplyScalar(p)}));m.position.set(r,o,a),e.add(m)};e.background=new Xe(723466),t(-1.4,0,3.6,.7,5,.05,16774120,11),t(1.5,.4,3.6,.5,5,.05,16774120,8),t(-4.6,-1,1.6,.05,1.1,2.9,16777215,7),t(4.6,1,1.6,.05,.6,2.9,16777215,6),t(2.2,4.6,1.5,.6,.05,2.9,16742954,12),t(-2.6,4.4,1.5,.35,.05,2.9,16742954,9),t(1.6,-4.7,1.5,.4,.05,2.9,16777215,5),t(-2.4,-4.6,1.5,.4,.05,2.9,16742954,7),t(0,0,-.6,9,9,.05,1708816,1);let n=new Gs(i),s=n.fromScene(e,.02,.1,30,{position:d(0,0,1)}).texture;return n.dispose(),s}var nr=class{constructor(e,t={}){this.rt=new zt(512,512,{type:ln,generateMipmaps:!0,minFilter:ii}),this.cam=new Nt,this.on=!0;let n=256,s=eo(ci(n,n,o=>{o.fillStyle="#777",o.fillRect(0,0,n,n);for(let a=0;a<260;a++){let l=8+Math.random()*46,c=Math.random()*n,h=Math.random()*n,f=Math.random()>.5?255:0;for(let p of[-n,0,n])for(let m of[-n,0,n]){let _=o.createRadialGradient(c+p,h+m,0,c+p,h+m,l);_.addColorStop(0,`rgba(${f},${f},${f},.13)`),_.addColorStop(1,`rgba(${f},${f},${f},0)`),o.fillStyle=_,o.fillRect(c+p-l,h+m-l,2*l,2*l)}}}),1),r=this.m=new $t({color:460295,roughness:.74,metalness:0});this.u={tR:{value:this.rt.texture},tC:{value:s},mR:{value:new nt},k:{value:1}},r.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mR;varying vec4 vR;varying vec2 vF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wp=modelMatrix*vec4(position,1.);vR=mR*wp;vF=wp.xy;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tR,tC;uniform float k;varying vec4 vR;varying vec2 vF;`).replace("#include <color_fragment>","float cl=texture2D(tC,vF*.31).r*.6+texture2D(tC,vF*1.13).r*.4;diffuseColor.rgb*=.55+.9*cl;").replace("#include <opaque_fragment>",`vec2 ru=vR.xy/vR.w;vec3 ng=normalize(vViewPosition);float fr=.10+.75*pow(1.-clamp(dot(ng,normal),0.,1.),2.6);float lod=mix(4.4,1.9,smoothstep(.36,.62,cl));vec3 rf=textureLod(tR,ru,lod).rgb*.6+textureLod(tR,ru,lod+1.).rgb*.4;outgoingLight+=rf*fr*mix(.35,1.,smoothstep(.34,.62,cl))*k;
#include <opaque_fragment>`)},this.mesh=new St(new ca(5.3,64),r),this.mesh.receiveShadow=!0,e.add(this.mesh)}draw(e,t,n){if(this.u.k.value=this.on?1:0,!this.on)return;let s=this.cam,r=f=>d(f.x,f.y,-f.z);s.projectionMatrix.copy(n.projectionMatrix);let o=r(n.getWorldPosition(d(0,0,0))),a=r(n.getWorldDirection(d(0,0,0)));s.up.set(0,0,-1),s.position.copy(o),s.up.copy(r(d(0,1,0).applyQuaternion(n.quaternion))),s.lookAt(o.clone().add(a)),s.updateMatrixWorld(!0),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.u.mR.value.set(-.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.u.mR.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.u.mR.value.multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let l=e.clippingPlanes,c=e.shadowMap.autoUpdate;this.mesh.visible=!1,e.shadowMap.autoUpdate=!1,e.clippingPlanes=[new vn(d(0,0,1),0)];let h=e.getRenderTarget();e.setRenderTarget(this.rt),e.clear(),e.render(t,s),e.setRenderTarget(h),e.clippingPlanes=l,e.shadowMap.autoUpdate=c,this.mesh.visible=!0}};function uf(i){let e=new Nn({color:5592669,roughness:.46,metalness:.38,side:bn,clearcoat:.35,clearcoatRoughness:.32}),t=i.groups.length,n=e.userData.u={heat:{value:new Float32Array(t)},tm:{value:0},burn:{value:.5},pump:{value:.006},pick:{value:0},lit:{value:-1},side:{value:0},air:{value:0},chest:{value:i.P.spine_05.y}},s=i.groups.indexOf("bone"),r=i.groups.indexOf("tendon"),o=i.groups.indexOf("shell");return e.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 shade;attribute vec3 rest,swell,g3,w3;uniform float heat[${t}];uniform float pump,lit,side,air,chest;varying float vH,vS,vG,vB,vK,vL;varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=heat[int(g3.x+.5)]*w3.x+heat[int(g3.y+.5)]*w3.y+heat[int(g3.z+.5)]*w3.z;vH*=side==0.?1.:mix(.0,1.,smoothstep(-.012,.012,rest.x*side));vS=shade.x;vB=shade.y;vG=g3.x;vL=step(abs(g3.x-lit),.5)*w3.x+step(abs(g3.y-lit),.5)*w3.y+step(abs(g3.z-lit),.5)*w3.z;vK=step(abs(g3.x-18.),.5)*w3.x+step(abs(g3.y-18.),.5)*w3.y+step(abs(g3.z-18.),.5)*w3.z;vP=rest;transformed+=swell*vH*pump;{vec3 rc=(rest-vec3(0.,chest,.12))/vec3(.15,.13,.13),bc=(rest-vec3(0.,chest-.2,.13))/vec3(.12,.11,.12);transformed+=swell*air*(.0085*exp(-dot(rc,rc))+.0065*exp(-dot(bc,bc)));}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float tm,burn,pick;varying float vH,vS,vG,vB,vK,vL;varying vec3 vP;float hh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,97.7)))*43758.5);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>","float isB=vB;float isS=clamp(vK*1.5,0.,1.);float ao=mix(vS,1.,isS);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.076,.084),isB);diffuseColor.rgb*=mix(.16,1.,ao*ao);float sel=vL;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),sel*.55);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.13,.05),clamp(vH*1.5,0.,1.));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectSpecular*=mix(.2,1.,ao)*(1.-.6*clamp(vH,0.,1.));reflectedLight.directSpecular*=1.-.55*clamp(vH,0.,1.);reflectedLight.indirectDiffuse*=mix(.35,1.,ao);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float nv=clamp(dot(normalize(vViewPosition),normalize(vNormal)),0.,1.);float fib=.72+.28*sin(vP.x*620.+ns(vP*vec3(60.,9.,60.))*9.);float run=ns(vec3(vP.x*22.,vP.y*13.-tm*.55,vP.z*22.));
float form=ao*ao*ao;float I=vH*(.22+.78*form)*(.38+.62*nv*nv)*mix(1.,fib,.42)*(.78+.44*run);vec3 fire=mix(vec3(.42,.012,.0),vec3(1.,.13,.008),smoothstep(.04,.5,I));fire=mix(fire,vec3(1.,.36,.05),smoothstep(.55,1.25,I*(.7+.5*burn)));totalEmissiveRadiance+=fire*I*(.85+.95*burn);`).replace("#include <opaque_fragment>",`outgoingLight=vec3(outgoingLight.r>0.?min(outgoingLight.r,9.):0.,outgoingLight.g>0.?min(outgoingLight.g,9.):0.,outgoingLight.b>0.?min(outgoingLight.b,9.):0.);
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if(pick>.5)gl_FragColor=vec4(vG/255.,0.,0.,1.);`)},e}var ir=Math.PI/180;function Ua(i,e=[]){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=[],r=o=>{if(!e.includes(o)){if(o.isMesh&&!o.material.transparent){let a=o.material.uuid+o.castShadow,l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let c in l.attributes)["position","normal","uv"].includes(c)||l.deleteAttribute(c);l.applyMatrix4(t.clone().multiply(o.matrixWorld)),n.has(a)||n.set(a,{m:o.material,s:o.castShadow,g:[]}),n.get(a).g.push(l),s.push(o)}o.children.forEach(r)}};r(i),s.forEach(o=>{o.parent.remove(o),o.geometry.dispose()}),n.forEach(o=>{let a=new St(Qd(o.g),o.m);a.castShadow=o.s,a.receiveShadow=!0,i.add(a)})}var Na=class{constructor(e,t={}){let n=this.R=new Ws({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.still});n.shadowMap.enabled=!0,n.shadowMap.type=Zr,n.toneMapping=ns,n.toneMappingExposure=1.15,e.append(n.domElement),this.el=e;let s=this.S=new Ri;s.background=new Xe(394501),s.fog=new qs(460037,5,13),s.environment=Da(n),s.environmentIntensity=.66,Ua(this.gymG=La(s)),this.floor=new nr(s),this.cam=new Nt(27,1,.1,30),this.cam.up.set(0,0,1);let r=this.key=new Js(16771798,78,9,.5,.7,2);r.position.set(-1.5,-1.6,3.9),r.target.position.set(0,0,.5),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.near=1,r.shadow.camera.far=8,r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.radius=4,this.rim=new li(16747077,1.9),this.rim2=new li(16777215,1.5),this.fill=new li(16771804,.62),s.add(r,r.target,this.rim,this.rim2,this.fill,this.rim.target,this.rim2.target,this.fill.target),this.heatLight=new pa(16734740,0,1.6,2),s.add(this.heatLight),this.view={az:100,el:14,dist:3.4,c:d(0,0,.7)},this.dpr=Math.min(t.dpr||devicePixelRatio||1,2),this.bodies={},this.size()}place(e){!!this.home!=!!e&&(this.home=e,e&&!this.houseG&&(this.houseG=hf(this.S),Ua(this.houseG)),this.gymG.visible=this.floor.on=this.floor.mesh.visible=!e,this.houseG&&(this.houseG.visible=!!e),this.S.background.set(e?1182729:394501),this.S.fog.near=e?40:5,this.S.fog.far=e?60:13,this.key.intensity=e?58:78,this.fill.intensity=e?.95:.62,this.S.environmentIntensity=e?.8:.66)}size(){let e=this.el.clientWidth||1,t=this.el.clientHeight||1,n=this.dpx=this.box?Math.min(this.dpr,1.6):this.dpr;this.R.setPixelRatio(n),this.R.setSize(e,t),this.R.domElement.style.width=this.R.domElement.style.height="100%",this.cam.aspect=e/t,this.lens(),this.fx&&this.fx.dispose();let s=new zt(1,1,{type:ln,samples:4}),r=this.fx=new Sa(this.R,s);r.setPixelRatio(n),r.setSize(e,t),r.addPass(new Ta(this.S,this.cam)),this.bloom=new js(new le(e/2,t/2),.3,.6,1.25),r.addPass(this.bloom),r.addPass(new Ea)}lens(){let e=this.el.clientWidth||1,t=this.el.clientHeight||1,n=this.box;this.off_y=n?Math.round(t/2-n.top-n.h/2):0,this.cam.fov=this.fov=n?2*Math.atan(Math.tan(13.5*ir)*t/n.h)/ir:27,n?this.cam.setViewOffset(e,t,0,this.off_y,e,t):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix()}async body(e,t){if(!this.bodies[e]){let n=await lf(t);if(n.mat=n.mesh.material=uf(n),e==="f"){let s=new Nn({color:2302759,roughness:.6,metalness:.2}),r=new St(new an(.043,40,28),s),o=new St(new Ci(.026,.0065,12,40),new $t({color:16738842,roughness:.5})),a=n.nodes[n.i("head")],l=n.P.head,c=d(0,1.493,.012);r.position.copy(c).sub(l),r.scale.set(1,.9,1),o.position.copy(d(0,1.468,.032)).sub(l),o.quaternion.setFromUnitVectors(d(0,0,1),d(0,.75,-.62).normalize()),r.castShadow=o.castShadow=!0,a.add(r,o)}this.bodies[e]=n}return this.bodies[e]}async set(e,t,n){let s=await this.body(t,n);this.B&&this.S.remove(this.B.group),this.g&&this.S.remove(this.g),this.B=s,this.m=e,this.off=null;let r=s.scale=.8/(s.TH+s.SH),o=s.P;s.b={TH:s.TH*r,SH:s.SH*r,UA:s.UA*r,FA:s.FA*r,arm:(s.UA+s.FA)*r,leg:.8+(o.foot_l.y-s.sole)*r,sx:o.upper_arm_l.x*r,su:(o.upper_arm_l.y-s.hipMid.y)*r},this.S.add(s.group),this.g=new st,this.kit=e.build(this.g,s,l=>{let c=e.pose(l,s.b);return this.solve(c),c},this.home);let a=[];this.g.traverse(l=>l.userData.moves&&a.push(l)),Ua(this.g,a),a.forEach(l=>Ua(l)),this.S.add(this.g),this.p=-1,this.put(0)}put(e){if(e===this.p)return;this.p=e;let t=this.m.pose(e,this.B.b);this.H=this.solve(t),this.m.after(this.kit,t,this.H)}solve(e){let t=this.B,n=Object.entries(e.hands).filter(r=>r[1].grab);n.forEach(([r,o])=>{e.hands[r]={...o,p:o.grab.clone().add(this.off?.[r]||new N)}});let s=t.pose(e);for(let r=0;r<(n.length?3:0);r++)n.forEach(([o,a])=>e.hands[o].p.add(a.grab.clone().sub(s["fist."+o]))),s=t.pose(e);return n.length&&(this.off=Object.fromEntries(n.map(([r,o])=>[r,e.hands[r].p.clone().sub(o.grab)]))),t.lastH=s,s}heat(e){let t=this.B.mat.userData.u.heat.value;t.fill(0);let n=0;for(let a in e)t[this.B.groups.indexOf(a)]=e[a],n=Math.max(n,e[a]);let s=new N,r=new N,o=this.hot||["thigh_l","thigh_r","shin_l","shin_r"];o.forEach(a=>s.add(this.B.nodes[this.B.i(a)].getWorldPosition(r))),s.multiplyScalar(1/o.length),r.copy(this.cam.position).sub(s).normalize(),this.heatLight.position.copy(s).addScaledVector(r,.24),this.heatLight.intensity=n*.34}look(){let{az:e,el:t,dist:n,c:s}=this.view,r=e*ir,o=t*ir,a=d(Math.sin(r)*Math.cos(o),-Math.cos(r)*Math.cos(o),Math.sin(o)),l=d(Math.cos(r),Math.sin(r),0),c=this.cam,h=n;if(!this.home){let m=a.x*a.x+a.y*a.y,_=s.x*a.x+s.y*a.y,v=s.x*s.x+s.y*s.y-24,y=(-_+Math.sqrt(Math.max(0,_*_-m*v)))/m;h=Math.min(n,y)}let f=2*Math.atan(Math.tan((this.fov||27)*ir/2)*n/h)/ir;Math.abs(f-c.fov)>.01&&(c.fov=f,c.updateProjectionMatrix()),c.position.copy(s).addScaledVector(a,h),c.position.z=Math.max(.12,c.position.z),c.lookAt(s),c.updateMatrixWorld(!0);let p=(m,_,v,y)=>{m.position.copy(s).addScaledVector(a,y).addScaledVector(l,_),m.position.z+=v,m.target.position.copy(s)};p(this.rim,2.6,1.7,-2.4),p(this.rim2,-2.8,2.2,-1.6),p(this.fill,-1.5,1,3)}draw(e){let t=this.B.mat.userData.u;t.tm.value=e,this.look(),this.R.shadowMap.needsUpdate=!0,this.n=(this.n||0)+1,!this.home&&(!this.lazy||this.n%2)&&this.floor.draw(this.R,this.S,this.cam),this.fx.render()}pick(e,t){let n=this.B.mat.userData.u,s=this.el.clientWidth,r=this.el.clientHeight;this.prt||(this.prt=new zt(1,1));let o=this.R.toneMapping,a=this.S.background;this.cam.setViewOffset(s,r,e,t+(this.off_y||0),1,1),n.pick.value=1,this.R.toneMapping=qn,this.R.setRenderTarget(this.prt),this.S.background=null;let l=[];this.S.children.forEach(h=>{h!==this.B.group&&!h.isLight&&h.visible&&(l.push(h),h.visible=!1)}),this.R.setClearColor(0,0),this.R.clear(),this.R.render(this.S,this.cam);let c=new Uint8Array(4);return this.R.readRenderTargetPixels(this.prt,0,0,1,1,c),l.forEach(h=>h.visible=!0),this.R.setRenderTarget(null),this.S.background=a,this.R.toneMapping=o,n.pick.value=0,this.lens(),c[3]?this.B.groups[c[0]]:null}};var ae=(i,e,t)=>i+(e-i)*t,Qe=Math.PI/180,Ft=(i,e,t)=>i.clone().lerp(e,t),sr=d(1,0,0),je=i=>({L:i,R:{...i,grab:d(-i.grab.x,i.grab.y,i.grab.z)}}),wt=i=>({L:i(1),R:i(-1)}),pn=i=>i["fist.L"].clone().add(i["fist.R"]).multiplyScalar(.5),Yn=(i=.14,e=0,t=10,n=0)=>wt(s=>({p:d(s*i,e,.069+n),q:ve(s*t),pole:d(.25,-1,.1)})),ct=(i,e,t,n=0)=>e.clone().add(Ve(ge(t),d(i.sx+n,0,i.su))),_t=class i extends Ui{part(e){let t=new st;return t.userData.moves=1,this.g.add(t),e&&e(new i(t)),t.to=(n,s)=>{t.position.copy(n),s&&t.quaternion.copy(s)},t}line(e,t){let n=this.part(s=>{s.add(new Pe(e,e,1,14),t).quaternion.copy(ge(90))});return n.set=(s,r)=>{let o=r.clone().sub(s),a=o.length();n.position.copy(s).add(r).multiplyScalar(.5),n.quaternion.copy(Et(d(0,0,1),o)),n.scale.set(1,1,Math.max(a,.001))},n}foot(e,t,n=.1,s=.09){this.box(n,s,.016,"rubber",d(e,t,.008),null,.006)}post(e,t,n,s,r=.06,o=.07){this.box(r,o,s-n,"frame",d(e,t,(n+s)/2),null,.01)}bar(e,t,n=.06,s=.06){return this.beam(e,t,n,s)}rail(e,t,n,s,r=.06,o=.06){this.box(Math.abs(t-e),o,r,"frame",d((e+t)/2,n,s),null,.01)}stack(e,t,n=2.02,s=13,r=5){[-1,1].forEach(p=>{this.post(e+p*.17,t,.05,n,.05,.09),this.tube(d(e+p*.07,t,.1),d(e+p*.07,t,n-.05),.009,"steel"),this.foot(e+p*.17,t-.16),this.foot(e+p*.17,t+.16),this.box(.06,.44,.05,"frame",d(e+p*.17,t,.04),null,.01)}),this.rail(e-.17-.025,e+.17+.025,t,n,.06,.09),this.rail(e-.17,e+.17,t,.05,.05,.12);let a=(p,m)=>{p.box(.25,.125,.036,"dark",d(0,0,m*.041),null,.004),p.box(.05,.004,.012,m===r?"orange":"steel",d(0,-.0635,m*.041),null,.001)},l=.1;for(let p=0;p<s-r-1;p++){this.g.updateMatrixWorld();let m=new i(new st);m.g.position.set(e,t,l+p*.041),this.g.add(m.g),a(m,0)}let c=this.part(p=>{for(let m=s-r-1;m<s;m++){let _=new st;_.position.z=m*.041,p.g.add(_),new i(_).box(.25,.125,.036,"dark",null,null,.004),new i(_).box(.05,.004,.012,m===s-r-1?"orange":"steel",d(0,-.0635,0),null,.001)}p.box(.05,.05,.05,"steel",d(0,0,s*.041+.005),null,.006)}),h=this.line(.005,"cable"),f=l+s*.041+.03;return p=>{p=Math.max(0,Math.min(n-f-.12,p)),c.to(d(e,t,l+p)),h.set(d(e,t,f+p),d(e,t,n))}}tower(e,t,n=0){let s=Math.sign(e)||-1,r=e+s*.19,o=this.stack(n,r);[-1,1].forEach(f=>{}),this.post(n,e+s*.065,.05,2.02,.07,.05),this.box(.07,.2,.05,"frame",d(n,e+s*.12,.04),null,.008),this.box(.07,.2,.06,"frame",d(n,e+s*.12,2.02),null,.008),this.box(.1,.08,.13,"dark",d(n,e+s*.065,t),null,.01),this.box(.104,.02,.02,"orange",d(n,e+s*.03,t+.075),null,.004),[-1,1].forEach(f=>this.box(.008,.09,.07,"steel",d(n+f*.024,e+s*0,t),null,.003)),this.add(new Pe(.04,.04,.026,32),"dark",d(n,e,t),ve(90)),this.add(new Pe(.012,.012,.06,20),"steel",d(n,e,t),ve(90));let a=this.line(.0055,"cable"),l=d(n,e-s*.03,t),c=d(n,e,t),h=null;return{P:c,reset:()=>{h=null},pull:f=>{let p=f.distanceTo(c);h=h==null?p:Math.min(h,p),a.set(c.clone().add(f.clone().sub(c).normalize().multiplyScalar(.03)),f),o(p-h)}}}grip(e,t=.0165){this.add(new Pt(t,e,6,22),"rubber",d(0,0,0),ve(90))}db(e=1){return this.part(t=>{t.tube(d(-.075*e,0,0),d(.075*e,0,0),.0155,"steel"),[-1,1].forEach(n=>{let s=(r,o,a,l)=>t.add(new Pe(o,o,a,6),l,d(n*r,0,0),ve(90));s(.082*e,.042*e,.014*e,"dark"),s(.125*e,.061*e,.072*e,"dark"),s(.128*e,.0622*e,.013*e,"orange"),s(.166*e,.05*e,.012*e,"dark")})})}dbs(e=1){let t=this.db(e),n=this.db(e);return s=>{[[t,"L"],[n,"R"]].forEach(([r,o])=>{r.to(s["fist."+o],Et(sr,s["kn."+o]))})}}bench(e,t,n,s=.29){let r=Math.abs(t-e),o=(e+t)/2;this.cushion(s,r,.075,d(0,o,n),ge(-90)),[e,t].forEach((a,l)=>{let c=l?-1:1,h=Math.sign(t-e)*c*.14;this.post(0,a+h,.05,n-.09,.07,.07),this.rail(-.21,.21,a+h,.03,.05,.07),[-1,1].forEach(f=>this.foot(f*.2,a+h))}),this.beam(d(0,e,n-.115),d(0,t,n-.115),.07,.05),this.beam(d(0,e+Math.sign(t-e)*.14,.06),d(0,t-Math.sign(t-e)*.14,.06),.06,.05)}};function rr(i,e,t,n={}){let s=t.hip,r=t.T||0,o=ge(r),a=Ve(o,d(0,0,1)),l=Ve(o,d(0,1,0)),c=-e.reach(s,d(0,0,-1),p=>Math.abs(p.x)<.2&&p.y>s.y-.1&&p.y<s.y+.14)+.008,h=s.z+c,f=s.y-.1;if(i.cushion(.4,n.seat||.36,.08,d(0,f+(n.sy||0),h),ge(-90)),i.post(0,f,.05,h-.1,.09,.09),!n.noback){let p=e.reach(s,l,y=>{let g=y.clone().sub(s).dot(a);return g>.15&&g<.5&&Math.abs(y.x)<.14})-.006,m=n.back||.66,_=s.clone().addScaledVector(l,p).addScaledVector(a,.12+m/2);i.cushion(.34,m,.08,_,o);let v=y=>s.clone().addScaledVector(l,p+.12).addScaledVector(a,y);return i.beam(v(.1),v(.12+m-.06),.08,.055),i.beam(d(0,f,h-.12),v(.14),.07,.055),{sz:h,sy:f,bb:v,d:p}}return{sz:h,sy:f}}var Cn=d(0,.3,.42),or=d(0,-.7071,.7071),kx=d(0,.7071,.7071),Ah=-52,Fa=ge(Ah),to=Ve(Fa,d(0,0,1)),no=Ve(Fa,d(0,1,0)),hi=(i,e,t=0)=>Cn.clone().addScaledVector(or,i).addScaledVector(kx,e).add(d(t,0,0)),Ox=i=>({L:{...i,p:i.p},R:{...i,p:d(-i.p.x,i.p.y,i.p.z)}}),Ba={sole:.069,pose(i){let e=Kr(.775,.47,i),t=hi(e,.045);return{hip:Cn,T:Ah,C:Ah+3,neck:-30,feet:Object.fromEntries([["L",1],["R",-1]].map(([n,s])=>[n,{p:d(s*.145,t.y,t.z),q:ve(s*10).premultiply(ge(-135)),pole:d(.36,.7,.7)}])),hands:Ox({p:d(.29,.13,.475),grip:d(0,.25,1),pole:d(.55,1,-.2)}),at:t.addScaledVector(or,this.sole)}},build(i,e){let t=new Ui(i),n=e.pose(this.pose(.6)),s=e.reach(Cn,no,b=>{let M=b.clone().sub(Cn).dot(to);return M>.12&&M<.5&&Math.abs(b.x)<.14})-.006,r=ge(20),o=Ve(r,d(0,0,-1)),a=e.reach(Cn,o,b=>b.y>.12&&b.y<.5&&Math.abs(b.x)<.2&&b.clone().sub(Cn).dot(or)<.12)-.008,l=e.reach(Cn,no,b=>b.clone().sub(Cn).dot(to)>.72)-.004;t.cushion(.44,.66,.085,Cn.clone().addScaledVector(no,s).addScaledVector(to,.4),Fa),t.cushion(.27,.19,.07,Cn.clone().addScaledVector(no,l).addScaledVector(to,.86),Fa);let c=Cn.clone().addScaledVector(o,a).add(d(0,-.06,0)).addScaledVector(Ve(r,d(0,1,0)),0);t.cushion(.42,.34,.085,c,r.clone().multiply(ge(-90)));let h=b=>Cn.clone().addScaledVector(no,s+.14).addScaledVector(to,b);t.beam(h(.06),h(.96),.09,.06),t.beam(h(.86),d(0,h(.86).y+.02,.05),.07,.06),t.beam(c.clone().addScaledVector(o,.12),d(0,c.y-.02,.05),.09,.07),t.beam(c.clone().addScaledVector(o,.125).add(d(0,-.1,0)),h(.1),.07,.05);let f=h(.86).y+.06,p=.345,m=hi(1.32,-.3).y;[-1,1].forEach(b=>{t.box(.075,f-m+.2,.06,"frame",d(b*p,(f+m)/2,.036),null,.012),[m-.06,f+.06].forEach(A=>t.box(.1,.09,.016,"rubber",d(b*p,A,.008),null,.006));let M=hi(-.2,-.3,b*p),x=hi(1.32,-.3,b*p);t.tube(M,x,.0225,"steel"),t.beam(hi(-.16,-.375,b*p),hi(1.3,-.375,b*p),.06,.05),[.02,.62,1.24].forEach(A=>t.box(.03,.05,.08,"frame",hi(A,-.338,b*p),ge(45),.005)),t.beam(x.clone().add(d(0,-.02,.03)),d(b*p,m-.02,.05),.07,.07);let L=hi(1.12,-.3,b*p);t.add(new Pe(.036,.036,.05,32),"rubber",L,Et(d(0,1,0),or)),t.add(new Pe(.037,.037,.012,32),"orange",L.clone().addScaledVector(or,-.031),Et(d(0,1,0),or))}),[m-0,f].forEach(b=>t.box(2*p,.07,.055,"frame",d(0,b,.036),null,.01)),t.box(2*p,.06,.055,"frame",d(0,c.y-.02,.036),null,.01);let _=hi(1.29,-.3).add(d(0,-.03,.03));t.box(2*p+.07,.07,.07,"frame",_,null,.012),["L","R"].forEach(b=>{let M=n["kn."+b].clone();M.z<0&&M.negate();let x=n["fist."+b].clone().addScaledVector(M,-.022),L=Et(d(0,1,0),M),A=x.clone().addScaledVector(M,-.07),C=d(x.x*1.02,x.y-.01,.2);t.add(new Pt(.0165,.105,6,24),"rubber",x,L),t.add(new Pe(.02,.02,.012,24),"orange",A,L),t.tube(A,C,.013,"steel"),t.beam(C.clone().add(d(0,0,.02)),d(Math.sign(x.x)*p,x.y-.01,.06),.05,.05)});let v=new st;v.userData.moves=1,i.add(v),v.quaternion.copy(ge(45));let y=new Ui(v),g=.02;return y.box(.72,.5,g,"tread",d(0,0,g/2),null,.006),[-1,1].forEach(b=>{y.box(.03,.54,.05,"frame",d(b*.37,0,.018),null,.008),y.box(.05,.5,.05,"frame",d(b*.2,0,.045),null,.008),y.box(.03,.3,.36,"frame",d(b*p,-.2,.2),null,.012),y.box(.004,.03,.3,"orange",d(b*(p+.016),-.14,.2),null,.002),[.07,.33].forEach(L=>{y.add(new Pe(.042,.042,.1,32),"dark",d(b*p,-.345,L),ge(90)),y.add(new Pe(.0435,.0435,.014,32),"steel",d(b*p,-.345,L-.045),ge(90))}),y.tube(d(b*.36,-.07,.25),d(b*.62,-.07,.25),.024,"steel"),y.add(new Pe(.045,.045,.016,32),"dark",d(b*.395,-.07,.25),ve(90));let M=new st;M.position.set(0,-.07,.25),v.add(M);let x=new Ui(M);x.plate(b*.432),x.plate(b*.48),y.add(new Pe(.04,.04,.03,32),"orange",d(b*.52,-.07,.25),ve(90))}),y.box(.76,.03,.05,"frame",d(0,.255,.018),null,.008),y.box(.76,.03,.05,"frame",d(0,-.255,.018),null,.008),y.box(.7,.07,.07,"frame",d(0,-.07,.25),null,.012),y.box(.7,.06,.06,"frame",d(0,.1,.09),null,.012),[-1,1].forEach(b=>y.beam(d(b*.2,.1,.1),d(b*.2,-.07,.24),.05,.05)),b=>{v.position.copy(b.at).add(Ve(ge(45),d(0,.045,0)))}},after:(i,e)=>i(e)};var ar=d(0,0,-1),Bt={pro:d(-1,0,0),sup:d(1,0,0),neu:d(0,-1,0)},rt=class extends _t{constructor(e){super(e);let t=this.m;if(!t.wood){let n=s=>new $t(s);t.wood=n({color:6964007,roughness:.55}),t.mat=n({color:1907484,roughness:.86,bumpMap:t.rubber.bumpMap,bumpScale:.6}),t.cloth=n({color:2369067,roughness:.9,bumpMap:t.rubber.bumpMap,bumpScale:.9}),t.towel=n({color:9275264,roughness:.98,bumpMap:t.rubber.bumpMap,bumpScale:1.4}),t.water=new Nn({color:11125967,roughness:.08,metalness:0,transparent:!0,opacity:.5,clearcoat:1})}}mat_(e=0,t=1.85){this.box(.68,t,.014,"mat",d(0,e,.007),null,.005),[-1,1].forEach(n=>this.box(.68,.012,.0145,"orange",d(0,e+n*(t/2-.05),.0075),null,.002))}chair(e,t,n=1,s=.45){this.box(.42,.41,.032,"wood",d(e,t,s-.016),null,.012),[-1,1].forEach(r=>{this.tube(d(e+r*.19,t-n*.18,0),d(e+r*.175,t-n*.165,s-.03),.017,"wood"),this.tube(d(e+r*.19,t+n*.2,0),d(e+r*.175,t+n*.18,s-.02),.017,"wood"),this.tube(d(e+r*.175,t+n*.18,s-.02),d(e+r*.165,t+n*.235,s+.46),.016,"wood"),this.tube(d(e+r*.183,t-.17,.2),d(e+r*.183,t+.18,.2),.01,"wood")}),[.18,.31,.43].forEach(r=>this.box(.34,.018,.06,"wood",d(e,t+n*(.184+r*.115),s+r),null,.006)),this.tube(d(e-.18,t,.2),d(e+.18,t,.2),.01,"wood")}table(e,t){this.box(1.15,.68,.036,"wood",d(0,e,t-.018),null,.01),this.box(1,.54,.08,"wood",d(0,e,t-.075),null,.004),[-1,1].forEach(n=>[-1,1].forEach(s=>this.box(.06,.06,t-.04,"wood",d(n*.5,e+s*.28,(t-.04)/2),null,.006)))}bag(){return this.part(e=>{let t=e.box(.29,.17,.4,"cloth",d(0,0,-.26),null,.075);e.box(.23,.07,.21,"cloth",d(0,-.1,-.33),null,.034),e.box(.19,.004,.009,"orange",d(0,-.136,-.245),null,.001),e.box(.262,.176,.008,"orange",d(0,0,-.125),null,.003),[-1,1].forEach(n=>{e.tube(d(n*.09,0,-.075),d(n*.055,0,0),.011,"cloth"),e.box(.035,.014,.3,"cloth",d(n*.075,.094,-.25),null,.005)}),e.tube(d(-.06,0,0),d(.06,0,0),.0135,"cloth")})}bottle(){return this.part(e=>{let t=[[0,-.15],[.04,-.15],[.048,-.142],[.048,.06],[.044,.085],[.03,.115],[.015,.135],[.013,.15]].map(n=>new le(...n));e.add(new ai(t,36),"water",d(.01,0,0),ve(-90)).castShadow=!0,e.add(new Pe(.049,.049,.075,36,1,!0),"orange",d(-.03,0,0),ve(90)),e.add(new Pe(.017,.017,.022,28),"orange",d(.168,0,0),ve(90))})}bottles(){let e=this.bottle(),t=this.bottle();return n=>[[e,"L"],[t,"R"]].forEach(([s,r])=>s.to(n["fist."+r],Et(sr,n["kn."+r])))}},mn=(i,e=2,t=.12)=>({hip:d(0,0,i.leg-.014),T:e,neck:0,feet:Yn(t)}),df=i=>wt(e=>({p:d(e*.165,i.y+.02,i.z+.07),flat:{dir:d(-.35,-.8,-.35),n:d(-1,0,-.2)},pole:d(1,.55,0)})),ka=(i,e=.3)=>wt(t=>({p:d(t*e,i,.05),flat:{dir:d(.12,-1,0),n:ar},pole:d(1,.2,0)})),zx=d(0,-.105,-.069),ff=(i,e,t=0)=>{let n=ve(t).multiply(ge(e));return{p:i.clone().sub(Ve(n,zx)),q:n,toe:e>0?-e:0}},mf=(i,e)=>i.to(pn(e)),Hx=(i,e,t,n)=>{let r=i+.04,o=t.leg-.069+t.su-.005,a=r+t.arm*.985,l=i+.19,c=Math.sqrt(o*o-(a-.127)**2),h=ae(a,l,e),f=c-Math.sqrt(o*o-(h-.127)**2),p=d(0,f-c,h-.127).normalize(),m=Math.atan2(-p.y,p.z)/Qe;return{hip:d(0,c,.127).addScaledVector(p,t.leg-.074),T:m,neck:m-14,toein:16,feet:wt(v=>({p:d(v*.09,c,.127),q:ge(Math.min(88,m+2)),toe:-58,pole:d(.05,-.4,-1)})),hands:wt(v=>({p:d(v*n.x,-.02,r),flat:{dir:d(n.in||0,-1,0),n:ar},pole:n.pole}))}},Rh=(i,e,t=.27)=>({pose:(n,s)=>Hx(i||.014,n,s,{x:t,in:t<.2?.35:-.1,pole:t<.2?d(.2,.25,-1):d(.85,.25,-.8)}),build(n){let s=new rt(n);return e==="table"?s.table(-.27,i):e==="chair"?s.chair(-0,-.17,-1,i):s.mat_(.55,1.95),0},after(){}}),io=(i,e,t=73)=>{let n=ae(3,t,i);return{hip:d(0,ae(0,.2,i),ae(e.leg-.014,e.leg-.07,i)),T:n,C:n-2,neck:n*.72,feet:Yn(.115)}},so=(i,e=62)=>({hip:d(0,.17,i.leg-.075),T:e,C:e-3,neck:38,feet:Yn(.13)}),ss=(i,e,t,n)=>d(t,n,e.z-Math.sqrt(Math.max(.05,(i.arm+.05)**2-(e.y-n)**2-(i.sx-t)**2))),pf=i=>({pose(e,t){let n=so(t),s=ct(t,n.hip,n.T),r=ge(n.T),o=.045,a=ss(t,s,o,s.y+.03),l=s.clone().add(Ve(r,d(0,-.2,i?-.3:-.16)));return{...n,hands:je({grab:Ft(a,d(o,l.y,l.z),e),grip:Bt.pro,pole:i?d(.35,.9,.2):d(1,.5,.35),scap:ae(.3,-.5,e)})}},build:e=>new rt(e).bag(),after:(e,t,n)=>mf(e,n)}),ui={squat:{pose(i,e){let t=ae(3,36,i),n=d(0,ae(-.01,.23,i),ae(e.leg-.02,.44,i)),s=ct(e,n,t);return{hip:n,T:t,neck:t*.35,feet:wt(r=>({p:d(r*.19,0,.069),q:ve(r*22),pole:d(.45,-1,.1)})),hands:wt(r=>({p:d(r*.05,s.y-ae(.24,.3,i),s.z-ae(.12,.1,i)),grip:d(-.3,-.7,.6),pole:d(.7,.2,-1),curl:.55}))}},build(i){return new rt(i).mat_(.05,1.5),0},after(){}},splitchair:{pose(i,e){let t=d(0,ae(.05,.13,i),ae(e.leg-.045,.5,i)),n=ae(5,13,i);return{hip:t,T:n,neck:n*.2,feet:{L:{p:d(.1,-.26,.069),q:ve(4),pole:d(.1,-1,.1)},R:{p:d(-.1,.58,.5),q:ge(172),pole:d(.05,-1,-.6)}},hands:df(t)}},build(i,e,t){t(.5);let n=.5-e.reach(d(-.1,.63,.5),ar,s=>s.y>.6&&s.x<-.02&&s.z<.6&&s.y<.9)+.004;return new rt(i).chair(-.05,.76,1,n),0},after(){}},lunge:{pose(i,e){let t=d(0,ae(0,.2,i),ae(e.leg-.02,.47,i)),n=ae(2,9,i),s=Math.min(1,i*3),r=ae(0,.62,i),o=Math.sin(Math.PI*Math.min(1,i))*.05*(1-i),a=ff(d(-.1,r-.105,.012+o),ae(0,58,s));return a.pole=d(.05,-1,-.15),{hip:t,T:n,neck:2,feet:{L:{p:d(.1,0,.069),q:ve(4),pole:d(.1,-1,.1)},R:a},hands:df(t)}},build(i){return new rt(i).mat_(.25,1.85),0},after(){}},bridge:{pose(i,e){let t=d(0,.45,.115),n=ae(1,33,i)*Qe,s=t.clone().add(d(0,-Math.cos(n)*e.su,Math.sin(n)*e.su)),r=ae(24,34,i)*Qe,o=e.leg-.085;return{hip:s,T:-90-n/Qe,C:-90-n/Qe*.7,neck:-84,feet:{L:{p:d(.1,-.42,.083),q:ve(4),pole:d(.1,-.5,1)},R:{p:s.clone().add(d(-.1,-Math.cos(r)*o,Math.sin(r)*o)),pt:-6,pole:d(0,.4,1)}},hands:ka(.03)}},build(i){return new rt(i).mat_(.1,1.95),0},after(){}},towelcurl:{pose(i,e){let t=d(0,.45,.115),n=ae(.2,.36,i),s=Math.asin((n-.115)/e.su),r=t.clone().add(d(0,-Math.cos(s)*e.su,Math.sin(s)*e.su)),o=ae(-.72,-.33,i);return{hip:r,T:-90-s/Qe,C:-90-s/Qe*.7,neck:-84,y:o,feet:wt(a=>({p:d(a*.1,o,.118),q:ge(ae(-66,-34,i)),pole:d(.05,-.3,1)})),hands:ka(.03)}},build(i){let e=new rt(i);return e.box(.68,.95,.014,"mat",d(0,.42,.007),null,.005),e.part(t=>{t.box(.42,.26,.022,"towel",null,null,.01),[-1,1].forEach(n=>t.box(.012,.262,.0225,"orange",d(n*.17,0,0),null,.003))})},after(i,e){i.position.set(0,e.y+.04,.012)}},pushtable:Rh(.76,"table"),pushchair:Rh(.46,"chair",.17),pushclose:Rh(0,"",.1),pike:{pose(i,e){let t=d(0,.72,.127),n=e.leg-.074,s=e.su,r=Ft(d(0,.08,.5),d(0,-.05,.25),i),o=r.clone().sub(t),a=o.length(),l=o.normalize(),c=Math.min((n*n-s*s+a*a)/(2*a),n),h=Math.sqrt(Math.max(0,n*n-c*c)),f=d(0,0,1).addScaledVector(l,-l.z).normalize(),p=t.clone().addScaledVector(l,c).addScaledVector(f,h),m=r.clone().sub(p),_=Math.atan2(-m.y,m.z)/Qe;return{hip:p,T:_,neck:_+8,toein:14,feet:wt(v=>({p:d(v*.1,t.y,t.z),q:ge(50),toe:-50,pole:d(.05,-1,-.4)})),hands:wt(v=>({p:d(v*.24,-.1,.052),flat:{dir:d(-.12,-1,0),n:ar},pole:d(.8,.8,.4)}))}},build(i){return new rt(i).mat_(.3,1.7),0},after(){}},calf:{pose(i,e){let t=ae(-20,38,i),n=o=>({...ff(d(o*.105,-.105,.162),t),pole:d(.1,-1,.1)}),s=n(1),r=d(0,0,s.p.z+e.leg-.069-.012);return{hip:r,T:1,neck:0,feet:{L:s,R:n(-1)},hands:{L:{p:d(e.sx+.03,0,r.z+e.su-e.arm+.012),grip:Bt.neu,pole:d(.35,1,-.2),curl:.2},R:{p:d(-.33,-.24,1.06-.02),flat:{dir:d(.1,-1,0),n:ar},pole:d(.5,.8,-.6)}}}},build(i,e,t,n){let s=new rt(i),r=n?"wood":"dark";return s.box(.62,.34,.15,r,d(0,-.23,.075),null,.012),s.box(.622,.012,.014,"orange",d(0,-.0635,.128),null,.004),s.box(.06,.06,1.03,n?r:"frame",d(-.36,-.36,.515),null,.01),s.box(.07,.62,.05,r,d(-.36,-.36,1.01),null,.012),s.box(.3,.3,.02,r,d(-.36,-.36,.01),null,.006),0},after(){}},bagrow:pf(0),bagrowclose:pf(1),onearmbag:{pose(i,e){let n=d(0,.24,e.leg-.085),s=ct(e,n,64),r=ge(64),o=s.clone().add(Ve(r,d(.02,-.14,-.3)));return{hip:n,T:64,C:62,neck:42,feet:{L:{p:d(.14,.26,.069),q:ve(10),pole:d(.2,-1,.1)},R:{p:d(-.13,.02,.069),q:ve(-6),pole:d(.2,-1,.1)}},hands:{L:{grab:Ft(ss(e,s,e.sx+.01,s.y+.02),o,i),grip:Bt.neu,pole:d(.2,.8,.6),scap:ae(.4,-.5,i)},R:{p:d(-.17,s.y+.02,.5),flat:{dir:d(0,-1,0),n:ar},pole:d(.7,.3,-.6)}}}},build(i,e,t){let n=new rt(i),s=t(0);return n.chair(-.17,e.lastH["wrist.R"].y-.05,-1,.462),n.bag()},after(i,e,t){i.to(t["fist.L"],ve(90))}},curlbag:{pose(i,e){let t=mn(e,2),n=ct(e,t.hip,2),s=ae(8,134,i)*Qe,r=n.clone().add(d(.03,-.03*i,-e.UA+.005)),o=e.FA+.066;return{...t,hands:je({grab:d(.045,r.y-Math.sin(s)*o,r.z-Math.cos(s)*o+.01),grip:Bt.sup,pole:d(.35,1,-.6)})}},build:i=>new rt(i).bag(),after(i,e,t){let n=pn(t);i.to(n,ge(-0))}},rdlbag:{pose(i,e){let t=io(i,e),n=ct(e,t.hip,t.T);return{...t,hands:je({grab:ss(e,n,.045,Math.min(n.y+.02,ae(-.17,-.2,i))),grip:Bt.pro,pole:d(.5,1,-.2)})}},build:i=>new rt(i).bag(),after:(i,e,t)=>mf(i,t)},lateralbottle:{pose(i,e){let t=mn(e,3),n=ct(e,t.hip,3),s=ae(8,85,i)*Qe,r=e.arm+.02;return{...t,hands:je({grab:n.clone().add(d(Math.sin(s)*r,-.07-.03*i,-Math.cos(s)*r+.01)),grip:Bt.neu,pole:d(.15,1,-.25)})}},build:i=>new rt(i).bottles(),after:(i,e,t)=>i(t)},rearflybottle:{pose(i,e){let t=so(e,66),n=ct(e,t.hip,t.T),s=ge(t.T),r=ae(3,82,i)*Qe,o=e.arm+.015;return{...t,neck:42,hands:je({grab:n.clone().add(Ve(s,d(Math.sin(r)*o,-Math.cos(r)*o,-.02))),grip:Ve(s,d(0,0,1)),pole:d(.3,.9,.1)})}},build:i=>new rt(i).bottles(),after:(i,e,t)=>i(t)}};var Ch=d(0,0,-1);var Ni=i=>({build:e=>new rt(e).dbs(i),after:(e,t,n)=>e(n)}),Ph=(i,e,t=.07)=>je({grab:e.clone().add(d(t,0,-i.arm-.05)),grip:Bt.neu,pole:d(.4,1,-.2)}),Ih=(i,e)=>{let t=ae(3,34,i),n=d(0,ae(-.01,.21,i),ae(e.leg-.02,.45,i));return{hip:n,T:t,neck:t*.35,feet:wt(s=>({p:d(s*.19,0,.069),q:ve(s*22),pole:d(.45,-1,.1)})),s:ct(e,n,t)}},Vx=(i=.27,e=.13)=>t=>{t.tube(d(-i,0,0),d(i,0,0),.0145,"steel"),[-1,1].forEach(n=>{t.tube(d(n*e,0,0),d(n*i,0,0),.0172,"rubber"),t.add(new Pe(.02,.02,.012,24),"orange",d(n*i,0,0),ve(90))})},Lh=(i,e,t,n)=>({build(s){let r=new rt(s);return{t:r.tower(i,e),b:r.part(Vx(t,n))}},after(s,r,o){let a=pn(o);s.b.to(a),s.t.pull(a)}}),gf=(i,e)=>({build(t){let n=new rt(t),s=()=>n.line(.012,"cable");return{t:n.tower(i,e),l:s(),r:s(),e:[0,1].map(()=>n.part(r=>r.add(new an(.021,20,14),"orange")))}},after(t,n,s){let r=pn(s),o=r.clone().add(t.t.P.clone().sub(r).normalize().multiplyScalar(n.rl||.17));["L","R"].forEach((a,l)=>{let c=s["fist."+a],h=c.clone().sub(o).normalize(),f=c.clone().addScaledVector(h,.06);t[l?"r":"l"].set(o,f),t.e[l].to(f)}),t.t.pull(o)}}),rs=(i,e=2)=>({build(t,n,s){let r=new rt(t),o=s(0);i==="door"&&(r.box(.86,.045,2.06,"wood",d(0,-.92,1.03),null,.006),[-1,1].forEach(f=>{r.box(.07,.09,2.13,"dark",d(f*.47,-.92,1.065),null,.006),[.55,1.5].forEach(p=>r.box(.5,.012,.72,"wood",d(0,-.892,p),null,.02))}),r.box(1.01,.09,.07,"dark",d(0,-.92,2.1),null,.006),r.tube(d(.33,-.86,1.02),d(.22,-.86,1.02),.011,"steel"),r.box(.05,.03,.05,"orange",d(0,-.885,2.05),null,.008));let l=[r.line(.0085,"orange"),r.line(.0085,"orange")],c=[0,1].map(()=>r.part(f=>{f.add(new Pt(.0165,.1,6,22),"rubber",null,ve(90)),[-1,1].forEach(p=>f.add(new Pe(.02,.02,.01,24),"orange",d(p*.06,0,0),ve(90)))})),h=i==="feet"?r.line(.0085,"orange"):null;return{L:l,gr:c,under:h}},after(t,n,s){["L","R"].forEach((r,o)=>{let a=o?-1:1,l=s["fist."+r],c=i==="door"?d(a*.02,-.87,2.04):i==="sole"?d(a*n.fx,n.fy,n.fz):d(a*(n.fx||.17),0,.02);t.gr[o].to(l,Et(sr,s["kn."+r])),t.L[o].set(c,l)}),t.under&&t.under.set(d(-(n.fx||.17),0,.012),d(n.fx||.17,0,.012))}}),Dh=(i,e,t)=>{let n=ae(9,-6,i),s=d(0,.34,.125),r=ct(e,s,n),o=s.y-e.leg+.12;return{hip:s,T:n*.4,C:n,neck:0,feet:wt(a=>({p:d(a*.11,o,.125),q:ge(-72),pole:d(.1,-.2,1)})),fx:.11,fy:o-.075,fz:.175,hands:je({grab:t?Ft(d(.12,r.y-e.arm+.02,r.z-.24),d(.17,r.y-.14,r.z-.31),i):Ft(d(.2,r.y-e.arm+.02,r.z-.16),d(.34,r.y-.15,r.z-.14),i),grip:t?Bt.neu.clone().set(0,-.15,1):Bt.pro,pole:t?d(.15,.6,-1):d(1,.5,-.2),scap:ae(.4,-.7,i)})}},Uh=i=>(e,t)=>{let n=mn(t,2),s=ct(t,n.hip,2),r=ae(8,134,e)*Qe,o=s.clone().add(d(.055,-.03*e,-t.UA+.005)),a=t.FA+.066;return{...n,fx:.12,hands:je({grab:d(o.x+.02,o.y-Math.sin(r)*a,o.z-Math.cos(r)*a),grip:i,pole:d(.15,1,-.6)})}},yf=(i,e)=>{let t=mn(e,3),n=ct(e,t.hip,3),s=ae(9,85,i)*Qe,r=e.arm+.028;return{...t,fx:.12,hands:je({grab:n.clone().add(d(Math.sin(s)*r,-.06-.03*i,-Math.cos(s)*r+.01)),grip:Bt.neu,pole:d(.15,1,-.25)})}},xf={goblet:{pose(i,e){let t=Ih(i,e),n=t.s;return{...t,hands:je({grab:d(.034,n.y-.235,n.z-.17),grip:d(0,0,1),pole:d(.5,.1,-1)})}},build:i=>new rt(i).db(1.25),after(i,e,t){i.to(pn(t),Di(90))}},frontsquat:{pose(i,e){let t=Ih(i,e),n=t.s;return{...t,hands:je({grab:d(.17,n.y-.13,n.z+.035),grip:Bt.neu,pole:d(.35,-.8,-1)})}},...Ni(1)},cablesquat:{pose(i,e){let t=Ih(i,e),n=t.s;return{...t,hands:je({grab:d(.1,n.y-.22,n.z-.2),grip:d(1,0,0),pole:d(.4,.4,-1)})}},...Lh(-.88,.13,.2,.04)},hipthrustdb:{pose(i,e){let t=vf.pose(i,e),n=t.c.clone().add(Ve(ge(t.T),d(0,.045,0)));return{...t,c:n,hands:je({grab:n.clone().add(d(.196,0,.05)),grip:d(-1,0,-.35),pole:d(1,.5,-.4),curl:.7})}},build(i,e,t){let n=new rt(i);t(1);let s=.525-e.reach(d(0,.36,.525),Ch,o=>o.y>.18&&o.y<.5&&Math.abs(o.x)<.2)+.006,r=new st;return i.add(r),r.position.set(0,.36,0),r.rotation.z=Math.PI/2,new rt(r).bench(-.5,.5,s,.32),n.db(1.3)},after:(i,e)=>i.to(e.c)},stepup:{pose(i,e){let n=Math.min(1,i*1.25),s=d(0,ae(.06,-.2,Math.min(1,i*1.5)),ae(e.leg-.03,.36+e.leg-.016,n)),r=ae(12,2,i),o=ct(e,s,r),a=i<.12?{p:d(-.1,.17,.069+i*.3),q:ge(i*90)}:{p:d(-.1,ae(.19,-.2,(i-.12)/.88),ae(.1,.36+.069,Math.min(1,(i-.12)/.6))+Math.sin(Math.PI*(i-.12)/.88)*.09),q:ge(ae(11,0,i))};return{hip:s,T:r,neck:r*.3,feet:{L:{p:d(.1,-.22,.36+.069),q:ve(4),pole:d(.1,-1,.1)},R:{...a,pole:d(.05,-1,0)}},hands:Ph(e,o)}},build(i,e,t,n){let s=new rt(i);return s.box(.62,.42,.36,n?"wood":"dark",d(0,-.26,.18),null,.014),s.box(.622,.012,.014,"orange",d(0,-.0545,.335),null,.004),s.box(.56,.36,.006,"rubber",d(0,-.26,.361),null,.002),s.dbs(1)},after:(i,e,t)=>i(t)},lungedb:{pose(i,e){let t=ui.lunge.pose(i,e);return{...t,hands:Ph(e,ct(e,t.hip,t.T))}},...Ni(1.05)},calfdb:{pose(i,e){let t=ui.calf.pose(i,e);return{...t,hands:Ph(e,ct(e,t.hip,1),.06)}},build(i,e,t,n){let s=new rt(i);return s.box(.62,.34,.15,n?"wood":"dark",d(0,-.23,.075),null,.012),s.box(.622,.012,.014,"orange",d(0,-.0635,.128),null,.004),s.dbs(1.1)},after:(i,e,t)=>i(t)},floorpress:{pose(i,e){let t=d(e.sx,.42,.125),n=d(0,.42-e.su,.115);return{hip:n,T:-90,neck:-84,feet:wt(s=>({p:d(s*.16,n.y-.42,.069),q:ve(s*8),pole:d(.15,-.4,1)})),hands:je({grab:Ft(d(.37,t.y-.14,e.FA+.13),d(.19,t.y-.03,t.z+e.arm+.03),i),grip:d(-1,.12,0),pole:d(1,-.55,-.8)})}},build(i){let e=new rt(i);return e.mat_(.1,1.95),e.dbs(1.05)},after:(i,e,t)=>i(t)},onearm:{pose:(i,e)=>ui.onearmbag.pose(i,e),build(i,e,t,n){let s=new rt(i);t(0);let r=e.lastH["wrist.R"].y;if(n)s.chair(-.17,r-.05,-1,.462);else{let o=new st;i.add(o),o.position.set(-.17,0,0),new rt(o).bench(r-.95,r+.12,.462)}return s.db(1.15)},after:(i,e,t)=>i.to(t["fist.L"],Et(sr,t["kn.L"]))},bentrow:{pose(i,e){let t=so(e),n=ct(e,t.hip,t.T),s=ge(t.T);return{...t,hands:je({grab:Ft(ss(e,n,.2,n.y+.02),n.clone().add(Ve(s,d(.13,-.2,-.17))),i),grip:d(-1,.3,0),pole:d(1,.5,.4),scap:ae(.3,-.5,i)})}},...Ni(1.05)},dbpress:{pose(i,e){let t=mn(e,1),n=ct(e,t.hip,1);return{...t,hands:je({grab:Ft(d(.3,n.y-.06,n.z+.09),d(.205,n.y-0,n.z+e.arm+.03),i),grip:Bt.pro,pole:d(1,-.3,-1)})}},...Ni(1)},lateral:{pose:yf,...Ni(.85)},rearflydb:{pose(i,e){let t=so(e,66),n=ct(e,t.hip,t.T),s=ge(t.T),r=ae(3,82,i)*Qe,o=e.arm+.02;return{...t,neck:42,hands:je({grab:n.clone().add(Ve(s,d(Math.sin(r)*o,-Math.cos(r)*o,-.02))),grip:Ve(s,d(0,0,1)),pole:d(.3,.9,.1)})}},...Ni(.8)},curldb:{pose:Uh(Bt.sup),...Ni(.95)},hammer:{pose:Uh(d(0,-.35,1)),...Ni(.95)},overhead:{pose(i,e){let t=mn(e,0),n=ct(e,t.hip,0),s=ae(118,8,i)*Qe,r=n.clone().add(d(-.06,-.07,e.UA*.96)),o=e.FA+.05;return{...t,neck:6,hands:je({grab:d(.034,r.y+Math.sin(s)*o,r.z+Math.cos(s)*o),grip:d(0,0,1),pole:d(.35,-1,.6)})}},build:i=>new rt(i).db(1.1),after:(i,e,t)=>{let n=pn(t);i.to(n,Di(90))}},bridgedb:{pose(i,e){let t=d(0,.45,.115),n=ae(1,33,i)*Qe,s=-90-n/Qe,r=t.clone().add(d(0,-Math.cos(n)*e.su,Math.sin(n)*e.su)),o=ge(s),a=r.clone().add(Ve(o,d(0,-.118,-.02)));return{hip:r,T:s,C:-90-n/Qe*.7,neck:-84,c:a,feet:wt(l=>({p:d(l*.14,-.42,.083),q:ve(l*6),pole:d(.12,-.5,1)})),hands:je({grab:a.clone().add(d(.18,0,.05)),grip:d(-1,0,-.35),pole:d(1,.4,-.2),curl:.7})}},build(i){let e=new rt(i);return e.mat_(.1,1.95),e.db(1.2)},after:(i,e)=>i.to(e.c)},rowfloor:{pose:(i,e)=>Dh(i,e,1),build(i,e,t){let n=new rt(i),s=t(0),r=s.fy-.03;return[-1,1].forEach(o=>n.box(.15,.022,.3,"tread",d(o*.11,r,.16),ge(18),.006)),{t:n.tower(-1.02,.34),b:n.part(o=>{[-1,1].forEach(a=>{o.add(new Pt(.0165,.1,6,22),"rubber",d(a*.12,0,0),ge(90)),[-1,1].forEach(l=>o.tube(d(a*.12,0,l*.055),d(0,-.13,0),.006,"steel")),o.add(new Pe(.02,.02,.01,24),"orange",d(a*.12,0,.056),ge(90))})})}},after(i,e,t){let n=pn(t);i.b.to(n),i.t.pull(n.add(d(0,-.13,0)))}},benchpress:{pose(i,e){let n=d(e.sx,.3,.61),s=d(0,.3-e.su,.6),r=d(0,.95,.6+.42),o=n.y-.13,a=Math.hypot(r.y-o,0),l=.6+.17,c=.6+e.arm+.02,h=Math.asin((l-r.z)/a),f=Math.asin((c-r.z)/a),p=ae(h,f,i);return{hip:s,T:-90,neck:-84,feet:wt(m=>({p:d(m*.24,s.y-.36,.069),q:ve(m*12),pole:d(.3,-.7,.7)})),hands:je({grab:d(ae(.3,.25,i),r.y-Math.cos(p)*a,r.z+Math.sin(p)*a),grip:Bt.pro,pole:d(1,-.3,-.9)}),a:p/Qe,P:r,R:a}},build(i,e,t){let n=new rt(i),s=t(0),r=s.hip.z-e.reach(s.hip,Ch,l=>l.y>s.hip.y&&l.y<s.hip.y+.5&&Math.abs(l.x)<.14)+.008;n.bench(s.hip.y-.12,.62,r,.3),[-1,1].forEach(l=>{n.post(l*.44,s.P.y,.05,s.P.z+.06,.06,.08),n.box(.07,.6,.05,"frame",d(l*.44,s.P.y,.04),null,.01),n.foot(l*.44,s.P.y-.28),n.foot(l*.44,s.P.y+.28)}),n.rail(-.44,.44,s.P.y+.22,.04,.05,.07),n.beam(d(0,.5,.06),d(0,s.P.y+.3,.06),.07,.05);let o=n.stack(0,s.P.y+.42,1.7),a=n.part(l=>{[-1,1].forEach(c=>{l.beam(d(c*.5,.05,0),d(c*.5001,-s.R,0),.045,.055),l.tube(d(c*.5,-s.R,0),d(c*.4,-s.R,0),.013,"steel"),l.add(new Pt(.0165,.15,6,22),"rubber",d(c*.305,-s.R,0),ve(90)),l.add(new Pe(.021,.021,.012,24),"orange",d(c*.4,-s.R,0),ve(90))}),l.tube(d(-.52,0,0),d(.52,0,0),.022,"steel")});return a.position.copy(s.P),{arm:a,w:o,a0:s.a}},after(i,e){i.arm.quaternion.copy(ge(-e.a)),i.w(Math.abs(e.a-i.a0)*.007)}},pullover:{pose(i,e){let t=d(e.sx,.36,.125),n=d(0,.36-e.su,.115),s=ae(96,17,i)*Qe,r=e.arm+.02;return{hip:n,T:-90,neck:-84,feet:wt(o=>({p:d(o*.16,n.y-.42,.069),q:ve(o*8),pole:d(.15,-.4,1)})),hands:je({grab:d(.16,t.y+Math.cos(s)*r,t.z+.02+Math.sin(s)*r),grip:d(-1,0,0),pole:d(1,.1,.35)})}},build(i){let e=new rt(i);return e.mat_(.1,1.95),e.dbs(.9)},after:(i,e,t)=>i(t)},ohpbag:{pose(i,e){let t=mn(e,1),n=ct(e,t.hip,1),s=Ft(d(0,n.y-.25,n.z-.02),d(0,n.y-.05,n.z+e.arm-.02),i);return{...t,neck:ae(0,-4,i),c:s,hands:wt(r=>({p:s.clone().add(d(r*.172,.03,-.09)),flat:{dir:d(0,ae(-.45,-.1,i),1),n:d(-r,0,0)},pole:d(.7,-.2,-1)}))}},build:i=>new rt(i).bag(),after:(i,e)=>i.to(e.c.clone().add(d(0,0,.26)))},towelcurl1:{pose(i,e){let t=ui.towelcurl.pose(i,e),n=(-90-t.T)*Qe,s=e.leg-.085,r=(n/Qe+14)*Qe;return{...t,feet:{L:t.feet.L,R:{p:t.hip.clone().add(d(-.1,-Math.cos(r)*s,Math.sin(r)*s)),pt:-6,pole:d(0,.4,1)}}}},build:(i,e,t)=>ui.towelcurl.build(i,e,t),after:(i,e)=>ui.towelcurl.after(i,e)},pullthrough:{pose(i,e){let t=io(i,e,66),n=ct(e,t.hip,t.T),s=ae(-.13,.08,i);return{...t,feet:Yn(.25,0,14),rl:.1,hands:je({grab:d(.035,s,Math.max(.42,n.z-Math.sqrt(Math.max(.1,(e.arm+.045)**2-(n.y-s)**2-.02)))),grip:d(0,.7,-.7),pole:d(.6,-.4,.4)})}},...gf(1.05,.13)},rdlcable:{pose(i,e){let t=io(i,e),n=ct(e,t.hip,t.T);return{...t,hands:je({grab:ss(e,n,.17,Math.min(n.y+.02,ae(-.13,-.17,i))),grip:Bt.pro,pole:d(.5,1,-.2)})}},...Lh(-.95,.13,.27,.11)},upright:{pose(i,e){let t=mn(e,2),n=ct(e,t.hip,2);return{...t,hands:je({grab:Ft(d(.13,-.19,n.z-e.arm+0),d(.13,n.y-.17,n.z-.09),i),grip:Bt.pro,pole:d(1,.15,ae(-.2,.9,i))})}},...Lh(-.78,.13,.22,.06)},facepull:{pose(i,e){let t={...mn(e,-3),neck:2},n=ct(e,t.hip,-3);return{...t,rl:ae(.2,.3,i),hands:je({grab:Ft(d(.06,n.y-e.arm+.03,n.z+.1),d(.21,n.y-.12,n.z+.13),i),grip:d(.1,.5,.86),pole:d(1,.35,-.05),scap:ae(.3,-.6,i)})}},...gf(-1.15,1.78)},hack:{pose(i,e){let t=Gx(e),n=ae(e.leg-.045,.47,i);return{hip:t.hip(n),T:lr,C:lr+1,neck:lr*.3,feet:wt(s=>({p:t.foot.clone().setX(s*.17),q:ve(s*14).premultiply(ge(-_f)),pole:d(.4,-1,.6)})),hands:je({grab:t.hip(n).add(Ve(ge(lr),d(.3,-.07,e.su+.03))),grip:d(0,-.85,.3),pole:d(.6,-.3,-1)}),s:n,su:e.su}},build(i,e,t){let n=new rt(i),s=t(.5),r=ge(lr),o=Ve(r,d(0,0,1)),a=Ve(r,d(0,1,0)),l=s.hip,c=e.reach(l,a,b=>{let M=b.clone().sub(l).dot(o);return M>.12&&M<.5&&Math.abs(b.x)<.14})-.004,h=s.feet.L.p.clone().setX(0),f=ge(-_f),p=h.clone().add(Ve(f,d(0,-.05,-.069-.013)));n.box(.66,.44,.026,"tread",p,f,.006),n.box(.662,.014,.03,"orange",p.clone().add(Ve(f,d(0,-.215,.002))),f,.004),n.beam(p.clone().add(Ve(f,d(0,.16,-.05))),d(0,p.y+.2,.05),.5,.05),n.beam(p.clone().add(Ve(f,d(0,-.16,-.05))),d(0,p.y-.12,.05),.5,.05),n.box(.62,.5,.05,"frame",d(0,p.y+.04,.03),null,.01);let m=l.clone().addScaledVector(a,c+.19).addScaledVector(o,-.42-0),_=-m.z/o.z+.04,v=m.clone().addScaledVector(o,_),y=v.clone().addScaledVector(o,2);return[-1,1].forEach(b=>{n.tube(v.clone().setX(b*.23),y.clone().setX(b*.23),.022,"steel"),n.beam(d(b*.3,v.y,.05),d(b*.3,y.y+.05,.05),.07,.06),n.beam(d(b*.3,y.y,.05),y.clone().setX(b*.3),.07,.07),n.foot(b*.3,v.y),n.foot(b*.3,y.y)}),n.box(.67,.07,.07,"frame",y,r,.01),n.box(.67,.07,.07,"frame",v.clone().add(d(0,0,.02)),r,.01),n.beam(d(0,p.y+.25,.05),d(0,v.y,.05),.1,.06),n.part(b=>{let M=(x,L,A=0)=>Ve(r,d(A,L,x));b.cushion(.4,.78,.08,M(.28,c),r),b.box(.36,.05,.74,"frame",M(.28,c+.12),r,.01),[-1,1].forEach(x=>{b.add(new Pt(.05,.12,8,26),"pad",M(s.su+.115,c-.13,x*.15),r),b.beam(M(s.su+.17,c+.06,x*.15),M(s.su+.15,c-.13,x*.15),.045,.045),[.02,.56].forEach(C=>b.tube(M(C,c+.14,x*.18),M(C,c+.19,x*.23),.03,"dark")),b.tube(M(s.su+.03,c+.1,x*.21),M(s.su+.03,c+.08,x*.3),.0145,"steel"),b.tube(M(s.su+.03,c+.09,x*.3),M(s.su+.03,-.12,x*.3),.0165,"rubber"),b.tube(M(.42,c+.14,x*.18),M(.42,c+.14,x*.56),.024,"steel");let L=new st;L.position.copy(M(.42,c+.14,x*.42)),b.g.add(L);let A=new rt(L);A.plate(0,.2,.045),A.plate(x*.05,.16,.036)})})},after:(i,e)=>i.to(e.hip)},lyingcurl:{pose(i,e){let n=d(0,.06,.62),s=d(0,n.y+e.TH*.998,.62-.02),r=ae(3,112,i)*Qe,o=d(0,Math.cos(r),Math.sin(r)),a=s.clone().addScaledVector(o,e.SH);return{hip:n,T:88,C:86,neck:62,feet:wt(l=>({p:d(l*.1,a.y,a.z),pt:-8,pole:d(.02,.2,-1)})),hands:je({grab:d(.21,n.y-e.su-.02,.36),grip:Bt.neu,pole:d(1,.7,.1)}),kn:s,a:r,dir:o}},build(i,e,t){let n=new rt(i),s=t(.5),r=s.hip.z-e.reach(s.hip,Ch,_=>_.y>-.5&&_.y<.12&&Math.abs(_.x)<.14)+.012,o=s.kn;n.bench(-.52,o.y-.1,r,.36),n.beam(d(0,-.38,.06),d(0,o.y+.42,.06),.08,.06),n.rail(-.24,.24,o.y+.42,.035,.05,.07),[-1,1].forEach(_=>n.foot(_*.22,o.y+.42));let a=.235;[-1,1].forEach(_=>{let v=e.lastH["fist.L"].y;n.tube(d(_*.21,v-.06,.36),d(_*.21,v+.06,.36),.0165,"rubber"),n.tube(d(_*.21,v+.06,.36),d(_*.05,v+.08,.4),.013,"steel")}),n.rail(0,a+.02,o.y-.16,r-.13,.05,.05),n.beam(d(a,o.y-.16,r-.13),d(a,o.y,o.z),.04,.05),n.add(new Pe(.05,.05,.032,36),"dark",d(a+.02,o.y,o.z),ve(90)),n.add(new Pe(.028,.028,.038,28),"orange",d(a+.02,o.y,o.z),ve(90));let l=.33*e.SH*e.scale/.39,c=d(0,-Math.sin(s.a),Math.cos(s.a)),h=o.clone().addScaledVector(s.dir,l),f=e.reach(h,c,_=>Math.abs(_.clone().sub(h).dot(s.dir))<.05&&Math.abs(_.x)<.2)+.044,p=n.part(_=>{_.beam(d(a+.045,0,0),d(a+.0451,l,0),.035,.05),_.beam(d(a+.045,l,0),d(a+.0451,l,f+.02),.035,.045),_.tube(d(-.2,l,f),d(a+.045,l,f),.014,"steel"),_.add(new Pt(.044,.27,8,26),"pad",d(0,l,f),ve(90)),[-1,1].forEach(v=>_.add(new Pe(.03,.03,.012,28),"orange",d(v*.185,l,f),ve(90)))});p.position.copy(o);let m=n.stack(0,o.y+.72,1.3,10,4);return{lev:p,w:m}},after(i,e){i.lev.quaternion.copy(ge(e.a/Qe)),i.w(e.a/Qe*.004)}},rdlband:{pose(i,e){let t=io(i,e),n=ct(e,t.hip,t.T);return{...t,fx:.115,hands:je({grab:ss(e,n,.17,Math.min(n.y+.02,ae(-.13,-.17,i))),grip:Bt.pro,pole:d(.5,1,-.2)})}},...rs("feet")},curlband:{pose:Uh(Bt.sup),...rs("feet")},lateralband:{pose:yf,...rs("feet")},bandrow:{pose:(i,e)=>Dh(i,e,0),...rs("sole")},bandrowclose:{pose:(i,e)=>Dh(i,e,1),...rs("sole")},bandpull:{pose(i,e){let t=ae(8,4,i),n={...mn(e,t),hip:d(0,.12,e.leg-.02),neck:ae(-4,0,i)},s=ct(e,n.hip,t);return{...n,hands:je({grab:Ft(d(.24,s.y-.4,s.z+e.arm*.72),d(.33,s.y-.14,s.z-.08),i),grip:Bt.pro,pole:d(.7,.2,-1)})}},...rs("door")},pushdownband:{pose(i,e){let t={...mn(e,10),neck:4},n=ct(e,t.hip,10),s=ae(108,14,i)*Qe,r=n.clone().add(d(.03,.02,-e.UA+.005)),o=e.FA+.066;return{...t,hands:je({grab:r.clone().add(d(-.05,-Math.sin(s)*o,-Math.cos(s)*o)),grip:d(-1,0,-.6),pole:d(.1,1,-.6)})}},...rs("door")},pullapart:{pose(i,e){let t=mn(e,1),n=ct(e,t.hip,1),s=ae(-10,84,i)*Qe,r=e.arm+.02;return{...t,hands:je({grab:n.clone().add(d(Math.sin(s)*r,-Math.cos(s)*r,-.05)),grip:d(0,0,1),pole:d(.6,.6,-.8),scap:ae(.3,-.7,i)})}},build:i=>new rt(i).line(.0095,"orange"),after(i,e,t){let n=t["fist.L"],s=t["fist.R"],r=n.clone().sub(s).normalize();i.set(s.clone().addScaledVector(r,-.05),n.clone().addScaledVector(r,.05))}},legraise:{pose(i,e){let t=d(0,.45,.115),n=t.clone().add(d(0,-e.su,.01)),s=ae(10,84,i)*Qe,r=e.leg-.074,o=ae(0,5,i);return{hip:n,T:-90-o,C:-90,neck:-84,feet:wt(a=>({p:n.clone().add(d(a*.07,-Math.cos(s)*r,Math.sin(s)*r)),pt:-8,pole:d(0,.4,1)})),hands:ka(0,.22)}},build(i){return new rt(i).mat_(.1,1.95),0},after(){}},cablefly:{pose(i,e){let n={...mn(e,9),neck:-2},s=ct(e,n.hip,9),r=ae(80,-13,i)*Qe,o=e.arm*.985;return{...n,hands:je({grab:d(Math.max(.028,s.x+Math.sin(r)*o),s.y-Math.cos(r)*o,s.z+ae(-.04,-.2,i)),grip:d(0,0,1),pole:d(.7,.55,.15),scap:ae(-.5,.4,i)})}},build(i){let e=new rt(i),t=[1,-1].map(s=>e.tower(.3,1.62,s*.98)),n=[0,1].map(()=>e.part(s=>{s.add(new Pt(.0165,.1,6,22),"rubber",d(0,0,0),ge(90)),[-1,1].forEach(r=>s.add(new Pe(.02,.02,.01,24),"orange",d(0,0,r*.058),ge(90)))}));return e.box(2.02,.06,.06,"frame",d(0,.42,2.05),null,.01),{t,h:n}},after(i,e,t){["L","R"].forEach((n,s)=>{let r=t["fist."+n];i.h[s].to(r),i.t[s].pull(r)})}},crunch:{pose(i,e){let t=d(0,.45-e.su,.12),n=ae(-88,-60,i),s=ge(-90),r=d(0,-.62,.78).normalize(),o=t.clone().addScaledVector(r,ae(.17,.36,i));return{hip:t,T:ae(-90,-84,i),C:n,neck:ae(-80,-34,i),feet:wt(a=>({p:d(a*.13,t.y-.5,.083),q:ve(a*5),pole:d(.08,-.5,1)})),hands:wt(a=>({p:o.clone().add(d(a*.115,.06,.085)),flat:{dir:d(0,r.y,r.z),n:d(0,-r.z,r.y)},pole:d(1,.5,.2)}))}},build(i){return new rt(i).mat_(.1,1.95),0},after(){}}},lr=-32,_f=-14,Gx=i=>{let e=ge(lr),t=Ve(e,d(0,0,1)),n=d(0,-.42,.33),s=n.clone().addScaledVector(Ve(e,d(0,1,0)),.2);return{foot:n,hip:r=>s.clone().addScaledVector(t,Math.sqrt(Math.max(.05,r*r-.04)))}},vf,bf=i=>{vf=i};var kn={pro:d(-1,0,0),sup:d(1,0,0),neu:d(0,-1,0),up:d(0,0,1)},Nh=(i,e=2,t=.12,n=0)=>({hip:d(0,n,i.leg-.014),T:e,neck:0,feet:Yn(t)}),ro=(i=-6,e=.1,t=.5,n=-.33,s=.17)=>({hip:d(0,e,t),T:i,neck:i*.3,feet:Yn(s,n)});var os={legpress:Ba,calfpress:{sled:1,pose(i,e){let t=d(0,.3,.42),n=d(0,-.7071,.7071),s=d(0,.7071,.7071),r=t.clone().addScaledVector(n,e.leg-.069-.012).addScaledVector(s,.02),o=ae(-22,38,i),a=ge(-135+o),l=r.clone().add(Ve(a,d(0,-.105,-.069)));return{...Ba.pose(0),feet:wt(c=>({p:d(c*.115,r.y,r.z),q:ve(c*6).premultiply(a),toe:-o,pole:d(.2,.7,.7)})),at:l.addScaledVector(s,-.045+.2)}},build(i,e,t){return Ba.build(i,e,t)},after:(i,e)=>i(e)},hipthrust:{pose(i,e){let t=ae(33,-2,i)*Qe,n=d(0,.36,.525),s=n.clone().add(d(0,-Math.cos(t)*e.su,-Math.sin(t)*e.su)),r=-90+t/Qe,o=Ve(ge(r),d(0,-1,0)),a=Ve(ge(r),d(0,0,-1)),l=s.clone().addScaledVector(o,.135).addScaledVector(a,-.02);return{hip:s,T:r,C:r-3,neck:ae(-30,-58,i),feet:wt(c=>({p:d(c*.17,-.42,.069),q:ve(c*14),pole:d(.3,-.6,1)})),hands:je({grab:l.clone().add(d(.3,0,0)),grip:kn.pro,pole:d(1,.5,-.5)}),c:l}},build(i,e,t){let n=new _t(i),s=t(1),r=.525-e.reach(d(0,.36,.525),d(0,0,-1),l=>l.y>.18&&l.y<.5&&Math.abs(l.x)<.2)+.006,o=.36;return n.cushion(1,.36,.085,d(0,o,r),ge(-90)),[-.36,.36].forEach(l=>{n.post(l,o,.05,r-.09,.07,.07),n.box(.07,.5,.05,"frame",d(l,o,.04),null,.01),n.foot(l,o-.21),n.foot(l,o+.21)}),n.rail(-.36,.36,o,.17,.06,.05),n.rail(-.42,.42,o,r-.115,.05,.06),n.part(l=>{l.tube(d(-.66,0,0),d(.66,0,0),.0145,"steel"),[-1,1].forEach(c=>{l.tube(d(c*.66,0,0),d(c*1.02,0,0),.025,"steel"),l.add(new Pe(.036,.036,.022,28),"steel",d(c*.665,0,0),ve(90)),l.plate(c*.705,.225,.05),l.plate(c*.75,.16,.034),l.add(new Pe(.038,.038,.03,28),"orange",d(c*.79,0,0),ve(90))}),l.add(new Pe(.043,.043,.36,32),"pad",d(0,0,0),ve(90)),[-1,1].forEach(c=>l.add(new Pe(.0435,.0435,.012,32),"orange",d(c*.174,0,0),ve(90)))})},after:(i,e)=>i.to(e.c)},split:{pose(i,e){let t=d(0,ae(.05,.13,i),ae(e.leg-.045,.5,i)),n=ae(6,15,i),s=ct(e,t,n);return{hip:t,T:n,neck:n*.25,feet:{L:{p:d(.1,-.26,.069),q:ve(4),pole:d(.1,-1,.1)},R:{p:d(-.1,.6,.5),q:ge(172),toe:0,pole:d(.05,-1,-.6)}},hands:je({grab:s.clone().add(d(.07,0,-e.arm-.05)),grip:kn.neu,pole:d(.4,1,-.2)})}},build(i,e,t){let n=new _t(i);t(.5);let s=-e.reach(d(-.1,.63,.5),d(0,0,-1),o=>o.y>.6&&o.x<-.02&&o.z<.6&&o.y<.95)+.5+.004,r=new st;return i.add(r),r.position.set(0,.72,0),r.rotation.z=Math.PI/2,new _t(r).bench(-.45,.45,s),n.dbs(1.05)},after:(i,e,t)=>i(t)},rdl:{pose(i,e){let t=ae(3,73,i),n=d(0,ae(0,.2,i),ae(e.leg-.014,e.leg-.07,i)),s=ct(e,n,t);return{hip:n,T:t,C:t-2,neck:t*.72,feet:Yn(.115),hands:je({grab:d(.17,Math.min(s.y+.02,ae(-.13,-.15,i)),s.z-Math.sqrt(Math.max(.1,(e.arm+.055)**2-(s.y-Math.min(s.y+.02,ae(-.13,-.15,i)))**2))),grip:d(-1,.25,0),pole:d(.5,1,-.2)})}},build(i){return new _t(i).dbs(1.12)},after:(i,e,t)=>i(t)},legext:{kind:"ext"},legcurl:{kind:"curl"},kickback:{pose(i,e){let t=d(.02,0,e.leg-.02),n=ae(-10,44,i)*Qe,s=e.leg-.069-.02,r=t.clone().add(d(-.12,Math.sin(n)*s,-Math.cos(n)*s));return{hip:t,T:24,C:20,neck:8,feet:{L:{p:d(.09,-.02,.069),q:ve(6),pole:d(.1,-1,.1)},R:{p:r,pt:-4,pole:d(.1,-1,-.3)}},hands:je({grab:d(.17,-.6,1.13),grip:kn.pro,pole:d(.6,.6,-1)})}},build(i){let e=new _t(i),t=e.tower(-.8,.13);e.tube(d(-.27,-.6,1.13),d(.27,-.6,1.13),.0165,"rubber"),[-1,1].forEach(s=>{e.tube(d(s*.27,-.6,1.13),d(s*.17,-.95,1.13),.0165,"steel"),e.add(new an(.019,20,14),"orange",d(s*.27,-.6,1.13))});let n=e.part(s=>{s.add(new Pe(.052,.049,.07,32,1,!0),"pad",d(0,0,0),ge(90)),s.add(new Pe(.0525,.052,.012,32,1,!0),"orange",d(0,0,0),ge(90))});return{t,c:n}},after(i,e,t){let n=t["knee.R"].clone().sub(t["foot.R"]).normalize(),s=t["foot.R"].clone().addScaledVector(n,.075);i.c.to(s,Et(d(0,0,1),n)),i.t.pull(s.clone().add(d(0,-.05,0)))}},chestpress:{pose(i,e){let t=ro(-8),n=ct(e,t.hip,t.T),s=n.y-.13,r=n.y-(e.arm+.035),o=d(0,(s+r)/2,1.86),a=1.86-(n.z-.13),l=Math.asin((s-o.y)/a),c=Math.asin((r-o.y)/a),h=ae(l,c,i);return{...t,hands:je({grab:d(ae(.27,.235,i),o.y+Math.sin(h)*a,o.z-Math.cos(h)*a),grip:kn.pro,pole:d(1,.45,-.55)}),a:h/Qe,P:o,R:a}},build(i,e,t){let n=new _t(i),s=t(0),r=rr(n,e,s),o=s.P,a=.56,l=n.stack(0,.94,1.9),c=.4;[-1,1].forEach(f=>{n.post(f*c,a,.05,o.z+.08,.07,.08),n.box(.07,1.2,.05,"frame",d(f*c,.32,.04),null,.01),n.foot(f*c,-.24),n.foot(f*c,.88),n.beam(d(f*c,a,o.z+.05),d(f*c,o.y-.05,o.z+.05),.07,.07),n.beam(d(f*c,a,o.z-.28),d(f*c,.14,o.z+.03),.05,.05),n.add(new Pe(.048,.048,.06,32),"dark",d(f*(c+.02),o.y,o.z-.02),ve(90))}),n.rail(-c,c,a,o.z+.05,.07,.08),n.rail(-c,c,.84,.04,.05,.07),n.beam(d(0,r.sy,.06),d(0,.86,.06),.08,.06),n.beam(r.bb(.6),d(0,a,1.25),.07,.055),n.rail(-c,c,a,1.25,.06,.06);let h=n.part(f=>{[-1,1].forEach(p=>{f.beam(d(p*.455,0,0),d(p*.455,1e-4,-s.R+0),.045,.06),f.tube(d(p*.45,0,-s.R),d(p*.34,0,-s.R),.013,"steel"),f.add(new Pt(.0165,.13,6,22),"rubber",d(p*.265,0,-s.R),ve(90)),f.add(new Pe(.021,.021,.012,24),"orange",d(p*.347,0,-s.R),ve(90))}),f.tube(d(-.47,0,0),d(.47,0,0),.022,"steel")});return h.position.copy(o).add(d(0,0,0)),{arm:h,lift:l,a0:t(0).a}},after(i,e){i.arm.quaternion.copy(ge(e.a)),i.lift(Math.abs(e.a-i.a0)*.012)}},shoulderpress:{pose(i,e){let t=ro(-7),n=ct(e,t.hip,t.T),s=d(0,.72,n.z+.3),r=n.z+.12,o=n.z+e.arm+.03,a=n.y-.05,l=Math.hypot(s.y-a,r-s.z),c=Math.asin((r-s.z)/l),h=Math.asin((o-s.z)/l),f=ae(c,h,i);return{...t,hands:je({grab:d(ae(.27,.235,i),s.y-Math.cos(f)*l,s.z+Math.sin(f)*l),grip:kn.pro,pole:d(1,-.2,-1)}),a:-(f-c)/Qe,c0:d(.27,a,r),P:s}},build(i,e,t){let n=new _t(i),s=t(0),r=rr(n,e,s,{back:.74}),o=s.P,a=n.stack(0,1,1.72);[-1,1].forEach(c=>{n.post(c*.4,o.y,.05,o.z+.06,.07,.08),n.box(.07,1.3,.05,"frame",d(c*.4,.4,.04),null,.01),n.foot(c*.4,-.2),n.foot(c*.4,1),n.add(new Pe(.05,.05,.05,32),"dark",d(c*.46,o.y,o.z),ve(90))}),n.rail(-.4,.4,o.y,.62,.07,.07),n.beam(d(0,r.sy,.06),d(0,1,.06),.08,.06),n.beam(r.bb(.5),d(0,o.y,.62),.07,.055),n.rail(-.36,.36,1,.04,.05,.07);let l=n.part(c=>{let h=s.c0.clone().sub(o).setX(0);[-1,1].forEach(f=>{c.beam(d(f*.47,0,0),d(f*.47,h.y+.02,h.z),.05,.065),c.tube(d(f*.47,h.y,h.z),d(f*.35,h.y,h.z),.013,"steel"),c.add(new Pt(.0165,.13,6,22),"rubber",d(f*.265,h.y,h.z),ve(90)),c.add(new Pe(.021,.021,.012,24),"orange",d(f*.347,h.y,h.z),ve(90))}),c.tube(d(-.49,0,0),d(.49,0,0),.024,"steel")});return l.position.copy(o),{arm:l,lift:a}},after(i,e){i.arm.quaternion.copy(ge(e.a)),i.lift(Math.abs(e.a)*.0085)}},pecdeck:{rear:0},rearfly:{rear:1},pulldown:{pose(i,e){let t=ae(-2,-15,i),n={...ro(t,.12,.5,-.3,.15),neck:ae(-14,-10,i)},s=ct(e,n.hip,t);return{...n,hands:je({grab:Ft(d(.36,s.y-.1,s.z+e.arm-.03),d(.36,s.y-.2,s.z-.02),i),grip:kn.pro,pole:d(.55,.1,-1)})}},build(i,e,t){let n=new _t(i),s=t(.5),r=rr(n,e,s,{noback:1}),o=s.hip.z+e.reach(s.hip,d(0,0,1),h=>h.y<-.12&&h.y>-.24&&h.z<.8)+.055,a=n.stack(0,-.95,2.1);n.box(.07,.95,.07,"frame",d(0,-.5,2.12),null,.01),[-1,1].forEach(h=>n.add(new Pt(.052,.13,8,26),"pad",d(h*.14,-.18,o),ve(90))),n.tube(d(-.26,-.18,o),d(.26,-.18,o),.012,"steel"),n.post(0,-.42,.05,o-.06,.07,.07),n.beam(d(0,-.42,o-.08),d(0,-.18,o),.05,.04),n.beam(d(0,r.sy,.05),d(0,-.86,.05),.09,.06),n.rail(-.24,.24,r.sy+.12,.035,.05,.07),[-1,1].forEach(h=>n.foot(h*.22,r.sy+.12)),n.add(new Pe(.045,.045,.028,32),"dark",d(0,-.08,2.04),ve(90)),[-1,1].forEach(h=>n.box(.008,.08,.12,"steel",d(h*.024,-.08,2.06),null,.003));let l=n.part(h=>{h.tube(d(-.3,0,0),d(.3,0,0),.0145,"steel"),[-1,1].forEach(f=>{let p=d(f*.3,0,0),m=d(f*.52,0,-.1);h.tube(p,m,.0145,"steel"),h.add(new an(.0145,20,14),"steel",p);let _=Ft(p,m,.3),v=Ft(p,m,.95);h.tube(_,v,.0175,"rubber"),h.add(new Pe(.02,.02,.012,24),"orange",_,Et(d(0,1,0),v.clone().sub(_)))}),h.box(.02,.012,.06,"steel",d(0,0,.035),null,.004)}),c=n.line(.0055,"cable");return{bar:l,c,lift:a}},after(i,e,t){let n=pn(t);n.z+=.028,i.bar.to(n),i.c.set(n.clone().add(d(0,0,.06)),d(0,-.12,2.04)),i.z??=n.z,i.z=Math.max(i.z,n.z),i.lift(i.z-n.z)}},rowwide:{wide:1},rowclose:{wide:0},lateralcable:{pose(i,e){let t=Nh(e,2),n=ct(e,t.hip,2),s=ae(-14,86,i)*Qe,r=e.arm+.028;return{...t,hands:{L:{grab:n.clone().add(d(Math.sin(s)*r,-.13-.02*i,-Math.cos(s)*r+.01)),grip:d(-.1,-1,.05),pole:d(.15,1,-.25)},R:{p:d(-.165,.02,t.hip.z+.07),flat:{dir:d(-.35,-.8,-.35),n:d(-1,0,-.2)},pole:d(1,.55,0)}}}},build(i,e,t){let n=new st;i.add(n),n.rotation.z=-Math.PI/2,n.position.set(0,-.13,0),n.updateMatrixWorld(!0);let s=new _t(n).tower(-.78,.14),r=new _t(i).part(o=>qx(o));return{t:s,d:r,h:n}},after(i,e,t){let n=t["fist.L"],s=i.h.localToWorld(i.t.P.clone()),r=s.clone().sub(n).normalize(),o=n.clone().addScaledVector(r,.075);i.d.to(n,new dt().setFromRotationMatrix(Wx(t["kn.L"],r))),i.t.pull(i.h.worldToLocal(o))}},curlcable:{pose(i,e){let t=Nh(e,2),n=ct(e,t.hip,2),s=ae(8,138,i)*Qe,r=n.clone().add(d(.035,0-.03*i,-e.UA+.005)),o=e.FA+.066;return{...t,hands:je({grab:r.clone().add(d(-0,-Math.sin(s)*o,-Math.cos(s)*o)),grip:kn.sup,pole:d(.12,1,-.6)})}},build(i){let e=new _t(i);return{t:e.tower(-.85,.13),b:e.part(t=>{t.tube(d(-.27,0,0),d(.27,0,0),.0145,"steel"),[-1,1].forEach(n=>{t.tube(d(n*.13,0,0),d(n*.27,0,0),.0172,"rubber"),t.add(new Pe(.02,.02,.012,24),"orange",d(n*.27,0,0),ve(90))})})}},after(i,e,t){let n=pn(t);i.b.to(n),i.t.pull(n)}},pushdown:{pose(i,e){let t={...Nh(e,9),neck:4},n=ct(e,t.hip,9),s=ae(108,14,i)*Qe,r=n.clone().add(d(.03,.02,-e.UA+.005)),o=e.FA+.066;return{...t,hands:je({grab:r.clone().add(d(-.02,-Math.sin(s)*o,-Math.cos(s)*o)),grip:kn.pro,pole:d(.1,1,-.6)})}},build(i){let e=new _t(i);return{t:e.tower(-.68,1.9),b:e.part(t=>{[-1,1].forEach(n=>{let s=d(0,0,.055),r=d(n*.24,0,-.02);t.tube(s,r,.0145,"steel"),t.tube(Ft(s,r,.45),r,.0175,"rubber"),t.add(new Pe(.02,.02,.012,24),"orange",r,Et(d(0,1,0),r.clone().sub(s)))}),t.add(new an(.0145,20,14),"steel",d(0,0,.055)),t.box(.02,.012,.05,"steel",d(0,0,.08),null,.004)})}},after(i,e,t){let n=pn(t);i.b.to(n),i.t.pull(n.clone().add(d(0,0,.1)))}}},Wx=(i,e)=>{let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=d(0,0,0).crossVectors(n,t);return new nt().makeBasis(t,s,n)};function qx(i){i.add(new Pt(.0165,.1,6,22),"rubber",d(0,0,0),ve(90)),[-1,1].forEach(e=>{i.tube(d(e*.062,0,0),d(0,0,.075),.005,"steel"),i.add(new Pe(.02,.02,.01,24),"orange",d(e*.06,0,0),ve(90))})}for(let i of["legext","legcurl"]){let e=i==="legext";os[i]={pose(t,n){let s=d(0,.16,.6),r=d(0,s.y-n.TH*.998,s.z+.02),o=(e?ae(96,5,t):ae(6,106,t))*Qe,a=.1,l=d(0,-Math.cos(o),-Math.sin(o)),c=r.clone().addScaledVector(l,n.SH);return{hip:s,T:-14,C:-12,neck:0,feet:wt(h=>({p:d(h*a,c.y,c.z),pt:e?-4:-10,pole:d(.03,-.35,1)})),hands:je({grab:d(.255,.05,.6),grip:d(0,-.75,.65),pole:d(.7,1,-.2)}),kn:r,a:o,dir:l}},build(t,n,s){let r=new _t(t),o=s(.5),a=rr(r,n,o,{seat:.42,sy:-.03,back:.6}),l=o.kn,c=r.stack(0,.86,1.5,12,4);r.beam(d(0,-.18,.05),d(0,.86,.05),.09,.06),r.rail(-.3,.3,-.18,.035,.05,.08),[-1,1].forEach(b=>r.foot(b*.28,-.18)),r.beam(a.bb(.4),d(0,.76,.05),.06,.055),r.beam(d(0,a.sy+.08,a.sz-.12),d(0,l.y+.1,a.sz-.12),.08,.05);let h=.235;[-1,1].forEach(b=>{r.beam(d(b*.2,a.sy-.02,a.sz-.13),d(b*.2,l.y+.03,l.z-.12),.04,.05),b>0&&r.beam(d(b*h,l.y+.14,l.z-.13),d(b*h,l.y,l.z),.04,.06)}),r.rail(-.22,.24,a.sy-.02,a.sz-.13,.05,.05),r.add(new Pe(.055,.055,.03,36),"dark",d(h+.02,l.y,l.z),ve(90)),r.add(new Pe(.03,.03,.036,28),"orange",d(h+.02,l.y,l.z),ve(90));let f=n.lastH;["L","R"].forEach(b=>{let M=f["fist."+b],x=f["kn."+b].clone();x.z<0&&x.negate();let L=M.clone().addScaledVector(x,-.09);r.add(new Pt(.0165,.11,6,22),"rubber",M.clone().addScaledVector(x,-.012),Et(d(0,1,0),x)),r.add(new Pe(.02,.02,.012,24),"orange",M.clone().addScaledVector(x,-.075),Et(d(0,1,0),x)),r.tube(L.clone().addScaledVector(x,.02),d(Math.sign(M.x)*.2,L.y+.02,a.sz-.12),.012,"steel")});let p=e?-1:1,m=.33*n.SH*n.scale/.39,_=d(0,Math.sin(o.a),-Math.cos(o.a)).multiplyScalar(e?-1:1),v=l.clone().addScaledVector(o.dir,m),y=n.reach(v,_,b=>Math.abs(b.clone().sub(v).dot(o.dir))<.05&&Math.abs(b.x)<.2)+.046;if(!e){let b=l.z+n.reach(l,d(0,0,1),M=>Math.abs(M.y-l.y-.12)<.06&&Math.abs(M.x)<.2)+.052;r.add(new Pt(.05,.28,8,26),"pad",d(0,l.y+.12,b),ve(90)),r.tube(d(-.21,l.y+.12,b),d(.24,l.y+.12,b),.012,"steel"),r.tube(d(.24,l.y+.12,b),d(.235,l.y+.05,l.z-.02),.014,"steel")}let g=r.part(b=>{let M=d(h+.045,-m*1.02,0);b.beam(d(M.x,0,0),M,.035,.055);let x=d(0,-m,e?y:-y);b.beam(d(M.x,-m,0),d(M.x+1e-4,x.y,x.z+(e?.02:-.02)),.035,.05),b.tube(d(-.2,x.y,x.z),d(M.x,x.y,x.z),.014,"steel"),b.add(new Pt(.046,.27,8,26),"pad",d(0,x.y,x.z),ve(90)),[-1,1].forEach(L=>b.add(new Pe(.03,.03,.012,28),"orange",d(L*.187,x.y,x.z),ve(90)))});return g.position.copy(l),{lev:g,lift:c}},after(t,n){t.lev.quaternion.copy(ge(n.a/Qe));let s=n.a/Qe;t.lift((e?96-s:s-6)*.0045)}}}for(let i of["pecdeck","rearfly"]){let e=i==="rearfly",t=e?-.62:.66;os[i]={pose(n,s){let r=e?{...ro(5,.1,.5,-.22,.24),neck:2}:ro(-5),o=ct(s,r.hip,r.T),a=(e?ae(-6,86,n):ae(84,-15,n))*Qe,l=s.arm+(e?-.03:-.026),c=d(s.sx+.02,o.y-0,0);return{...r,hands:je({grab:c.clone().add(d(Math.sin(a)*l,-Math.cos(a)*l,o.z-.06)),grip:kn.up,pole:e?d(1,.55,-.35):d(1,.8,-.35)}),c,A:a,r:l,z:o.z-.06}},build(n,s,r){let o=new _t(n),a=r(.4),l=rr(o,s,a,e?{noback:1}:{}),c=1.72;if(e){let p=ge(5),m=Ve(p,d(0,-1,0)),_=Ve(p,d(0,0,1)),v=s.reach(a.hip,m,g=>{let b=g.clone().sub(a.hip).dot(_);return b>.2&&b<.46&&Math.abs(g.x)<.1})-.006,y=a.hip.clone().addScaledVector(m,v).addScaledVector(_,.32);o.cushion(.26,.4,.08,y,p.clone().multiply(ve(180))),o.beam(y.clone().addScaledVector(m,.13).addScaledVector(_,-.12),d(0,t+.02,y.z-.2),.06,.055)}let h=o.stack(0,t+(e?-.2:.2),c+.16);return o.post(0,t,.05,c+.16,.09,.08),o.beam(d(0,l.sy,.05),d(0,t,.05),.09,.06),o.rail(-.3,.3,l.sy+(e?.12:-.12),.035,.05,.08),[-1,1].forEach(p=>o.foot(p*.28,l.sy+(e?.12:-.12))),o.beam(d(0,t,c+.13),d(0,a.c.y,c+.13),.09,.07),o.rail(-a.c.x-.05,a.c.x+.05,a.c.y,c+.1,.07,.09),e||o.beam(l.bb(.6),d(0,t,1.2),.06,.05),[-1,1].forEach(p=>o.add(new Pe(.045,.045,.05,32),"dark",d(p*a.c.x,a.c.y,c+.05),ge(90))),{arms:[1,-1].map(p=>{let m=o.part(_=>{_.beam(d(0,.02,0),d(1e-4,-a.r-0,0),.05,.05),_.box(.045,.045,c-a.z-.09,"frame",d(0,-a.r,-(c-a.z-.09)/2),null,.008),_.tube(d(0,-a.r,-(c-a.z-.1)),d(0,-a.r,-(c-a.z+.085)),.0135,"steel"),_.add(new Pt(.0168,.115,6,22),"rubber",d(0,-a.r,-(c-a.z)),ge(90)),_.add(new Pe(.021,.021,.012,24),"orange",d(0,-a.r,-(c-a.z-.074)),ge(90))});return m.position.set(p*a.c.x,a.c.y,c),[p,m]}),lift:h}},after(n,s){n.arms.forEach(([o,a])=>a.quaternion.copy(ve(o*s.A/Qe)));let r=s.A/Qe;n.lift((e?r+6:84-r)*.0042)}}}for(let i of["rowwide","rowclose"]){let e=i==="rowwide";os[i]={pose(t,n){let s=ae(13,-6,t),r=d(0,.36,.53),o=ct(n,r,s);return{hip:r,T:s*.6,C:s,neck:0,feet:wt(a=>({p:d(a*.14,-.31,.36),q:ge(-62).multiply(ve(a*6)),pole:d(.12,-.3,1)})),hands:je({grab:e?Ft(d(.33,o.y-n.arm-.01,o.z-.12),d(.35,o.y-.17,o.z-.11),t):Ft(d(.038,o.y-n.arm-0,o.z-.19),d(.038,o.y-.2,o.z-.285),t),grip:e?kn.pro:kn.up,pole:e?d(1,.5,-.12):d(.2,.5,-1),scap:ae(.4,-.7,t)})}},build(t,n,s){let r=new _t(t),o=s(.5),a=o.hip.z-n.reach(o.hip,d(0,0,-1),p=>Math.abs(p.x)<.2&&p.y>o.hip.y-.12)+.008;r.bench(.1,.62,a,.3),r.beam(d(0,.24,.07),d(0,-1,.07),.08,.06);let l=ge(-62),c=d(0,-.31,.36).add(Ve(l,d(0,-.055,-.069-.012)));[-1,1].forEach(p=>{r.box(.15,.3,.022,"tread",d(p*.15,c.y,c.z),l,.006),r.box(.155,.02,.05,"orange",d(p*.15,c.y,c.z).add(Ve(l,d(0,.152,.004))),l,.004),r.beam(d(p*.15,c.y-.03,c.z-.04),d(p*.05,-.55,.08),.05,.05)}),r.rail(-.2,.2,c.y-.06,c.z-.03,.05,.05);let h=r.tower(-1.12,.78),f=r.part(p=>{e?(p.tube(d(-.3,0,0),d(.3,0,0),.0145,"steel"),[-1,1].forEach(m=>{p.tube(d(m*.24,0,0),d(m*.46,0,0),.0172,"rubber"),p.add(new Pe(.02,.02,.012,24),"orange",d(m*.46,0,0),ve(90))}),p.box(.02,.07,.012,"steel",d(0,-.035,0),null,.004)):[-1,1].forEach(m=>{p.add(new Pt(.0165,.1,6,22),"rubber",d(m*.042,0,0),ge(90)),[-1,1].forEach(_=>{p.tube(d(m*.042,0,_*.062),d(0,-.1,0),.006,"steel"),p.add(new Pe(.02,.02,.01,24),"orange",d(m*.042,0,_*.06),ge(90))})})});return{t:h,b:f}},after(t,n,s){let r=pn(s);t.b.to(r),t.t.pull(r.add(d(0,e?-.07:-.1,0)))}}}bf(os.hipthrust);Object.assign(os,ui,xf);var ft=(i,e)=>({...i,...e,tap:{...i.tap,...e.tap||{}}}),as=(i,e,t)=>i.steps.map((n,s)=>s===e?t.concat(n.slice(t.length)):n),wf=i=>{let e=(t,n)=>[n].concat(t.steps.slice(1));return{goblet:ft(i.squat,{name:"Goblet squat",kg:"2,5",feel:["Easy. Dumbbell close to your chest.","Warm. Your thighs are working.","It BURNS now. Three seconds down, every rep.","HARD. Chest UP. These two count."],steps:e(i.squat,["Hold it close to your chest","Two hands, one dumbbell.","fist.L",40,12,2.4,0])}),frontsquat:ft(i.squat,{name:"Dumbbell front squat",kg:"1\u20132,5",feel:["Easy. Dumbbells on your shoulders.","Warm. Your thighs are working.","It BURNS now. Elbows UP, every rep.","HARD. Chest UP. These two count."],steps:e(i.squat,["Dumbbells on your shoulders","Elbows up in front.","fist.L",50,10,2.4,0])}),cablesquat:ft(i.squat,{name:"Cable goblet squat",kg:"2,5\u20135",view:[62,9,5,0,-.2,.86],steps:e(i.squat,["Low pulley, one step back","Hold the bar close to your chest.","fist.L",60,12,2.8,0])}),hipthrustdb:ft(i.hipthrust,{name:"Dumbbell hip thrust",kg:"2,5"}),stepup:ft(i.lunge,{name:"Step-up",kg:"1\u20132,5",first:"",go:"Step up",view:[58,9,5.6,0,-.06,1.16],feel:["Easy. Whole foot on the step.","Warm. The top leg does the work.","It BURNS now. Don\u2019t jump off the floor.","HARD. Push through that heel."],steps:[["Whole foot on the step","Not only your toes.","foot.L",76,10,2,0],["Lean forward a little","Weight on the top foot.","root",84,6,3.2,.1],["Push through that heel","Stand all the way up.","knee.L",78,8,2.4,.5],["Come down slowly","Finish all your reps, then change legs.","root",70,8,3.8,.7]],tap:{quads:"The top leg. This is where it must BURN."}}),lungedb:ft(i.lunge,{name:"Dumbbell reverse lunge",kg:"1\u20132,5",steps:e(i.lunge,["Stand tall","Dumbbells at your sides.","root",50,6,3.4,0])}),calfdb:ft(i.calf,{name:"Dumbbell calf raise",kg:"2,5",view:[112,7,5.1,0,-.04,1],feel:["Easy. Stand near a wall.","Warm. Go as HIGH as you can.","It BURNS now. Don\u2019t bounce.","HARD. Big stretch, then all the way up."],steps:as(i.calf,1,["Dumbbells at your sides","Stand near a wall so you don\u2019t fall.","fist.L",90,10,2.4,.2])}),floorpress:ft(i.chestpress,{name:"Dumbbell floor press",kg:"1\u20132,5",view:[58,24,4.6,0,.12,.34],feel:["Easy. Elbows a little in, not straight out.","Warm. Your chest is pushing.","It BURNS now. Touch the floor softly.","HARD. Push the ceiling away."],steps:[["Lie down, knees bent","Feet flat on the floor.","root",80,16,3.2,0],["Upper arms on the floor","Elbows halfway out, not straight to the side.","elbow.L",30,34,2.4,0],["Push straight up","Dumbbells over your chest.","fist.L",70,14,2.6,1],["Lower them slowly","Until your upper arms touch the floor.","elbow.L",56,14,2.4,.3]]}),onearm:ft(i.onearmbag,{name:"One-arm dumbbell row",kg:"2,5",steps:[["One hand on something solid","Back flat, tummy tight.",...i.onearmbag.steps[0].slice(2)],...as(i.onearmbag,1,["Arm long","Let the dumbbell hang."]).slice(1)]}),bentrow:ft(i.bagrow,{name:"Bent-over dumbbell row",kg:"1\u20132,5",steps:[["Dumbbells under your shoulders","Palms facing you.","fist.L",60,8,2.2,0],["Hips back, back flat","Look at the floor in front of you.","root",88,8,2.9,.1],["Elbows up and back","Pull towards your ribs.","elbow.L",104,16,2.4,1],["Lower them slowly","Until your arms are long.","fist.L",80,8,2.4,0]]}),dbpress:ft(i.shoulderpress,{name:"Dumbbell shoulder press",kg:"1\u20132,5",view:[32,7,5.2,0,0,1.02],feel:["Easy. Tummy tight, stand tall.","Warm. Your shoulders are pushing.","It BURNS now. Slow back to your ears.","HARD. Straight UP. Don\u2019t lean back."],steps:[["Dumbbells next to your ears","Palms facing forward.","fist.L",24,6,2.4,0],["Elbows under your hands","A little in front of you.","elbow.L",50,6,2.2,0],["Push straight up","Arms almost straight.","fist.L",24,4,3,1],["Tummy tight","If your back bends, go lighter.","root",88,6,3.4,.6]]}),lateral:ft(i.lateralbottle,{name:"Dumbbell lateral raise",kg:"1",steps:as(i.lateralbottle,0,["Two light dumbbells","This one doesn\u2019t need much weight."])}),rearflydb:ft(i.rearflybottle,{name:"Dumbbell rear delt fly",kg:"1",steps:as(i.rearflybottle,0,["Hips back, back flat","Dumbbells hang under your shoulders."])}),curldb:ft(i.curlbag,{name:"Dumbbell curl",kg:"1\u20132,5",steps:[["Palms facing up","Dumbbells at your sides.","fist.L",30,20,2,.1],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",64,8,2.2,.5],["Curl all the way up","Squeeze for one second.","elbow.L",50,8,2.2,1],["Lower for two seconds","If your back moves, go lighter.","root",80,6,3.4,.3]],tap:{forearms:"They hold the dumbbells."}}),hammer:ft(i.curlbag,{name:"Hammer curl",kg:"1\u20132,5",heat:{biceps:1,forearms:.7},steps:[["Palms facing each other","Like you\u2019re holding two hammers.","fist.L",30,14,2,.1],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",64,8,2.2,.5],["Curl all the way up","Thumbs to your shoulders.","elbow.L",50,8,2.2,1],["Lower for two seconds","If your back moves, go lighter.","root",80,6,3.4,.3]],tap:{forearms:"They work hard on this one."}}),overhead:ft(i.pushdown,{name:"Overhead dumbbell extension",kg:"1\u20132,5",go:"Push up",first:"",view:[68,6,5.2,0,0,1.06],feel:["Easy. Elbows point forward.","Warm. The back of your arms is stretching.","It BURNS now. Slow behind your head.","HARD. Only your hands move."],steps:[["One dumbbell, two hands","Hold it behind your head.","fist.L",100,10,2.4,0],["Elbows point forward","Close to your ears.","elbow.L",60,8,2.4,0],["Straighten your arms","Until the dumbbell is above you.","fist.L",76,4,2.8,1],["Tummy tight","Don\u2019t arch your back.","root",90,6,3.6,.5]],tap:{triceps:"The main muscle. Big STRETCH at the bottom."}}),bridgedb:ft(i.bridge,{name:"Dumbbell glute bridge",dose:"3 sets of 10\u201312 reps",kg:"2,5",side:0,hot:["thigh_l","thigh_r","pelvis"],feel:["Easy. Push through your heels.","Warm. Your glutes are working.","It BURNS now. Hold every rep at the top.","HARD. Hips all the way UP."],steps:[["Lie on your back","Feet flat, close to your bum.","knee.L",70,14,2.6,0],["Dumbbell on your hips","Hold it so it doesn\u2019t roll.","fist.L",74,14,2.4,0],["Drive through your heels","Hips up until your body is one line.","root",82,6,2.8,1],["Squeeze for one second","Then lower slowly.","root",100,8,2.6,1]],tap:{glutes:"The main muscle. Squeeze HARD at the top."}}),rowfloor:ft(i.rowclose,{name:"Seated row on the floor",view:[66,12,5,0,-.2,.5],steps:[["Sit on the floor","Feet on the plate, knees a little bent.","foot.L",60,16,2.4,0],["Chest tall","Don\u2019t round your back.","root",86,8,2.8,.1],["Elbows close to your sides","Pull to your belly button.","elbow.L",70,14,2.3,1],["Back slowly","Until your arms are long.","fist.L",76,10,2.6,.1]]}),benchpress:ft(i.chestpress,{name:"Lying chest press",view:[62,16,5.2,0,.24,.7],steps:[["Lie flat, feet on the floor","Hands in line with your chest.","root",80,14,3.2,0],["Shoulders back and down","Chest up.","elbow.L",40,24,2.4,0],["Push straight up","Don\u2019t lock your elbows.","fist.L",70,12,2.6,1],["Lower it slowly","Until you feel the stretch.","elbow.L",56,14,2.4,.3]]}),pullover:ft(i.pulldown,{name:"Dumbbell pullover",kg:"1",first:"slow",go:"Pull",hold:"",view:[70,15,5,0,.22,.42],feel:["Easy. Arms almost straight.","Warm. The sides of your back are pulling.","It BURNS now. Slow behind your head.","HARD. Pull with your back, not your arms."],steps:[["Lie down, knees bent","Two light dumbbells over your chest.","fist.L",70,14,3,0],["Lower back stays down","Tummy tight.","root",84,10,2.8,.3],["Slow behind your head","Stop when you feel the stretch.","fist.L",60,16,2.8,1],["Pull back over your chest","Elbows stay a little bent.","elbow.L",74,12,2.6,.4]],tap:{back:"The main muscle. Feel it under your arms."}}),ohpbag:ft(i.shoulderpress,{name:"Backpack shoulder press",kg:"",view:[40,7,5.2,0,-.04,1.04],feel:["Easy. Tummy tight, stand tall.","Warm. Your shoulders are pushing.","It BURNS now. Slow back to your chest.","HARD. Straight UP. Don\u2019t lean back."],steps:[["Fill the bag","Start light. A few books.","fist.L",40,8,2.4,0],["Hold it by the sides","In front of your chest.","elbow.L",40,10,2.4,0],["Push straight up","Arms almost straight.","head",30,4,3.4,1],["Tummy tight","If your back bends, take a book out.","root",88,6,3.4,.6]]}),towelcurl1:ft(i.towelcurl,{name:"One-leg towel curl",dose:"3 sets of 10\u201312 each side",side:1,steps:as(i.towelcurl,0,["One heel on a towel","Other leg up in the air."])}),pullthrough:ft(i.rdlbag,{name:"Cable pull-through",kg:"2,5\u20135",go:"Hips forward",heat:{glutes:1,hamstrings:.8,back:.1},view:[66,9,5,0,.3,.86],feel:["Easy. Push your hips BACK to the pulley.","Warm. Feel the stretch behind your thighs.","It BURNS now. Arms stay long.","HARD. Stand tall and squeeze your glutes."],steps:[["Back to the low pulley","Rope between your legs. One big step forward.","fist.L",70,12,3,0],["Hips go BACK","Not down. This is not a squat.","root",90,6,2.8,.8],["Arms stay long","Your hips do the work, not your arms.","fist.L",70,8,2.4,1],["Squeeze at the top","Stand tall. Don\u2019t lean back.","root",80,6,3.2,0]],tap:{glutes:"The main muscle. Squeeze to stand up."}}),rdlcable:ft(i.rdlbag,{name:"Cable Romanian deadlift",kg:"2,5\u20135",view:[70,8,5,0,-.2,.86],steps:as(i.rdlbag,3,["Bar close to your legs","Stop when your hamstrings are tight."])}),upright:ft(i.lateralbottle,{name:"Cable upright row",kg:"2,5",heat:{shoulders:1,traps:.5,biceps:.2},go:"Pull up",view:[36,8,5,0,-.1,.9],feel:["Easy. Lead with your elbows.","Warm. Your shoulders are on.","It BURNS now. Slow all the way down.","HARD. Elbows to your shoulders, not higher."],steps:[["Low pulley, stand close","Hands a little apart on the bar.","fist.L",40,10,2.4,0],["Elbows go up first","The bar stays close to you.","elbow.L",30,8,2.4,.6],["Stop at chest height","Elbows no higher than your shoulders.","elbow.L",10,6,2.6,1],["Lower it slowly","Don\u2019t let the weights drop.","fist.L",60,8,2.4,.2]],tap:{shoulders:"The main muscle. Lead with your elbows.",traps:"They help you lift."}}),facepull:ft(i.rearflybottle,{name:"Face pull",kg:"2,5",go:"Pull",view:[58,9,5.2,0,-.22,1.06],feel:["Easy. Pull to your FACE, not your chest.","Warm. The back of your shoulders is on.","It BURNS now. Elbows stay HIGH.","HARD. Hands next to your ears."],steps:[["High pulley, step back","Rope in both hands, arms long.","fist.L",70,8,3,0],["Pull to your face","Elbows high and wide.","elbow.L",40,12,2.4,.7],["Hands next to your ears","Squeeze your shoulder blades.","head",30,10,2.8,1],["Back slowly","Don\u2019t let the weights drop.","fist.L",74,8,2.8,.2]]}),hack:ft(i.legpress,{name:"Hack squat",kg:"5\u201310",view:[62,10,5.4,0,.16,.86],steps:[["Back FLAT on the pad","Shoulders under the pads.","root",82,8,3,.2],["Feet shoulder width","A little forward, toes slightly out.","foot.L",30,20,2.2,.3],["Down slowly","Until your thighs are flat with the plate.","knee.L",84,8,2.6,1],["Push through your whole foot","Don\u2019t lock your knees.","foot.L",76,8,2,.3]]}),lyingcurl:ft(i.legcurl,{name:"Leg curl",view:[66,12,5,0,.3,.62],go:"Curl",steps:[["Lie on your tummy","Knees just past the end of the bench.","knee.L",80,12,2.4,0],["Pad above your heels","Not on your calves.","foot.L",70,14,1.9,.1],["Heels to your bum","Hips stay down.","foot.L",84,10,2.4,1],["Lower them slowly","Don\u2019t let the weights drop.","knee.L",80,10,2.6,.4]]}),rdlband:ft(i.rdlbag,{name:"Band Romanian deadlift",kg:"",feel:["Easy. Push your hips BACK, like closing a door.","Warm. Feel the stretch behind your thighs.","It BURNS now. Hands close to your legs.","HARD. Stand tall and squeeze your glutes."],steps:[["Stand on the band","Feet hip width, soft knees.","foot.L",40,14,2,.1]].concat(i.rdlbag.steps.slice(1,3),[["Hands close to your legs","Stop when your hamstrings are tight.","fist.L",70,8,2.2,1]])}),curlband:ft(i.curlbag,{name:"Band curl",kg:"",steps:[["Stand on the band","Wider feet make it harder.","foot.L",30,14,2.2,.1],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",64,8,2.2,.5],["Curl all the way up","Squeeze for one second.","elbow.L",50,8,2.2,1],["Lower for two seconds","Don\u2019t let the band pull you down.","root",80,6,3.4,.3]],tap:{forearms:"They hold the band."}}),lateralband:ft(i.lateralbottle,{name:"Band lateral raise",steps:as(i.lateralbottle,0,["Stand on the band","One end in each hand."])}),bandrow:ft(i.rowwide,{name:"Band row",kg:"",view:[66,12,4.4,0,.02,.44],steps:[["Band around your feet","Sit tall, legs almost straight.","foot.L",60,16,2.4,0],["Chest tall","Don\u2019t round your back.","root",86,8,2.8,.1],["Elbows OUT","Pull to your chest.","elbow.L",40,18,2.4,1],["Back slowly","Until your arms are long.","fist.L",76,10,2.6,.1]]}),bandrowclose:ft(i.rowclose,{name:"Band row, elbows tucked",kg:"",view:[70,12,4.4,0,.02,.44],steps:[["Band around your feet","Sit tall, legs almost straight.","foot.L",60,16,2.4,0],["Chest tall","Don\u2019t round your back.","root",86,8,2.8,.1],["Elbows close to your sides","Pull to your belly button.","elbow.L",70,14,2.3,1],["Back slowly","Until your arms are long.","fist.L",76,10,2.6,.1]]}),bandpull:ft(i.pulldown,{name:"Band pulldown",kg:"",view:[132,9,5.2,0,-.2,1.06],steps:[["Band over a closed door","Check that the door is shut tight.","fist.L",120,6,3.4,0],["Lean forward a little","Arms long, up in front of you.","root",90,6,3.6,.1],["Elbows to your pockets","Pull down, chest up.","elbow.L",140,10,2.6,1],["Up slowly","Until your arms are long.","fist.L",100,6,3.2,.1]]}),pushdownband:ft(i.pushdown,{name:"Band pushdown",kg:"",view:[112,8,5.2,0,-.22,1.04],steps:[["Band over a closed door","Check that the door is shut tight.","fist.L",112,6,3.2,0],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",74,8,2.2,.4],["Push down until straight","Squeeze the back of your arms.","fist.L",100,8,2.4,1],["Up slowly to 90 degrees","Not higher.","elbow.L",80,8,2.4,.2]]}),pullapart:ft(i.rearflybottle,{name:"Band pull-apart",view:[34,9,4.8,0,-.1,1],feel:["Easy. Arms almost straight.","Warm. The back of your shoulders is on.","It BURNS now. Come back slowly.","HARD. Band all the way to your chest."],steps:[["Band in front of you","Arms long, at shoulder height.","fist.L",40,10,2.8,0],["Soft elbows","Shoulders away from your ears.","elbow.L",40,10,2.6,.3],["Pull it apart","Until the band touches your chest.","head",24,10,3,1],["Back slowly","Don\u2019t let it snap.","fist.L",40,10,2.8,.3]],tap:{hamstrings:"They rest on this one."}}),cablefly:ft(i.pecdeck,{name:"Cable fly",kg:"2,5",view:[40,10,5.4,0,-.05,1],steps:[["Stand between the cables","One step forward, chest tall.","root",40,8,4.4,0],["Soft elbows","They stay bent the same, the whole time.","elbow.L",50,8,2.8,.2],["Hands together","Like you\u2019re hugging a big tree.","fist.L",24,12,2.8,1],["Open it slowly","Three seconds, until you feel the stretch.","fist.L",50,10,3.2,.1]]}),legraise:{name:"Lying leg raise",dose:"3 sets of 10\u201312 reps",go:"Lift",hold:"Hold",heat:{abs:1,quads:.25},hot:["spine_02","spine_03"],view:[74,13,5,0,0,.45],feel:["Easy. Lower back stays on the floor.","Warm. Your lower tummy is working.","It BURNS now. Go slower on the way down.","HARD. Don\u2019t let your back lift."],steps:[["Lie flat, hands next to you","Press your lower back into the floor.","root",78,14,2.6,0],["Legs up together","As straight as you can.","foot.L",78,10,3,.6],["Stop above your hips","Don\u2019t swing.","root",82,8,3.4,1],["Down for three seconds","Stop before your heels touch the floor.","foot.L",78,12,3,.1]],tap:{abs:"The main muscle. Your lower back stays DOWN.",quads:"They only hold your legs. Bend your knees if it\u2019s too hard."}},crunch:{name:"Crunch",dose:"3 sets of 10\u201312 reps",go:"Curl up",hold:"Squeeze",heat:{abs:1},hot:["spine_02","spine_03"],view:[70,13,4.4,0,.1,.4],feel:["Easy. Curl up, don\u2019t sit up.","Warm. Your tummy is working.","It BURNS now. Hold every rep at the top.","HARD. Slowly down. These two count."],steps:[["On your back, knees bent","Hands on your thighs.","root",74,14,2.6,0],["Ribs down to your hips","Your lower back never leaves the floor.","root",78,10,2.4,.5],["Hands reach your knees","Squeeze for one second.","head",72,10,2.6,1],["Down slowly","One bone at a time.","head",74,12,2.6,.3]],tap:{abs:"The main muscle. Short and slow beats fast."}}}};var Pn="3 sets of 10\u201312 reps",Oa="3 sets of 10\u201312 each side",Mf=["thigh_l","thigh_r","shin_l","shin_r"],Xx=["thigh_l","thigh_r","pelvis"],Fh=["spine_05","upper_arm_l","upper_arm_r"],Bh=["spine_04","spine_05"],Yx=["upper_arm_l","upper_arm_r","forearm_l","forearm_r"],kh=["upper_arm_l","upper_arm_r"];var cr="Tight, so your back stays straight.",Sf={squat:{name:"Squat",dose:Pn,first:"slow",go:"Stand up",heat:{quads:1,itb:.8,glutes:.8,adductors:.25,hamstrings:.2},hot:Mf,view:[46,9,4.6,0,.06,.84],feel:["Easy. Sit back, like there\u2019s a chair.","Warm. Your thighs are working.","It BURNS now. Three seconds down, every rep.","HARD. Chest UP. These two count."],steps:[["Feet shoulder width","Toes slightly out.","foot.L",30,14,2.2,.2],["Sit back and down","Three slow seconds.","root",84,8,3,.7],["Knees over your toes","Don\u2019t let them fall in.","knee.L",14,10,2.4,1],["Whole foot on the floor","Push through your heels to stand.","foot.L",80,8,2,.8]],tap:{quads:"The main muscle. This is where it must BURN.",glutes:"Go lower and they work harder.",adductors:"They keep your knees out.",abs:cr}},splitchair:{name:"Chair split squat",dose:Oa,first:"slow",go:"Push",heat:{quads:1,itb:.8,glutes:.8,hamstrings:.2},side:1,hot:["thigh_l","shin_l"],view:[60,9,4.7,0,.14,.86],feel:["Easy. Drop straight DOWN.","Warm. Your front leg does the work.","It BURNS now. Slow on the way down.","HARD. Push through that front heel."],steps:[["Back foot on the chair","Laces down. Put the chair against a wall.","foot.R",80,14,2,.3],["One big step forward","At the bottom your knee stays over your foot.","knee.L",84,6,2.1,1],["Drop straight down","Front thigh flat, chest tall.","root",80,8,3,1],["Push through your front heel","Finish all your reps, then change legs.","foot.L",74,8,1.8,.6]],tap:{quads:"The front leg. This is where it must BURN.",glutes:"Lean forward a little and they work harder.",hamstrings:"They help you push up.",calves:"Just balance. Heel DOWN."}},lunge:{name:"Reverse lunge",dose:Oa,first:"slow",go:"Push up",heat:{quads:1,itb:.8,glutes:.85,hamstrings:.22},side:1,hot:["thigh_l","shin_l"],view:[62,9,4.7,0,.2,.84],feel:["Easy. Step BACK, not forward.","Warm. Your front leg does the work.","It BURNS now. Slow and steady.","HARD. Push through that front heel."],steps:[["Stand tall","Hands on your hips.","root",50,6,3.4,0],["One big step back","Land on the ball of your foot.","foot.R",84,10,2.2,.8],["Back knee to the floor","Almost touch, don\u2019t bang it.","knee.R",84,6,2.2,1],["Front heel stays down","Push through it to stand up.","foot.L",74,8,1.8,.9]],tap:{quads:"The front leg. This is where it must BURN.",glutes:"They push you back up.",hamstrings:"They help.",abs:"Tight, so you don\u2019t wobble."}},bridge:{name:"Single-leg glute bridge",dose:Oa,go:"Lift",hold:"Squeeze",heat:{glutes:1,hamstrings:.4},side:1,hot:["thigh_l","pelvis"],view:[72,13,4.5,0,-.06,.42],feel:["Easy. Push through your heel.","Warm. Feel it in ONE glute.","It BURNS now. Hold every rep at the top.","HARD. Hips all the way UP."],steps:[["Lie on your back","One foot flat, close to your bum.","knee.L",70,14,2.4,0],["Other leg up","Straight, in line with your body.","foot.R",78,10,2.6,.5],["Drive through your heel","Hips up until your body is one line.","root",82,6,2.6,1],["Squeeze for one second","Then lower slowly. Do both sides.","root",100,8,2.4,1]],tap:{glutes:"The main muscle. ONE side at a time.",hamstrings:"If they cramp, bring your foot closer.",abs:"Tight. Don\u2019t arch your back."}},towelcurl:{name:"Towel leg curl",dose:Pn,go:"Pull in",heat:{hamstrings:1,glutes:.5,calves:.2},hot:Mf,view:[70,12,4.4,0,-.08,.36],feel:["Easy. Hips stay HIGH.","Warm. The back of your thighs is working.","It BURNS now. Slide out slowly.","HARD. Don\u2019t let your bum drop."],steps:[["Heels on a towel","On a smooth floor. Socks also work.","foot.L",70,18,1.9,.5],["Hips up first","Your bum doesn\u2019t touch the floor.","root",84,6,2.4,.5],["Slide out slowly","Three seconds, until your legs are almost straight.","foot.L",80,8,2.4,0],["Pull your heels back in","Hips stay up.","knee.L",82,6,2.4,1]],tap:{hamstrings:"The main muscle. Pull with your heels.",glutes:"They keep your hips up.",calves:"They help a little.",abs:cr}},pushtable:{name:"Push-up on a table",dose:Pn,first:"slow",go:"Push",heat:{chest:1,triceps:.55,shoulders:.3},hot:Fh,view:[62,11,4.9,0,.22,.74],feel:["Easy. Body straight, like a plank.","Warm. Your chest is pushing.","It BURNS now. Slow on the way down.","HARD. Tummy tight. Push it away."],steps:[["A table that can\u2019t move","Push it against the wall first.","wrist.L",60,14,2.6,0],["Hands wider than your shoulders","On the edge of the table.","wrist.L",10,26,2.4,.2],["Body in one straight line","Bum doesn\u2019t go up or down.","root",88,6,3.2,.4],["Chest to the table","Then push it away.","elbow.L",74,8,2.2,1]],tap:{chest:"The main muscle. Push the table away.",triceps:"They finish the push.",shoulders:"They help. Keep them away from your ears.",abs:cr}},pushchair:{name:"Push-up on a chair",dose:Pn,first:"slow",go:"Push",heat:{chest:1,triceps:.55,shoulders:.3},hot:Fh,view:[64,12,4.7,0,.3,.58],feel:["Easy. Body straight, like a plank.","Warm. Your chest is pushing.","It BURNS now. Slow on the way down.","HARD. Tummy tight. Push it away."],steps:[["Chair against the wall","It must not slide.","wrist.L",60,16,2.4,0],["Hands on the seat","On the two sides.","wrist.L",14,28,2.2,.2],["Body in one straight line","Bum doesn\u2019t go up or down.","root",88,6,3.2,.4],["Chest to the seat","Too hard? Use a table.","elbow.L",74,8,2.2,1]],tap:{chest:"The main muscle. Push the chair away.",triceps:"They finish the push.",shoulders:"They help. Keep them away from your ears.",abs:cr}},pushclose:{name:"Close-hands push-up",dose:Pn,first:"slow",go:"Push",heat:{triceps:1,chest:.55,shoulders:.28},hot:Fh,view:[66,13,4.7,0,.42,.4],feel:["Easy. Elbows close to your body.","Warm. The back of your arms is working.","It BURNS now. On your knees is fine.","HARD. Push the floor away."],steps:[["Hands close together","Under your chest.","wrist.L",20,30,2,.1],["Elbows close","They brush your ribs.","elbow.L",60,14,2.1,.7],["Body in one straight line","Too hard? Put your knees down.","root",88,8,3,.3],["Arms straight, then squeeze","Slowly back down.","elbow.L",84,8,2.2,0]],tap:{triceps:"The main muscle. Elbows CLOSE.",chest:"It helps you push.",shoulders:"They help.",abs:cr}},pike:{name:"Pike push-up",dose:Pn,first:"slow",go:"Push",heat:{shoulders:1,triceps:.55},hot:kh,view:[72,9,4,0,.3,.5],feel:["Easy. Hips HIGH, like an upside-down V.","Warm. Your shoulders are pushing.","It BURNS now. Small and slow is fine.","HARD. Push the floor away."],steps:[["Hips high","Like an upside-down V.","root",86,6,3,0],["Head goes to the floor","In front of your hands, not between them.","head",78,8,2.2,1],["Elbows a little out","Not straight to the side.","elbow.L",40,14,2.2,.7],["Push back up","Too hard? Walk your feet back.","root",80,8,3,.2]],tap:{shoulders:"The main muscle. Push from here.",triceps:"They finish the push.",hamstrings:"They stretch. Bend your knees if it\u2019s too much.",abs:cr}},calf:{name:"Standing calf raise",dose:"4 sets of 10\u201312 reps",go:"Push UP",hold:"Squeeze",heat:{calves:1},hot:["shin_l","shin_r","foot_l","foot_r"],view:[112,7,4.6,0,-.04,.9],feel:["Easy. Hold on to something.","Warm. Go as HIGH as you can.","It BURNS now. Don\u2019t bounce.","HARD. Big stretch, then all the way up."],steps:[["Balls of your feet on the edge","Any step that doesn\u2019t move.","foot.L",100,10,1.6,.1],["Hold on to something","A wall or a rail.","wrist.R",-40,12,2.4,.2],["Go as high as you can","Push through your big toe.","foot.L",112,8,1.7,1],["Sink into the stretch","Heels below the step. Slowly.","foot.L",92,6,1.6,0]],tap:{calves:"The only muscle working. All the way UP.",quads:"Legs straight, but not locked.",glutes:"They rest on this one."}},bagrow:{name:"Backpack row",dose:Pn,kg:"1\u20132",go:"Pull",hold:"Squeeze",heat:{back:1,traps:.7,biceps:.35,shoulders:.2},hot:Bh,view:[96,13,4.4,0,0,.74],feel:["Easy. Pull with your elbows.","Warm. Feel it between your shoulder blades.","It BURNS now. Back stays FLAT.","HARD. Squeeze your shoulder blades."],steps:[["Fill the bag","Books, 2L bottles or mielie meal.","fist.L",60,8,2.2,0],["Hips back, back flat","Look at the floor in front of you.","root",88,8,2.9,.1],["Elbows OUT","Pull the bag to your chest.","elbow.L",104,16,2.4,1],["Lower it slowly","Until your arms are long.","fist.L",80,8,2.4,0]],tap:{back:"The main muscle. Think ELBOWS back.",traps:"They pull your shoulder blades together.",biceps:"They help.",hamstrings:"They hold you still."}},bagrowclose:{name:"Backpack row, elbows tucked",dose:Pn,kg:"1\u20132",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.4,traps:.2},hot:Bh,view:[84,11,4.4,0,0,.74],feel:["Easy. Pull to your belly button.","Warm. The sides of your back are working.","It BURNS now. Back stays FLAT.","HARD. Elbows past your body."],steps:[["Fill the bag","Books, 2L bottles or mielie meal.","fist.L",60,8,2.2,0],["Hips back, back flat","Look at the floor in front of you.","root",88,8,2.9,.1],["Elbows close to your sides","Pull to your belly button.","elbow.L",96,10,2.3,1],["Lower it slowly","Until your arms are long.","fist.L",80,8,2.4,0]],tap:{back:"The main muscle. Elbows past your body.",biceps:"They help.",hamstrings:"They hold you still."}},onearmbag:{name:"One-arm backpack row",dose:Oa,kg:"1\u20132",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.4},side:1,hot:Bh,view:[88,13,4.4,0,-.04,.74],feel:["Easy. Pull to your hip, not your chest.","Warm. One side of your back is working.","It BURNS now. Don\u2019t twist.","HARD. Elbow past your body."],steps:[["One hand on a chair","Back flat.","wrist.R",-60,14,2.6,.1],["Arm long","Let the bag hang.","fist.L",84,8,2.4,0],["Pull to your hip","Elbow close to your side.","elbow.L",92,10,2.2,1],["Lower it slowly","Then do the other side.","root",88,8,3,.3]],tap:{back:"The main muscle. ONE side at a time.",biceps:"They help.",abs:"Tight, so you don\u2019t twist."}},curlbag:{name:"Backpack curl",dose:Pn,kg:"1\u20132",go:"Curl",hold:"Squeeze",heat:{biceps:1,forearms:.3},hot:Yx,view:[40,8,4.7,0,-.08,.88],feel:["Easy. Elbows PINNED to your sides.","Warm. The front of your arms is working.","It BURNS now. Slow on the way down.","HARD. No swinging."],steps:[["Fill the bag","Start light. Books or a 2L bottle.","fist.L",24,8,2.4,0],["Hold the top handle","Palms facing up.","fist.L",30,24,1.8,.2],["Curl all the way up","Elbows don\u2019t move.","elbow.L",64,8,2.2,1],["Stand still","If your back moves, take a book out.","root",80,6,3.4,.3]],tap:{biceps:"The main muscle. Squeeze at the top.",forearms:"They hold the bag.",abs:"Tight. No leaning back."}},rdlbag:{name:"Backpack Romanian deadlift",dose:Pn,kg:"1\u20132",first:"slow",go:"Stand up",heat:{hamstrings:1,glutes:.75,back:.12},hot:Xx,view:[104,7,4.6,0,0,.85],feel:["Easy. Push your hips BACK, like closing a door.","Warm. Feel the stretch behind your thighs.","It BURNS now. Bag stays close to your legs.","HARD. Stand tall and squeeze your glutes."],steps:[["Soft knees","Bend them a little, then they stay like that.","knee.L",84,6,2,.3],["Hips go BACK","Not down. This is not a squat.","root",90,6,2.6,.8],["Back flat","Look at the floor in front of you.","upperarm01.L",88,10,2.6,1],["Bag close to your legs","Stop when your hamstrings are tight.","fist.L",70,8,2.2,1]],tap:{hamstrings:"The main muscle. Feel the STRETCH.",glutes:"Squeeze them to stand up.",back:"It stays flat, the whole time.",quads:"Soft knees, that\u2019s all."}},lateralbottle:{name:"Lateral raise with 2L bottles",dose:Pn,kg:"",go:"Lift",heat:{shoulders:1},hot:kh,view:[20,7,4.8,0,0,.9],feel:["Easy. Soft elbows, no swinging.","Warm. The side of your shoulders is on.","It BURNS now. Slow all the way down.","HARD. Don\u2019t shrug. Lift with your elbows."],steps:[["Two bottles, same water","Too heavy? Pour some out.","fist.L",24,8,2.2,0],["Stand tall, soft elbows","Tummy tight.","root",14,6,3.4,.1],["Lift out to the side","Lead with your elbows.","elbow.L",10,6,2.4,.6],["Stop at shoulder height","Then lower them slowly.","head",6,4,3.2,1]],tap:{shoulders:"The SIDE of your shoulders. That\u2019s the one we want.",traps:"Keep them LOW. Don\u2019t shrug.",abs:"Tight, so you don\u2019t swing."}},rearflybottle:{name:"Rear delt fly with 2L bottles",dose:Pn,kg:"",go:"Open",hold:"Squeeze",heat:{shoulders:1,back:.14,traps:.25},hot:kh,view:[62,27,4.5,0,.02,.78],feel:["Easy. Hips back, back flat.","Warm. The back of your shoulders is on.","It BURNS now. Come back slowly.","HARD. Open WIDE. Don\u2019t use your neck."],steps:[["Hips back, back flat","Bottles hang under your shoulders.","root",88,8,2.9,0],["Soft elbows","Bend them a little and keep them like that.","elbow.L",40,14,2.4,.3],["Open your arms wide","Like wings.","head",30,30,3,.9],["Back slowly","Don\u2019t let them drop.","fist.L",60,14,2.6,.3]],tap:{shoulders:"The BACK of your shoulders. Small muscle, light weight.",back:"It helps to finish the move.",traps:"Keep your neck relaxed.",hamstrings:"They hold you still."}}};var gn="3 sets of 10\u201312 reps",Oh="3 sets of 10\u201312 each side",Cf=["thigh_l","thigh_r","shin_l","shin_r"],Tf=["thigh_l","thigh_r","pelvis"],Ef=["spine_05","upper_arm_l","upper_arm_r"],zh=["spine_04","spine_05"],Af=["upper_arm_l","upper_arm_r","forearm_l","forearm_r"],Rf=["upper_arm_l","upper_arm_r"],Zx={quads:"Front of your thighs",glutes:"Your glutes",hamstrings:"Back of your thighs",calves:"Your calves",chest:"Your chest",back:"Your back",shoulders:"Your shoulders",biceps:"Your biceps",triceps:"Your triceps",abs:"Your tummy",adductors:"Inner thighs",forearms:"Your forearms",traps:"Top of your back"},Pf=Zx,di={hipthrust:{name:"Hip thrust",dose:gn,kg:"5",go:"Push UP",hold:"Squeeze",heat:{glutes:1,hamstrings:.35,quads:.15},hot:Tf,view:[52,11,3.9,0,-.05,.5],feel:["Easy. Chin down, look at your knees.","Warm. Feel it in your glutes, not your back.","It BURNS now. Hold every squeeze at the top.","HARD. Hips all the way UP. These two count."],steps:[["Upper back on the bench","The bench sits just under your shoulder blades.","upperarm01.L",78,12,2.1,0],["Bar on your hips","Use the pad. Hold the bar still with both hands.","root",38,26,2.2,.4],["Shins straight up at the top","If your feet are too far, you\u2019ll feel your hamstrings.","knee.L",82,6,2.4,1],["Squeeze, don\u2019t arch","Ribs down. Your glutes lift you, not your back.","root",60,30,3,1]],tap:{glutes:"The main muscle. Squeeze HARD at the top.",hamstrings:"They help. If they cramp, bring your feet closer.",abs:"Tight. It stops your back from arching.",quads:"They only hold your legs steady."}},split:{name:"Bulgarian split squat",dose:Oh,kg:"2,5",first:"slow",go:"Push",heat:{quads:1,itb:.8,glutes:.8,adductors:.2,hamstrings:.2},side:1,hot:["thigh_l","shin_l"],view:[58,9,4.75,0,.14,.87],feel:["Easy. Drop straight DOWN, not forward.","Warm. Your front leg does the work.","It BURNS now. Stay slow on the way down.","HARD. Push through that front heel."],steps:[["Back foot on the bench","Laces down. It\u2019s only there for balance.","foot.R",80,14,1.9,.3],["One big step forward","At the bottom your front knee stays over your foot.","knee.L",84,6,2.1,1],["Drop straight down","Front thigh flat, chest tall.","root",80,8,3,1],["Push through your front heel","Finish all your reps, then change legs.","foot.L",74,8,1.7,.6]],tap:{quads:"The front leg. This is where it must BURN.",glutes:"Lean forward a little and they work harder.",hamstrings:"They help you push up.",calves:"Just balance. Keep your heel DOWN."}},legcurl:{name:"Leg curl",dose:gn,kg:"2,5",go:"Pull down",hold:"Squeeze",heat:{hamstrings:1,calves:.22},hot:["thigh_l","shin_l","thigh_r","shin_r"],view:[70,4,4.1,0,.08,.72],feel:["Easy. Heels towards your bum.","Warm. The back of your thighs is working.","It BURNS now. Don\u2019t let the weight drop.","HARD. Pull all the way and hold."],steps:[["Back flat on the pad","Sit all the way back, bum in the corner.","root",80,8,2.4,0],["Knees at the hinge","Your knee sits in line with the orange circle.","knee.L",88,6,1.5,.3],["Pad just above your heels","On the back of your leg, not on your foot.","foot.L",84,6,1.6,.2],["Pull all the way under","Hold one second, then let it back SLOWLY.","knee.L",82,4,2.2,1]],tap:{hamstrings:"The main muscle. Pull with your heels.",calves:"They help a little.",quads:"They stretch. The other side does the work."}},chestpress:{name:"Chest press",dose:gn,kg:"2,5",go:"Push",heat:{chest:1,triceps:.45,shoulders:.28},hot:Ef,view:[17,13,4.45,0,.1,.98],feel:["Easy. Shoulders back and DOWN.","Warm. Your chest is pushing, not your neck.","It BURNS now. Slow on the way back.","HARD. Push it away. Don\u2019t lock your elbows."],steps:[["Set the seat first","The handles must be in line with the middle of your chest.","fist.L",40,8,2.3,0],["Shoulders back and down","Chest tall, back on the pad.","head",40,6,2,0],["Elbows a little below your shoulders","Not straight out to the side.","elbow.L",4,24,2.3,.1],["Stop before your elbows lock","Then come back slowly until you feel the stretch.","elbow.L",70,8,2.1,1]],tap:{chest:"The main muscle. Squeeze it as you push.",triceps:"They finish the push.",shoulders:"They help. Keep them DOWN."}},rowwide:{name:"Upper back row",dose:gn,kg:"2,5",go:"Pull",hold:"Squeeze",heat:{back:1,traps:.75,shoulders:.22,biceps:.3},hot:zh,view:[128,17,4.15,0,.04,.76],feel:["Easy. Pull with your elbows, not your hands.","Warm. Feel it between your shoulder blades.","It BURNS now. Elbows stay OUT.","HARD. Squeeze your shoulder blades together."],steps:[["Wide grip on the bar","Wider than your shoulders.","head",180,28,2.6,.1],["Chest tall","Your body stays still. Only your arms move.","upperarm01.L",90,8,2.5,.1],["Elbows OUT","Pull the bar to your chest.","elbow.L",150,20,2.2,1],["Squeeze your shoulder blades","Then stretch all the way forward, slowly.","upperarm01.L",165,14,2,1]],tap:{back:"The main muscle. Think ELBOWS back.",traps:"They pull your shoulder blades together.",biceps:"They help. Don\u2019t let them take over.",shoulders:"The back of them helps."}},lateralcable:{name:"Cable lateral raise",dose:Oh,kg:"1\u20132,5",go:"Lift",heat:{shoulders:1},side:1,hot:["upper_arm_l"],view:[14,7,4.8,-.03,0,.9],feel:["Easy. Soft elbow, no swinging.","Warm. The side of your shoulder is on.","It BURNS now. Slow all the way down.","HARD. If you swing, it\u2019s too heavy."],steps:[["Stand side-on to the cable","The cable runs in front of your body.","root",10,8,4,0],["Other hand on your hip","Stand tall, tummy tight.","fist.R",-16,8,2.5,0],["Lift out to the side","Lead with your elbow, not your hand.","elbow.L",10,6,2.1,.6],["Stop at shoulder height","Then lower it slowly. Do both sides.","upperarm01.L",6,4,2.3,1]],tap:{shoulders:"The SIDE of your shoulder. That\u2019s the one we want.",traps:"Keep them LOW. Don\u2019t shrug.",abs:"Tight, so you don\u2019t lean."}},curlcable:{name:"Cable curl",dose:gn,kg:"2,5",go:"Curl",hold:"Squeeze",heat:{biceps:1,forearms:.3},hot:Af,view:[44,8,4.75,0,-.14,.9],feel:["Easy. Elbows PINNED to your sides.","Warm. The front of your arms is working.","It BURNS now. Slow on the way down.","HARD. No swinging. Finish clean."],steps:[["Palms facing up","Hands as wide as your shoulders.","fist.L",24,22,1.8,.1],["Elbows at your sides","They don\u2019t move forward or back.","elbow.L",74,6,1.9,.5],["Curl all the way up","Squeeze for one second.","elbow.L",56,8,2,1],["Stand still","If your back moves, it\u2019s too heavy.","root",78,6,3.2,.3]],tap:{biceps:"The main muscle. Squeeze at the top.",forearms:"They hold the bar.",abs:"Tight. No leaning back."}},rdl:{name:"Romanian deadlift",dose:gn,kg:"2,5",first:"slow",go:"Stand up",heat:{hamstrings:1,glutes:.75,back:.12},hot:Tf,view:[104,7,4.7,0,0,.86],feel:["Easy. Push your hips BACK, like closing a door.","Warm. Feel the stretch behind your thighs.","It BURNS now. Weights stay close to your legs.","HARD. Stand tall and squeeze your glutes."],steps:[["Soft knees","Bend them a little, then they stay like that.","knee.L",84,6,1.9,.3],["Hips go BACK","Not down. This is not a squat.","root",90,6,2.5,.8],["Back flat","Look at the floor in front of you.","upperarm01.L",88,10,2.5,1],["Weights close to your legs","Stop when your hamstrings are tight.","fist.L",62,8,1.9,1]],tap:{hamstrings:"The main muscle. Feel the STRETCH.",glutes:"Squeeze them to stand up.",back:"It stays flat, the whole time.",quads:"Soft knees, that\u2019s all."}},legext:{name:"Leg extension",dose:gn,kg:"2,5",go:"Kick up",hold:"Squeeze",heat:{quads:1,itb:.72},hot:Cf,view:[54,14,4.2,0,.02,.74],feel:["Easy. Back stays on the pad.","Warm. The front of your thighs is on.","It BURNS now. Hold every rep at the top.","HARD. Don\u2019t swing. Squeeze it up."],steps:[["Back flat on the pad","Hold the handles so your bum stays down.","root",78,8,2.4,0],["Knees at the hinge","Your knee sits in line with the orange circle.","knee.L",88,6,1.5,.3],["Pad on your shins","Just above your feet.","foot.L",60,10,1.7,.1],["Legs straight, then hold","One second at the top. Lower it slowly.","knee.L",64,12,2.1,1]],tap:{quads:"The only muscle working. Make it BURN.",hamstrings:"They rest on this one.",calves:"They rest. Relax your feet."}},calfpress:{name:"Calf raise on the leg press",dose:"4 sets of 10\u201312 reps",kg:"5",go:"Push UP",hold:"Squeeze",heat:{calves:1},hot:["shin_l","shin_r","foot_l","foot_r"],view:[118,13,3.7,0,-.06,.9],feel:["Easy. Only your ankles move.","Warm. Go as HIGH as you can.","It BURNS now. Don\u2019t bounce.","HARD. Big stretch, then all the way up."],steps:[["Balls of your feet on the edge","Your heels hang off the plate.","foot.L",100,8,1.4,.1],["Knees soft, not locked","They don\u2019t bend while you push.","knee.L",96,10,1.9,.3],["Go as high as you can","Push through your big toe.","foot.L",108,6,1.4,1],["Sink into the stretch","Slowly. Don\u2019t bounce at the bottom.","foot.L",96,6,1.4,0]],tap:{calves:"The only muscle working. All the way UP.",quads:"They hold your legs still.",glutes:"They rest on this one."}},pulldown:{name:"Lat pulldown",dose:gn,kg:"2,5",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.35},hot:zh,view:[150,9,4.7,0,-.16,1.1],feel:["Easy. Pull your elbows to your pockets.","Warm. The sides of your back are pulling.","It BURNS now. Let it up slowly.","HARD. Chest UP to the bar."],steps:[["Thighs under the pads","Tight, so you don\u2019t lift off the seat.","knee.L",60,14,2,.2],["Hands wider than your shoulders","Thumbs around the bar.","head",176,6,2.7,0],["Pull to your upper chest","Never behind your neck.","upperarm01.L",80,8,2.4,1],["Let it up slowly","Until your arms are long.","head",100,6,2.8,0]],tap:{back:"The main muscle. Think ELBOWS down.",biceps:"They help. Pull with your ELBOWS.",shoulders:"Keep them away from your ears."}},shoulderpress:{name:"Shoulder press",dose:gn,kg:"2,5",go:"Push UP",heat:{shoulders:1,triceps:.5},hot:Rf,view:[34,9,4.6,0,.12,1.03],feel:["Easy. Back stays on the pad.","Warm. Your shoulders are pushing.","It BURNS now. Lower it to your ears, slowly.","HARD. Push UP. Don\u2019t arch your back."],steps:[["Handles at your ears","Set the seat so they start there.","head",30,6,2.1,0],["Back flat on the pad","Tummy tight. No arch.","upperarm01.L",78,6,2.9,.3],["Push straight up","Stop just before your elbows lock.","elbow.L",40,4,2.4,1],["Lower it slowly","Back down to your ears.","head",24,6,2.4,.1]],tap:{shoulders:"The main muscle. Push from here.",triceps:"They finish the push.",abs:"Tight, so your back stays on the pad."}},pushdown:{name:"Triceps pushdown",dose:gn,kg:"2,5",go:"Push down",hold:"Squeeze",heat:{triceps:1,forearms:.15},hot:Af,view:[108,8,4.8,0,-.14,.93],feel:["Easy. Elbows PINNED to your sides.","Warm. The back of your arms is working.","It BURNS now. Come up slowly.","HARD. Arms straight and SQUEEZE."],steps:[["Elbows at your sides","Only your forearms move.","elbow.L",88,6,1.8,.3],["Lean forward a little","Chest tall, knees soft.","root",88,6,3.2,.3],["Push until your arms are straight","Squeeze for one second.","elbow.L",110,6,1.9,1],["Stop at 90 degrees","Don\u2019t let your hands fly up to your face.","elbow.L",78,8,1.9,0]],tap:{triceps:"The main muscle. SQUEEZE when your arms are straight.",forearms:"They only hold the bar.",shoulders:"Down and still."}},kickback:{name:"Glute kickback",dose:Oh,kg:"2,5",go:"Kick back",hold:"Squeeze",heat:{glutes:1,hamstrings:.32},side:-1,hot:["thigh_r","pelvis"],view:[-72,8,4.7,0,-.14,.88],feel:["Easy. Heel goes back AND up.","Warm. You feel it in one glute.","It BURNS now. Don\u2019t swing.","HARD. Squeeze at the top. These two count."],steps:[["Hold the machine","Both hands, arms almost straight.","fist.R",-60,10,2.2,0],["Lean forward a little","Back flat, tummy tight. Your back never moves.","upperarm01.R",-86,6,2.6,.2],["Standing leg soft","Knee slightly bent, whole foot on the floor.","knee.L",80,6,2.1,.3],["Push with your heel","Not your toes. Squeeze, then slowly back.","foot.R",-78,6,2.1,1]],tap:{glutes:"The main muscle. ONE side at a time.",hamstrings:"They help at the top.",abs:"Tight, so your back doesn\u2019t arch."}},pecdeck:{name:"Pec deck",dose:gn,kg:"2,5",go:"Squeeze",hold:"Hold it",heat:{chest:1,shoulders:.12},hot:Ef,view:[46,15,4.5,0,.06,1.05],feel:["Easy. Like you\u2019re hugging a big tree.","Warm. Your chest pulls your hands together.","It BURNS now. Open it slowly.","HARD. Hands together and SQUEEZE."],steps:[["Handles at chest height","Set the seat first.","fist.L",20,10,2.8,.2],["Soft elbows","Bend them a little and keep them like that.","elbow.L",10,24,2.1,.3],["Bring your hands together","Squeeze your chest for one second.","fist.L",14,14,2,1],["Open slowly","Until you feel the stretch, no further.","upperarm01.L",30,14,2.4,0]],tap:{chest:"The only muscle working. SQUEEZE it.",shoulders:"Back and down, on the pad.",biceps:"Relax them. Your chest does this."}},rowclose:{name:"Close-grip row",dose:gn,kg:"2,5",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.38,traps:.2},hot:zh,view:[112,12,4.1,0,.02,.76],feel:["Easy. Pull to your belly button.","Warm. The sides of your back are working.","It BURNS now. Don\u2019t lean back.","HARD. Elbows past your body."],steps:[["Feet flat, knees soft","Don\u2019t lock your legs.","knee.L",74,12,2.1,.2],["Chest tall","Your body stays still.","upperarm01.L",88,8,2.4,.3],["Elbows close to your sides","Pull to your belly button.","elbow.L",100,10,2,1],["Stretch all the way forward","Slowly, until your arms are long.","fist.L",78,8,2.4,0]],tap:{back:"The main muscle. Elbows past your body.",biceps:"They help. Don\u2019t start with them.",shoulders:"Down, away from your ears."}},rearfly:{name:"Rear delt fly",dose:gn,kg:"2,5",go:"Open",hold:"Squeeze",heat:{shoulders:1,back:.14,traps:.25},hot:Rf,view:[152,15,4.5,0,0,1.05],feel:["Easy. Chest stays on the pad.","Warm. The back of your shoulders is on.","It BURNS now. Come back slowly.","HARD. Open WIDE. Don\u2019t use your neck."],steps:[["Chest on the pad","Sit facing the machine.","upperarm01.L",84,8,2.4,.1],["Handles at shoulder height","Set the seat first.","fist.L",120,16,2.3,.1],["Soft elbows","Open your arms wide, like wings.","elbow.L",172,14,2.5,.7],["Stop in line with your shoulders","Hold one second, then slowly back.","head",176,14,3,1]],tap:{shoulders:"The BACK of your shoulders. Small muscle, light weight.",back:"It helps to finish the move.",traps:"Keep your neck relaxed."}}};di.legpress={name:"Leg press",dose:gn,kg:"5",first:"slow",go:"Push",heat:{quads:1,itb:.82,glutes:.75,adductors:.22,hamstrings:.22,calves:.1},hot:Cf,view:[134,17,4.2,0,0,.765],feel:["Easy. Knees over your toes, not in.","Warm. You feel your thighs and glutes.","It BURNS now. Still slow on the way down.","HARD. Push the floor away. These two count."],steps:[["Bum and back DOWN","Your lower back stays on the pad, the whole time.",[0,.4,.66],96,9,2.45,.1],["Feet shoulder width","Middle of the plate, toes slightly out.",[0,-.16,.92],170,36,2.5,.25],["Push through your heels","If your heels lift, put your feet higher.",[0,-.12,.92],116,7,1.7,.3],["Don\u2019t lock your knees","Stop just before your legs are straight.",[0,.02,.74],100,13,2.35,0]],tap:{quads:"The main muscle. This is where it must BURN.",glutes:"They work hardest at the bottom. Go down slowly.",hamstrings:"They only help here.",adductors:"They help keep your knees out.",calves:"They hold your feet still. Heels DOWN.",abs:"Keep it tight, the whole set.",back:"FLAT on the pad. It never lifts."}};Object.assign(di,Sf);Object.assign(di,wf(di));var Zn=(i,e,t)=>Math.max(e,Math.min(t,i)),hr="Archivo, system-ui, sans-serif",ls=i=>String(i).replace(".",","),ur=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new Ys(n);return r.anisotropy=8,r.colorSpace=Ot,r.redraw=o=>{s.clearRect(0,0,i,e),o(s,i,e),r.needsUpdate=!0},r},oo=(i,e,t)=>new St(new nn(i,e),new on({map:t,transparent:!0,toneMapped:!1})),cn=null,cs=()=>{try{cn=cn||new(window.AudioContext||window.webkitAudioContext),cn.state==="suspended"&&cn.resume()}catch{}},Hh=(i,e,t,n=.4,s=1)=>{if(!cn)return;let r=cn.currentTime,o=cn.createGain();o.gain.setValueAtTime(t,r),o.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(cn.destination),[1,2.76,5.4].forEach((f,p)=>{let m=cn.createOscillator(),_=cn.createGain();m.type="sine",m.frequency.value=i*f*s,_.gain.value=.5/(p+1),m.connect(_).connect(o),m.start(r),m.stop(r+e)});let a=cn.createBufferSource(),l=cn.createBuffer(1,cn.sampleRate*.05,cn.sampleRate),c=l.getChannelData(0);for(let f=0;f<c.length;f++)c[f]=(Math.random()*2-1)*(1-f/c.length)**3;a.buffer=l;let h=cn.createGain();h.gain.value=n,a.connect(h).connect(o),a.start(r)},dr=()=>{Hh(1900,.05,.12,.7),fr(8)},za=i=>{Hh(310,.34,.05+.16*i,.9),fr(18)},$x=()=>{Hh(120,.16,.3,.5),fr(14)},fr=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},Jx='<div id="gl" class="wgl" role="application" aria-label="Pick your weight. Use the arrow keys to change it."></div><div class="whd"><div class="wtp"><p id="mv"></p><button id="shut" type="button">Close</button></div><div class="wn" aria-live="polite"><span id="kg"></span><small>kg</small></div><p id="last"></p></div><div class="wft"><p id="hint"></p><div class="wtr" data-for="stack"><button type="button" class="wit" data-add aria-pressed="false">+2,5kg</button><button type="button" class="wit" data-ten aria-pressed="false">Heavy machine</button></div><div class="wtr" data-for="bar"><button type="button" class="wpl" style="--d:60px" data-p="20" aria-label="Add 20 kilos each side"><span>20</span></button><button type="button" class="wpl" style="--d:57px" data-p="15" aria-label="Add 15 kilos each side"><span>15</span></button><button type="button" class="wpl" style="--d:54px" data-p="10" aria-label="Add 10 kilos each side"><span>10</span></button><button type="button" class="wpl" style="--d:50px" data-p="5" aria-label="Add 5 kilos each side"><span>5</span></button><button type="button" class="wpl" style="--d:46px" data-p="2.5" aria-label="Add 2.5 kilos each side"><span>2,5</span></button><button type="button" class="wof" data-off="bar">Off</button></div><div class="wtr" data-for="bag"><button type="button" class="wit" data-b="bottle">2L bottle</button><button type="button" class="wit" data-b="book">Big book</button><button type="button" class="wof" data-off="bag">Take one out</button></div><button type="button" id="done"></button><button type="button" id="typ">Type it instead</button></div>';function If(i,e){let t=document.createElement("div");t.className="wpk",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Pick your weight"),t.innerHTML=Jx,i.append(t);let n=F=>t.querySelector(F),s=e.last||0,r=n("#gl"),o=new Ws({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.still});o.shadowMap.enabled=!0,o.shadowMap.type=Zr,o.toneMapping=ns,o.toneMappingExposure=1.02,r.append(o.domElement);let a=new Ri;a.background=new Xe(394501),a.fog=new qs(460037,5,13),a.environment=Da(o),a.environmentIntensity=.8,La(a);let l=new nr(a),c=new Nt(40,1,.1,30);c.up.set(0,0,1);let h=new Js(16771798,95,9,.55,.7,2);h.position.set(-1.6,-2.6,3.4),h.target.position.set(.1,0,.8),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.bias=-6e-4,h.shadow.normalBias=.01;let f=new li(16747077,2.2);f.position.set(2.4,2.2,2.2);let p=new li(16771804,.9);p.position.set(.4,-3,1.4),a.add(h,h.target,f,p);let m=0,_=Eh(),v={},y={mode:"stack",kg:0,reps:0,set:1},g=F=>{let G=new st;return G.visible=!1,a.add(G),v[F]={g:G,k:new _t(G)}},b=Math.max(e.kg||0,s)>70?10:5,M=0,x=14,L=F=>(F+1)*b+M,A=.061,C=.13,U=-.075,T=F=>C+(x-1-F)*A+A/2;{let F=g("stack"),G=F.k;[-1,1].forEach(oe=>{G.box(.055,.1,1.7,"frame",d(oe*.245,.03,.85),null,.01),G.box(.07,.5,.05,"frame",d(oe*.245,0,.025),null,.01),G.tube(d(oe*.11,0,.1),d(oe*.11,0,1.66),.0105,"steel")}),G.box(.55,.12,.05,"frame",d(0,.01,.075),null,.01),G.box(1.02,.09,.075,"frame",d(.235,.03,1.7),null,.012),G.box(.2,.004,.052,"orange",d(-.12,-.0165,1.7),null,.002);let K=oo(.17,.04,ur(340,80,(oe,Te,We)=>{oe.font="800 62px "+hr,oe.textBaseline="middle",oe.fillStyle="#160a03",oe.fillText("KamLife",30,We/2+3)}));K.position.set(-.115,-.0195,1.7),K.quaternion.copy(ge(90)),F.g.add(K),F.wheel=[0,.5].map((oe,Te)=>{let We=new st;F.g.add(We),We.position.set(oe+(Te?-.052:.052),-.03,1.64);let Ke=new _t(We);Ke.add(new Ci(.05,.009,14,48),"dark",null,ge(90)),Ke.add(new Pe(.047,.047,.014,40),"dark");for(let it=0;it<5;it++){let At=it/5*6.283;Ke.add(new Pe(.008,.008,.017,16),"steel",d(Math.cos(At)*.03,0,Math.sin(At)*.03))}return Ke.add(new Pe(.013,.013,.03,20),"orange"),We}),F.up=G.tube(d(0,-.03,0),d(0,-.03,1),.0055,"cable"),F.over=G.tube(d(.045,-.03,1.69),d(.455,-.03,1.69),.0055,"cable"),F.dn=G.tube(d(.5,-.03,0),d(.5,-.03,1),.0055,"cable"),F.pl=[...Array(x)].map((oe,Te)=>{let We=new st;F.g.add(We);let Ke=new _t(We),it=0;Ke.box(.35,.14,A-.0035,"dark",null,null,.007),Ke.add(new Pe(.0115,.0115,.004,24),"steel",d(0,-.0705,0)),Ke.add(new Pe(.0075,.0075,.005,20),"cable",d(0,-.0708,0)),We.t=ur(256,96,()=>{});let At=oo(.136,.051,We.t);At.position.set(-.105,-.0712,0),At.quaternion.copy(ge(90)),We.add(At),We.c=ur(256,96,()=>{}),We.marks=0;let Kt=oo(.136,.051,We.c);return Kt.position.set(.1,-.0713,0),Kt.quaternion.copy(ge(90)),We.add(Kt),We});let ie=new st;F.g.add(ie),F.cap=ie;let D=new _t(ie);D.box(.35,.14,.03,"frame",null,null,.008),D.add(new Pe(.014,.017,.07,24),"steel",d(0,-.03,.045),ge(90)),D.add(new Ci(.019,.005,12,28),"steel",d(0,-.03,.09));let Q=new st;F.g.add(Q),F.pin=Q;let z=new _t(Q);z.tube(d(0,.05,0),d(0,-.05,0),.0062,"steel"),z.add(new Pe(.012,.0085,.02,24),"steel",d(0,-.016,0)),z.add(new an(.024,36,24),"orange",d(0,-.042,0));let J=new st;F.g.add(J),F.han=J;let pe=new _t(J);pe.add(new Ci(.017,.0045,12,28),"steel",d(0,0,0)),pe.box(.026,.02,.03,"steel",d(0,0,-.03),null,.006),[-1,1].forEach(oe=>{let Te=new Zs([d(0,0,-.035),d(oe*.022,0,-.07),d(oe*.045,0,-.15),d(oe*.052,0,-.25)]);pe.add(new qr(Te,30,.0135,14),"rubber"),pe.add(new an(.024,28,20),"orange",d(oe*.053,0,-.265))})}let w=(F,G,K,ie)=>{F.lineCap="round";let D=14;for(let Q=0;Q<ie;Q++){let z=Q%5===4;F.strokeStyle="rgba(244,238,230,.92)",F.lineWidth=7,F.beginPath(),z?(F.moveTo(D-66,K*.72),F.lineTo(D-2,K*.26),D+=14):(F.moveTo(D+Math.sin(Q*7)*2,K*.2),F.lineTo(D+Math.cos(Q*5)*2,K*.8),D+=16),F.stroke()}F.globalCompositeOperation="destination-out";for(let Q=0;Q<160;Q++)F.fillStyle="rgba(0,0,0,.5)",F.fillRect(Q*73%G,Q*37%K,2,2);F.globalCompositeOperation="source-over"},P=()=>{let F=v.stack,G=m;F.pl.forEach((K,ie)=>{K.t.redraw((D,Q,z)=>{D.font="720 "+(ie===G?74:60)+"px "+hr,D.textBaseline="middle",D.fillStyle=ie===G?"#ff7a2a":ie<G?"#f4efe9":"#827a74",D.fillText(ls((ie+1)*b),12,z/2+4)})})},O=[1,2,3,4,5,6,8,10,12.5,15,17.5,20,22.5,25],V=.235;{let F=g("db");F.row=new st,F.g.add(F.row),F.k.box(5,.24,.03,"frame",d(0,.03,.72),ge(-14),.008),F.k.box(5,.012,.034,"orange",d(0,-.088,.748),ge(-14),.004),F.k.box(5,.02,.5,"dark",d(0,-.02,.44),null,.01),F.it=O.map((G,K)=>{let ie=new st;F.row.add(ie);let D=new _t(ie),Q=.62+Math.cbrt(G)*.2;D.tube(d(0,-.07*Q,0),d(0,.07*Q,0),.0145,"steel"),[-1,1].forEach(J=>{D.add(new Pe(.06*Q,.06*Q,.075*Q,6),"dark",d(0,J*.115*Q,0),Di(30)),D.add(new Pe(.0612*Q,.0612*Q,.012*Q,6),"orange",d(0,J*.112*Q,0),Di(30)),D.add(new Pe(.05*Q,.06*Q,.01*Q,6),"dark",d(0,J*.157*Q,0),Di(30).multiply(J>0?ge(180):ge(0)))});let z=oo(.075*Q,.05*Q,ur(192,128,(J,pe,oe)=>{J.font="760 88px "+hr,J.textAlign="center",J.textBaseline="middle",J.fillStyle="#f6f1ea",J.fillText(ls(G),pe/2,oe/2+5,pe-14)}));return z.position.set(0,-.1635*Q,0),z.quaternion.copy(ge(90)),ie.add(z),ie.position.x=K*V,ie.s=Q,ie}),F.x=4,F.tx=4}let q=[[20,.225,.046],[15,.2,.04],[10,.165,.034],[5,.128,.028],[2.5,.1,.022]],te=F=>{let G=ur(512,512,(K,ie)=>{K.fillStyle="#141416",K.fillRect(0,0,ie,ie),K.translate(ie/2,ie/2),K.lineWidth=15,K.strokeStyle="#ff6a1a",K.beginPath(),K.arc(0,0,236,0,7),K.stroke(),K.textAlign="center",K.textBaseline="middle";let D=(Q,z,J)=>[...Q].forEach((pe,oe)=>{K.save(),K.rotate(z+(oe-(Q.length-1)/2)*.29*J),K.translate(0,-172*J),K.font="900 66px "+hr,K.fillStyle=Q==="KamLife"&&oe>2?"#ff6a1a":"#f4f1ee",K.fillText(pe,0,0),K.restore()});D("KamLife",0,1),D(ls(F)+" KG",0,-1)});return new $t({map:G,roughness:.5,metalness:.15})};{let F=g("bar"),G=F.k,K=.98;F.Z=K,G.tube(d(-.86,0,K),d(.86,0,K),.014,"steel"),[-1,1].forEach(ie=>{G.tube(d(ie*.44,0,K),d(ie*.86,0,K),.0245,"steel"),G.add(new Pe(.037,.037,.022,32),"steel",d(ie*.44,0,K),ve(90)),G.box(.06,.07,1.2,"frame",d(ie*.36,.06,.6),null,.01),G.box(.07,.6,.05,"frame",d(ie*.36,.05,.025),null,.01),G.box(.055,.1,.02,"orange",d(ie*.36,-.01,K-.026),null,.004),G.box(.055,.02,.06,"frame",d(ie*.36,-.055,K-.005),null,.004)}),G.box(.72,.06,.06,"frame",d(0,.06,.32),null,.01),F.mat={},F.on=[]}let X=F=>{let G=v.bar,[K,ie,D]=q.find(pe=>pe[0]===F),Q=G.on.reduce((pe,oe)=>pe+oe.t+.003,0);if(G.on.length>=8||Q+D>.37){n("#hint").textContent="The bar is full.",fr(30);return}_.disc0=_.disc,_.disc=G.mat[F]=G.mat[F]||te(F);let z=.456+Q+D/2,J=[-1,1].map(pe=>{let oe=G.k.plate(0,ie,D);return oe.position.set(pe*(z+.5),0,G.Z),oe.to=pe*z,oe.scale.setScalar(1),oe});_.disc=_.disc0,G.on.push({kg:F,t:D,p:J}),ce(),$()},ce=()=>setTimeout(()=>za(.8),260),$=()=>be(j+2*v.bar.on.reduce((F,G)=>F+G.kg,0)),ye=()=>{let F=v.bar.on.pop();F&&(F.p.forEach(G=>{G.to=Math.sign(G.position.x)*1.5,G.out=!0,setTimeout(()=>v.bar.g.remove(G),420)}),dr(),$())};{let F=g("bag"),G=F.k;_.wood2=new $t({color:4007191,roughness:.55}),_.cloth2=new $t({color:2698033,roughness:.92,bumpMap:_.rubber.bumpMap,bumpScale:1.2}),_.in2=new $t({color:789259,roughness:1}),_.water2=new Nn({color:12112861,roughness:.06,transparent:!0,opacity:.55,clearcoat:1}),_.bk=[8007453,2968127,12094010].map(z=>new $t({color:z,roughness:.7})),G.box(1.5,.62,.05,"wood2",d(0,.02,.6),null,.014),[-1,1].forEach(z=>G.box(.06,.06,.58,"wood2",d(z*.66,.2,.29),null,.008));let K=F.bag=new st;F.g.add(K),K.position.set(0,0,.625);let ie=new _t(K);ie.box(.46,.035,.52,"cloth2",d(0,.13,.27),null,.017),[-1,1].forEach(z=>ie.box(.035,.28,.35,"cloth2",d(z*.215,0,.18),null,.017)),ie.box(.46,.28,.05,"cloth2",d(0,0,.03),null,.02),ie.box(.46,.04,.29,"cloth2",d(0,-.13,.15),null,.019),ie.box(.34,.05,.17,"cloth2",d(0,-.16,.12),null,.022),ie.box(.3,.004,.01,"orange",d(0,-.186,.182),null,.0015),ie.box(.43,.004,.01,"orange",d(0,-.151,.278),null,.0015);let D=new Zs([d(-.07,.12,.52),d(-.06,.12,.585),d(.06,.12,.585),d(.07,.12,.52)]);ie.add(new qr(D,30,.012,12),"cloth2");let Q=oo(.2,.05,ur(400,100,(z,J,pe)=>{z.font="800 78px "+hr,z.textAlign="center",z.textBaseline="middle",z.fillStyle="#f4efe9";let oe=z.measureText("Kam").width,Te=z.measureText("Life").width,We=(J-oe-Te)/2;z.textAlign="left",z.fillText("Kam",We,pe/2),z.fillStyle="#ff6a1a",z.fillText("Life",We+oe,pe/2)}));Q.position.set(0,-.1865,.11),Q.quaternion.copy(ge(90)),K.add(Q),F.in=[]}let Me=()=>{let F=new st,G=new _t(F),K=[[0,0],[.044,0],[.052,.01],[.052,.215],[.047,.24],[.03,.275],[.016,.3],[.0145,.318]].map(ie=>new le(...ie));return G.add(new ai(K,40),"water2",null,ge(90)).castShadow=!1,G.add(new Pe(.0528,.0528,.08,40,1,!0),"orange",d(0,0,.13),ge(90)),G.add(new Pe(.0185,.0185,.024,28),"orange",d(0,0,.327),ge(90)),F},Ie=F=>{let G=new st,K=new _t(G);return _["bk"+F%3]=_.bk[F%3],K.box(.036,.17,.25,"bk"+F%3,d(0,0,.125),null,.004),K.box(.028,.164,.004,"steel",d(0,0,.2505),null,.001),G},Ye=F=>{let G=v.bag,K=F==="bottle"?.108:.042,ie=G.in.reduce((z,J)=>z+J.w,0);if(ie+K>.4){n("#hint").textContent="Bag\u2019s full. Too easy now? Slow it down, 3 seconds on the way back.",fr(30);return}let D=F==="bottle"?Me():Ie(G.in.length);D.position.set(0,0,1),G.bag.add(D),G.in.push({w:K,kg:F==="bottle"?2:1,g:D});let Q=-(ie+K)/2;G.in.forEach(z=>{z.x=Q+z.w/2,Q+=z.w}),D.position.x=D.userData.x=G.in[G.in.length-1].x,setTimeout($x,300),be(G.in.reduce((z,J)=>z+J.kg,0))},ot=()=>{let F=v.bag,G=F.in.pop();if(!G)return;F.bag.remove(G.g);let K=-F.in.reduce((ie,D)=>ie+D.w,0)/2;F.in.forEach(ie=>{ie.x=K+ie.w/2,K+=ie.w}),dr(),be(F.in.reduce((ie,D)=>ie+D.kg,0))},j=e.base==null?20:e.base,de={stack:{hint:"Drag the orange pin to your weight.",c:innerHeight<700?[.13,0,.72]:[.155,0,.885],d:innerHeight<700?4.1:3.5,az:7,el:4},db:{hint:"Swipe the rack. The number is ONE dumbbell.",c:[0,-.1,.8],d:1.42,az:0,el:20},bar:{hint:j?"Tap a plate. It goes on both sides. The bar is "+j+"kg.":"Tap a plate. It goes on both sides.",c:[.03,0,.78],d:4.1,az:40,el:10},bag:{hint:"2L bottle is 2kg. A big book is about 1kg.",c:[0,0,.85],d:2.1,az:-16,el:17}};function be(F){let G=y.kg;y.kg=F,me(F!==G),y.mode==="stack"&&P()}function me(F){let G=Math.round((y.kg-s)*10)/10,K=n("#last");if(n("#kg").textContent=ls(y.kg),K.textContent=s?G===0?"Same as last time":G>Math.max(5,s*.25)?"Big jump. Can you do 10 clean ones?":G>0?ls(G)+"kg heavier than last time \u{1F525}":ls(-G)+"kg lighter than last time":"Stop with 2 good reps left",K.className=s&&G>0?"up":"",n("#done").textContent=y.kg?"Use "+ls(y.kg)+"kg":"Nothing in it yet",n("#done").disabled=!y.kg,F){let ie=n("#kg");ie.classList.remove("pop"),ie.offsetWidth,ie.classList.add("pop")}}let we=null;function Fe(F){y.mode=F,y.reps=0,y.set=1;for(let ie in v)v[ie].g.visible=ie===F;let G=de[F];n("#mv").textContent=e.name||"",n("#hint").textContent=G.hint,t.querySelectorAll("[data-for]").forEach(ie=>{ie.hidden=ie.dataset.for!==F}),we={c:d(...G.c),d:G.d*1.12,az:G.az-14,el:G.el+3},y.kg=-1;let K=e.kg||s;if(F==="stack")be(L(m));else if(F==="db"){let ie=0;O.forEach((D,Q)=>{Math.abs(D-(K||4))<Math.abs(O[ie]-(K||4))&&(ie=Q)}),v.db.x=v.db.tx=ie,be(O[ie])}else if(F==="bar"){let ie=Math.max(0,(K-j)/2);q.forEach(([D])=>{for(;ie>=D-.01&&v.bar.on.length<7;){let Q=v.bar.on.length;if(X(D),v.bar.on.length===Q)break;ie-=D}}),$()}else{for(let ie=Math.min(K,8);ie>=1.5;ie-=2)Ye("bottle");K%2===1&&K<8&&Ye("book"),be(v.bag.in.reduce((ie,D)=>ie+D.kg,0))}}{let F=e.kg||s||15;m=Zn(Math.floor(F/b+.01)-1,0,x-1),M=F-(m+1)*b>=2.4&&b===5?2.5:0}let Be=T(m),$e=0,se=0,ue=0,I=null,Ue=!1,he=0,Re=new ga,xe=new vn(d(0,-1,0),-.08),Ge=d(0,0,0),Ae=F=>{let G=r.getBoundingClientRect();return Re.setFromCamera(new le((F.clientX-G.left)/G.width*2-1,1-(F.clientY-G.top)/G.height*2),c),Re.ray.intersectPlane(xe,Ge)?Ge.clone():null};r.addEventListener("pointerdown",F=>{cs();let G=Ae(F);G&&(r.setPointerCapture(F.pointerId),y.mode==="stack"?(I=G.x>.3?{k:"pull",z:G.z}:{k:"pin"},I.k==="pin"&&R(F)):y.mode==="db"?I={k:"db",x:G.x,s:v.db.tx,m:0}:y.mode==="bar"?I={k:"tap",x:F.clientX,y:F.clientY}:I={k:"tap",x:F.clientX,y:F.clientY})});let R=F=>{if(!I)return;let G=Ae(F);if(G){if(I.k==="pin"&&$e<.05){let K=Zn(Math.round(x-1-(G.z-C-A/2)/A),0,x-1);K!==m&&(m=K,y.reps=0,dr(),be(L(K)))}if(I.k==="pull"&&(ue=Zn((I.z-G.z)/.42,0,1)),I.k==="db"){I.m=Math.abs(G.x-I.x);let K=Zn(I.s-(G.x-I.x)/V,0,O.length-1),ie=Math.round(v.db.tx),D=Math.round(K);v.db.tx=K,ie!==D&&(dr(),y.reps=0,be(O[D]))}}};r.addEventListener("pointermove",R);let S=F=>{if(I){if(I.k==="db")if(I.m<.02){let G=Ae(F);if(G){let K=Zn(Math.round(v.db.tx+G.x/V),0,O.length-1);K!==Math.round(v.db.tx)&&(dr(),be(O[K])),v.db.tx=K}}else v.db.tx=Math.round(v.db.tx);I.k==="tap"&&Math.hypot(F.clientX-I.x,F.clientY-I.y)<9&&(y.mode==="bar"?ye():ot()),ue=0,I=null}};r.addEventListener("pointerup",S),r.addEventListener("pointercancel",S);let H=F=>{if(F.key==="Escape")return He(null);let G={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[F.key];G&&(y.mode==="stack"&&(m=Zn(m+G,0,x-1),be(L(m))),y.mode==="db"&&(v.db.tx=Zn(Math.round(v.db.tx)+G,0,O.length-1),be(O[v.db.tx])))};window.addEventListener("keydown",H);let ee=(F,G,K)=>{let ie=K.clone().sub(G),D=ie.length();F.position.copy(G).add(K).multiplyScalar(.5),F.scale.y=D/F.geometry.parameters.height},re=performance.now(),ne=matchMedia("(prefers-reduced-motion:reduce)").matches;function Ne(F,G){let K=Math.min(.04,(F-re)/1e3);re=F;let ie=1-Math.exp(-K*14),D=de[y.mode];if(!we)return;let Q=ne?1:1-Math.exp(-K*5);we.d+=(D.d-we.d)*Q,we.az+=(D.az-we.az)*Q,we.el+=(D.el-we.el)*Q;let z=we.az*Math.PI/180,J=we.el*Math.PI/180,pe=Math.min(1.3,Math.max(1,.46/c.aspect)),oe=we.d*pe;if(c.position.set(we.c.x+Math.sin(z)*Math.cos(J)*oe,we.c.y-Math.cos(z)*Math.cos(J)*oe,we.c.z+Math.sin(J)*oe),c.lookAt(we.c),y.mode==="stack"){let Te=v.stack;se+=((ue-$e)*210-se*24)*K;let We=$e;$e=Zn($e+se*K,0,1.02),$e<=0&&(se<-.4&&za(Zn(-se/5,.2,1)),se=0),$e>.8&&!Ue&&(Ue=!0,fr(12)),$e<.15&&(Ue=!1);let Ke=$e*.42;Be+=(T(m)-Be)*(1-Math.exp(-K*26)),Te.pl.forEach((Kt,gr)=>{Kt.position.set(0,0,T(gr)+(gr<=m?Ke:0))}),Te.cap.position.set(0,0,T(0)+A/2+.017+Ke),Te.pin.position.set(0,U,Be+Ke);let it=Te.cap.position.z+.108;ee(Te.up,d(0,-.03,it),d(0,-.03,1.64));let At=1.27-Ke;Te.han.position.set(.5,-.03,At),ee(Te.dn,d(.5,-.03,At+.015),d(.5,-.03,1.64)),he+=($e-We)*8,Te.wheel.forEach(Kt=>{Kt.quaternion.setFromAxisAngle(d(0,1,0),he)})}if(y.mode==="db"){let Te=v.db;Te.x+=(Te.tx-Te.x)*ie,Te.row.position.x=-Te.x*V,Te.it.forEach((We,Ke)=>{let it=Zn(1-Math.abs(Ke-Te.x)*1.4,0,1),At=it*it*(3-2*it);We.position.y=-At*.2,We.position.z=.775+.012*We.s+We.s*.045+At*.13,We.rotation.z=At*.24,We.visible=Math.abs(Ke-Te.x)<4})}if(y.mode==="bar"&&v.bar.g.children.forEach(Te=>{Te.to!=null&&(Te.position.x+=(Te.to-Te.position.x)*(1-Math.exp(-K*11)))}),y.mode==="bag"){let Te=v.bag;Te.in.forEach(Ke=>{Ke.g.position.x+=(Ke.x-Ke.g.position.x)*ie,Ke.vz=(Ke.vz||0)-9*K,Ke.g.position.z+=Ke.vz*K,Ke.g.position.z<.055&&(Ke.g.position.z=.055,Ke.vz=Ke.vz<-1?-Ke.vz*.18:0)});let We=Math.min(.05,Te.in.reduce((Ke,it)=>Ke+it.kg,0)*.004);Te.bag.scale.set(1+We,1+We,1-We)}G||(l.draw(o,a,c),o.render(a,c))}let Se=()=>{let F=r.clientWidth,G=r.clientHeight;!F||!G||(o.setPixelRatio(Math.min(2,devicePixelRatio||1)),o.setSize(F,G,!1),c.aspect=F/G,c.updateProjectionMatrix())},Le=new ResizeObserver(Se);Le.observe(r),Se(),t.querySelectorAll("[data-p]").forEach(F=>F.addEventListener("click",()=>{cs(),X(+F.dataset.p)})),t.querySelectorAll("[data-b]").forEach(F=>F.addEventListener("click",()=>{cs(),Ye(F.dataset.b)})),t.querySelectorAll("[data-off]").forEach(F=>F.addEventListener("click",()=>{cs(),F.dataset.off==="bar"?ye():ot()}));let ht=()=>{n("[data-add]").setAttribute("aria-pressed",!!M),n("[data-ten]").setAttribute("aria-pressed",b===10)};n("[data-add]").addEventListener("click",()=>{cs(),M=M?0:2.5,dr(),ht(),be(L(m))}),n("[data-ten]").addEventListener("click",()=>{cs(),b=b===5?10:5,s&&fe(),ht(),za(.4),be(L(m))});let fe=()=>v.stack.pl.forEach((F,G)=>{let K=s&&Math.floor(s/b+.01)-1===G;F.c.redraw((ie,D,Q)=>{K&&(ie.font="640 44px "+hr,ie.textBaseline="middle",ie.fillStyle="#e9e1d8",ie.fillText("last time",8,Q/2+3))})}),De=!1,He=F=>{De||(De=!0,Le.disconnect(),window.removeEventListener("keydown",H),window.removeEventListener("popstate",Je),a.traverse(G=>{G.geometry&&G.geometry.dispose()}),o.dispose(),o.forceContextLoss(),t.remove(),e.done(F))},Je=()=>He(null);if(n("#done").addEventListener("click",()=>{cs(),za(.5),He(y.kg)}),n("#shut").addEventListener("click",()=>He(null)),n("#typ").addEventListener("click",()=>He(-1)),window.addEventListener("popstate",Je),fe(),ht(),Fe(e.kind),e.still)window.W={step:(F=60)=>{for(let G=1;G<=F;G++)Ne(re+16,G<F)},close:He},W.step(140);else{let F=G=>{if(!De){if(!t.isConnected)return He(null);Ne(G),requestAnimationFrame(F)}};requestAnimationFrame(F)}return{close:He}}var Lf=matchMedia("(prefers-reduced-motion:reduce)").matches,hs=(i,e,t)=>i+(e-i)*t,Kx=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Ff={legpress:"How to sit",calfpress:"How to sit",legcurl:"How to sit",legext:"How to sit",chestpress:"How to sit",shoulderpress:"How to sit",pecdeck:"How to sit",rearfly:"How to sit",pulldown:"How to sit",rowwide:"How to sit",rowclose:"How to sit",hipthrust:"How to set up",split:"How to set up",splitchair:"How to set up",bridge:"How to lie",towelcurl:"How to lie",pushtable:"How to start",pushchair:"How to start",pushclose:"How to start",pike:"How to start",bagrow:"How to start",bagrowclose:"How to start",onearmbag:"How to start",curlbag:"How to start",rdlbag:"How to start",lateralbottle:"How to start",rearflybottle:"How to start",hipthrustdb:"How to set up",lyingcurl:"How to lie",floorpress:"How to lie",pullover:"How to lie",bridgedb:"How to lie",benchpress:"How to lie",rowfloor:"How to sit",towelcurl1:"How to lie",legraise:"How to lie",crunch:"How to lie",bandrow:"How to sit",bandrowclose:"How to sit"};function Qx(i){let e=di[i],t={w:"Slow",s:3,k:"slow"},n={w:e.go,s:.95,k:"go"},s={w:e.hold,s:.85,k:"hold"},r=e.first?[{...t,a:0,b:1},{...n,a:1,b:0},{w:"Breathe",s:.5,a:0,b:0,k:"rest"}]:[{...n,a:0,b:1},...e.hold?[{...s,a:1,b:1}]:[],{...t,a:1,b:0}],[o,a,l,...c]=e.view,h={...e.tap};return h.quads&&(h.itb=h.quads),h.calves&&(h.shins=h.calves),{...e,id:i,rig:os[i],ph:r,how:Ff[i]||"How to start",view:{az:o,el:a,dist:l,c},tap:h,heatAt:(f,p,m)=>{let _=[.66,.84,1,1.16][m],v=e.first?p==="go"?.72+.42*f:p==="slow"?.42+.5*f:.4:p==="go"?.5+.6*f:p==="hold"?1.16:.4+.5*f,y={};for(let g in e.heat)y[g]=_*v*e.heat[g];return y}}}var jt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},Mt=null,et=null,Xt=null,Ze={};var jx="",Wa=null,hn="watch",Vh=0,Xh=!1,Jt=0,$n=0,fi=0,Sn=0,lo="rest",co=0,On=0,qa=!1,Yh=!0,Fi=null,Va=0,ho="",Ga={},Ha=.4,Dt=null,mi=null,Xa=0,us=0,Zh=-1,Ya=0,$h="",uo=null,Jh=!1,Df=0,Gh=0,Za=null;var $a=(i,e)=>{if(mi={...i,c:[...i.c]},Xa=0,us=0,e||!Dt)Dt={...i,c:[...i.c]};else{let t=(Dt.az-mi.az)%360;t>180&&(t-=360),t<-180&&(t+=360),Dt.az=mi.az+t}};function Ja(i,e,t){if(!Yh||!Fi)return;let n=Fi.createOscillator(),s=Fi.createGain(),r=Fi.currentTime;n.frequency.setValueAtTime(i,r),n.frequency.exponentialRampToValueAtTime(i*.6,r+e),s.gain.setValueAtTime(t,r),s.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(s),s.connect(Fi.destination),n.start(),n.stop(r+e)}var Bf=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},fo=()=>Mt.top||12,mr=i=>{let e=fo();return i>e-2?3:i>e-4?2:i>e-8?1:0},e1=i=>i.s*(hn==="set"&&mr(Jt)>1&&i.k==="go"?1+(Jt-(fo()-4))*.3:1);function t1(){Xt=jt("div","k3"),Xt.setAttribute("role","img"),Ze.chip=jt("div","k3c"),Ze.chip.hidden=!0,Ze.chip.setAttribute("role","status"),Ze.hint=jt("div","k3h","Spin it. Tap a muscle."),Ze.pace=jt("div","k3p"),Ze.ball=jt("i"),Ze.pace.append(Ze.ball),Ze.hud=jt("div","k3u"),Ze.rep=jt("div","k3r"),Ze.ph=jt("div","k3f"),Ze.hud.append(Ze.rep,Ze.ph),et=new Na(Xt),et.fit=1,Xt.append(Ze.chip,Ze.hint,Ze.pace,Ze.hud),Ze.pan=jt("div","k3n"),Ze.eff=jt("div","k3e"),Ze.lab=jt("div","k3l"),Ze.cells=[],Ze.labs=["Easy","Warm","Burn","HARD"].map(i=>{let e=jt("span","",i);return Ze.lab.append(e),e}),Ze.say=jt("p","k3s"),Ze.say.setAttribute("aria-live","polite"),Ze.pan.append(Ze.eff,Ze.lab,Ze.say),r1(),new ResizeObserver(()=>{Xt.clientWidth&&Of()}).observe(Xt),et.R.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),pi.dead=!0,Xt.classList.add("off")})}var Ka=null,Kh=0,kf=1,Of=()=>{et.box=Ka?Ka():null,et.box?Xt.style.setProperty("--hv",et.box.top+et.box.h+"px"):Xt.style.removeProperty("--hv"),et.size(),n1()},n1=()=>{let i=et.box,e=Xt.clientWidth/(i?i.h:Xt.clientHeight||1);et.fit=Math.max(1,.75/e)*(e>1.05?.92:1)*kf};function zf(){let i=["#ffb27d","#ff8a3d","#ff5a12","#ff2f0a"],e=fo(),t=Jt?mr(Jt):-1;Ze.cells.length!==e&&(Ze.eff.textContent="",Ze.cells=Array.from({length:e},()=>{let n=jt("i");return Ze.eff.append(n),n}),Ze.eff.style.gridTemplateColumns=`repeat(${e},1fr)`,Ze.lab.style.gridTemplateColumns=`${e-8}fr 4fr 2fr 2fr`),Ze.cells.forEach((n,s)=>{n.style.background=s<Jt?i[mr(s+1)]:"",n.style.transform=s===Jt-1?"scaleY(1.7)":""}),Ze.labs.forEach((n,s)=>{n.className=s===t?"on":""}),Ze.say.textContent=Mt.feel[Math.max(0,t)]}function i1(i){let e=i[2];if(typeof e=="string"){et.p=-1,et.put(i[6]);let t=et.H[e];e=[t.x,t.y,t.z],et.p=-1,et.put(+Sn.toFixed(4))}return{az:i[3],el:i[4],dist:i[5],c:e}}function Qh(i){let e=Ze.chip,t=et.B&&et.B.mat.userData.u;if(clearTimeout(Df),!i){e.hidden=!0,t&&(t.lit.value=-1);return}let n=Mt.tap[i]?[Pf[i==="itb"?"quads":i==="shins"?"calves":i],Mt.tap[i]]:["Not this one","This muscle rests. Tap where it glows."];e.textContent="",e.append(jt("b","",n[0]),n[1]),e.hidden=!1,t.lit.value=et.B.groups.indexOf(i==="itb"?"quads":i),Df=setTimeout(()=>Qh(),3800)}function pr(i){hn=i,Jt=0,$n=0,fi=0,On=0,ho="",$h="",i!=="watch"&&(qa=!1),Qh(),Ze.hud.hidden=Ze.pace.hidden=i==="steps",Ze.hint.hidden=i!=="watch"||Jh,$a(i==="steps"?i1(Mt.steps[co]):Mt.view),i==="set"&&zf()}function s1(){let i=Mt.ph[$n];if(lo=i.k,hn==="set"&&!On&&($n||(Jt++,zf()),i.k==="go")){let e=mr(Jt);Ja(e>2?70:95,.28,.5),Bf(e>2?[70,40,70]:e>1?55:28)}}function r1(){let i=Xt.querySelector("canvas"),e=new Map,t=0,n=0,s=0,r=0,o=0;i.addEventListener("pointerdown",l=>{e.set(l.pointerId,[l.clientX,l.clientY]);try{i.setPointerCapture(l.pointerId)}catch{}t=l.clientX,n=l.clientY,s=0,r=performance.now(),us=0,o=0}),i.addEventListener("pointermove",l=>{let c=e.get(l.pointerId);if(!c)return;let h=l.clientX-c[0],f=l.clientY-c[1];if(c[0]=l.clientX,c[1]=l.clientY,e.size>1){let[p,m]=[...e.values()],_=Math.hypot(p[0]-m[0],p[1]-m[1]);o&&(Dt.dist=Math.max(1.3,Math.min(5.2,Dt.dist*o/_)),Xa=1),o=_,s=99;return}s+=Math.abs(h)+Math.abs(f),!(s<6)&&(Xa=1,us=-h*.42,Dt.az+=us,Dt.el=Math.max(-1,Math.min(62,Dt.el+f*.22)),!Jh&&s>40&&(Jh=!0,Ze.hint.hidden=!0))});let a=l=>{if(e.delete(l.pointerId)&&(o=0,s<8&&performance.now()-r<450&&l.type==="pointerup")){let c=i.getBoundingClientRect(),h=et.pick(l.clientX-c.left,l.clientY-c.top);Qh(h&&!["shell","bone","tendon","none"].includes(h)?h:null)}};i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a)}var Wh=0,qh=0,ao=0;function o1(i){if(Wh+=i,++qh<40)return;let e=Wh/qh;Wh=qh=0,!(e<.027||ao>3)&&(ao++,ao===1?et.lazy=1:ao===2?(et.dpr=Math.min(et.dpr,1.5),et.size()):ao===3?et.floor.on=!1:(et.dpr=1,et.size()))}function Uf(i,e,t,n){let s=[i,e,t,n].join("|");s!==$h&&($h=s,Ze.rep.textContent=i,e&&Ze.rep.append(jt("small","",e)),Ze.ph.textContent=t,n&&Ze.ph.append(jt("b","",n)),/^Slow/.test(t)&&hn==="set"&&Ja(300,.05,.07))}function Hf(i){if(!Xt.isConnected){Ya=0;return}if(Ya=requestAnimationFrame(Hf),document.hidden||Xh||pi.busy||!et.B){Va=i;return}let e=(i-Va)/1e3||0,t=Math.min(.05,e);Va=i,e<.3&&o1(e);let n=hn==="steps";if(n)Sn+=(Mt.steps[co][6]-Sn)*Math.min(1,t*4),lo="rest",fi=0;else if(On>0){Sn+=(Mt.ph[0].a-Sn)*Math.min(1,t*6),On=Math.max(0,On-t);let h=Math.floor(On);h!==Zh&&(Zh=h,h>0&&Ja(520,.09,.16)),On<1?(On=0,fi=0,$n=0):Uf(String(h),"","Get ready","Tummy tight")}else{ho!==$n+"."+Jt+hn&&fi===0&&(s1(),ho=$n+"."+Jt+hn);let h=Mt.ph[$n],f=e1(h);fi+=t*(qa?.35:1);let p=Math.min(1,fi/f);Vh+=((h.k==="slow"?p:h.k==="go"?1-p:h.k==="hold"?0:.3)-Vh)*Math.min(1,t*6),Sn=hs(h.a,h.b,h.k==="slow"?p+Math.sin(p*Math.PI*2)*-.06:Kx(p));let m=Math.max(1,Math.ceil(f-fi));if(Uf(hn==="set"?String(Jt):"",hn==="set"?"of "+fo():"",h.k==="slow"?`Slow ${m}`:h.w,h.k==="slow"?"Breathe IN":h.k==="go"?"Breathe OUT":h.k==="hold"?"Hold it":""),p>=1&&(fi=0,ho="",++$n>=Mt.ph.length&&($n=0,hn==="watch"&&Za&&Za(),hn==="set"&&Jt>=fo()))){Ja(660,.4,.3),Bf([60,60,140]);let _=uo;uo=null,pr("watch"),_&&_()}}Wa!=null&&(Sn=Wa,lo="hold"),Ze.ball.style.transform=`translateY(${Sn*Ze.pace.clientHeight}px)`,et.put(+Sn.toFixed(4));let s=hn==="set"&&Jt?mr(Jt):1,r=Mt.heatAt(Sn,lo,s),o=Math.min(1,t*7);for(let h in r)Ga[h]=hs(Ga[h]||0,n?r[h]*.85:r[h],o);et.heat(Ga),Ha=hs(Ha,[.2,.4,.75,1.1][s],o*.4);let a=et.B.mat.userData.u;a.burn.value=Ha,a.air.value=n||On>0?.5+.5*Math.sin(i/1300):Vh,a.pump.value=.004+.004*Ha;let l=Math.min(1,t*3.2);if(Xa)Math.abs(us)>.01&&(Dt.az+=us,us*=Math.exp(-t*3.4));else{let h=Lf||n?0:Math.sin(i/5200)*13;Dt.az=hs(Dt.az,mi.az+h+Kh,l),Dt.el=hs(Dt.el,mi.el,l),Dt.dist=hs(Dt.dist,mi.dist,l)}Dt.c.forEach((h,f)=>{Dt.c[f]=hs(h,mi.c[f],l)});let c=hn==="set"&&mr(Jt)>2&&lo==="go"&&!Lf?.24:0;Object.assign(et.view,{az:Dt.az+c*Math.sin(i*.09),el:Dt.el,dist:Dt.dist*et.fit}),et.view.c.set(...Dt.c),et.draw(i/1e3),Xt.classList.contains("in")||requestAnimationFrame(()=>Xt.classList.add("in"))}var Nf=i=>window.KLBODY&&KLBODY[i]?Promise.resolve(KLBODY[i]):new Promise((e,t)=>{let n=document.createElement("script");n.src=pi.dir+`body-${i}.js?v=${i==="f"?"779e9f74":"5a110f4a"}`,n.onload=()=>e(KLBODY[i]),n.onerror=()=>{n.remove(),t(new Error("body"))},document.head.append(n)}),pi=window.KL3D={dir:"/plan/t/k3/",dead:!1,has:i=>!!di[i],how:i=>Ff[i]||"How to start",steps:i=>di[i].steps,able:()=>{if(pi.dead||!self.DecompressionStream||!self.ResizeObserver)return!1;try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},warm:i=>Nf(i),async open(i,e,t,n={}){let s=++Gh;Wa=null,uo=null,Za=null,pi.busy=!1;let r=await Nf(t);if(s!==Gh)return!1;if(!Xt){try{await Promise.race([document.fonts.load("900 40px Archivo"),new Promise(o=>setTimeout(o,1500))])}catch{}t1()}i.append(Xt),Xh=!0;try{if(Mt=Qx(e),Mt.top=Math.max(9,Math.min(20,n.top||12)),et.hot=Mt.hot,et.place(!!n.home),Ka=n.box||null,kf=n.zoom||1,Xt.classList.toggle("fill",!!Ka),n.keep||(Kh=0),Of(),await et.set(Mt.rig,t,r),s!==Gh)return!1;jx=t,et.B.mat.userData.u.side.value=Mt.side||0,Ga={},Xt.setAttribute("aria-label","A mannequin doing the "+Mt.name.toLowerCase()+", with the working muscles glowing"),co=0,Sn=Mt.ph[0].a,$a(Mt.view,1),pr("watch")}finally{Xh=!1}return Ya||(Va=0,Ya=requestAnimationFrame(Hf)),!0},weight(i){pi.busy=!0;let e=i.done;return If(document.body,{...i,done:t=>{pi.busy=!1,e(t)}})},rest:i=>{pi.busy=!!i},done:i=>{Za=i},turn:i=>{Kh=i},panel:()=>Ze.pan,mode:()=>hn,rep:()=>Jt,step:i=>(co=i,pr("steps"),Mt.steps[i]),watch:()=>pr("watch"),set(i){try{Fi=Fi||new(window.AudioContext||window.webkitAudioContext),Fi.resume()}catch{}uo=i,pr("set"),On=3.99,Zh=-1},stop(){uo=null,pr("watch")},sound(i){return i!=null&&(Yh=i),Yh},slow(i){return i!=null&&(qa=i),qa},test:{shot:i=>{pi.busy=!0,et.put(i);let e=Mt.heatAt(i,i>.1?"hold":"rest",1),t=et.B.mat.userData.u;return et.heat(e),t.burn.value=.5,Object.assign(et.view,{az:Mt.view.az,el:Mt.view.el,dist:Mt.view.dist*et.fit*.84}),et.view.c.set(...Mt.view.c),et.draw(1),et.R.domElement},hold:i=>{Wa=i},settle:()=>{Sn=hn==="steps"?Mt.steps[co][6]:Sn,Dt={...mi,c:[...mi.c]}},skip:i=>{On=0,Jt=i-1,$n=0,fi=0,ho=""},S:()=>et,view:i=>{$a({...Mt.view,dist:Mt.view.dist*i},1)},ids:Object.keys(di)}};})();
