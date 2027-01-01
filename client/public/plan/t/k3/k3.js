(()=>{var Kf=0,pu=1,Qf=2;var Cd=1,rh=2,ui=3,Li=0,fn=1,Mn=2,jn=0,Ds=1,Fs=2,mu=3,gu=4,jf=5,Zi=100,ep=101,tp=102,np=103,ip=104,sp=200,rp=201,op=202,ap=203,Nl=204,Bl=205,lp=206,cp=207,hp=208,up=209,dp=210,fp=211,pp=212,mp=213,gp=214,Fl=0,Ol=1,kl=2,Os=3,zl=4,Hl=5,Vl=6,Gl=7,Pd=0,yp=1,_p=2,ei=0,oh=1,ah=2,lh=3,Gr=4,xp=5,ch=6,hh=7,yu="attached",vp="detached",Id=300,ks=301,zs=302,Wl=303,ql=304,xa=306,Pr=1e3,Ki=1001,Xl=1002,Sn=1003,bp=1004;var po=1005;var Kn=1006,el=1007;var di=1008;var mi=1009,Ld=1010,Dd=1011,Ir=1012,uh=1013,Qi=1014,Qn=1015,un=1016,dh=1017,fh=1018,Hs=1020,Ud=35902,Nd=1021,Bd=1022,Pn=1023,Fd=1024,Od=1025,Us=1026,Vs=1027,kd=1028,ph=1029,zd=1030,mh=1031;var gh=1033,zo=33776,Ho=33777,Vo=33778,Go=33779,Yl=35840,Zl=35841,$l=35842,Jl=35843,Kl=36196,Ql=37492,jl=37496,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,dc=37820,fc=37821,Wo=36492,pc=36494,mc=36495,Hd=36283,gc=36284,yc=36285,_c=36286;var qo=2300,xc=2301,tl=2302,_u=2400,xu=2401,vu=2402;var wp=3200,Mp=3201;var Vd=0,Sp=1,Ii="",Kt="srgb",Ks="srgb-linear",va="linear",vt="srgb";var gs=7680;var bu=519,Tp=512,Ep=513,Ap=514,Gd=515,Rp=516,Cp=517,Pp=518,Ip=519,wu=35044;var Mu="300 es",fi=2e3,Xo=2001,Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,Sr=Math.PI/180,Gs=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function yh(i,e){return(i%e+e)%e}function Lp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dp(i,e,t){return i!==e?(t-i)/(e-i):0}function Tr(i,e,t){return(1-t)*i+t*e}function Up(i,e,t,n){return Tr(i,e,1-Math.exp(-t*n))}function Np(i,e=1){return e-Math.abs(yh(i,e*2)-e)}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Op(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kp(i,e){return i+Math.random()*(e-i)}function zp(i){return i*(.5-Math.random())}function Hp(i){i!==void 0&&(Su=i);let e=Su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vp(i){return i*Sr}function Gp(i){return i*Gs}function Wp(i){return(i&i-1)===0&&i!==0}function qp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),p=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*p,l*f,a*c);break;case"YZY":i.set(l*f,a*d,l*p,a*c);break;case"ZXZ":i.set(l*p,l*f,a*d,a*c);break;case"XZX":i.set(a*d,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*d,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ps(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var os={DEG2RAD:Sr,RAD2DEG:Gs,generateUUID:Ui,clamp:Vt,euclideanModulo:yh,mapLinear:Lp,inverseLerp:Dp,lerp:Tr,damp:Up,pingpong:Np,smoothstep:Bp,smootherstep:Fp,randInt:Op,randFloat:kp,randFloatSpread:zp,seededRandom:Hp,degToRad:Vp,radToDeg:Gp,isPowerOfTwo:Wp,ceilPowerOfTwo:qp,floorPowerOfTwo:Xp,setQuaternionFromProperEuler:Yp,normalize:cn,denormalize:Ps},ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],p=n[7],f=n[2],m=n[5],_=n[8],x=s[0],y=s[3],g=s[6],b=s[1],w=s[4],v=s[7],R=s[2],A=s[5],I=s[8];return r[0]=o*x+a*b+l*R,r[3]=o*y+a*w+l*A,r[6]=o*g+a*v+l*I,r[1]=c*x+d*b+p*R,r[4]=c*y+d*w+p*A,r[7]=c*g+d*v+p*I,r[2]=f*x+m*b+_*R,r[5]=f*y+m*w+_*A,r[8]=f*g+m*v+_*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],p=d*o-a*c,f=a*l-d*r,m=c*r-o*l,_=t*p+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=p*x,e[1]=(s*c-d*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(d*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new tt;function Wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zp(){let i=Yo("canvas");return i.style.display="block",i}var Tu={};function wr(i){i in Tu||(Tu[i]=!0,console.warn(i))}function $p(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Jp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Kp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===vt&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===vt&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?va:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Eu=[.64,.33,.3,.6,.15,.06],Au=[.2126,.7152,.0722],Ru=[.3127,.329],Cu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[Ks]:{primaries:Eu,whitePoint:Ru,transfer:va,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:Au,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:Eu,whitePoint:Ru,transfer:vt,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:Au,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}});var ys,vc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ys===void 0&&(ys=Yo("canvas")),ys.width=e.width,ys.height=e.height;let n=ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qp=0,Zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(il(s[o].image)):r.push(il(s[o]))}else r=il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jp=0,pn=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Kn,o=di,a=Pn,l=mi,c=i.DEFAULT_ANISOTROPY,d=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ui(),this.name="",this.source=new Zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pr:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pr:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Id;pn.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],p=l[8],f=l[1],m=l[5],_=l[9],x=l[2],y=l[6],g=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-x)<.01&&Math.abs(_-y)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+x)<.1&&Math.abs(_+y)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(m+1)/2,R=(g+1)/2,A=(d+f)/4,I=(p+x)/4,D=(_+y)/4;return w>v&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=I/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=D/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=D/r),this.set(n,s,r,t),this}let b=Math.sqrt((y-_)*(y-_)+(p-x)*(p-x)+(f-d)*(f-d));return Math.abs(b)<.001&&(b=1),this.x=(y-_)/b,this.y=(p-x)/b,this.z=(f-d)/b,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bc=class extends Di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Zo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ot=class extends bc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$o=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],p=n[s+3],f=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=p;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(p!==x||l!==f||c!==m||d!==_){let y=1-a,g=l*f+c*m+d*_+p*x,b=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){let R=Math.sqrt(w),A=Math.atan2(R,g*b);y=Math.sin(y*A)/R,a=Math.sin(a*A)/R}let v=a*b;if(l=l*y+f*v,c=c*y+m*v,d=d*y+_*v,p=p*y+x*v,y===1-a){let R=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=R,c*=R,d*=R,p*=R}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],p=r[o],f=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+d*p+l*m-c*f,e[t+1]=l*_+d*f+c*p-a*m,e[t+2]=c*_+d*m+a*f-l*p,e[t+3]=d*_-a*p-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),p=a(r/2),f=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*d*p+c*m*_,this._y=c*m*p-f*d*_,this._z=c*d*_+f*m*p,this._w=c*d*p-f*m*_;break;case"YXZ":this._x=f*d*p+c*m*_,this._y=c*m*p-f*d*_,this._z=c*d*_-f*m*p,this._w=c*d*p+f*m*_;break;case"ZXY":this._x=f*d*p-c*m*_,this._y=c*m*p+f*d*_,this._z=c*d*_+f*m*p,this._w=c*d*p-f*m*_;break;case"ZYX":this._x=f*d*p-c*m*_,this._y=c*m*p+f*d*_,this._z=c*d*_-f*m*p,this._w=c*d*p+f*m*_;break;case"YZX":this._x=f*d*p+c*m*_,this._y=c*m*p+f*d*_,this._z=c*d*_-f*m*p,this._w=c*d*p-f*m*_;break;case"XZY":this._x=f*d*p-c*m*_,this._y=c*m*p-f*d*_,this._z=c*d*_+f*m*p,this._w=c*d*p+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],p=t[10],f=n+a+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>p){let m=2*Math.sqrt(1+n-a-p);this._w=(d-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>p){let m=2*Math.sqrt(1+a-n-p);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+p-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),p=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=o*p+this._w*f,this._x=n*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*d,this.y=n+l*d+a*c-r*p,this.z=s+l*p+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sl=new U,Iu=new Je,In=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),go.subVectors(this.max,yr),_s.subVectors(e.a,yr),xs.subVectors(e.b,yr),vs.subVectors(e.c,yr),Ti.subVectors(xs,_s),Ei.subVectors(vs,xs),Hi.subVectors(_s,vs);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Hi.z,Hi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Hi.z,0,-Hi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Hi.y,Hi.x,0];return!rl(t,_s,xs,vs,go)||(t=[1,0,0,0,1,0,0,0,1],!rl(t,_s,xs,vs,go))?!1:(yo.crossVectors(Ti,Ei),t=[yo.x,yo.y,yo.z],rl(t,_s,xs,vs,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},oi=[new U,new U,new U,new U,new U,new U,new U,new U],Hn=new U,mo=new In,_s=new U,xs=new U,vs=new U,Ti=new U,Ei=new U,Hi=new U,yr=new U,go=new U,yo=new U,Vi=new U;function rl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),d=n.dot(Vi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var e0=new In,_r=new U,ol=new U,ji=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):e0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(ol)),this.expandByPoint(_r.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new U,al=new U,_o=new U,Ai=new U,ll=new U,xo=new U,cl=new U,Jo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){al.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(al);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_o),a=Ai.dot(this.direction),l=-Ai.dot(_o),c=Ai.lengthSq(),d=Math.abs(1-o*o),p,f,m,_;if(d>0)if(p=o*l-a,f=o*a-l,_=r*d,p>=0)if(f>=-_)if(f<=_){let x=1/d;p*=x,f*=x,m=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(al).addScaledVector(_o,f),m}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(a=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){ll.subVectors(t,e),xo.subVectors(n,e),cl.crossVectors(ll,xo);let o=this.direction.dot(cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let l=a*this.direction.dot(xo.crossVectors(Ai,xo));if(l<0)return null;let c=a*this.direction.dot(ll.cross(Ai));if(c<0||l+c>o)return null;let d=-a*Ai.dot(cl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(e,t,n,s,r,o,a,l,c,d,p,f,m,_,x,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,p,f,m,_,x,y)}set(e,t,n,s,r,o,a,l,c,d,p,f,m,_,x,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=d,g[10]=p,g[14]=f,g[3]=m,g[7]=_,g[11]=x,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=o*d,m=o*p,_=a*d,x=a*p;t[0]=l*d,t[4]=-l*p,t[8]=c,t[1]=m+_*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*d,m=l*p,_=c*d,x=c*p;t[0]=f+x*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*p,t[5]=o*d,t[9]=-a,t[2]=m*a-_,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*d,m=l*p,_=c*d,x=c*p;t[0]=f-x*a,t[4]=-o*p,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*d,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*d,m=o*p,_=a*d,x=a*p;t[0]=l*d,t[4]=_*c-m,t[8]=f*c+x,t[1]=l*p,t[5]=x*c+f,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,_=a*l,x=a*c;t[0]=l*d,t[4]=x-f*p,t[8]=_*p+m,t[1]=p,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=m*p+_,t[10]=f-x*p}else if(e.order==="XZY"){let f=o*l,m=o*c,_=a*l,x=a*c;t[0]=l*d,t[4]=-p,t[8]=c*d,t[1]=f*p+x,t[5]=o*d,t[9]=m*p-_,t[2]=_*p-m,t[6]=a*d,t[10]=x*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ri.crossVectors(n,bn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ri.crossVectors(n,bn)),Ri.normalize(),vo.crossVectors(bn,Ri),s[0]=Ri.x,s[4]=vo.x,s[8]=bn.x,s[1]=Ri.y,s[5]=vo.y,s[9]=bn.y,s[2]=Ri.z,s[6]=vo.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],p=n[5],f=n[9],m=n[13],_=n[2],x=n[6],y=n[10],g=n[14],b=n[3],w=n[7],v=n[11],R=n[15],A=s[0],I=s[4],D=s[8],T=s[12],M=s[1],C=s[5],N=s[9],F=s[13],H=s[2],X=s[6],V=s[10],te=s[14],G=s[3],de=s[7],pe=s[11],_e=s[15];return r[0]=o*A+a*M+l*H+c*G,r[4]=o*I+a*C+l*X+c*de,r[8]=o*D+a*N+l*V+c*pe,r[12]=o*T+a*F+l*te+c*_e,r[1]=d*A+p*M+f*H+m*G,r[5]=d*I+p*C+f*X+m*de,r[9]=d*D+p*N+f*V+m*pe,r[13]=d*T+p*F+f*te+m*_e,r[2]=_*A+x*M+y*H+g*G,r[6]=_*I+x*C+y*X+g*de,r[10]=_*D+x*N+y*V+g*pe,r[14]=_*T+x*F+y*te+g*_e,r[3]=b*A+w*M+v*H+R*G,r[7]=b*I+w*C+v*X+R*de,r[11]=b*D+w*N+v*V+R*pe,r[15]=b*T+w*F+v*te+R*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],p=e[6],f=e[10],m=e[14],_=e[3],x=e[7],y=e[11],g=e[15];return _*(+r*l*p-s*c*p-r*a*f+n*c*f+s*a*m-n*l*m)+x*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*d-r*l*d)+y*(+t*c*p-t*a*m-r*o*p+n*o*m+r*a*d-n*c*d)+g*(-s*a*d-t*l*p+t*a*f+s*o*p-n*o*f+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],p=e[9],f=e[10],m=e[11],_=e[12],x=e[13],y=e[14],g=e[15],b=p*y*c-x*f*c+x*l*m-a*y*m-p*l*g+a*f*g,w=_*f*c-d*y*c-_*l*m+o*y*m+d*l*g-o*f*g,v=d*x*c-_*p*c+_*a*m-o*x*m-d*a*g+o*p*g,R=_*p*l-d*x*l-_*a*f+o*x*f+d*a*y-o*p*y,A=t*b+n*w+s*v+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=b*I,e[1]=(x*f*r-p*y*r-x*s*m+n*y*m+p*s*g-n*f*g)*I,e[2]=(a*y*r-x*l*r+x*s*c-n*y*c-a*s*g+n*l*g)*I,e[3]=(p*l*r-a*f*r-p*s*c+n*f*c+a*s*m-n*l*m)*I,e[4]=w*I,e[5]=(d*y*r-_*f*r+_*s*m-t*y*m-d*s*g+t*f*g)*I,e[6]=(_*l*r-o*y*r-_*s*c+t*y*c+o*s*g-t*l*g)*I,e[7]=(o*f*r-d*l*r+d*s*c-t*f*c-o*s*m+t*l*m)*I,e[8]=v*I,e[9]=(_*p*r-d*x*r-_*n*m+t*x*m+d*n*g-t*p*g)*I,e[10]=(o*x*r-_*a*r+_*n*c-t*x*c-o*n*g+t*a*g)*I,e[11]=(d*a*r-o*p*r-d*n*c+t*p*c+o*n*m-t*a*m)*I,e[12]=R*I,e[13]=(d*x*s-_*p*s+_*n*f-t*x*f-d*n*y+t*p*y)*I,e[14]=(_*a*s-o*x*s-_*n*l+t*x*l+o*n*y-t*a*y)*I,e[15]=(o*p*s-d*a*s+d*n*l-t*p*l-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,p=a+a,f=r*c,m=r*d,_=r*p,x=o*d,y=o*p,g=a*p,b=l*c,w=l*d,v=l*p,R=n.x,A=n.y,I=n.z;return s[0]=(1-(x+g))*R,s[1]=(m+v)*R,s[2]=(_-w)*R,s[3]=0,s[4]=(m-v)*A,s[5]=(1-(f+g))*A,s[6]=(y+b)*A,s[7]=0,s[8]=(_+w)*I,s[9]=(y-b)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),a=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);let c=1/r,d=1/o,p=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=d,Vn.elements[5]*=d,Vn.elements[6]*=d,Vn.elements[8]*=p,Vn.elements[9]*=p,Vn.elements[10]*=p,t.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=fi){let l=this.elements,c=2*r/(t-e),d=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(a===fi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Xo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi){let l=this.elements,c=1/(t-e),d=1/(n-s),p=1/(o-r),f=(t+e)*c,m=(n+s)*d,_,x;if(a===fi)_=(o+r)*p,x=-2*p;else if(a===Xo)_=r*p,x=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new U,Vn=new Qe,t0=new U(0,0,0),n0=new U(1,1,1),Ri=new U,vo=new U,bn=new U,Lu=new Qe,Du=new Je,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],p=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,Uu=new U,ws=new Je,li=new Qe,bo=new U,xr=new U,s0=new U,r0=new Je,Nu=new U(1,0,0),Bu=new U(0,1,0),Fu=new U(0,0,1),Ou={type:"added"},o0={type:"removed"},Ms={type:"childadded",child:null},hl={type:"childremoved",child:null},en=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new ti,n=new Je,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new tt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Uu.copy(e).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(xr,bo,this.up):li.lookAt(bo,xr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(li),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0),hl.child=e,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),p=o(e.shapes),f=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new U,ci=new U,ul=new U,hi=new U,Ss=new U,Ts=new U,ku=new U,dl=new U,fl=new U,pl=new U,ml=new gt,gl=new gt,yl=new gt,$i=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),ci.subVectors(n,t),ul.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(ci),l=Gn.dot(ul),c=ci.dot(ci),d=ci.dot(ul),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(c*l-a*d)*f,_=(o*d-a*l)*f;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ml.setScalar(0),gl.setScalar(0),yl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ml,r.x),o.addScaledVector(gl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),ci.subVectors(e,t),Gn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Gn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),Ts.subVectors(r,n),dl.subVectors(e,n);let l=Ss.dot(dl),c=Ts.dot(dl);if(l<=0&&c<=0)return t.copy(n);fl.subVectors(e,s);let d=Ss.dot(fl),p=Ts.dot(fl);if(d>=0&&p<=d)return t.copy(s);let f=l*p-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Ss,o);pl.subVectors(e,r);let m=Ss.dot(pl),_=Ts.dot(pl);if(_>=0&&m<=_)return t.copy(r);let x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Ts,a);let y=d*_-m*p;if(y<=0&&p-d>=0&&m-_>=0)return ku.subVectors(r,s),a=(p-d)/(p-d+(m-_)),t.copy(s).addScaledVector(ku,a);let g=1/(y+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Ss,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},wo={h:0,s:0,l:0};function _l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=yh(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_l(o,r,e+1/3),this.g=_l(o,r,e),this.b=_l(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return ct.fromWorkingColorSpace(an.copy(this),e),Math.round(Vt(an.r*255,0,255))*65536+Math.round(Vt(an.g*255,0,255))*256+Math.round(Vt(an.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=d<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Kt){ct.fromWorkingColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(wo);let n=Tr(Ci.h,wo.h,t),s=Tr(Ci.s,wo.s,t),r=Tr(Ci.l,wo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ve;Ve.NAMES=qd;var a0=0,es=class extends Di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ui(),this.name="",this.blending=Ds,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Bl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nl&&(n.blendSrc=this.blendSrc),this.blendDst!==Bl&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tn=class extends es{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new U,Mo=new ie,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ps(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ps(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ps(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ps(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wu&&(e.usage=this.usage),e}};var Qo=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jo=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=0,Cn=new Qe,xl=new en,Es=new U,wn=new In,vr=new In,Jt=new U,Bt=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wd(e)?jo:Qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(wn.min,vr.min),wn.expandByPoint(Jt),Jt.addVectors(wn.max,vr.max),wn.expandByPoint(Jt)):(wn.expandByPoint(vr.min),wn.expandByPoint(vr.max))}wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Jt.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(e,c),Jt.add(Es)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new U,l[D]=new U;let c=new U,d=new U,p=new U,f=new ie,m=new ie,_=new ie,x=new U,y=new U;function g(D,T,M){c.fromBufferAttribute(n,D),d.fromBufferAttribute(n,T),p.fromBufferAttribute(n,M),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,T),_.fromBufferAttribute(r,M),d.sub(c),p.sub(c),m.sub(f),_.sub(f);let C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(x.copy(d).multiplyScalar(_.y).addScaledVector(p,-m.y).multiplyScalar(C),y.copy(p).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(C),a[D].add(x),a[T].add(x),a[M].add(x),l[D].add(y),l[T].add(y),l[M].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,T=b.length;D<T;++D){let M=b[D],C=M.start,N=M.count;for(let F=C,H=C+N;F<H;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let w=new U,v=new U,R=new U,A=new U;function I(D){R.fromBufferAttribute(s,D),A.copy(R);let T=a[D];w.copy(T),w.sub(R.multiplyScalar(R.dot(T))).normalize(),v.crossVectors(A,T);let C=v.dot(l[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,C)}for(let D=0,T=b.length;D<T;++D){let M=b[D],C=M.start,N=M.count;for(let F=C,H=C+N;F<H;F+=3)I(e.getX(F+0)),I(e.getX(F+1)),I(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,d=new U,p=new U;if(e)for(let f=0,m=e.count;f<m;f+=3){let _=e.getX(f+0),x=e.getX(f+1),y=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,y),d.subVectors(o,r),p.subVectors(s,r),d.cross(p),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),a.add(d),l.add(d),c.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,r),p.subVectors(s,r),d.cross(p),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,p=a.normalized,f=new c.constructor(l.length*d),m=0,_=0;for(let x=0,y=l.length;x<y;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*d;for(let g=0;g<d;g++)f[_++]=c[m++]}return new Qt(f,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,p=c.length;d<p;d++){let f=c[d],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,f=c.length;p<f;p++){let m=c[p];d.push(m.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],p=r[c];for(let f=0,m=p.length;f<m;f++)d.push(p[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zu=new Qe,Gi=new Jo,So=new ji,Hu=new U,To=new U,Eo=new U,Ao=new U,vl=new U,Ro=new U,Vu=new U,Co=new U,At=class extends en{constructor(e=new Bt,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],p=r[l];d!==0&&(vl.fromBufferAttribute(p,e),o?Ro.addScaledVector(vl,d):Ro.addScaledVector(vl.sub(t),d))}t.add(Ro)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(So.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(So,Hu)===null||Gi.origin.distanceToSquared(Hu)>(e.far-e.near)**2))&&(zu.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(zu),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let y=f[_],g=o[y.materialIndex],b=Math.max(y.start,m.start),w=Math.min(a.count,Math.min(y.start+y.count,m.start+m.count));for(let v=b,R=w;v<R;v+=3){let A=a.getX(v),I=a.getX(v+1),D=a.getX(v+2);s=Po(this,g,e,n,c,d,p,A,I,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let y=_,g=x;y<g;y+=3){let b=a.getX(y),w=a.getX(y+1),v=a.getX(y+2);s=Po(this,o,e,n,c,d,p,b,w,v),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let y=f[_],g=o[y.materialIndex],b=Math.max(y.start,m.start),w=Math.min(l.count,Math.min(y.start+y.count,m.start+m.count));for(let v=b,R=w;v<R;v+=3){let A=v,I=v+1,D=v+2;s=Po(this,g,e,n,c,d,p,A,I,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let y=_,g=x;y<g;y+=3){let b=y,w=y+1,v=y+2;s=Po(this,o,e,n,c,d,p,b,w,v),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function c0(i,e,t,n,s,r,o,a){let l;if(e.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Li,a),l===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Co);return c<t.near||c>t.far?null:{distance:c,point:Co.clone(),object:i}}function Po(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,To),i.getVertexPosition(l,Eo),i.getVertexPosition(c,Ao);let d=c0(i,e,t,n,To,Eo,Ao,Vu);if(d){let p=new U;$i.getBarycoord(Vu,To,Eo,Ao,p),s&&(d.uv=$i.getInterpolatedAttribute(s,a,l,c,p,new ie)),r&&(d.uv1=$i.getInterpolatedAttribute(r,a,l,c,p,new ie)),o&&(d.normal=$i.getInterpolatedAttribute(o,a,l,c,p,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};$i.getNormal(To,Eo,Ao,f.normal),d.face=f,d.barycoord=p}return d}var ts=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],p=[],f=0,m=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2));function _(x,y,g,b,w,v,R,A,I,D,T){let M=v/I,C=R/D,N=v/2,F=R/2,H=A/2,X=I+1,V=D+1,te=0,G=0,de=new U;for(let pe=0;pe<V;pe++){let _e=pe*C-F;for(let Xe=0;Xe<X;Xe++){let Ke=Xe*M-N;de[x]=Ke*b,de[y]=_e*w,de[g]=H,c.push(de.x,de.y,de.z),de[x]=0,de[y]=0,de[g]=A>0?1:-1,d.push(de.x,de.y,de.z),p.push(Xe/I),p.push(1-pe/D),te+=1}}for(let pe=0;pe<D;pe++)for(let _e=0;_e<I;_e++){let Xe=f+_e+X*pe,Ke=f+_e+X*(pe+1),$=f+(_e+1)+X*(pe+1),ne=f+(_e+1)+X*pe;l.push(Xe,Ke,ne),l.push(Ke,$,ne),G+=6}a.addGroup(m,G,T),m+=G,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function h0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ni={clone:Ws,merge:hn},u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends es{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=h0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ea=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new U,Gu=new ie,Wu=new ie,Gt=class extends ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Gu,Wu),t.subVectors(Wu,Gu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},As=-90,Rs=1,Mc=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(As,Rs,e,t);s.layers=this.layers,this.add(s);let r=new Gt(As,Rs,e,t);r.layers=this.layers,this.add(r);let o=new Gt(As,Rs,e,t);o.layers=this.layers,this.add(o);let a=new Gt(As,Rs,e,t);a.layers=this.layers,this.add(a);let l=new Gt(As,Rs,e,t);l.layers=this.layers,this.add(l);let c=new Gt(As,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(p,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ta=class extends pn{constructor(e,t,n,s,r,o,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sc=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:jn});r.uniforms.tEquirect.value=t;let o=new At(s,r),a=t.minFilter;return t.minFilter===di&&(t.minFilter=Kn),new Mc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bl=new U,f0=new U,p0=new tt,Wn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bl.subVectors(n,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||p0.getNormalMatrix(e),s=this.coplanarPoint(bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new ji,Io=new U,Lr=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],p=s[6],f=s[7],m=s[8],_=s[9],x=s[10],y=s[11],g=s[12],b=s[13],w=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,y-m,v-g).normalize(),n[1].setComponents(l+r,f+c,y+m,v+g).normalize(),n[2].setComponents(l+o,f+d,y+_,v+b).normalize(),n[3].setComponents(l-o,f-d,y-_,v-b).normalize(),n[4].setComponents(l-a,f-p,y-x,v-w).normalize(),t===fi)n[5].setComponents(l+a,f+p,y+x,v+w).normalize();else if(t===Xo)n[5].setComponents(a,p,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Io.x=s.normal.x>0?e.max.x:e.min.x,Io.y=s.normal.y>0?e.max.y:e.min.y,Io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m0(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,p=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let d=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,d);else{p.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<p.length;m++){let _=p[f],x=p[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,p[f]=x)}p.length=f+1;for(let m=0,_=p.length;m<_;m++){let x=p[m];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var mn=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,p=e/a,f=t/l,m=[],_=[],x=[],y=[];for(let g=0;g<d;g++){let b=g*f-o;for(let w=0;w<c;w++){let v=w*p-r;_.push(v,-b,0),x.push(0,0,1),y.push(w/a),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let w=b+c*g,v=b+c*(g+1),R=b+1+c*(g+1),A=b+1+c*g;m.push(w,v,A),m.push(v,R,A)}this.setIndex(m),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:g0,alphahash_pars_fragment:y0,alphamap_fragment:_0,alphamap_pars_fragment:x0,alphatest_fragment:v0,alphatest_pars_fragment:b0,aomap_fragment:w0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:T0,begin_vertex:E0,beginnormal_vertex:A0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:P0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:U0,color_fragment:N0,color_pars_fragment:B0,color_pars_vertex:F0,color_vertex:O0,common:k0,cube_uv_reflection_fragment:z0,defaultnormal_vertex:H0,displacementmap_pars_vertex:V0,displacementmap_vertex:G0,emissivemap_fragment:W0,emissivemap_pars_fragment:q0,colorspace_fragment:X0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:$0,envmap_pars_fragment:J0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lm,envmap_vertex:Q0,fog_vertex:j0,fog_pars_vertex:em,fog_fragment:tm,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:dm,lights_physical_fragment:fm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:ym,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:bm,map_fragment:wm,map_pars_fragment:Mm,map_particle_fragment:Sm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Am,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Um,normal_pars_fragment:Nm,normal_pars_vertex:Bm,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Vm,opaque_fragment:Gm,packing:Wm,premultiplied_alpha_fragment:qm,project_vertex:Xm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Qm,shadowmap_vertex:jm,shadowmask_pars_fragment:eg,skinbase_vertex:tg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:og,tonemapping_fragment:ag,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:yg,backgroundCube_frag:_g,cube_vert:xg,cube_frag:vg,depth_vert:bg,depth_frag:wg,distanceRGBA_vert:Mg,distanceRGBA_frag:Sg,equirect_vert:Tg,equirect_frag:Eg,linedashed_vert:Ag,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Pg,meshlambert_vert:Ig,meshlambert_frag:Lg,meshmatcap_vert:Dg,meshmatcap_frag:Ug,meshnormal_vert:Ng,meshnormal_frag:Bg,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:kg,meshphysical_frag:zg,meshtoon_vert:Hg,meshtoon_frag:Vg,points_vert:Gg,points_frag:Wg,shadow_vert:qg,shadow_frag:Xg,sprite_vert:Yg,sprite_frag:Zg},ye={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Jn={basic:{uniforms:hn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:hn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:hn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:hn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:hn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:hn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:hn([ye.points,ye.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:hn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:hn([ye.common,ye.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:hn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:hn([ye.sprite,ye.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:hn([ye.common,ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:hn([ye.lights,ye.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Jn.physical={uniforms:hn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Lo={r:0,b:0,g:0},qi=new ti,$g=new Qe;function Jg(i,e,t,n,s,r,o){let a=new Ve(0),l=r===!0?0:1,c,d,p=null,f=0,m=null;function _(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?t:e).get(w)),w}function x(b){let w=!1,v=_(b);v===null?g(a,l):v&&v.isColor&&(g(v,1),w=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,w){let v=_(w);v&&(v.isCubeTexture||v.mapping===xa)?(d===void 0&&(d=new At(new ts(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ws(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),qi.copy(w.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(qi)),d.material.toneMapped=ct.getTransfer(v.colorSpace)!==vt,(p!==v||f!==v.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,p=v,f=v.version,m=i.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new At(new mn(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ws(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(p!==v||f!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,p=v,f=v.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function g(b,w){b.getRGB(Lo,Xd(i)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),l=w,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,g(a,l)},render:x,addToRenderList:y}}function Kg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,C,N,F,H){let X=!1,V=p(F,N,C);r!==V&&(r=V,c(r.object)),X=m(M,F,N,H),X&&_(M,F,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(M,C,N,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function p(M,C,N){let F=N.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let X=H[C.id];X===void 0&&(X={},H[C.id]=X);let V=X[F];return V===void 0&&(V=f(l()),X[F]=V),V}function f(M){let C=[],N=[],F=[];for(let H=0;H<t;H++)C[H]=0,N[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:F,object:M,attributes:{},index:null}}function m(M,C,N,F){let H=r.attributes,X=C.attributes,V=0,te=N.getAttributes();for(let G in te)if(te[G].location>=0){let pe=H[G],_e=X[G];if(_e===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),pe===void 0||pe.attribute!==_e||_e&&pe.data!==_e.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function _(M,C,N,F){let H={},X=C.attributes,V=0,te=N.getAttributes();for(let G in te)if(te[G].location>=0){let pe=X[G];pe===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor));let _e={};_e.attribute=pe,pe&&pe.data&&(_e.data=pe.data),H[G]=_e,V++}r.attributes=H,r.attributesNum=V,r.index=F}function x(){let M=r.newAttributes;for(let C=0,N=M.length;C<N;C++)M[C]=0}function y(M){g(M,0)}function g(M,C){let N=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;N[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),H[M]!==C&&(i.vertexAttribDivisor(M,C),H[M]=C)}function b(){let M=r.newAttributes,C=r.enabledAttributes;for(let N=0,F=C.length;N<F;N++)C[N]!==M[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function w(M,C,N,F,H,X,V){V===!0?i.vertexAttribIPointer(M,C,N,H,X):i.vertexAttribPointer(M,C,N,F,H,X)}function v(M,C,N,F){x();let H=F.attributes,X=N.getAttributes(),V=C.defaultAttributeValues;for(let te in X){let G=X[te];if(G.location>=0){let de=H[te];if(de===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),de!==void 0){let pe=de.normalized,_e=de.itemSize,Xe=e.get(de);if(Xe===void 0)continue;let Ke=Xe.buffer,$=Xe.type,ne=Xe.bytesPerElement,le=$===i.INT||$===i.UNSIGNED_INT||de.gpuType===uh;if(de.isInterleavedBufferAttribute){let ae=de.data,Le=ae.stride,He=de.offset;if(ae.isInstancedInterleavedBuffer){for(let Ue=0;Ue<G.locationSize;Ue++)g(G.location+Ue,ae.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ue=0;Ue<G.locationSize;Ue++)y(G.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let Ue=0;Ue<G.locationSize;Ue++)w(G.location+Ue,_e/G.locationSize,$,pe,Le*ne,(He+_e/G.locationSize*Ue)*ne,le)}else{if(de.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)g(G.location+ae,de.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ae=0;ae<G.locationSize;ae++)y(G.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let ae=0;ae<G.locationSize;ae++)w(G.location+ae,_e/G.locationSize,$,pe,_e*ne,_e/G.locationSize*ae*ne,le)}}else if(V!==void 0){let pe=V[te];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(G.location,pe);break;case 3:i.vertexAttrib3fv(G.location,pe);break;case 4:i.vertexAttrib4fv(G.location,pe);break;default:i.vertexAttrib1fv(G.location,pe)}}}}b()}function R(){D();for(let M in n){let C=n[M];for(let N in C){let F=C[N];for(let H in F)d(F[H].object),delete F[H];delete C[N]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let N in C){let F=C[N];for(let H in F)d(F[H].object),delete F[H];delete C[N]}delete n[M.id]}function I(M){for(let C in n){let N=n[C];if(N[M.id]===void 0)continue;let F=N[M.id];for(let H in F)d(F[H].object),delete F[H];delete N[M.id]}}function D(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:y,disableUnusedAttributes:b}}function Qg(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,p){p!==0&&(i.drawArraysInstanced(n,c,d,p),t.update(d,n,p))}function a(c,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_];t.update(m,n,1)}function l(c,d,p,f){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],d[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,p);let _=0;for(let x=0;x<p;x++)_+=d[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Pn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let D=I===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==mi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Qn&&!D)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:R,maxSamples:A}}function ey(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Wn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=d(p,f,0)},this.setState=function(p,f,m){let _=p.clippingPlanes,x=p.clipIntersection,y=p.clipShadows,g=i.get(p);if(!s||_===null||_.length===0||r&&!y)r?d(null):c();else{let b=r?0:n,w=b*4,v=g.clippingState||null;l.value=v,v=d(_,f,w,m);for(let R=0;R!==w;++R)v[R]=t[R];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,f,m,_){let x=p!==null?p.length:0,y=null;if(x!==0){if(y=l.value,_!==!0||y===null){let g=m+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(y===null||y.length<g)&&(y=new Float32Array(g));for(let w=0,v=m;w!==x;++w,v+=4)o.copy(p[w]).applyMatrix4(b,a),o.normal.toArray(y,v),y[v+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,y}}function ty(i){let e=new WeakMap;function t(o,a){return a===Wl?o.mapping=ks:a===ql&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wl||a===ql)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Sc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var qs=class extends ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Is=4,qu=[.125,.215,.35,.446,.526,.582],Ji=20,wl=new qs,Xu=new Ve,Ml=null,Sl=0,Tl=0,El=!1,Yi=(1+Math.sqrt(5))/2,Cs=1/Yi,Yu=[new U(-Yi,Cs,0),new U(Yi,Cs,0),new U(-Cs,0,Yi),new U(Cs,0,Yi),new U(0,Yi,-Cs),new U(0,Yi,Cs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Xs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ml=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,Sl,Tl),this._renderer.xr.enabled=El,e.scissorTest=!1,Do(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:un,format:Pn,colorSpace:Ks,depthBuffer:!1},s=Zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ny(r)),this._blurMaterial=iy(r,e,t)}return s}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,n,s){let a=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Xu),d.toneMapping=ei,d.autoClear=!1;let m=new Tn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),_=new At(new ts,m),x=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,x=!0):(m.color.copy(Xu),x=!0);for(let g=0;g<6;g++){let b=g%3;b===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):b===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let w=this._cubeSize;Do(s,b*w,g>2?w:0,w,w),d.setRenderTarget(s),x&&d.render(_,a),d.render(e,a)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=p,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ks||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Do(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yu[(s-r-1)%Yu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,p=new At(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ji-1),x=r/_,y=isFinite(r)?1+Math.floor(d*x):Ji;y>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ji}`);let g=[],b=0;for(let I=0;I<Ji;++I){let D=I/x,T=Math.exp(-D*D/2);g.push(T),I===0?b+=T:I<y&&(b+=2*T)}for(let I=0;I<g.length;I++)g[I]=g[I]/b;f.envMap.value=e.texture,f.samples.value=y,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-n;let v=this._sizeLods[s],R=3*v*(s>w-Is?s-w+Is:0),A=4*(this._cubeSize-v);Do(t,R,A,3*v,2*v),l.setRenderTarget(t),l.render(p,wl)}};function ny(i){let e=[],t=[],n=[],s=i,r=i-Is+1+qu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Is?l=qu[o-i+Is-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,p=1+c,f=[d,d,p,d,p,p,d,d,p,p,d,p],m=6,_=6,x=3,y=2,g=1,b=new Float32Array(x*_*m),w=new Float32Array(y*_*m),v=new Float32Array(g*_*m);for(let A=0;A<m;A++){let I=A%3*2/3-1,D=A>2?0:-1,T=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];b.set(T,x*_*A),w.set(f,y*_*A);let M=[A,A,A,A,A,A];v.set(M,g*_*A)}let R=new Bt;R.setAttribute("position",new Qt(b,x)),R.setAttribute("uv",new Qt(w,y)),R.setAttribute("faceIndex",new Qt(v,g)),e.push(R),s>Is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zu(i,e,t){let n=new Ot(i,e,t);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function iy(i,e,t){let n=new Float32Array(Ji),s=new U(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_h(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function $u(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Ju(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function sy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wl||l===ql,d=l===ks||l===zs;if(c||d){let p=e.get(a),f=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Xs(i)),p=c?t.fromEquirectangular(a,p):t.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,e.set(a,p),p.texture;if(p!==void 0)return p.texture;{let m=a.image;return c&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new Xs(i)),p=c?t.fromEquirectangular(a):t.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,e.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ry(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function oy(i,e,t,n){let s={},r=new WeakMap;function o(p){let f=p.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);for(let _ in f.morphAttributes){let x=f.morphAttributes[_];for(let y=0,g=x.length;y<g;y++)e.remove(x[y])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(p,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(p){let f=p.attributes;for(let _ in f)e.update(f[_],i.ARRAY_BUFFER);let m=p.morphAttributes;for(let _ in m){let x=m[_];for(let y=0,g=x.length;y<g;y++)e.update(x[y],i.ARRAY_BUFFER)}}function c(p){let f=[],m=p.index,_=p.attributes.position,x=0;if(m!==null){let b=m.array;x=m.version;for(let w=0,v=b.length;w<v;w+=3){let R=b[w+0],A=b[w+1],I=b[w+2];f.push(R,A,A,I,I,R)}}else if(_!==void 0){let b=_.array;x=_.version;for(let w=0,v=b.length/3-1;w<v;w+=3){let R=w+0,A=w+1,I=w+2;f.push(R,A,A,I,I,R)}}else return;let y=new(Wd(f)?jo:Qo)(f,1);y.version=x;let g=r.get(p);g&&e.remove(g),r.set(p,y)}function d(p){let f=r.get(p);if(f){let m=p.index;m!==null&&f.version<m.version&&c(p)}else c(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:d}}function ay(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*o,_),t.update(m,n,_))}function d(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let y=0;for(let g=0;g<_;g++)y+=m[g];t.update(y,n,1)}function p(f,m,_,x){if(_===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<f.length;g++)c(f[g]/o,m[g],x[g]);else{y.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,_);let g=0;for(let b=0;b<_;b++)g+=m[b]*x[b];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function ly(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cy(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=d!==void 0?d.length:0,f=n.get(a);if(f===void 0||f.count!==p){let T=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;m===!0&&(w=1),_===!0&&(w=2),x===!0&&(w=3);let v=a.attributes.position.count*w,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*R*4*p),I=new $o(A,v,R,p);I.type=Qn,I.needsUpdate=!0;let D=w*4;for(let M=0;M<p;M++){let C=y[M],N=g[M],F=b[M],H=v*R*4*M;for(let X=0;X<C.count;X++){let V=X*D;m===!0&&(s.fromBufferAttribute(C,X),A[H+V+0]=s.x,A[H+V+1]=s.y,A[H+V+2]=s.z,A[H+V+3]=0),_===!0&&(s.fromBufferAttribute(N,X),A[H+V+4]=s.x,A[H+V+5]=s.y,A[H+V+6]=s.z,A[H+V+7]=0),x===!0&&(s.fromBufferAttribute(F,X),A[H+V+8]=s.x,A[H+V+9]=s.y,A[H+V+10]=s.z,A[H+V+11]=F.itemSize===4?s.w:1)}}f={count:p,texture:I,size:new ie(v,R)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,p=e.get(l,d);if(s.get(p)!==c&&(e.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return p}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var na=class extends pn{constructor(e,t,n,s,r,o,a,l,c,d=Us){if(d!==Us&&d!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Us&&(n=Qi),n===void 0&&d===Vs&&(n=Hs),super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zd=new pn,Ku=new na(1,1),$d=new $o,Jd=new wc,Kd=new ta,Qu=[],ju=[],ed=new Float32Array(16),td=new Float32Array(9),nd=new Float32Array(4);function Qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ba(i,e){let t=ju[e];t===void 0&&(t=new Int32Array(e),ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),Xt(t,n)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),Xt(t,n)}}function yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),Xt(t,n)}}function _y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ku.compareFunction=Gd,r=Ku):r=Zd,t.setTexture2D(e||r,s)}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jd,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Kd,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$d,s)}function Py(i){switch(i){case 5126:return uy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return yy;case 5124:case 35670:return _y;case 35667:case 35671:return xy;case 35668:case 35672:return vy;case 35669:case 35673:return by;case 5125:return wy;case 36294:return My;case 36295:return Sy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Iy(i,e){i.uniform1fv(this.addr,e)}function Ly(i,e){let t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Dy(i,e){let t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Uy(i,e){let t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Ny(i,e){let t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function By(i,e){let t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fy(i,e){let t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Oy(i,e){i.uniform1iv(this.addr,e)}function ky(i,e){i.uniform2iv(this.addr,e)}function zy(i,e){i.uniform3iv(this.addr,e)}function Hy(i,e){i.uniform4iv(this.addr,e)}function Vy(i,e){i.uniform1uiv(this.addr,e)}function Gy(i,e){i.uniform2uiv(this.addr,e)}function Wy(i,e){i.uniform3uiv(this.addr,e)}function qy(i,e){i.uniform4uiv(this.addr,e)}function Xy(i,e,t){let n=this.cache,s=e.length,r=ba(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Zd,r[o])}function Yy(i,e,t){let n=this.cache,s=e.length,r=ba(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jd,r[o])}function Zy(i,e,t){let n=this.cache,s=e.length,r=ba(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Kd,r[o])}function $y(i,e,t){let n=this.cache,s=e.length,r=ba(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$d,r[o])}function Jy(i){switch(i){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Uy;case 35674:return Ny;case 35675:return By;case 35676:return Fy;case 5124:case 35670:return Oy;case 35667:case 35671:return ky;case 35668:case 35672:return zy;case 35669:case 35673:return Hy;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return $y}}var Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Py(t.type)}},Ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jy(t.type)}},Ac=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Al=/(\w+)(\])?(\[|\.)?/g;function id(i,e){i.seq.push(e),i.map[e.id]=e}function Ky(i,e,t){let n=i.name,s=n.length;for(Al.lastIndex=0;;){let r=Al.exec(n),o=Al.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){id(t,c===void 0?new Tc(a,i,e):new Ec(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new Ac(a),id(t,p)),t=p}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ky(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qy=37297,jy=0;function e_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rd=new tt;function t_(i){ct._getMatrix(rd,ct.workingColorSpace,i);let e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+e_(i.getShaderSource(e),o)}else return s}function n_(i,e){let t=t_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i_(i,e){let t;switch(e){case oh:t="Linear";break;case ah:t="Reinhard";break;case lh:t="Cineon";break;case Gr:t="ACESFilmic";break;case ch:t="AgX";break;case hh:t="Neutral";break;case xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uo=new U;function s_(){ct.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),e=Uo.y.toFixed(4),t=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function o_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function a_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Mr(i){return i!==""}function ad(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ld(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(l_,h_)}var c_=new Map;function h_(i,e){let t=st[e];if(t===void 0){let n=c_.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rc(t)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(u_,d_)}function d_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function f_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function p_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case zs:e="ENVMAP_TYPE_CUBE";break;case xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zs&&(e="ENVMAP_MODE_REFRACTION"),e}function g_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pd:e="ENVMAP_BLENDING_MULTIPLY";break;case yp:e="ENVMAP_BLENDING_MIX";break;case _p:e="ENVMAP_BLENDING_ADD";break}return e}function y_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function __(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=f_(t),c=p_(t),d=m_(t),p=g_(t),f=y_(t),m=r_(t),_=o_(r),x=s.createProgram(),y,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Mr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Mr).join(`
`),g.length>0&&(g+=`
`)):(y=[hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),g=[hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?st.tonemapping_pars_fragment:"",t.toneMapping!==ei?i_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,n_("linearToOutputTexel",t.outputColorSpace),s_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),o=Rc(o),o=ad(o,t),o=ld(o,t),a=Rc(a),a=ad(a,t),a=ld(a,t),o=cd(o),a=cd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=b+y+o,v=b+g+a,R=sd(s,s.VERTEX_SHADER,w),A=sd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(R).trim(),H=s.getShaderInfoLog(A).trim(),X=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,A);else{let te=od(s,R,"vertex"),G=od(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+te+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(V=!1);V&&(C.diagnostics={runnable:X,programLog:N,vertexShader:{log:F,prefix:y},fragmentShader:{log:H,prefix:g}})}s.deleteShader(R),s.deleteShader(A),D=new Bs(s,x),T=a_(s,x)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Qy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var x_=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pc(e),t.set(e,n)),n}},Pc=class{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}};function v_(i,e,t,n,s,r,o){let a=new Ko,l=new Cc,c=new Set,d=[],p=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function y(T,M,C,N,F){let H=N.fog,X=F.geometry,V=T.isMeshStandardMaterial?N.environment:null,te=(T.isMeshStandardMaterial?t:e).get(T.envMap||V),G=te&&te.mapping===xa?te.image.height:null,de=_[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=pe!==void 0?pe.length:0,Xe=0;X.morphAttributes.position!==void 0&&(Xe=1),X.morphAttributes.normal!==void 0&&(Xe=2),X.morphAttributes.color!==void 0&&(Xe=3);let Ke,$,ne,le;if(de){let bt=Jn[de];Ke=bt.vertexShader,$=bt.fragmentShader}else Ke=T.vertexShader,$=T.fragmentShader,l.update(T),ne=l.getVertexShaderID(T),le=l.getFragmentShaderID(T);let ae=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,Ue=F.isBatchedMesh===!0,nt=!!T.map,Q=!!T.matcap,ce=!!te,L=!!T.aoMap,Pe=!!T.lightMap,oe=!!T.bumpMap,Me=!!T.normalMap,me=!!T.displacementMap,qe=!!T.emissiveMap,ve=!!T.metalnessMap,P=!!T.roughnessMap,S=T.anisotropy>0,z=T.clearcoat>0,Y=T.dispersion>0,j=T.iridescence>0,K=T.sheen>0,Ie=T.transmission>0,ge=S&&!!T.anisotropyMap,Te=z&&!!T.clearcoatMap,at=z&&!!T.clearcoatNormalMap,he=z&&!!T.clearcoatRoughnessMap,Ae=j&&!!T.iridescenceMap,Ye=j&&!!T.iridescenceThicknessMap,Ze=K&&!!T.sheenColorMap,Re=K&&!!T.sheenRoughnessMap,dt=!!T.specularMap,it=!!T.specularColorMap,Tt=!!T.specularIntensityMap,B=Ie&&!!T.transmissionMap,xe=Ie&&!!T.thicknessMap,Z=!!T.gradientMap,ee=!!T.alphaMap,Se=T.alphaTest>0,be=!!T.alphaHash,je=!!T.extensions,Nt=ei;T.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let rn={shaderID:de,shaderType:T.type,shaderName:T.name,vertexShader:Ke,fragmentShader:$,defines:T.defines,customVertexShaderID:ne,customFragmentShaderID:le,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:Ue,batchingColor:Ue&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ks,alphaToCoverage:!!T.alphaToCoverage,map:nt,matcap:Q,envMap:ce,envMapMode:ce&&te.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:Pe,bumpMap:oe,normalMap:Me,displacementMap:f&&me,emissiveMap:qe,normalMapObjectSpace:Me&&T.normalMapType===Sp,normalMapTangentSpace:Me&&T.normalMapType===Vd,metalnessMap:ve,roughnessMap:P,anisotropy:S,anisotropyMap:ge,clearcoat:z,clearcoatMap:Te,clearcoatNormalMap:at,clearcoatRoughnessMap:he,dispersion:Y,iridescence:j,iridescenceMap:Ae,iridescenceThicknessMap:Ye,sheen:K,sheenColorMap:Ze,sheenRoughnessMap:Re,specularMap:dt,specularColorMap:it,specularIntensityMap:Tt,transmission:Ie,transmissionMap:B,thicknessMap:xe,gradientMap:Z,opaque:T.transparent===!1&&T.blending===Ds&&T.alphaToCoverage===!1,alphaMap:ee,alphaTest:Se,alphaHash:be,combine:T.combine,mapUv:nt&&x(T.map.channel),aoMapUv:L&&x(T.aoMap.channel),lightMapUv:Pe&&x(T.lightMap.channel),bumpMapUv:oe&&x(T.bumpMap.channel),normalMapUv:Me&&x(T.normalMap.channel),displacementMapUv:me&&x(T.displacementMap.channel),emissiveMapUv:qe&&x(T.emissiveMap.channel),metalnessMapUv:ve&&x(T.metalnessMap.channel),roughnessMapUv:P&&x(T.roughnessMap.channel),anisotropyMapUv:ge&&x(T.anisotropyMap.channel),clearcoatMapUv:Te&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Re&&x(T.sheenRoughnessMap.channel),specularMapUv:dt&&x(T.specularMap.channel),specularColorMapUv:it&&x(T.specularColorMap.channel),specularIntensityMapUv:Tt&&x(T.specularIntensityMap.channel),transmissionMapUv:B&&x(T.transmissionMap.channel),thicknessMapUv:xe&&x(T.thicknessMap.channel),alphaMapUv:ee&&x(T.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Me||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(nt||ee),fog:!!H,useFog:T.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Le,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:nt&&T.map.isVideoTexture===!0&&ct.getTransfer(T.map.colorSpace)===vt,decodeVideoTextureEmissive:qe&&T.emissiveMap.isVideoTexture===!0&&ct.getTransfer(T.emissiveMap.colorSpace)===vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Mn,flipSided:T.side===fn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:je&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&T.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function g(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)M.push(C),M.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(b(M,T),w(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function b(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function w(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){let M=_[T.type],C;if(M){let N=Jn[M];C=Ni.clone(N.uniforms)}else C=T.uniforms;return C}function R(T,M){let C;for(let N=0,F=d.length;N<F;N++){let H=d[N];if(H.cacheKey===M){C=H,++C.usedTimes;break}}return C===void 0&&(C=new __(i,M,T,r),d.push(C)),C}function A(T){if(--T.usedTimes===0){let M=d.indexOf(T);d[M]=d[d.length-1],d.pop(),T.destroy()}}function I(T){l.remove(T)}function D(){l.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:v,acquireProgram:R,releaseProgram:A,releaseShaderCache:I,programs:d,dispose:D}}function b_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p,f,m,_,x,y){let g=i[e];return g===void 0?(g={id:p.id,object:p,geometry:f,material:m,groupOrder:_,renderOrder:p.renderOrder,z:x,group:y},i[e]=g):(g.id=p.id,g.object=p,g.geometry=f,g.material=m,g.groupOrder=_,g.renderOrder=p.renderOrder,g.z=x,g.group=y),e++,g}function a(p,f,m,_,x,y){let g=o(p,f,m,_,x,y);m.transmission>0?n.push(g):m.transparent===!0?s.push(g):t.push(g)}function l(p,f,m,_,x,y){let g=o(p,f,m,_,x,y);m.transmission>0?n.unshift(g):m.transparent===!0?s.unshift(g):t.unshift(g)}function c(p,f){t.length>1&&t.sort(p||w_),n.length>1&&n.sort(f||ud),s.length>1&&s.sort(f||ud)}function d(){for(let p=e,f=i.length;p<f;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function M_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new dd,i.set(n,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ve};break;case"SpotLight":t={position:new U,direction:new U,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function T_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E_=0;function A_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R_(i){let e=new S_,t=T_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Qe,o=new Qe;function a(c){let d=0,p=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,_=0,x=0,y=0,g=0,b=0,w=0,v=0,R=0,A=0,I=0;c.sort(A_);for(let T=0,M=c.length;T<M;T++){let C=c[T],N=C.color,F=C.intensity,H=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=N.r*F,p+=N.g*F,f+=N.b*F;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],F);I++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,G=t.get(C);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=V,m++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(N).multiplyScalar(F),V.distance=H,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[x]=V;let te=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,te.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=te.matrix,C.castShadow){let G=t.get(C);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=X,v++}x++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(N).multiplyScalar(F),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=V,y++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let te=C.shadow,G=t.get(C);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,G.shadowCameraNear=te.camera.near,G.shadowCameraFar=te.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=C.shadow.matrix,w++}n.point[_]=V,_++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(F),V.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[g]=V,g++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==m||D.pointLength!==_||D.spotLength!==x||D.rectAreaLength!==y||D.hemiLength!==g||D.numDirectionalShadows!==b||D.numPointShadows!==w||D.numSpotShadows!==v||D.numSpotMaps!==R||D.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,D.directionalLength=m,D.pointLength=_,D.spotLength=x,D.rectAreaLength=y,D.hemiLength=g,D.numDirectionalShadows=b,D.numPointShadows=w,D.numSpotShadows=v,D.numSpotMaps=R,D.numLightProbes=I,n.version=E_++)}function l(c,d){let p=0,f=0,m=0,_=0,x=0,y=d.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){let w=c[g];if(w.isDirectionalLight){let v=n.directional[p];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),p++}else if(w.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),m++}else if(w.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(y),o.identity(),r.copy(w.matrixWorld),r.premultiply(y),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(y),f++}else if(w.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(y),x++}}}return{setup:a,setupView:l,state:n}}function fd(i){let e=new R_(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new fd(i),e.set(s,[a])):r>=o.length?(a=new fd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ic=class extends es{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lc=class extends es{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`;function L_(i,e,t){let n=new Lr,s=new ie,r=new ie,o=new gt,a=new Ic({depthPacking:Mp}),l=new Lc,c={},d=t.maxTextureSize,p={[Li]:fn,[fn]:Li,[Mn]:Mn},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:P_,fragmentShader:I_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new Bt;_.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(_,f),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cd;let g=this.type;this.render=function(A,I,D){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||A.length===0)return;let T=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(jn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=g!==ui&&this.type===ui,H=g===ui&&this.type!==ui;for(let X=0,V=A.length;X<V;X++){let te=A[X],G=te.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let de=G.getFrameExtents();if(s.multiply(de),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/de.x),s.x=r.x*de.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/de.y),s.y=r.y*de.y,G.mapSize.y=r.y)),G.map===null||F===!0||H===!0){let _e=this.type!==ui?{minFilter:Sn,magFilter:Sn}:{};G.map!==null&&G.map.dispose(),G.map=new Ot(s.x,s.y,_e),G.map.texture.name=te.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let pe=G.getViewportCount();for(let _e=0;_e<pe;_e++){let Xe=G.getViewport(_e);o.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),N.viewport(o),G.updateMatrices(te,_e),n=G.getFrustum(),v(I,D,G.camera,te,this.type)}G.isPointLightShadow!==!0&&this.type===ui&&b(G,D),G.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(T,M,C)};function b(A,I){let D=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ot(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,D,f,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,D,m,x,null)}function w(A,I,D,T){let M=null,C=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)M=C;else if(M=D.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let N=M.uuid,F=I.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let X=H[F];X===void 0&&(X=M.clone(),H[F]=X,I.addEventListener("dispose",R)),M=X}if(M.visible=I.visible,M.wireframe=I.wireframe,T===ui?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:p[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=D}return M}function v(A,I,D,T,M){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===ui)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let F=e.update(A),H=A.material;if(Array.isArray(H)){let X=F.groups;for(let V=0,te=X.length;V<te;V++){let G=X[V],de=H[G.materialIndex];if(de&&de.visible){let pe=w(A,de,T,M);A.onBeforeShadow(i,A,I,D,F,pe,G),i.renderBufferDirect(D,null,F,pe,A,G),A.onAfterShadow(i,A,I,D,F,pe,G)}}}else if(H.visible){let X=w(A,H,T,M);A.onBeforeShadow(i,A,I,D,F,X,null),i.renderBufferDirect(D,null,F,X,A,null),A.onAfterShadow(i,A,I,D,F,X,null)}}let N=A.children;for(let F=0,H=N.length;F<H;F++)v(N[F],I,D,T,M)}function R(A){A.target.removeEventListener("dispose",R);for(let D in c){let T=c[D],M=A.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var D_={[Fl]:Ol,[kl]:Vl,[zl]:Gl,[Os]:Hl,[Ol]:Fl,[Vl]:kl,[Gl]:zl,[Hl]:Os};function U_(i,e){function t(){let B=!1,xe=new gt,Z=null,ee=new gt(0,0,0,0);return{setMask:function(Se){Z!==Se&&!B&&(i.colorMask(Se,Se,Se,Se),Z=Se)},setLocked:function(Se){B=Se},setClear:function(Se,be,je,Nt,rn){rn===!0&&(Se*=Nt,be*=Nt,je*=Nt),xe.set(Se,be,je,Nt),ee.equals(xe)===!1&&(i.clearColor(Se,be,je,Nt),ee.copy(xe))},reset:function(){B=!1,Z=null,ee.set(-1,0,0,0)}}}function n(){let B=!1,xe=!1,Z=null,ee=null,Se=null;return{setReversed:function(be){if(xe!==be){let je=e.get("EXT_clip_control");xe?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let Nt=Se;Se=null,this.setClear(Nt)}xe=be},getReversed:function(){return xe},setTest:function(be){be?ae(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(be){Z!==be&&!B&&(i.depthMask(be),Z=be)},setFunc:function(be){if(xe&&(be=D_[be]),ee!==be){switch(be){case Fl:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case Hl:i.depthFunc(i.GEQUAL);break;case Vl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=be}},setLocked:function(be){B=be},setClear:function(be){Se!==be&&(xe&&(be=1-be),i.clearDepth(be),Se=be)},reset:function(){B=!1,Z=null,ee=null,Se=null,xe=!1}}}function s(){let B=!1,xe=null,Z=null,ee=null,Se=null,be=null,je=null,Nt=null,rn=null;return{setTest:function(bt){B||(bt?ae(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(bt){xe!==bt&&!B&&(i.stencilMask(bt),xe=bt)},setFunc:function(bt,kn,si){(Z!==bt||ee!==kn||Se!==si)&&(i.stencilFunc(bt,kn,si),Z=bt,ee=kn,Se=si)},setOp:function(bt,kn,si){(be!==bt||je!==kn||Nt!==si)&&(i.stencilOp(bt,kn,si),be=bt,je=kn,Nt=si)},setLocked:function(bt){B=bt},setClear:function(bt){rn!==bt&&(i.clearStencil(bt),rn=bt)},reset:function(){B=!1,xe=null,Z=null,ee=null,Se=null,be=null,je=null,Nt=null,rn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,d={},p={},f=new WeakMap,m=[],_=null,x=!1,y=null,g=null,b=null,w=null,v=null,R=null,A=null,I=new Ve(0,0,0),D=0,T=!1,M=null,C=null,N=null,F=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=te>=2);let de=null,pe={},_e=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),Ke=new gt().fromArray(_e),$=new gt().fromArray(Xe);function ne(B,xe,Z,ee){let Se=new Uint8Array(4),be=i.createTexture();i.bindTexture(B,be),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Z;je++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(xe+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return be}let le={};le[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Os),oe(!1),Me(pu),ae(i.CULL_FACE),L(jn);function ae(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function Le(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function He(B,xe){return p[B]!==xe?(i.bindFramebuffer(B,xe),p[B]=xe,B===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=xe),B===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ue(B,xe){let Z=m,ee=!1;if(B){Z=f.get(xe),Z===void 0&&(Z=[],f.set(xe,Z));let Se=B.textures;if(Z.length!==Se.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let be=0,je=Se.length;be<je;be++)Z[be]=i.COLOR_ATTACHMENT0+be;Z.length=Se.length,ee=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ee=!0);ee&&i.drawBuffers(Z)}function nt(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let Q={[Zi]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};Q[np]=i.MIN,Q[ip]=i.MAX;let ce={[sp]:i.ZERO,[rp]:i.ONE,[op]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[lp]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function L(B,xe,Z,ee,Se,be,je,Nt,rn,bt){if(B===jn){x===!0&&(Le(i.BLEND),x=!1);return}if(x===!1&&(ae(i.BLEND),x=!0),B!==jf){if(B!==y||bt!==T){if((g!==Zi||v!==Zi)&&(i.blendEquation(i.FUNC_ADD),g=Zi,v=Zi),bt)switch(B){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,w=null,R=null,A=null,I.set(0,0,0),D=0,y=B,T=bt}return}Se=Se||xe,be=be||Z,je=je||ee,(xe!==g||Se!==v)&&(i.blendEquationSeparate(Q[xe],Q[Se]),g=xe,v=Se),(Z!==b||ee!==w||be!==R||je!==A)&&(i.blendFuncSeparate(ce[Z],ce[ee],ce[be],ce[je]),b=Z,w=ee,R=be,A=je),(Nt.equals(I)===!1||rn!==D)&&(i.blendColor(Nt.r,Nt.g,Nt.b,rn),I.copy(Nt),D=rn),y=B,T=!1}function Pe(B,xe){B.side===Mn?Le(i.CULL_FACE):ae(i.CULL_FACE);let Z=B.side===fn;xe&&(Z=!Z),oe(Z),B.blending===Ds&&B.transparent===!1?L(jn):L(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ee=B.stencilWrite;a.setTest(ee),ee&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),qe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function Me(B){B!==Kf?(ae(i.CULL_FACE),B!==C&&(B===pu?i.cullFace(i.BACK):B===Qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),C=B}function me(B){B!==N&&(V&&i.lineWidth(B),N=B)}function qe(B,xe,Z){B?(ae(i.POLYGON_OFFSET_FILL),(F!==xe||H!==Z)&&(i.polygonOffset(xe,Z),F=xe,H=Z)):Le(i.POLYGON_OFFSET_FILL)}function ve(B){B?ae(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+X-1),de!==B&&(i.activeTexture(B),de=B)}function S(B,xe,Z){Z===void 0&&(de===null?Z=i.TEXTURE0+X-1:Z=de);let ee=pe[Z];ee===void 0&&(ee={type:void 0,texture:void 0},pe[Z]=ee),(ee.type!==B||ee.texture!==xe)&&(de!==Z&&(i.activeTexture(Z),de=Z),i.bindTexture(B,xe||le[B]),ee.type=B,ee.texture=xe)}function z(){let B=pe[de];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ze(B){Ke.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Ke.copy(B))}function Re(B){$.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function dt(B,xe){let Z=c.get(xe);Z===void 0&&(Z=new WeakMap,c.set(xe,Z));let ee=Z.get(B);ee===void 0&&(ee=i.getUniformBlockIndex(xe,B.name),Z.set(B,ee))}function it(B,xe){let ee=c.get(xe).get(B);l.get(xe)!==ee&&(i.uniformBlockBinding(xe,ee,B.__bindingPointIndex),l.set(xe,ee))}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},de=null,pe={},p={},f=new WeakMap,m=[],_=null,x=!1,y=null,g=null,b=null,w=null,v=null,R=null,A=null,I=new Ve(0,0,0),D=0,T=!1,M=null,C=null,N=null,F=null,H=null,Ke.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Le,bindFramebuffer:He,drawBuffers:Ue,useProgram:nt,setBlending:L,setMaterial:Pe,setFlipSided:oe,setCullFace:Me,setLineWidth:me,setPolygonOffset:qe,setScissorTest:ve,activeTexture:P,bindTexture:S,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:Ae,texImage3D:Ye,updateUBOMapping:dt,uniformBlockBinding:it,texStorage2D:at,texStorage3D:he,texSubImage2D:K,texSubImage3D:Ie,compressedTexSubImage2D:ge,compressedTexSubImage3D:Te,scissor:Ze,viewport:Re,reset:Tt}}function pd(i,e,t,n){let s=N_(n);switch(t){case Nd:return i*e;case Fd:return i*e;case Od:return i*e*2;case kd:return i*e/s.components*s.byteLength;case ph:return i*e/s.components*s.byteLength;case zd:return i*e*2/s.components*s.byteLength;case mh:return i*e*2/s.components*s.byteLength;case Bd:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case gh:return i*e*4/s.components*s.byteLength;case zo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Jl:return Math.max(i,16)*Math.max(e,8)/4;case Yl:case $l:return Math.max(i,8)*Math.max(e,8)/2;case Kl:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wo:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hd:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N_(i){switch(i){case mi:case Ld:return{byteLength:1,components:1};case Ir:case Dd:case un:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case Qi:case uh:case Qn:return{byteLength:4,components:1};case Ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function B_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,d=new WeakMap,p,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,S){return m?new OffscreenCanvas(P,S):Yo("canvas")}function x(P,S,z){let Y=1,j=ve(P);if((j.width>z||j.height>z)&&(Y=z/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(Y*j.width),Ie=Math.floor(Y*j.height);p===void 0&&(p=_(K,Ie));let ge=S?_(K,Ie):p;return ge.width=K,ge.height=Ie,ge.getContext("2d").drawImage(P,0,0,K,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+K+"x"+Ie+")."),ge}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function y(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,S,z,Y,j=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=S;if(S===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),S===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){let Ie=j?va:ct.getTransfer(Y);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Ie===vt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(P,S){let z;return P?S===null||S===Qi||S===Hs?z=i.DEPTH24_STENCIL8:S===Qn?z=i.DEPTH32F_STENCIL8:S===Ir&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qi||S===Hs?z=i.DEPTH_COMPONENT24:S===Qn?z=i.DEPTH_COMPONENT32F:S===Ir&&(z=i.DEPTH_COMPONENT16),z}function R(P,S){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==Kn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function A(P){let S=P.target;S.removeEventListener("dispose",A),D(S),S.isVideoTexture&&d.delete(S)}function I(P){let S=P.target;S.removeEventListener("dispose",I),M(S)}function D(P){let S=n.get(P);if(S.__webglInit===void 0)return;let z=P.source,Y=f.get(z);if(Y){let j=Y[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(P),Object.keys(Y).length===0&&f.delete(z)}n.remove(P)}function T(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let z=P.source,Y=f.get(z);delete Y[S.__cacheKey],o.memory.textures--}function M(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let j=0;j<S.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(S.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=P.textures;for(let Y=0,j=z.length;Y<j;Y++){let K=n.get(z[Y]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(P)}let C=0;function N(){C=0}function F(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function H(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function X(P,S){let z=n.get(P);if(P.isVideoTexture&&me(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){let Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,P,S);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function V(P,S){let z=n.get(P);if(P.version>0&&z.__version!==P.version){$(z,P,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function te(P,S){let z=n.get(P);if(P.version>0&&z.__version!==P.version){$(z,P,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function G(P,S){let z=n.get(P);if(P.version>0&&z.__version!==P.version){ne(z,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let de={[Pr]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[Xl]:i.MIRRORED_REPEAT},pe={[Sn]:i.NEAREST,[bp]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[el]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},_e={[Tp]:i.NEVER,[Ip]:i.ALWAYS,[Ep]:i.LESS,[Gd]:i.LEQUAL,[Ap]:i.EQUAL,[Pp]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function Xe(P,S){if(S.type===Qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Kn||S.magFilter===el||S.magFilter===po||S.magFilter===di||S.minFilter===Kn||S.minFilter===el||S.minFilter===po||S.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,de[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,de[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,de[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,pe[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,pe[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,_e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Sn||S.minFilter!==po&&S.minFilter!==di||S.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ke(P,S){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",A));let Y=S.source,j=f.get(Y);j===void 0&&(j={},f.set(Y,j));let K=H(S);if(K!==P.__cacheKey){j[K]===void 0&&(j[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[K].usedTimes++;let Ie=j[P.__cacheKey];Ie!==void 0&&(j[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&T(S)),P.__cacheKey=K,P.__webglTexture=j[K].texture}return z}function $(P,S,z){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);let j=Ke(P,S),K=S.source;t.bindTexture(Y,P.__webglTexture,i.TEXTURE0+z);let Ie=n.get(K);if(K.version!==Ie.__version||j===!0){t.activeTexture(i.TEXTURE0+z);let ge=ct.getPrimaries(ct.workingColorSpace),Te=S.colorSpace===Ii?null:ct.getPrimaries(S.colorSpace),at=S.colorSpace===Ii||ge===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let he=x(S.image,!1,s.maxTextureSize);he=qe(S,he);let Ae=r.convert(S.format,S.colorSpace),Ye=r.convert(S.type),Ze=w(S.internalFormat,Ae,Ye,S.colorSpace,S.isVideoTexture);Xe(Y,S);let Re,dt=S.mipmaps,it=S.isVideoTexture!==!0,Tt=Ie.__version===void 0||j===!0,B=K.dataReady,xe=R(S,he);if(S.isDepthTexture)Ze=v(S.format===Vs,S.type),Tt&&(it?t.texStorage2D(i.TEXTURE_2D,1,Ze,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ze,he.width,he.height,0,Ae,Ye,null));else if(S.isDataTexture)if(dt.length>0){it&&Tt&&t.texStorage2D(i.TEXTURE_2D,xe,Ze,dt[0].width,dt[0].height);for(let Z=0,ee=dt.length;Z<ee;Z++)Re=dt[Z],it?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Re.width,Re.height,Ae,Ye,Re.data):t.texImage2D(i.TEXTURE_2D,Z,Ze,Re.width,Re.height,0,Ae,Ye,Re.data);S.generateMipmaps=!1}else it?(Tt&&t.texStorage2D(i.TEXTURE_2D,xe,Ze,he.width,he.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,Ae,Ye,he.data)):t.texImage2D(i.TEXTURE_2D,0,Ze,he.width,he.height,0,Ae,Ye,he.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){it&&Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ze,dt[0].width,dt[0].height,he.depth);for(let Z=0,ee=dt.length;Z<ee;Z++)if(Re=dt[Z],S.format!==Pn)if(Ae!==null)if(it){if(B)if(S.layerUpdates.size>0){let Se=pd(Re.width,Re.height,S.format,S.type);for(let be of S.layerUpdates){let je=Re.data.subarray(be*Se/Re.data.BYTES_PER_ELEMENT,(be+1)*Se/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,be,Re.width,Re.height,1,Ae,je)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Re.width,Re.height,he.depth,Ae,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ze,Re.width,Re.height,he.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Re.width,Re.height,he.depth,Ae,Ye,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ze,Re.width,Re.height,he.depth,0,Ae,Ye,Re.data)}else{it&&Tt&&t.texStorage2D(i.TEXTURE_2D,xe,Ze,dt[0].width,dt[0].height);for(let Z=0,ee=dt.length;Z<ee;Z++)Re=dt[Z],S.format!==Pn?Ae!==null?it?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Ze,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Re.width,Re.height,Ae,Ye,Re.data):t.texImage2D(i.TEXTURE_2D,Z,Ze,Re.width,Re.height,0,Ae,Ye,Re.data)}else if(S.isDataArrayTexture)if(it){if(Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ze,he.width,he.height,he.depth),B)if(S.layerUpdates.size>0){let Z=pd(he.width,he.height,S.format,S.type);for(let ee of S.layerUpdates){let Se=he.data.subarray(ee*Z/he.data.BYTES_PER_ELEMENT,(ee+1)*Z/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,he.width,he.height,1,Ae,Ye,Se)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,Ye,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ze,he.width,he.height,he.depth,0,Ae,Ye,he.data);else if(S.isData3DTexture)it?(Tt&&t.texStorage3D(i.TEXTURE_3D,xe,Ze,he.width,he.height,he.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,Ye,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ze,he.width,he.height,he.depth,0,Ae,Ye,he.data);else if(S.isFramebufferTexture){if(Tt)if(it)t.texStorage2D(i.TEXTURE_2D,xe,Ze,he.width,he.height);else{let Z=he.width,ee=he.height;for(let Se=0;Se<xe;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ze,Z,ee,0,Ae,Ye,null),Z>>=1,ee>>=1}}else if(dt.length>0){if(it&&Tt){let Z=ve(dt[0]);t.texStorage2D(i.TEXTURE_2D,xe,Ze,Z.width,Z.height)}for(let Z=0,ee=dt.length;Z<ee;Z++)Re=dt[Z],it?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ae,Ye,Re):t.texImage2D(i.TEXTURE_2D,Z,Ze,Ae,Ye,Re);S.generateMipmaps=!1}else if(it){if(Tt){let Z=ve(he);t.texStorage2D(i.TEXTURE_2D,xe,Ze,Z.width,Z.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ye,he)}else t.texImage2D(i.TEXTURE_2D,0,Ze,Ae,Ye,he);y(S)&&g(Y),Ie.__version=K.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ne(P,S,z){if(S.image.length!==6)return;let Y=Ke(P,S),j=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);let K=n.get(j);if(j.version!==K.__version||Y===!0){t.activeTexture(i.TEXTURE0+z);let Ie=ct.getPrimaries(ct.workingColorSpace),ge=S.colorSpace===Ii?null:ct.getPrimaries(S.colorSpace),Te=S.colorSpace===Ii||Ie===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,he=S.image[0]&&S.image[0].isDataTexture,Ae=[];for(let ee=0;ee<6;ee++)!at&&!he?Ae[ee]=x(S.image[ee],!0,s.maxCubemapSize):Ae[ee]=he?S.image[ee].image:S.image[ee],Ae[ee]=qe(S,Ae[ee]);let Ye=Ae[0],Ze=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),dt=w(S.internalFormat,Ze,Re,S.colorSpace),it=S.isVideoTexture!==!0,Tt=K.__version===void 0||Y===!0,B=j.dataReady,xe=R(S,Ye);Xe(i.TEXTURE_CUBE_MAP,S);let Z;if(at){it&&Tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,dt,Ye.width,Ye.height);for(let ee=0;ee<6;ee++){Z=Ae[ee].mipmaps;for(let Se=0;Se<Z.length;Se++){let be=Z[Se];S.format!==Pn?Ze!==null?it?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,be.width,be.height,Ze,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,dt,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,be.width,be.height,Ze,Re,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,dt,be.width,be.height,0,Ze,Re,be.data)}}}else{if(Z=S.mipmaps,it&&Tt){Z.length>0&&xe++;let ee=ve(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,dt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(he){it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ae[ee].width,Ae[ee].height,Ze,Re,Ae[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,dt,Ae[ee].width,Ae[ee].height,0,Ze,Re,Ae[ee].data);for(let Se=0;Se<Z.length;Se++){let je=Z[Se].image[ee].image;it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,je.width,je.height,Ze,Re,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,dt,je.width,je.height,0,Ze,Re,je.data)}}else{it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ze,Re,Ae[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,dt,Ze,Re,Ae[ee]);for(let Se=0;Se<Z.length;Se++){let be=Z[Se];it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,Ze,Re,be.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,dt,Ze,Re,be.image[ee])}}}y(S)&&g(i.TEXTURE_CUBE_MAP),K.__version=j.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function le(P,S,z,Y,j,K){let Ie=r.convert(z.format,z.colorSpace),ge=r.convert(z.type),Te=w(z.internalFormat,Ie,ge,z.colorSpace),at=n.get(S),he=n.get(z);if(he.__renderTarget=S,!at.__hasExternalTextures){let Ae=Math.max(1,S.width>>K),Ye=Math.max(1,S.height>>K);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,K,Te,Ae,Ye,S.depth,0,Ie,ge,null):t.texImage2D(j,K,Te,Ae,Ye,0,Ie,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Me(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,he.__webglTexture,0,oe(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,he.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(P,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let Y=S.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,K=v(S.stencilBuffer,j),Ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=oe(S);Me(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,K,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,P)}else{let Y=S.textures;for(let j=0;j<Y.length;j++){let K=Y[j],Ie=r.convert(K.format,K.colorSpace),ge=r.convert(K.type),Te=w(K.internalFormat,Ie,ge,K.colorSpace),at=oe(S);z&&Me(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Te,S.width,S.height):Me(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Te,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Te,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let j=Y.__webglTexture,K=oe(S);if(S.depthTexture.format===Us)Me(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===Vs)Me(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function He(P){let S=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let Y=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=Y}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Le(S.__webglFramebuffer,P)}else if(z){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),ae(S.__webglDepthbuffer[Y],P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ae(S.__webglDepthbuffer,P,!1);else{let Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(P,S,z){let Y=n.get(P);S!==void 0&&le(Y.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&He(P)}function nt(P){let S=P.texture,z=n.get(P),Y=n.get(S);P.addEventListener("dispose",I);let j=P.textures,K=P.isWebGLCubeRenderTarget===!0,Ie=j.length>1;if(Ie||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ge]=[];for(let Te=0;Te<S.mipmaps.length;Te++)z.__webglFramebuffer[ge][Te]=i.createFramebuffer()}else z.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ge=0;ge<S.mipmaps.length;ge++)z.__webglFramebuffer[ge]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ge=0,Te=j.length;ge<Te;ge++){let at=n.get(j[ge]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Me(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ge=0;ge<j.length;ge++){let Te=j[ge];z.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ge]);let at=r.convert(Te.format,Te.colorSpace),he=r.convert(Te.type),Ae=w(Te.internalFormat,at,he,Te.colorSpace,P.isXRRenderTarget===!0),Ye=oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Ae,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,z.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,S);for(let ge=0;ge<6;ge++)if(S.mipmaps&&S.mipmaps.length>0)for(let Te=0;Te<S.mipmaps.length;Te++)le(z.__webglFramebuffer[ge][Te],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Te);else le(z.__webglFramebuffer[ge],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);y(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ge=0,Te=j.length;ge<Te;ge++){let at=j[ge],he=n.get(at);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),Xe(i.TEXTURE_2D,at),le(z.__webglFramebuffer,P,at,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),y(at)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Y.__webglTexture),Xe(ge,S),S.mipmaps&&S.mipmaps.length>0)for(let Te=0;Te<S.mipmaps.length;Te++)le(z.__webglFramebuffer[Te],P,S,i.COLOR_ATTACHMENT0,ge,Te);else le(z.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ge,0);y(S)&&g(ge),t.unbindTexture()}P.depthBuffer&&He(P)}function Q(P){let S=P.textures;for(let z=0,Y=S.length;z<Y;z++){let j=S[z];if(y(j)){let K=b(P),Ie=n.get(j).__webglTexture;t.bindTexture(K,Ie),g(K),t.unbindTexture()}}}let ce=[],L=[];function Pe(P){if(P.samples>0){if(Me(P)===!1){let S=P.textures,z=P.width,Y=P.height,j=i.COLOR_BUFFER_BIT,K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(P),ge=S.length>1;if(ge)for(let Te=0;Te<S.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<S.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let at=n.get(S[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,j,i.NEAREST),l===!0&&(ce.length=0,L.length=0,ce.push(i.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ce.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Te=0;Te<S.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let at=n.get(S[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,at,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function oe(P){return Math.min(s.maxSamples,P.samples)}function Me(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function me(P){let S=o.render.frame;d.get(P)!==S&&(d.set(P,S),P.update())}function qe(P,S){let z=P.colorSpace,Y=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Ks&&z!==Ii&&(ct.getTransfer(z)===vt?(Y!==Pn||j!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=te,this.setTextureCube=G,this.rebindTextures=Ue,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Me}function F_(i,e){function t(n,s=Ii){let r,o=ct.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return i.BYTE;if(n===Dd)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===uh)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===Nd)return i.ALPHA;if(n===Bd)return i.RGB;if(n===Pn)return i.RGBA;if(n===Fd)return i.LUMINANCE;if(n===Od)return i.LUMINANCE_ALPHA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Vs)return i.DEPTH_STENCIL;if(n===kd)return i.RED;if(n===ph)return i.RED_INTEGER;if(n===zd)return i.RG;if(n===mh)return i.RG_INTEGER;if(n===gh)return i.RGBA_INTEGER;if(n===zo||n===Ho||n===Vo||n===Go)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===$l||n===Jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===Ql||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===Ql)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hd||n===gc||n===yc||n===_c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Dc=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ft=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},O_={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),g=this._getHandJoint(c,x);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=d.position.distanceTo(p.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new pn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:k_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,p=null,f=null,m=null,_=null,x=new Uc,y=t.getContextAttributes(),g=null,b=null,w=[],v=[],R=new ie,A=null,I=new Gt;I.viewport=new gt;let D=new Gt;D.viewport=new gt;let T=[I,D],M=new Dc,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=w[$];return ne===void 0&&(ne=new Er,w[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=w[$];return ne===void 0&&(ne=new Er,w[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=w[$];return ne===void 0&&(ne=new Er,w[$]=ne),ne.getHandSpace()};function F($){let ne=v.indexOf($.inputSource);if(ne===-1)return;let le=w[ne];le!==void 0&&(le.update($.inputSource,$.frame,c||o),le.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let $=0;$<w.length;$++){let ne=v[$];ne!==null&&(v[$]=null,w[$].disconnect(ne))}C=null,N=null,x.reset(),e.setRenderTarget(g),m=null,f=null,p=null,s=null,b=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ot(m.framebufferWidth,m.framebufferHeight,{format:Pn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let ne=null,le=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Vs:Us,le=y.stencil?Hs:Qi);let Le={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};p=new XRWebGLBinding(s,t),f=p.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Ot(f.textureWidth,f.textureHeight,{format:Pn,type:mi,depthTexture:new na(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X($){for(let ne=0;ne<$.removed.length;ne++){let le=$.removed[ne],ae=v.indexOf(le);ae>=0&&(v[ae]=null,w[ae].disconnect(le))}for(let ne=0;ne<$.added.length;ne++){let le=$.added[ne],ae=v.indexOf(le);if(ae===-1){for(let He=0;He<w.length;He++)if(He>=v.length){v.push(le),ae=He;break}else if(v[He]===null){v[He]=le,ae=He;break}if(ae===-1)break}let Le=w[ae];Le&&Le.connect(le)}}let V=new U,te=new U;function G($,ne,le){V.setFromMatrixPosition(ne.matrixWorld),te.setFromMatrixPosition(le.matrixWorld);let ae=V.distanceTo(te),Le=ne.projectionMatrix.elements,He=le.projectionMatrix.elements,Ue=Le[14]/(Le[10]-1),nt=Le[14]/(Le[10]+1),Q=(Le[9]+1)/Le[5],ce=(Le[9]-1)/Le[5],L=(Le[8]-1)/Le[0],Pe=(He[8]+1)/He[0],oe=Ue*L,Me=Ue*Pe,me=ae/(-L+Pe),qe=me*-L;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qe),$.translateZ(me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Le[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let ve=Ue+me,P=nt+me,S=oe-qe,z=Me+(ae-qe),Y=Q*nt/P*ve,j=ce*nt/P*ve;$.projectionMatrix.makePerspective(S,z,Y,j,ve,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function de($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ne=$.near,le=$.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(le=x.depthFar)),M.near=D.near=I.near=ne,M.far=D.far=I.far=le,(C!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,N=M.far),I.layers.mask=$.layers.mask|2,D.layers.mask=$.layers.mask|4,M.layers.mask=I.layers.mask|D.layers.mask;let ae=$.parent,Le=M.cameras;de(M,ae);for(let He=0;He<Le.length;He++)de(Le[He],ae);Le.length===2?G(M,I,D):M.projectionMatrix.copy(I.projectionMatrix),pe($,M,ae)};function pe($,ne,le){le===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(le.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let _e=null;function Xe($,ne){if(d=ne.getViewerPose(c||o),_=ne,d!==null){let le=d.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let ae=!1;le.length!==M.cameras.length&&(M.cameras.length=0,ae=!0);for(let He=0;He<le.length;He++){let Ue=le[He],nt=null;if(m!==null)nt=m.getViewport(Ue);else{let ce=p.getViewSubImage(f,Ue);nt=ce.viewport,He===0&&(e.setRenderTargetTextures(b,ce.colorTexture,f.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(b))}let Q=T[He];Q===void 0&&(Q=new Gt,Q.layers.enable(He),Q.viewport=new gt,T[He]=Q),Q.matrix.fromArray(Ue.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ue.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(nt.x,nt.y,nt.width,nt.height),He===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ae===!0&&M.cameras.push(Q)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")){let He=p.getDepthInformation(le[0]);He&&He.isValid&&He.texture&&x.init(e,He,s.renderState)}}for(let le=0;le<w.length;le++){let ae=v[le],Le=w[le];ae!==null&&Le!==void 0&&Le.update(ae,ne,c||o)}_e&&_e($,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),_=null}let Ke=new Yd;Ke.setAnimationLoop(Xe),this.setAnimationLoop=function($){_e=$},this.dispose=function(){}}},Xi=new ti,H_=new Qe;function V_(i,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,Xd(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function s(y,g,b,w,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(y,g):g.isMeshToonMaterial?(r(y,g),p(y,g)):g.isMeshPhongMaterial?(r(y,g),d(y,g)):g.isMeshStandardMaterial?(r(y,g),f(y,g),g.isMeshPhysicalMaterial&&m(y,g,v)):g.isMeshMatcapMaterial?(r(y,g),_(y,g)):g.isMeshDepthMaterial?r(y,g):g.isMeshDistanceMaterial?(r(y,g),x(y,g)):g.isMeshNormalMaterial?r(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&a(y,g)):g.isPointsMaterial?l(y,g,b,w):g.isSpriteMaterial?c(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===fn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===fn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let b=e.get(g),w=b.envMap,v=b.envMapRotation;w&&(y.envMap.value=w,Xi.copy(v),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),y.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(Xi)),y.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function a(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function l(y,g,b,w){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*b,y.scale.value=w*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function d(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function p(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function f(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function m(y,g,b){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=b.texture,y.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function _(y,g){g.matcap&&(y.matcap.value=g.matcap)}function x(y,g){let b=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(b.matrixWorld),y.nearDistance.value=b.shadow.camera.near,y.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let v=w.program;n.uniformBlockBinding(b,v)}function c(b,w){let v=s[b.id];v===void 0&&(_(b),v=d(b),s[b.id]=v,b.addEventListener("dispose",y));let R=w.program;n.updateUBOMapping(b,R);let A=e.render.frame;r[b.id]!==A&&(f(b),r[b.id]=A)}function d(b){let w=p();b.__bindingPointIndex=w;let v=i.createBuffer(),R=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function p(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let w=s[b.id],v=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,I=v.length;A<I;A++){let D=Array.isArray(v[A])?v[A]:[v[A]];for(let T=0,M=D.length;T<M;T++){let C=D[T];if(m(C,A,T,R)===!0){let N=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],H=0;for(let X=0;X<F.length;X++){let V=F[X],te=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,N+H,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,H),H+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,w,v,R){let A=b.value,I=w+"_"+v;if(R[I]===void 0)return typeof A=="number"||typeof A=="boolean"?R[I]=A:R[I]=A.clone(),!0;{let D=R[I];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return R[I]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function _(b){let w=b.uniforms,v=0,R=16;for(let I=0,D=w.length;I<D;I++){let T=Array.isArray(w[I])?w[I]:[w[I]];for(let M=0,C=T.length;M<C;M++){let N=T[M],F=Array.isArray(N.value)?N.value:[N.value];for(let H=0,X=F.length;H<X;H++){let V=F[H],te=x(V),G=v%R,de=G%te.boundary,pe=G+de;v+=de,pe!==0&&R-pe<te.storage&&(v+=R-pe),N.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=te.storage}}}let A=v%R;return A>0&&(v+=R-A),b.__size=v,b.__cache={},this}function x(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function y(b){let w=b.target;w.removeEventListener("dispose",y);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var ia=class{constructor(e={}){let{canvas:t=Zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=new Uint32Array(4),x=new Int32Array(4),y=null,g=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=ei,this.toneMappingExposure=1;let v=this,R=!1,A=0,I=0,D=null,T=-1,M=null,C=new gt,N=new gt,F=null,H=new Ve(0),X=0,V=t.width,te=t.height,G=1,de=null,pe=null,_e=new gt(0,0,V,te),Xe=new gt(0,0,V,te),Ke=!1,$=new Lr,ne=!1,le=!1,ae=new Qe,Le=new Qe,He=new U,Ue=new gt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ce(){return D===null?G:1}let L=n;function Pe(E,O){return t.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",be,!1),L===null){let O="webgl2";if(L=Pe(O,E),L===null)throw Pe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let oe,Me,me,qe,ve,P,S,z,Y,j,K,Ie,ge,Te,at,he,Ae,Ye,Ze,Re,dt,it,Tt,B;function xe(){oe=new ry(L),oe.init(),it=new F_(L,oe),Me=new jg(L,oe,e,it),me=new U_(L,oe),Me.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),qe=new ly(L),ve=new b_,P=new B_(L,oe,me,ve,Me,it,qe),S=new ty(v),z=new sy(v),Y=new m0(L),Tt=new Kg(L,Y),j=new oy(L,Y,qe,Tt),K=new hy(L,j,Y,qe),Ze=new cy(L,Me,P),he=new ey(ve),Ie=new v_(v,S,z,oe,Me,Tt,he),ge=new V_(v,ve),Te=new M_,at=new C_(oe),Ye=new Jg(v,S,z,me,K,m,l),Ae=new L_(v,K,Me),B=new G_(L,qe,Me,me),Re=new Qg(L,oe,qe),dt=new ay(L,oe,qe),qe.programs=Ie.programs,v.capabilities=Me,v.extensions=oe,v.properties=ve,v.renderLists=Te,v.shadowMap=Ae,v.state=me,v.info=qe}xe();let Z=new Nc(v,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,te,!1))},this.getSize=function(E){return E.set(V,te)},this.setSize=function(E,O,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,te=O,t.width=Math.floor(E*G),t.height=Math.floor(O*G),W===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(V*G,te*G).floor()},this.setDrawingBufferSize=function(E,O,W){V=E,te=O,G=W,t.width=Math.floor(E*W),t.height=Math.floor(O*W),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(_e)},this.setViewport=function(E,O,W,q){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,O,W,q),me.viewport(C.copy(_e).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,O,W,q){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,O,W,q),me.scissor(N.copy(Xe).multiplyScalar(G).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(E){me.setScissorTest(Ke=E)},this.setOpaqueSort=function(E){de=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(E=!0,O=!0,W=!0){let q=0;if(E){let k=!1;if(D!==null){let fe=D.texture.format;k=fe===gh||fe===mh||fe===ph}if(k){let fe=D.texture.type,we=fe===mi||fe===Qi||fe===Ir||fe===Hs||fe===dh||fe===fh,Ne=Ye.getClearColor(),Be=Ye.getClearAlpha(),$e=Ne.r,et=Ne.g,Fe=Ne.b;we?(_[0]=$e,_[1]=et,_[2]=Fe,_[3]=Be,L.clearBufferuiv(L.COLOR,0,_)):(x[0]=$e,x[1]=et,x[2]=Fe,x[3]=Be,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}O&&(q|=L.DEPTH_BUFFER_BIT),W&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Te.dispose(),at.dispose(),ve.dispose(),S.dispose(),z.dispose(),K.dispose(),Tt.dispose(),B.dispose(),Ie.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ou),Z.removeEventListener("sessionend",au),zi.stop()};function ee(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=qe.autoReset,O=Ae.enabled,W=Ae.autoUpdate,q=Ae.needsUpdate,k=Ae.type;xe(),qe.autoReset=E,Ae.enabled=O,Ae.autoUpdate=W,Ae.needsUpdate=q,Ae.type=k}function be(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function je(E){let O=E.target;O.removeEventListener("dispose",je),Nt(O)}function Nt(E){rn(E),ve.remove(E)}function rn(E){let O=ve.get(E).programs;O!==void 0&&(O.forEach(function(W){Ie.releaseProgram(W)}),E.isShaderMaterial&&Ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,W,q,k,fe){O===null&&(O=nt);let we=k.isMesh&&k.matrixWorld.determinant()<0,Ne=Zf(E,O,W,q,k);me.setMaterial(q,we);let Be=W.index,$e=1;if(q.wireframe===!0){if(Be=j.getWireframeAttribute(W),Be===void 0)return;$e=2}let et=W.drawRange,Fe=W.attributes.position,mt=et.start*$e,Et=(et.start+et.count)*$e;fe!==null&&(mt=Math.max(mt,fe.start*$e),Et=Math.min(Et,(fe.start+fe.count)*$e)),Be!==null?(mt=Math.max(mt,0),Et=Math.min(Et,Be.count)):Fe!=null&&(mt=Math.max(mt,0),Et=Math.min(Et,Fe.count));let Pt=Et-mt;if(Pt<0||Pt===1/0)return;Tt.setup(k,q,Ne,W,Be);let dn,_t=Re;if(Be!==null&&(dn=Y.get(Be),_t=dt,_t.setIndex(dn)),k.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*ce()),_t.setMode(L.LINES)):_t.setMode(L.TRIANGLES);else if(k.isLine){let ke=q.linewidth;ke===void 0&&(ke=1),me.setLineWidth(ke*ce()),k.isLineSegments?_t.setMode(L.LINES):k.isLineLoop?_t.setMode(L.LINE_LOOP):_t.setMode(L.LINE_STRIP)}else k.isPoints?_t.setMode(L.POINTS):k.isSprite&&_t.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)_t.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))_t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ke=k._multiDrawStarts,ri=k._multiDrawCounts,xt=k._multiDrawCount,zn=Be?Y.get(Be).bytesPerElement:1,ms=ve.get(q).currentProgram.getUniforms();for(let vn=0;vn<xt;vn++)ms.setValue(L,"_gl_DrawID",vn),_t.render(ke[vn]/zn,ri[vn])}else if(k.isInstancedMesh)_t.renderInstances(mt,Pt,k.count);else if(W.isInstancedBufferGeometry){let ke=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ri=Math.min(W.instanceCount,ke);_t.renderInstances(mt,Pt,ri)}else _t.render(mt,Pt)};function bt(E,O,W){E.transparent===!0&&E.side===Mn&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,fo(E,O,W),E.side=Li,E.needsUpdate=!0,fo(E,O,W),E.side=Mn):fo(E,O,W)}this.compile=function(E,O,W=null){W===null&&(W=E),g=at.get(W),g.init(O),w.push(g),W.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),E!==W&&E.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights();let q=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let fe=k.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let Ne=fe[we];bt(Ne,W,k),q.add(Ne)}else bt(fe,W,k),q.add(fe)}),w.pop(),g=null,q},this.compileAsync=function(E,O,W=null){let q=this.compile(E,O,W);return new Promise(k=>{function fe(){if(q.forEach(function(we){ve.get(we).currentProgram.isReady()&&q.delete(we)}),q.size===0){k(E);return}setTimeout(fe,10)}oe.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let kn=null;function si(E){kn&&kn(E)}function ou(){zi.stop()}function au(){zi.start()}let zi=new Yd;zi.setAnimationLoop(si),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(E){kn=E,Z.setAnimationLoop(E),E===null?zi.stop():zi.start()},Z.addEventListener("sessionstart",ou),Z.addEventListener("sessionend",au),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,D),g=at.get(E,w.length),g.init(O),w.push(g),Le.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(Le),le=this.localClippingEnabled,ne=he.init(this.clippingPlanes,le),y=Te.get(E,b.length),y.init(),b.push(y),Z.enabled===!0&&Z.isPresenting===!0){let fe=v.xr.getDepthSensingMesh();fe!==null&&ja(fe,O,-1/0,v.sortObjects)}ja(E,O,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(de,pe),Q=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Q&&Ye.addToRenderList(y,E),this.info.render.frame++,ne===!0&&he.beginShadows();let W=g.state.shadowsArray;Ae.render(W,E,O),ne===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=y.opaque,k=y.transmissive;if(g.setupLights(),O.isArrayCamera){let fe=O.cameras;if(k.length>0)for(let we=0,Ne=fe.length;we<Ne;we++){let Be=fe[we];cu(q,k,E,Be)}Q&&Ye.render(E);for(let we=0,Ne=fe.length;we<Ne;we++){let Be=fe[we];lu(y,E,Be,Be.viewport)}}else k.length>0&&cu(q,k,E,O),Q&&Ye.render(E),lu(y,E,O);D!==null&&(P.updateMultisampleRenderTarget(D),P.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,O),Tt.resetDefaultState(),T=-1,M=null,w.pop(),w.length>0?(g=w[w.length-1],ne===!0&&he.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,b.pop(),b.length>0?y=b[b.length-1]:y=null};function ja(E,O,W,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){q&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Le);let we=K.update(E),Ne=E.material;Ne.visible&&y.push(E,we,Ne,W,Ue.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){let we=K.update(E),Ne=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ue.copy(we.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(Le)),Array.isArray(Ne)){let Be=we.groups;for(let $e=0,et=Be.length;$e<et;$e++){let Fe=Be[$e],mt=Ne[Fe.materialIndex];mt&&mt.visible&&y.push(E,we,mt,W,Ue.z,Fe)}}else Ne.visible&&y.push(E,we,Ne,W,Ue.z,null)}}let fe=E.children;for(let we=0,Ne=fe.length;we<Ne;we++)ja(fe[we],O,W,q)}function lu(E,O,W,q){let k=E.opaque,fe=E.transmissive,we=E.transparent;g.setupLightsView(W),ne===!0&&he.setGlobalState(v.clippingPlanes,W),q&&me.viewport(C.copy(q)),k.length>0&&uo(k,O,W),fe.length>0&&uo(fe,O,W),we.length>0&&uo(we,O,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function cu(E,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[q.id]===void 0&&(g.state.transmissionRenderTarget[q.id]=new Ot(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?un:mi,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let fe=g.state.transmissionRenderTarget[q.id],we=q.viewport||C;fe.setSize(we.z,we.w);let Ne=v.getRenderTarget();v.setRenderTarget(fe),v.getClearColor(H),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Q&&Ye.render(W);let Be=v.toneMapping;v.toneMapping=ei;let $e=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),g.setupLightsView(q),ne===!0&&he.setGlobalState(v.clippingPlanes,q),uo(E,W,q),P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe),oe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Fe=0,mt=O.length;Fe<mt;Fe++){let Et=O[Fe],Pt=Et.object,dn=Et.geometry,_t=Et.material,ke=Et.group;if(_t.side===Mn&&Pt.layers.test(q.layers)){let ri=_t.side;_t.side=fn,_t.needsUpdate=!0,hu(Pt,W,q,dn,_t,ke),_t.side=ri,_t.needsUpdate=!0,et=!0}}et===!0&&(P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe))}v.setRenderTarget(Ne),v.setClearColor(H,X),$e!==void 0&&(q.viewport=$e),v.toneMapping=Be}function uo(E,O,W){let q=O.isScene===!0?O.overrideMaterial:null;for(let k=0,fe=E.length;k<fe;k++){let we=E[k],Ne=we.object,Be=we.geometry,$e=q===null?we.material:q,et=we.group;Ne.layers.test(W.layers)&&hu(Ne,O,W,Be,$e,et)}}function hu(E,O,W,q,k,fe){E.onBeforeRender(v,O,W,q,k,fe),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(v,O,W,q,E,fe),k.transparent===!0&&k.side===Mn&&k.forceSinglePass===!1?(k.side=fn,k.needsUpdate=!0,v.renderBufferDirect(W,O,q,k,E,fe),k.side=Li,k.needsUpdate=!0,v.renderBufferDirect(W,O,q,k,E,fe),k.side=Mn):v.renderBufferDirect(W,O,q,k,E,fe),E.onAfterRender(v,O,W,q,k,fe)}function fo(E,O,W){O.isScene!==!0&&(O=nt);let q=ve.get(E),k=g.state.lights,fe=g.state.shadowsArray,we=k.state.version,Ne=Ie.getParameters(E,k.state,fe,O,W),Be=Ie.getProgramCacheKey(Ne),$e=q.programs;q.environment=E.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(E.isMeshStandardMaterial?z:S).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",je),$e=new Map,q.programs=$e);let et=$e.get(Be);if(et!==void 0){if(q.currentProgram===et&&q.lightsStateVersion===we)return du(E,Ne),et}else Ne.uniforms=Ie.getUniforms(E),E.onBeforeCompile(Ne,v),et=Ie.acquireProgram(Ne,Be),$e.set(Be,et),q.uniforms=Ne.uniforms;let Fe=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=he.uniform),du(E,Ne),q.needsLights=Jf(E),q.lightsStateVersion=we,q.needsLights&&(Fe.ambientLightColor.value=k.state.ambient,Fe.lightProbe.value=k.state.probe,Fe.directionalLights.value=k.state.directional,Fe.directionalLightShadows.value=k.state.directionalShadow,Fe.spotLights.value=k.state.spot,Fe.spotLightShadows.value=k.state.spotShadow,Fe.rectAreaLights.value=k.state.rectArea,Fe.ltc_1.value=k.state.rectAreaLTC1,Fe.ltc_2.value=k.state.rectAreaLTC2,Fe.pointLights.value=k.state.point,Fe.pointLightShadows.value=k.state.pointShadow,Fe.hemisphereLights.value=k.state.hemi,Fe.directionalShadowMap.value=k.state.directionalShadowMap,Fe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Fe.spotShadowMap.value=k.state.spotShadowMap,Fe.spotLightMatrix.value=k.state.spotLightMatrix,Fe.spotLightMap.value=k.state.spotLightMap,Fe.pointShadowMap.value=k.state.pointShadowMap,Fe.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=et,q.uniformsList=null,et}function uu(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Bs.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function du(E,O){let W=ve.get(E);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Zf(E,O,W,q,k){O.isScene!==!0&&(O=nt),P.resetTextureUnits();let fe=O.fog,we=q.isMeshStandardMaterial?O.environment:null,Ne=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ks,Be=(q.isMeshStandardMaterial?z:S).get(q.envMap||we),$e=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,et=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Fe=!!W.morphAttributes.position,mt=!!W.morphAttributes.normal,Et=!!W.morphAttributes.color,Pt=ei;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Pt=v.toneMapping);let dn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=dn!==void 0?dn.length:0,ke=ve.get(q),ri=g.state.lights;if(ne===!0&&(le===!0||E!==M)){let Rn=E===M&&q.id===T;he.setState(q,E,Rn)}let xt=!1;q.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==ri.state.version||ke.outputColorSpace!==Ne||k.isBatchedMesh&&ke.batching===!1||!k.isBatchedMesh&&ke.batching===!0||k.isBatchedMesh&&ke.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ke.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ke.instancing===!1||!k.isInstancedMesh&&ke.instancing===!0||k.isSkinnedMesh&&ke.skinning===!1||!k.isSkinnedMesh&&ke.skinning===!0||k.isInstancedMesh&&ke.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ke.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ke.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ke.instancingMorph===!1&&k.morphTexture!==null||ke.envMap!==Be||q.fog===!0&&ke.fog!==fe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==he.numPlanes||ke.numIntersection!==he.numIntersection)||ke.vertexAlphas!==$e||ke.vertexTangents!==et||ke.morphTargets!==Fe||ke.morphNormals!==mt||ke.morphColors!==Et||ke.toneMapping!==Pt||ke.morphTargetsCount!==_t)&&(xt=!0):(xt=!0,ke.__version=q.version);let zn=ke.currentProgram;xt===!0&&(zn=fo(q,O,k));let ms=!1,vn=!1,mr=!1,It=zn.getUniforms(),$n=ke.uniforms;if(me.useProgram(zn.program)&&(ms=!0,vn=!0,mr=!0),q.id!==T&&(T=q.id,vn=!0),ms||M!==E){me.buffers.depth.getReversed()?(ae.copy(E.projectionMatrix),Jp(ae),Kp(ae),It.setValue(L,"projectionMatrix",ae)):It.setValue(L,"projectionMatrix",E.projectionMatrix),It.setValue(L,"viewMatrix",E.matrixWorldInverse);let Mi=It.map.cameraPosition;Mi!==void 0&&Mi.setValue(L,He.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&It.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&It.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,vn=!0,mr=!0)}if(k.isSkinnedMesh){It.setOptional(L,k,"bindMatrix"),It.setOptional(L,k,"bindMatrixInverse");let Rn=k.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),It.setValue(L,"boneTexture",Rn.boneTexture,P))}k.isBatchedMesh&&(It.setOptional(L,k,"batchingTexture"),It.setValue(L,"batchingTexture",k._matricesTexture,P),It.setOptional(L,k,"batchingIdTexture"),It.setValue(L,"batchingIdTexture",k._indirectTexture,P),It.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&It.setValue(L,"batchingColorTexture",k._colorsTexture,P));let gr=W.morphAttributes;if((gr.position!==void 0||gr.normal!==void 0||gr.color!==void 0)&&Ze.update(k,W,zn),(vn||ke.receiveShadow!==k.receiveShadow)&&(ke.receiveShadow=k.receiveShadow,It.setValue(L,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&($n.envMap.value=Be,$n.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&($n.envMapIntensity.value=O.environmentIntensity),vn&&(It.setValue(L,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&$f($n,mr),fe&&q.fog===!0&&ge.refreshFogUniforms($n,fe),ge.refreshMaterialUniforms($n,q,G,te,g.state.transmissionRenderTarget[E.id]),Bs.upload(L,uu(ke),$n,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Bs.upload(L,uu(ke),$n,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&It.setValue(L,"center",k.center),It.setValue(L,"modelViewMatrix",k.modelViewMatrix),It.setValue(L,"normalMatrix",k.normalMatrix),It.setValue(L,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Rn=q.uniformsGroups;for(let Mi=0,Si=Rn.length;Mi<Si;Mi++){let fu=Rn[Mi];B.update(fu,zn),B.bind(fu,zn)}}return zn}function $f(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Jf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,O,W){ve.get(E.texture).__webglTexture=O,ve.get(E.depthTexture).__webglTexture=W;let q=ve.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){let W=ve.get(E);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,W=0){D=E,A=O,I=W;let q=!0,k=null,fe=!1,we=!1;if(E){let Be=ve.get(E);if(Be.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Be.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Be.__hasExternalTextures)P.rebindTextures(E,ve.get(E.texture).__webglTexture,ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Fe=E.depthTexture;if(Be.__boundDepthTexture!==Fe){if(Fe!==null&&ve.has(Fe)&&(E.width!==Fe.image.width||E.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let $e=E.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(we=!0);let et=ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[O])?k=et[O][W]:k=et[O],fe=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?k=ve.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?k=et[W]:k=et,C.copy(E.viewport),N.copy(E.scissor),F=E.scissorTest}else C.copy(_e).multiplyScalar(G).floor(),N.copy(Xe).multiplyScalar(G).floor(),F=Ke;if(me.bindFramebuffer(L.FRAMEBUFFER,k)&&q&&me.drawBuffers(E,k),me.viewport(C),me.scissor(N),me.setScissorTest(F),fe){let Be=ve.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Be.__webglTexture,W)}else if(we){let Be=ve.get(E.texture),$e=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,W||0,$e)}T=-1},this.readRenderTargetPixels=function(E,O,W,q,k,fe,we){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ne=Ne[we]),Ne){me.bindFramebuffer(L.FRAMEBUFFER,Ne);try{let Be=E.texture,$e=Be.format,et=Be.type;if(!Me.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&W>=0&&W<=E.height-k&&L.readPixels(O,W,q,k,it.convert($e),it.convert(et),fe)}finally{let Be=D!==null?ve.get(D).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,O,W,q,k,fe,we){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ne=Ne[we]),Ne){let Be=E.texture,$e=Be.format,et=Be.type;if(!Me.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-q&&W>=0&&W<=E.height-k){me.bindFramebuffer(L.FRAMEBUFFER,Ne);let Fe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.bufferData(L.PIXEL_PACK_BUFFER,fe.byteLength,L.STREAM_READ),L.readPixels(O,W,q,k,it.convert($e),it.convert(et),0);let mt=D!==null?ve.get(D).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,mt);let Et=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $p(L,Et,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,fe),L.deleteBuffer(Fe),L.deleteSync(Et),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,W=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-W),k=Math.floor(E.image.width*q),fe=Math.floor(E.image.height*q),we=O!==null?O.x:0,Ne=O!==null?O.y:0;P.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,we,Ne,k,fe),me.unbindTexture()},this.copyTextureToTexture=function(E,O,W=null,q=null,k=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],O=arguments[2],k=arguments[3]||0,W=null);let fe,we,Ne,Be,$e,et,Fe,mt,Et,Pt=E.isCompressedTexture?E.mipmaps[k]:E.image;W!==null?(fe=W.max.x-W.min.x,we=W.max.y-W.min.y,Ne=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,$e=W.min.y,et=W.isBox3?W.min.z:0):(fe=Pt.width,we=Pt.height,Ne=Pt.depth||1,Be=0,$e=0,et=0),q!==null?(Fe=q.x,mt=q.y,Et=q.z):(Fe=0,mt=0,Et=0);let dn=it.convert(O.format),_t=it.convert(O.type),ke;O.isData3DTexture?(P.setTexture3D(O,0),ke=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),ke=L.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),ke=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let ri=L.getParameter(L.UNPACK_ROW_LENGTH),xt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),zn=L.getParameter(L.UNPACK_SKIP_PIXELS),ms=L.getParameter(L.UNPACK_SKIP_ROWS),vn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Be),L.pixelStorei(L.UNPACK_SKIP_ROWS,$e),L.pixelStorei(L.UNPACK_SKIP_IMAGES,et);let mr=E.isDataArrayTexture||E.isData3DTexture,It=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let $n=ve.get(E),gr=ve.get(O),Rn=ve.get($n.__renderTarget),Mi=ve.get(gr.__renderTarget);me.bindFramebuffer(L.READ_FRAMEBUFFER,Rn.__webglFramebuffer),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let Si=0;Si<Ne;Si++)mr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(E).__webglTexture,k,et+Si),E.isDepthTexture?(It&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(O).__webglTexture,k,Et+Si),L.blitFramebuffer(Be,$e,fe,we,Fe,mt,fe,we,L.DEPTH_BUFFER_BIT,L.NEAREST)):It?L.copyTexSubImage3D(ke,k,Fe,mt,Et+Si,Be,$e,fe,we):L.copyTexSubImage2D(ke,k,Fe,mt,Et+Si,Be,$e,fe,we);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else It?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(ke,k,Fe,mt,Et,fe,we,Ne,dn,_t,Pt.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(ke,k,Fe,mt,Et,fe,we,Ne,dn,Pt.data):L.texSubImage3D(ke,k,Fe,mt,Et,fe,we,Ne,dn,_t,Pt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,k,Fe,mt,fe,we,dn,_t,Pt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,k,Fe,mt,Pt.width,Pt.height,dn,Pt.data):L.texSubImage2D(L.TEXTURE_2D,k,Fe,mt,fe,we,dn,_t,Pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ri),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ms),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vn),k===0&&O.generateMipmaps&&L.generateMipmap(ke),me.unbindTexture()},this.copyTextureToTexture3D=function(E,O,W=null,q=null,k=0){return E.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,E=arguments[2],O=arguments[3],k=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,W,q,k)},this.initRenderTarget=function(E){ve.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){A=0,I=0,D=null,me.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var sa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var md=new U,gd=new gt,yd=new gt,W_=new U,_d=new Qe,No=new U,Rl=new ji,xd=new Qe,Cl=new Jo,Dr=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ji),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rl.copy(this.boundingSphere),Rl.applyMatrix4(s),e.ray.intersectsSphere(Rl)!==!1&&(xd.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(xd),!(this.boundingBox!==null&&Cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;gd.fromBufferAttribute(s.attributes.skinIndex,e),yd.fromBufferAttribute(s.attributes.skinWeight,e),md.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=yd.getComponent(r);if(o!==0){let a=gd.getComponent(r);_d.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(W_.copy(md).applyMatrix4(_d),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bc=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Sn,d=Sn,p,f){super(null,o,a,l,c,d,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new Qe,q_=new Qe,Ur=class i{constructor(e=[],t=[]){this.uuid=Ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:q_;vd.multiplyMatrices(a,t[r]),vd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Bc(t,e,e,Pn,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zs),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}};var ra=class extends pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],f=n[s+1]-d,m=(o-d)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ie:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],o=[],a=new U,l=new Qe;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Vt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Vt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nr=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*d-m*p+this.aX,c=f*p+m*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fc=class extends Nr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,p){let f=(o-r)/c-(a-r)/(c+d)+(a-o)/d,m=(a-o)/d-(l-o)/(d+p)+(l-a)/p;f*=d,m*=d,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Bo=new U,Pl=new xh,Il=new xh,Ll=new xh,Oc=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),c=Bo);let p=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(d),m);x<1e-4&&(x=1),_<1e-4&&(_=x),y<1e-4&&(y=x),Pl.initNonuniformCatmullRom(c.x,p.x,f.x,d.x,_,x,y),Il.initNonuniformCatmullRom(c.y,p.y,f.y,d.y,_,x,y),Ll.initNonuniformCatmullRom(c.z,p.z,f.z,d.z,_,x,y)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(c.x,p.x,f.x,d.x,this.tension),Il.initCatmullRom(c.y,p.y,f.y,d.y,this.tension),Ll.initCatmullRom(c.z,p.z,f.z,d.z,this.tension));return n.set(Pl.calc(l),Il.calc(l),Ll.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function X_(i,e){let t=1-i;return t*t*e}function Y_(i,e){return 2*(1-i)*i*e}function Z_(i,e){return i*i*e}function Ar(i,e,t,n){return X_(i,e)+Y_(i,t)+Z_(i,n)}function $_(i,e){let t=1-i;return t*t*t*e}function J_(i,e){let t=1-i;return 3*t*t*i*e}function K_(i,e){return 3*(1-i)*i*i*e}function Q_(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return $_(i,e)+J_(i,t)+K_(i,n)+Q_(i,s)}var oa=class extends Ln{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends Ln{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends Ln{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zc=class extends Ln{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Ln{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends Ln{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y),Ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(bd(a,l.x,c.x,d.x,p.x),bd(a,l.y,c.y,d.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},Vc=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Oc,CubicBezierCurve:oa,CubicBezierCurve3:kc,EllipseCurve:Nr,LineCurve:aa,LineCurve3:zc,QuadraticBezierCurve:la,QuadraticBezierCurve3:Hc,SplineCurve:ca}),Gc=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Vc[s.type]().fromJSON(s))}return this}},Br=class extends Gc{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new aa(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new oa(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Nr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ns=class i extends Bt{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Vt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],d=1/t,p=new U,f=new ie,m=new U,_=new U,x=new U,y=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:y=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,m.x=g*1,m.y=-y,m.z=g*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:y=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,m.x=g*1,m.y=-y,m.z=g*0,_.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(_)}for(let b=0;b<=t;b++){let w=n+b*d*s,v=Math.sin(w),R=Math.cos(w);for(let A=0;A<=e.length-1;A++){p.x=e[A].x*v,p.y=e[A].y,p.z=e[A].x*R,o.push(p.x,p.y,p.z),f.x=b/t,f.y=A/(e.length-1),a.push(f.x,f.y);let I=l[3*A+0]*v,D=l[3*A+1],T=l[3*A+0]*R;c.push(I,D,T)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let v=w+b*e.length,R=v,A=v+e.length,I=v+e.length+1,D=v+1;r.push(R,A,D),r.push(I,D,A)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Rt=class i extends ns{constructor(e=1,t=1,n=4,s=8){let r=new Br;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ha=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,d=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){let m=n+p/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[f]/e+1)/2,d.y=(o[f+1]/e+1)/2,l.push(d.x,d.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},De=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],f=[],m=[],_=0,x=[],y=n/2,g=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(m,2));function b(){let v=new U,R=new U,A=0,I=(t-e)/n;for(let D=0;D<=r;D++){let T=[],M=D/r,C=M*(t-e)+e;for(let N=0;N<=s;N++){let F=N/s,H=F*l+a,X=Math.sin(H),V=Math.cos(H);R.x=C*X,R.y=-M*n+y,R.z=C*V,p.push(R.x,R.y,R.z),v.set(X,I,V).normalize(),f.push(v.x,v.y,v.z),m.push(F,1-M),T.push(_++)}x.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let M=x[T][D],C=x[T+1][D],N=x[T+1][D+1],F=x[T][D+1];(e>0||T!==0)&&(d.push(M,C,F),A+=3),(t>0||T!==r-1)&&(d.push(C,N,F),A+=3)}c.addGroup(g,A,0),g+=A}function w(v){let R=_,A=new ie,I=new U,D=0,T=v===!0?e:t,M=v===!0?1:-1;for(let N=1;N<=s;N++)p.push(0,y*M,0),f.push(0,M,0),m.push(.5,.5),_++;let C=_;for(let N=0;N<=s;N++){let H=N/s*l+a,X=Math.cos(H),V=Math.sin(H);I.x=T*V,I.y=y*M,I.z=T*X,p.push(I.x,I.y,I.z),f.push(0,M,0),A.x=X*.5+.5,A.y=V*.5*M+.5,m.push(A.x,A.y),_++}for(let N=0;N<s;N++){let F=R+N,H=C+N;v===!0?d.push(H,H+1,F):d.push(H+1,H,F),D+=3}c.addGroup(g,D,v===!0?1:2),g+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fr=class extends Br{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Br().fromJSON(s))}return this}},j_={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,d,p,f,m;if(n&&(r=sx(i,e,r,t)),i.length>80*t){a=c=i[0],l=d=i[1];for(let _=t;_<s;_+=t)p=i[_],f=i[_+1],p<a&&(a=p),f<l&&(l=f),p>c&&(c=p),f>d&&(d=f);m=Math.max(c-a,d-l),m=m!==0?32767/m:0}return Or(r,o,t,a,l,m,0),o}};function Qd(i,e,t,n,s){let r,o;if(s===mx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=wd(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=wd(r,i[r],i[r+1],o);return o&&wa(o,o.next)&&(zr(o),o=o.next),o}function is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wa(t,t.next)||Ut(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,s,r,o){if(!i)return;!o&&r&&cx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?tx(i,n,s,r):ex(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),zr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=nx(is(i),e,t),Or(i,e,t,n,s,r,2)):o===2&&ix(i,e,t,n,s,r):Or(is(i),e,t,n,s,r,1);break}}}function ex(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=s<r?s<o?s:o:r<o?r:o,p=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,_=n.next;for(;_!==e;){if(_.x>=d&&_.x<=f&&_.y>=p&&_.y<=m&&Ls(s,a,r,l,o,c,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function tx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ut(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,d=s.y,p=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,_=d<p?d<f?d:f:p<f?p:f,x=a>l?a>c?a:c:l>c?l:c,y=d>p?d>f?d:f:p>f?p:f,g=Wc(m,_,e,t,n),b=Wc(x,y,e,t,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=g&&v&&v.z<=b;){if(w.x>=m&&w.x<=x&&w.y>=_&&w.y<=y&&w!==s&&w!==o&&Ls(a,d,l,p,c,f,w.x,w.y)&&Ut(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=m&&v.x<=x&&v.y>=_&&v.y<=y&&v!==s&&v!==o&&Ls(a,d,l,p,c,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=g;){if(w.x>=m&&w.x<=x&&w.y>=_&&w.y<=y&&w!==s&&w!==o&&Ls(a,d,l,p,c,f,w.x,w.y)&&Ut(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=b;){if(v.x>=m&&v.x<=x&&v.y>=_&&v.y<=y&&v!==s&&v!==o&&Ls(a,d,l,p,c,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function nx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!wa(s,r)&&jd(s,n,n.next,r)&&kr(s,r)&&kr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),zr(n),zr(n.next),n=i=r),n=n.next}while(n!==i);return is(n)}function ix(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dx(o,a)){let l=ef(o,a);o=is(o,o.next),l=is(l,l.next),Or(o,e,t,n,s,r,0),Or(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sx(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Qd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ux(c));for(s.sort(rx),r=0;r<s.length;r++)t=ox(s[r],t);return t}function rx(i,e){return i.x-e.x}function ox(i,e){let t=ax(i,e);if(!t)return e;let n=ef(t,i);return is(n,n.next),is(t,t.next)}function ax(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,d=1/0,p;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ls(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(p=Math.abs(o-t.y)/(r-t.x),kr(t,i)&&(p<d||p===d&&(t.x>s.x||t.x===s.x&&lx(s,t)))&&(s=t,d=p)),t=t.next;while(t!==a);return s}function lx(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function cx(i,e,t,n){let s=i;do s.z===0&&(s.z=Wc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hx(s)}function hx(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Wc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ux(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ls(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function dx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fx(i,e)&&(kr(i,e)&&kr(e,i)&&px(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||wa(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wa(i,e){return i.x===e.x&&i.y===e.y}function jd(i,e,t,n){let s=Oo(Ut(i,e,t)),r=Oo(Ut(i,e,n)),o=Oo(Ut(t,n,i)),a=Oo(Ut(t,n,e));return!!(s!==r&&o!==a||s===0&&Fo(i,t,e)||r===0&&Fo(i,n,e)||o===0&&Fo(t,i,n)||a===0&&Fo(t,e,n))}function Fo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oo(i){return i>0?1:i<0?-1:0}function fx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function kr(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function px(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ef(i,e){let t=new qc(i.i,i.x,i.y),n=new qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wd(i,e,t,n){let s=new qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Md(e),Sd(n,e);let o=e.length;t.forEach(Md);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Sd(n,t[l]);let a=j_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Md(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ua=class i extends Bt{constructor(e=new Fr([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:gx,w,v=!1,R,A,I,D;g&&(w=g.getSpacedPoints(d),v=!0,f=!1,R=g.computeFrenetFrames(d,!1),A=new U,I=new U,D=new U),f||(y=0,m=0,_=0,x=0);let T=a.extractPoints(c),M=T.shape,C=T.holes;if(!Cr.isClockWise(M)){M=M.reverse();for(let Q=0,ce=C.length;Q<ce;Q++){let L=C[Q];Cr.isClockWise(L)&&(C[Q]=L.reverse())}}let F=Cr.triangulateShape(M,C),H=M;for(let Q=0,ce=C.length;Q<ce;Q++){let L=C[Q];M=M.concat(L)}function X(Q,ce,L){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ce,L)}let V=M.length,te=F.length;function G(Q,ce,L){let Pe,oe,Me,me=Q.x-ce.x,qe=Q.y-ce.y,ve=L.x-Q.x,P=L.y-Q.y,S=me*me+qe*qe,z=me*P-qe*ve;if(Math.abs(z)>Number.EPSILON){let Y=Math.sqrt(S),j=Math.sqrt(ve*ve+P*P),K=ce.x-qe/Y,Ie=ce.y+me/Y,ge=L.x-P/j,Te=L.y+ve/j,at=((ge-K)*P-(Te-Ie)*ve)/(me*P-qe*ve);Pe=K+me*at-Q.x,oe=Ie+qe*at-Q.y;let he=Pe*Pe+oe*oe;if(he<=2)return new ie(Pe,oe);Me=Math.sqrt(he/2)}else{let Y=!1;me>Number.EPSILON?ve>Number.EPSILON&&(Y=!0):me<-Number.EPSILON?ve<-Number.EPSILON&&(Y=!0):Math.sign(qe)===Math.sign(P)&&(Y=!0),Y?(Pe=-qe,oe=me,Me=Math.sqrt(S)):(Pe=me,oe=qe,Me=Math.sqrt(S/2))}return new ie(Pe/Me,oe/Me)}let de=[];for(let Q=0,ce=H.length,L=ce-1,Pe=Q+1;Q<ce;Q++,L++,Pe++)L===ce&&(L=0),Pe===ce&&(Pe=0),de[Q]=G(H[Q],H[L],H[Pe]);let pe=[],_e,Xe=de.concat();for(let Q=0,ce=C.length;Q<ce;Q++){let L=C[Q];_e=[];for(let Pe=0,oe=L.length,Me=oe-1,me=Pe+1;Pe<oe;Pe++,Me++,me++)Me===oe&&(Me=0),me===oe&&(me=0),_e[Pe]=G(L[Pe],L[Me],L[me]);pe.push(_e),Xe=Xe.concat(_e)}for(let Q=0;Q<y;Q++){let ce=Q/y,L=m*Math.cos(ce*Math.PI/2),Pe=_*Math.sin(ce*Math.PI/2)+x;for(let oe=0,Me=H.length;oe<Me;oe++){let me=X(H[oe],de[oe],Pe);ae(me.x,me.y,-L)}for(let oe=0,Me=C.length;oe<Me;oe++){let me=C[oe];_e=pe[oe];for(let qe=0,ve=me.length;qe<ve;qe++){let P=X(me[qe],_e[qe],Pe);ae(P.x,P.y,-L)}}}let Ke=_+x;for(let Q=0;Q<V;Q++){let ce=f?X(M[Q],Xe[Q],Ke):M[Q];v?(I.copy(R.normals[0]).multiplyScalar(ce.x),A.copy(R.binormals[0]).multiplyScalar(ce.y),D.copy(w[0]).add(I).add(A),ae(D.x,D.y,D.z)):ae(ce.x,ce.y,0)}for(let Q=1;Q<=d;Q++)for(let ce=0;ce<V;ce++){let L=f?X(M[ce],Xe[ce],Ke):M[ce];v?(I.copy(R.normals[Q]).multiplyScalar(L.x),A.copy(R.binormals[Q]).multiplyScalar(L.y),D.copy(w[Q]).add(I).add(A),ae(D.x,D.y,D.z)):ae(L.x,L.y,p/d*Q)}for(let Q=y-1;Q>=0;Q--){let ce=Q/y,L=m*Math.cos(ce*Math.PI/2),Pe=_*Math.sin(ce*Math.PI/2)+x;for(let oe=0,Me=H.length;oe<Me;oe++){let me=X(H[oe],de[oe],Pe);ae(me.x,me.y,p+L)}for(let oe=0,Me=C.length;oe<Me;oe++){let me=C[oe];_e=pe[oe];for(let qe=0,ve=me.length;qe<ve;qe++){let P=X(me[qe],_e[qe],Pe);v?ae(P.x,P.y+w[d-1].y,w[d-1].x+L):ae(P.x,P.y,p+L)}}}$(),ne();function $(){let Q=s.length/3;if(f){let ce=0,L=V*ce;for(let Pe=0;Pe<te;Pe++){let oe=F[Pe];Le(oe[2]+L,oe[1]+L,oe[0]+L)}ce=d+y*2,L=V*ce;for(let Pe=0;Pe<te;Pe++){let oe=F[Pe];Le(oe[0]+L,oe[1]+L,oe[2]+L)}}else{for(let ce=0;ce<te;ce++){let L=F[ce];Le(L[2],L[1],L[0])}for(let ce=0;ce<te;ce++){let L=F[ce];Le(L[0]+V*d,L[1]+V*d,L[2]+V*d)}}n.addGroup(Q,s.length/3-Q,0)}function ne(){let Q=s.length/3,ce=0;le(H,ce),ce+=H.length;for(let L=0,Pe=C.length;L<Pe;L++){let oe=C[L];le(oe,ce),ce+=oe.length}n.addGroup(Q,s.length/3-Q,1)}function le(Q,ce){let L=Q.length;for(;--L>=0;){let Pe=L,oe=L-1;oe<0&&(oe=Q.length-1);for(let Me=0,me=d+y*2;Me<me;Me++){let qe=V*Me,ve=V*(Me+1),P=ce+Pe+qe,S=ce+oe+qe,z=ce+oe+ve,Y=ce+Pe+ve;He(P,S,z,Y)}}}function ae(Q,ce,L){l.push(Q),l.push(ce),l.push(L)}function Le(Q,ce,L){Ue(Q),Ue(ce),Ue(L);let Pe=s.length/3,oe=b.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);nt(oe[0]),nt(oe[1]),nt(oe[2])}function He(Q,ce,L,Pe){Ue(Q),Ue(ce),Ue(Pe),Ue(ce),Ue(L),Ue(Pe);let oe=s.length/3,Me=b.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);nt(Me[0]),nt(Me[1]),nt(Me[3]),nt(Me[1]),nt(Me[2]),nt(Me[3])}function Ue(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function nt(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vc[s.type]().fromJSON(s)),new i(n,e.options)}},gx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new ie(r,o),new ie(a,l),new ie(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],p=e[n*3+2],f=e[s*3],m=e[s*3+1],_=e[s*3+2],x=e[r*3],y=e[r*3+1],g=e[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-p),new ie(f,1-_),new ie(x,1-g)]:[new ie(a,1-l),new ie(d,1-p),new ie(m,1-_),new ie(y,1-g)]}};function yx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var da=class i extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],d=[],p=e,f=(t-e)/s,m=new U,_=new ie;for(let x=0;x<=s;x++){for(let y=0;y<=n;y++){let g=r+y/n*o;m.x=p*Math.cos(g),m.y=p*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,d.push(_.x,_.y)}p+=f}for(let x=0;x<s;x++){let y=x*(n+1);for(let g=0;g<n;g++){let b=g+y,w=b,v=b+n+1,R=b+n+2,A=b+1;a.push(w,v,A),a.push(v,R,A)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var gn=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],p=new U,f=new U,m=[],_=[],x=[],y=[];for(let g=0;g<=n;g++){let b=[],w=g/n,v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let A=R/t;p.x=-e*Math.cos(s+A*r)*Math.sin(o+w*a),p.y=e*Math.cos(o+w*a),p.z=e*Math.sin(s+A*r)*Math.sin(o+w*a),_.push(p.x,p.y,p.z),f.copy(p).normalize(),x.push(f.x,f.y,f.z),y.push(A+v,1-w),b.push(c++)}d.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let w=d[g][b+1],v=d[g][b],R=d[g+1][b],A=d[g+1][b+1];(g!==0||o>0)&&m.push(w,v,A),(g!==n-1||l<Math.PI)&&m.push(v,R,A)}this.setIndex(m),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fa=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],d=new U,p=new U,f=new U;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let x=_/s*r,y=m/n*Math.PI*2;p.x=(e+t*Math.cos(y))*Math.cos(x),p.y=(e+t*Math.cos(y))*Math.sin(x),p.z=t*Math.sin(y),a.push(p.x,p.y,p.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),f.subVectors(p,d).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let x=(s+1)*m+_-1,y=(s+1)*(m-1)+_-1,g=(s+1)*(m-1)+_,b=(s+1)*m+_;o.push(x,y,b),o.push(y,g,b)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pa=class extends Wt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Dn=class extends es{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vd,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gi=class extends Dn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ko(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _x(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends $s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xu:r=e,a=2*t-n;break;case vu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:o=e,l=2*n-t;break;case vu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),x=_*_,y=x*_,g=-f*y+2*f*x-f*_,b=(1+f)*y+(-1.5-2*f)*x+(-.5+f)*_+1,w=(-1-m)*y+(1.5+m)*x+.5*_,v=m*y-m*x;for(let R=0;R!==a;++R)r[R]=g*o[d+R]+b*o[c+R]+w*o[l+R]+v*o[p+R];return r}},Yc=class extends $s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),p=1-d;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*d;return r}},Zc=class extends $s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qo:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_x(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*n,f=p-n,m=p+n;for(let _=0;_!==n;++_){let x=t[p+_];if(x!==t[f+_]||x!==t[m+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[p+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=xc;var ss=class extends qn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=qo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends qn{};$c.prototype.ValueTypeName="color";var Jc=class extends qn{};Jc.prototype.ValueTypeName="number";var Kc=class extends $s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},ma=class extends qn{InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends qn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=qo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends qn{};Qc.prototype.ValueTypeName="vector";var jc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=c.length;p<f;p+=2){let m=c[p],_=c[p+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null}}},xx=new jc,eh=class{constructor(e){this.manager=e!==void 0?e:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Dl=new Qe,Td=new U,Ed=new U,Vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),Dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},th=class extends Vr{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ga=class extends Hr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ad=new Qe,br=new U,Ul=new U,nh=class extends Vr{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(e.matrixWorld),n.position.copy(br),Ul.copy(n.position),Ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ul),n.updateMatrixWorld(),s.makeTranslation(-br.x,-br.y,-br.z),Ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad)}},ya=class extends Hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ih=class extends Vr{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _a=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Rd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Rd(){return performance.now()}var vh="\\[\\]\\.:\\/",vx=new RegExp("["+vh+"]","g"),bh="[^"+vh+"]",bx="[^"+vh.replace("\\.","")+"]",wx=/((?:WC+[\/:])*)/.source.replace("WC",bh),Mx=/(WCOD+)?/.source.replace("WCOD",bx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),Ex=new RegExp("^"+wx+Mx+Sx+Tx+"$"),Ax=["material","materials","bones","map"],sh=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(e){let t=Ex.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=sh;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ma={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var En=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rx=new qs(-1,1,1,-1,0,1),wh=class extends Bt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}},Cx=new wh,Bi=class{constructor(e){this._mesh=new At(Cx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Sa=class extends En{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ni.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Bi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Wr=class extends En{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ta=class extends En{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ea=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new Ot(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sa(Ma),this.copyPass.material.blending=jn,this.clock=new _a}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wr!==void 0&&(o instanceof Wr?n=!0:o instanceof Ta&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Aa=class extends En{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var tf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var js=class i extends En{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new Ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ot(r,o,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let f=new Ot(r,o,{type:un});f.texture.name="UnrealBloomPass.h"+p,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new Ot(r,o,{type:un});m.texture.name="UnrealBloomPass.v"+p,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=tf;this.highPassUniforms=Ni.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let d=Ma;this.copyUniforms=Ni.clone(d.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ve,this.oldClearAlpha=1,this.basic=new Tn,this.fsQuad=new Bi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};js.BlurDirectionX=new ie(1,0);js.BlurDirectionY=new ie(0,1);var nf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ra=class extends En{constructor(){super();let e=nf;this.uniforms=Ni.clone(e.uniforms),this.material=new pa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Bi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function rf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Bt,c=0;for(let d=0;d<i.length;++d){let p=i[d],f=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in p.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(p.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in p.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(p.morphAttributes[m])}if(e){let m;if(t)m=p.index.count;else if(p.attributes.position!==void 0)m=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,d),c+=m}}if(t){let d=0,p=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let _=0;_<m.count;++_)p.push(m.getX(_)+d);d+=i[f].attributes.position.count}l.setIndex(p)}for(let d in r){let p=sf(r[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,p)}for(let d in o){let p=o[d][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<p;++f){let m=[];for(let x=0;x<o[d].length;++x)m.push(o[d][x][f]);let _=sf(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(_)}}return l}function sf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let o=new e(r),a=new Qt(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let p=l/t;for(let f=0,m=d.count;f<m;f++)for(let _=0;_<t;_++){let x=d.getComponent(f,_);a.setComponent(f+p,_,x)}}else o.set(d.array,l);l+=d.count*t}return s!==void 0&&(a.gpuType=s),a}function of(i,e){let t=e.length,n=i.map((r,o)=>[...r,e[o]]);for(let r=0;r<t;r++){let o=r;for(let l=r+1;l<t;l++)Math.abs(n[l][r])>Math.abs(n[o][r])&&(o=l);[n[r],n[o]]=[n[o],n[r]];let a=n[r][r]||1e-12;for(let l=r+1;l<t;l++){let c=n[l][r]/a;for(let d=r;d<=t;d++)n[l][d]-=c*n[r][d]}}let s=new Array(t).fill(0);for(let r=t-1;r>=0;r--){let o=n[r][t];for(let a=r+1;a<t;a++)o-=n[r][a]*s[a];s[r]=o/(n[r][r]||1e-12)}return s}var Px=new Je,af=[-180,180],lf=new Je,Mh=new U,Ix=os.degToRad,qr=os.radToDeg,Ca=i=>i-360*Math.ceil((i-180)/360),Pa=class{joints;index;#t;#e=[];#i=[];brought=[];constructor(e){this.index=new Map(e.joints.map((n,s)=>[n.name,s])),this.joints=e.joints.map((n,s)=>{let r=n.parent===null?-1:this.index.get(n.parent);if(r>=s)throw new Error(`joint ${n.name} comes before its parent`);let o=new U(...n.position),a=r<0?o.clone():o.clone().sub(new U(...e.joints[r].position));return{name:n.name,index:s,parent:r,position:o,offset:a,dof:Object.entries(n.dof).map(([l,c])=>[l,new U(...c).normalize()]),limits:n.limits??{},ease:n.ease&&{of:this.index.get(n.ease.of),share:n.ease.share},keeps:n.keeps===void 0?void 0:this.index.get(n.keeps),driven:n.driven??!1}});let t=e.drivers?.shoulder_rhythm;if(t){this.#t=t;for(let n of["_r","_l"]){let s=this.index.get(t.arm+n),r=this.joints[this.child(s)].position.clone().sub(this.joints[s].position).normalize(),o=Object.entries(t.split).map(([c,d])=>{let[p,f]=c.split(".");return{joint:this.index.get(p+n),dof:f,part:d}}),a=[],l=new Set(o.map(c=>c.joint));for(let c=this.joints[s].parent;l.size;c=this.joints[c].parent)a.unshift(c),l.delete(c);this.#e.push({arm:s,bone:r,girdle:a,turns:o})}}for(let[n,s]of Object.entries(e.drivers?.with??{})){let[r,o]=n.split(".");for(let[a,l]of Object.entries(s)){let[c,d]=a.split(".");for(let p of["_r","_l"])this.brought.push({joint:r+p,dof:o,of:c+p,by:d,share:l})}}for(let n of e.drivers?.follow??[])for(let[s,r]of[["_r",1],["_l",-1]]){let o=this.index.get(n.joint+s),a=this.index.get(n.of+s),l=a;for(;l>=0&&l!==this.joints[o].parent;)l=this.joints[l].parent;if(l<0)throw new Error(`${n.joint+s} can only follow a joint below its own parent`);this.#i.push({joint:o,leader:a,point:new U(n.point[0]*r,n.point[1],n.point[2])})}}limit(e,t){return this.joints[e].limits[t]?.limit??af}easy(e,t){return this.joints[e].limits[t]?.easy??af}compose(e,t,n=new Je){n.identity();for(let[s,r]of this.joints[e].dof){let o=t?.[s];o&&n.multiply(lf.setFromAxisAngle(r,Ix(o)))}return n}solve(e){let t={...e};for(let{joint:n,dof:s,of:r,by:o,share:a}of this.brought){let l=t[n];t[n]={...l,[s]:(l?.[s]??0)+a*(e[r]?.[o]??0)}}return this.finish(this.joints.map(n=>this.compose(n.index,t[n.name])),t)}finish(e,t={}){if(this.#t)for(let n of this.#e){let s=this.#n(n,e[n.arm]),r=new Map;for(let{joint:o,dof:a,part:l}of n.turns){let c=r.get(o)??{...t[this.joints[o].name]};c[a]=(c[a]??0)+s*l,r.set(o,c)}for(let[o,a]of r)this.compose(o,a,e[o]);e[n.arm].premultiply(cf(n.girdle,e).invert())}for(let{joint:n,leader:s,point:r}of this.#i){let o=r.clone();for(let l=s;l!==this.joints[n].parent;l=this.joints[l].parent)o.sub(this.joints[l].position).applyQuaternion(e[l]).add(this.joints[l].position);let a=this.joints[n].position;e[n].setFromUnitVectors(r.clone().sub(a).normalize(),o.sub(a).normalize())}return this.settled(e)}settled(e,t){for(let{index:n,ease:s}of this.joints)s&&(!t||t.includes(s.of))&&e[n].slerpQuaternions(Px,e[s.of],s.share);for(let{index:n,parent:s,keeps:r}of this.joints)r!==void 0&&e[n].copy(this.#r(e,s,r));return e}girdle(e){return this.#e.find(t=>t.arm===e)?.girdle??[]}turned(e){return this.#e.find(t=>t.arm===e)?.turns??[]}child(e){return this.joints.findIndex(t=>t.parent===e&&!t.ease&&t.keeps===void 0)}rhythm(e,t){let n=this.#e.find(s=>s.arm===this.index.get(e));return n&&this.#t?this.#n(n,t):0}world(e,t=[0,0,0]){let n=[],s=[];for(let r of this.joints)r.parent<0?(n.push(e[r.index].clone()),s.push(r.offset.clone().add(Mh.set(...t)))):(n.push(n[r.parent].clone().multiply(e[r.index])),s.push(r.offset.clone().applyQuaternion(n[r.parent]).add(s[r.parent])));return{rotation:n,position:s}}anglesOf(e){let t={},n=new Set(this.#e.map(s=>s.arm));for(let s of this.joints)s.dof.length&&!s.driven&&!n.has(s.index)&&(t[s.name]=this.decompose(s.index,e[s.index]));for(let s of this.#e){let r=cf(s.girdle,e).multiply(e[s.arm]);t[this.joints[s.arm].name]=this.decompose(s.arm,r);let o=this.#t?this.#n(s,r):0;for(let{joint:a,dof:l,part:c}of s.turns){let d=t[this.joints[a].name];d&&(d[l]=(d[l]??0)-o*c)}}return t}decompose(e,t){let{dof:n}=this.joints[e],s=t.clone().normalize();if(n.length===1){let[o,a]=n[0];return{[o]:Ca(2*qr(Math.atan2(a.x*s.x+a.y*s.y+a.z*s.z,s.w)))}}if(n.length===2)return Lx(n,s);let r=n.map(([o])=>o);if(r.length>3){let o=this.#s(e,s,r.slice(1));if(o.error<1e-12&&o.outside===0)return{[r[0]]:0,...o.angles}}return this.#s(e,s,r).angles}#s(e,t,n){let s=n.map(c=>this.limit(e,c)),r=null;for(let c of Dx(n.length)){let d=Bx(this,e,t,n,c),p=Nx(this,e,t,n,d),f=d.reduce((_,x,y)=>_+Math.max(0,s[y][0]-x,x-s[y][1]),0);if((!r||p<r.error-1e-9||p<r.error+1e-9&&(f<r.outside-1e-6||f<=r.outside+1e-6&&hf(d)<hf(r.theta)))&&(r={theta:d,error:p,outside:f}),r&&r.error<1e-12&&r.outside===0)break}let{theta:o,error:a,outside:l}=r;return{angles:Sh(n,o),error:a,outside:l}}#r(e,t,n){let s=new Je,r=[];for(;t!==n;)t>n?(s.multiply(lf.copy(e[t]).invert()),t=this.joints[t].parent):(r.push(n),n=this.joints[n].parent);for(let o of r.reverse())s.multiply(e[o]);return s}#n(e,t){let{from:n,share:s,limit:r}=this.#t,o=d=>os.clamp((d-n)*s,0,r),a=Mh.copy(e.bone).applyQuaternion(t),l=qr(Math.acos(os.clamp(e.bone.dot(a),-1,1))),c=qr(Math.asin(os.clamp(-a.z,0,1)));return o(l)-2*o(c)}};function cf(i,e){return i.reduce((t,n)=>t.multiply(e[n]),new Je)}function Lx([[i,e],[t,n]],s){let{x:r,y:o,z:a,w:l}=s,c=Mh.set(r,o,a),[d,p]=[c.dot(e),c.dot(n)],f=new U().crossVectors(e,n).dot(c)-e.dot(n)*l,m=Math.atan2(d-p,l+f),_=Math.atan2(d+p,l-f);return{[i]:Ca(qr(_+m)),[t]:Ca(qr(_-m))}}function hf(i){return Math.hypot(...i)}function Dx(i){let e=[0,-90,90,-150,150,-45,45],t=[[]];for(let n=0;n<i;n++)t=t.flatMap(s=>e.map(r=>[...s,r]));return t}function Ux(i,e){return 1-Math.abs(i.dot(e))}function Nx(i,e,t,n,s){return Ux(i.compose(e,Sh(n,s)),t)}function Sh(i,e){return Object.fromEntries(i.map((t,n)=>[t,e[n]]))}function Bx(i,e,t,n,s){let r=[...s],o=r.length,a=l=>{let c=i.compose(e,Sh(n,l)),d=c.dot(t)<0?-1:1;return[c.x-d*t.x,c.y-d*t.y,c.z-d*t.z,c.w-d*t.w]};for(let l=0;l<40;l++){let c=a(r),d=c.reduce((g,b)=>g+b*b,0);if(d<1e-24)break;let p=1e-4,f=r.map((g,b)=>{let w=[...r];return w[b]+=p,a(w).map((v,R)=>(v-c[R])/p)}),m=f.map(g=>f.map(b=>g.reduce((w,v,R)=>w+v*b[R],0))),_=f.map(g=>-g.reduce((b,w,v)=>b+w*c[v],0));for(let g=0;g<o;g++)m[g][g]+=1e-9;let x=of(m,_),y=1;for(;y>1e-4;){let g=r.map((b,w)=>b+y*x[w]);if(a(g).reduce((b,w)=>b+w*w,0)<d){r.splice(0,o,...g);break}y/=2}if(y<=1e-4)break}return r.map(Ca)}var h=(i,e,t)=>new U(i,e,t),Xr=(i,e,t)=>i+(e-i)*t,Eh=Math.PI/180,Fx=h(1,0,0),Ox=h(0,1,0),kx=h(0,0,1),ue=i=>new Je().setFromAxisAngle(Fx,i*Eh),er=i=>new Je().setFromAxisAngle(Ox,i*Eh),se=i=>new Je().setFromAxisAngle(kx,i*Eh);var Ct=(i,e)=>new Je().setFromUnitVectors(i.clone().normalize(),e.clone().normalize()),Ce=(i,e)=>e.clone().applyQuaternion(i);var Th={spine05:"root",spine04:"spine05",spine03:"spine04",spine02:"spine03",spine01:"spine02",neck01:"spine01",neck02:"neck01",neck03:"neck02",head:"neck03"};["L","R"].forEach(i=>{let e={clavicle:"spine01",shoulder01:"clavicle",upperarm01:"shoulder01",lowerarm01:"upperarm01",lowerarm02:"lowerarm01",wrist:"lowerarm02",upperleg01:"root",lowerleg01:"upperleg01",foot:"lowerleg01",toe:"foot"};for(let t in e)Th[t+"."+i]=Th[e[t]]!==void 0||e[t]==="root"||e[t].startsWith("spine")?e[t]:e[t]+"."+i;for(let t=1;t<6;t++)for(let n=1;n<4;n++)Th[`finger${t}-${n}.${i}`]=n===1?"wrist."+i:`finger${t}-${n-1}.${i}`});var Rh=new Je().setFromAxisAngle(h(1,0,0),Math.PI/2),zx=Rh.clone().invert(),Ia=i=>h(i.x,i.z,-i.y),La=i=>h(i.x,-i.z,i.y),uf=i=>zx.clone().multiply(i).multiply(Rh);var kt=(i,e)=>i.clone().sub(e),tr=(i,e)=>i.clone().add(e),Yr=i=>i.clone().invert(),nr=(i,e)=>h(0,0,0).crossVectors(i,e),Zr=(i,e,t)=>{let n=t.clone().normalize(),s=i.clone().addScaledVector(n,-i.dot(n)),r=e.clone().addScaledVector(n,-e.dot(n));return s.length()<1e-4||r.length()<1e-4?new Je:(s.normalize(),r.normalize(),new Je().setFromAxisAngle(n,Math.atan2(nr(s,r).dot(n),s.dot(r))))},df=(i,e)=>{let t=nr(i,e).normalize(),n=nr(t,i).normalize();return new Qe().makeBasis(i.clone().normalize(),n,t)},Hx=(i,e,t,n)=>new Je().setFromRotationMatrix(df(t,n).multiply(df(i,e).invert()));function ff(i,e,t,n,s){let r=kt(e,i),o=Math.min(r.length(),(t+n)*.9995),a=r.normalize(),l=(t*t-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(t*t-l*l,0)),d=s.clone().addScaledVector(a,-s.dot(a)).normalize();return i.clone().addScaledVector(a,l).addScaledVector(d,c)}var Vx=async i=>{let e=Uint8Array.from(atob(i),t=>t.charCodeAt(0));return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()};async function pf(i){let e=i.m,t=await Vx(i.b),n=e.n;u=new Uint8Array(t);let s=0,r=(w,v)=>{let R=w*v,A=new Uint16Array(R);for(let I=0;I<v;I++){let D=0;for(let T=0;T<w;T++){let M=I*w+T,C=u[s+M]<<8|u[s+R+M],N=C&1?-(C+1>>1):C>>1;D=D+N&65535,A[T*v+I]=D}}return s+=2*R,A},o=(w,v)=>{let R=new Uint8Array(n*w);for(let A=0;A<w;A++){let I=0;for(let D=0;D<n;D++)I=I+u[s++]&255,R[D*w+A]=I}return v?new Int8Array(R.buffer):R},a=r(n,3),l=r(e.t*3,1),c=o(4),d=o(4),p=o(3,1),f=o(3,1),m=o(3),_=o(3),x=o(2),y=new Float32Array(n*3);for(let w=0;w<n*3;w++)y[w]=e.lo[w%3]+a[w]/65535*(e.hi[w%3]-e.lo[w%3]);let g=new Bt,b=(w,v,R,A)=>g.setAttribute(w,new Qt(v,R,A));return g.setIndex(new Qt(l,1)),b("position",y,3),b("rest",y,3),b("normal",p,3,!0),b("swell",f,3,!0),b("skinIndex",c,4),b("skinWeight",d,4,!0),b("g3",m,3),b("w3",_,3,!0),b("shade",x,2,!0),new Ah(g,e)}var Ah=class{constructor(e,t){let n=t.meta;this.geo=e,this.groups=t.groups,this.J=new Pa(n),this.P=Object.fromEntries(this.J.joints.map(o=>[o.name,o.position])),this.i=o=>this.J.index.get(o),this.nodes=this.J.joints.map(o=>{let a=new Zs;return a.name=o.name,a.position.copy(o.offset),a}),this.J.joints.forEach((o,a)=>o.parent>=0&&this.nodes[o.parent].add(this.nodes[a]));let s=this.P,r=(o,a)=>s[o].distanceTo(s[a]);this.TH=r("thigh_l","shin_l"),this.SH=r("shin_l","foot_l"),this.UA=r("upper_arm_l","forearm_l"),this.FA=r("forearm_l","hand_l"),this.hipMid=tr(s.thigh_l,s.thigh_r).multiplyScalar(.5),this.sole=t.lo[1],this.tall=t.hi[1]-t.lo[1],this.mesh=new Dr(e),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.group=new ft,this.group.quaternion.copy(Rh),this.group.add(this.mesh,this.nodes[0]),this.scale=1,this.mesh.bind(new Ur(this.nodes,this.J.joints.map(o=>new Qe().makeTranslation(-o.position.x,-o.position.y,-o.position.z))),new Qe)}reach(e,t,n,s=5){this.group.updateMatrixWorld(!0),this.mesh.skeleton.update();let r=h(0,0,0),o=this.geo.attributes.position.count,a=-9;for(let l=0;l<o;l+=s)this.mesh.getVertexPosition(l,r),r.applyMatrix4(this.mesh.matrixWorld),!(n&&!n(r))&&(a=Math.max(a,r.clone().sub(e).dot(t)));return a}pose(e){let t=this.J,n=this.P,s=this.scale,r=this.i,o=t.joints.map(()=>new Je),a={},l=C=>Ia(C).multiplyScalar(1/s),c=e.T||0,d=e.C??c,p=e.neck??d,f=e.q?uf(e.q):new Je,m=C=>f.clone().multiply(new Je().setFromAxisAngle(h(1,0,0),C*Math.PI/180)),_=(C,N)=>new Je().setFromAxisAngle(h(0,1,0),(C||0)*N*Math.PI/180),x=(C,N,F)=>{a[C]=N,o[r(C)].copy(Yr(a[F]||new Je).multiply(N))};x("pelvis",m(c),"root");let y="pelvis";[1,2,3,4,5].forEach(C=>{let N="spine_0"+C;x(N,_(e.tw,C/5).multiply(m(Xr(c,d,C/5))),y),y=N}),["neck_01","neck_02","head"].forEach((C,N)=>{x(C,_(e.tw,1-(N+1)/3).multiply(m(Xr(d,p,(N+1)/3))),y),y=C});let g=l(e.hip),b=kt(g,tr(n.pelvis,Ce(a.pelvis,kt(this.hipMid,n.pelvis)))),w={},v=[["L","_l",1],["R","_r",-1]];for(let[C,N,F]of v){let H=e.feet[C],X=nt=>{let Q=Ia(nt);return Q.x*=F,Q},V=tr(g,Ce(a.pelvis,kt(n["thigh"+N],this.hipMid))),te=H.q?uf(H.q).multiply(new Je().setFromAxisAngle(h(0,1,0),-F*(e.toein??10)*Math.PI/180)):null,G=l(H.p);te&&G.add(Ce(te,h(0,n.foot_l.y-this.sole-.069/s,0)));let de=H.pole?X(H.pole):X(h(.25,-1,.1)),pe=ff(V,G,this.TH,this.SH,de),_e=n["thigh"+N],Xe=n["shin"+N],Ke=n["foot"+N],$=Ct(kt(Xe,_e),kt(pe,V)),ne=Ct(kt(Ke,Xe),kt(G,pe)),le=tr(V,G).multiplyScalar(.5),ae=kt(pe,le),Le=h(0,0,1),He=ae.length()>.02?ae:de;$=Zr(Ce($,Le),He,kt(pe,V)).multiply($),ne=Zr(Ce(ne,Le),He,kt(G,pe)).multiply(ne),x("thigh"+N,$,"pelvis"),x("shin"+N,ne,"thigh"+N);let Ue=te||ne.clone().multiply(new Je().setFromAxisAngle(h(1,0,0),(H.pt||0)*Math.PI/180));x("foot"+N,Ue,"shin"+N),x("toes"+N,Ue.clone().multiply(new Je().setFromAxisAngle(h(1,0,0),(H.toe||0)*Math.PI/180)),"foot"+N),w["knee."+C]=pe,w["foot."+C]=G}let R=a.spine_05,A={},I=null,D=null;for(let C=0;C<4;C++){D=I?t.world(I,b.toArray()):t.world(o,b.toArray());for(let[N,F,H]of v){let X=e.hands[N],V=z=>{let Y=Ia(z);return Y.x*=H,Y},te=D.position[r("upper_arm"+F)],G=n["upper_arm"+F],de=n["forearm"+F],pe=n["hand"+F],_e=l(X.p),Xe=X.pole?Ce(e.poleWorld?new Je:R,V(X.pole)):Ce(R,V(h(.5,.6,-1))),Ke=ff(te,_e,this.UA,this.FA,Xe),$=kt(de,G),ne=kt(pe,de),le=kt(_e,Ke),ae=nr($,ne),Le=nr(kt(Ke,te),le),He,Ue;He=Ct($,kt(Ke,te)),Ue=Ct(ne,le),Le.length()>.002&&(He=Zr(Ce(He,ae),Le,kt(Ke,te)).multiply(He),Ue=Zr(Ce(Ue,ae),Le,le).multiply(Ue));let nt=kt(n["index_01"+F],n["little_01"+F]),Q=kt(n["middle_01"+F],pe),ce=nr(nt,Q).multiplyScalar(-H),L;if(X.flat)L=Hx(Q,ce,V(X.flat.dir),V(X.flat.n));else{let z=X.grip?X.gripWorld?Ia(X.grip):V(X.grip):V(h(-1,0,0)),Y=Zr(Ce(Ue,nt),z,le).multiply(Ue);L=Y.clone();let j=Ce(Y,nt).normalize(),K=z.clone().normalize(),Ie=Ct(j,K),ge=2*Math.acos(Math.min(1,Math.abs(Ie.w)))*180/Math.PI;L=new Je().slerpQuaternions(new Je,Ie,Math.min(1,(X.tip??28)/Math.max(ge,.001))).multiply(Y)}let Pe=Yr(Ue).multiply(L),oe=ne.clone().normalize(),Me=h(Pe.x,Pe.y,Pe.z).dot(oe),me=new Je(oe.x*Me,oe.y*Me,oe.z*Me,Pe.w).normalize(),qe=Ue.clone().multiply(me);o[r("upper_arm"+F)].copy(Yr(R).multiply(He)),o[r("forearm"+F)].copy(Yr(He).multiply(Ue)),o[r("radius"+F)].copy(me),o[r("hand"+F)].copy(Yr(qe).multiply(L)),X.scap&&o[r("scapula"+F)].copy(t.compose(r("scapula"+F),{protraction:X.scap*20}));let ve=X.flat?.05:X.curl??1,P=X.close||[62,78,48];["index","middle","ring","little"].forEach(z=>[1,2,3].forEach(Y=>{let j=`${z}_0${Y}${F}`;o[r(j)].copy(t.compose(r(j),{flexion:P[Y-1]*ve}))}));let S=X.thumb||{flexion:22,abduction:28,rotation:30};o[r("thumb_01"+F)].copy(t.compose(r("thumb_01"+F),Object.fromEntries(Object.entries(S).map(([z,Y])=>[z,Y*ve])))),o[r("thumb_02"+F)].copy(t.compose(r("thumb_02"+F),{flexion:32*ve})),o[r("thumb_03"+F)].copy(t.compose(r("thumb_03"+F),{flexion:38*ve})),w["elbow."+N]=Ke,w["kn."+N]=Ce(L,nt).normalize(),w["pn."+N]=Ce(L,ce).normalize(),w["reach."+N]=kt(_e,te).length()-this.UA-this.FA}I=t.finish(o.map(N=>N.clone()))}D=t.world(I,b.toArray()),this.nodes.forEach((C,N)=>{C.quaternion.copy(I[N]),N||C.position.copy(tr(t.joints[0].position,b))}),this.group.scale.setScalar(s),this.group.updateMatrixWorld(!0);let T={};for(let C in w)T[C]=typeof w[C]=="number"?w[C]:C.startsWith("kn.")||C.startsWith("pn.")?La(w[C]):La(w[C]).multiplyScalar(s);let M=C=>La(D.position[r(C)]).multiplyScalar(s);for(let[C,N]of v)T["wrist."+C]=M("hand"+N),T["fist."+C]=tr(M("middle_01"+N),La(w["pn."+C]).multiplyScalar(.022*s)),T["toe."+C]=M("toes"+N),T["upperarm01."+C]=M("upper_arm"+N);return T.head=M("head"),T.root=M("pelvis"),this.H=T,T}};var Gx=16738842,yi=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ra(n);return s.anisotropy=8,s},$r=(i,e,t=e)=>(i.wrapS=i.wrapT=Pr,i.repeat.set(e,t),i),mf=(i,e,t)=>yi(i,i,n=>{let s=n.createImageData(i,i);for(let r=0;r<i*i;r++){let o=e+Math.random()*(t-e);s.data.set([o,o,o,255],r*4)}n.putImageData(s,0,0)});function Da(i,e,t,n,s=4){n=Math.min(n,i/2.02,e/2.02,t/2.02);let r=new Fr,o=i/2-n,a=e/2-n,l=Math.min(n,t/2.02);r.absarc(o,a,Math.max(n-l*0,1e-4)*0+Math.max(n-l,1e-4),0,Math.PI/2),r.absarc(-o,a,Math.max(n-l,1e-4),Math.PI/2,Math.PI),r.absarc(-o,-a,Math.max(n-l,1e-4),Math.PI,1.5*Math.PI),r.absarc(o,-a,Math.max(n-l,1e-4),1.5*Math.PI,2*Math.PI);let c=new ua(r,{depth:t-2*l,bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:s,curveSegments:s*2});return c.translate(0,0,-(t-2*l)/2),c}var Ch;function Wx(){if(Ch)return Ch;let i=$r(mf(256,96,160),5),e=s=>new Dn(s),t=$r(yi(128,128,(s,r)=>{s.fillStyle="#000",s.fillRect(0,0,r,r),s.fillStyle="#fff",[[32,32,1],[96,96,1],[96,32,-1],[32,96,-1]].forEach(([o,a,l])=>{s.save(),s.translate(o,a),s.rotate(l*Math.PI/4),s.beginPath(),s.ellipse(0,0,25,6,0,0,7),s.fill(),s.restore()})}),9,9),n=yi(512,512,(s,r)=>{s.fillStyle="#141416",s.fillRect(0,0,r,r),s.translate(r/2,r/2),s.lineWidth=15,s.strokeStyle="#ff6a1a",s.beginPath(),s.arc(0,0,236,0,7),s.stroke(),s.strokeStyle="#000",s.lineWidth=6,s.beginPath(),s.arc(0,0,112,0,7),s.stroke(),s.font="900 66px Archivo, Arial Black, sans-serif",s.textAlign="center",s.textBaseline="middle";let o=(a,l,c)=>{[...a].forEach((p,f)=>{s.save(),s.rotate(l+(f-(a.length-1)/2)*.29*c),s.translate(0,-172*c),s.fillStyle=a==="KamLife"&&f>2?"#ff6a1a":"#f4f1ee",s.fillText(p,0,0),s.restore()})};o("KamLife",0,1),o("20 KG",0,-1)});return n.colorSpace=Kt,Ch={frame:e({color:1513499,roughness:.46,metalness:.75,bumpMap:i,bumpScale:.25}),steel:e({color:11119536,roughness:.27,metalness:1}),dark:e({color:855311,roughness:.62,metalness:.3}),cable:e({color:5987424,roughness:.4,metalness:.7}),pad:new gi({color:1776155,roughness:.52,bumpMap:i,bumpScale:.9,sheen:.25,sheenRoughness:.5,sheenColor:new Ve(9076600)}),orange:e({color:Gx,roughness:.42,metalness:.05}),rubber:e({color:1250068,roughness:.78,bumpMap:i,bumpScale:.7}),tread:e({color:3355962,roughness:.36,metalness:.9,bumpMap:t,bumpScale:2.2}),disc:e({map:n,roughness:.5,metalness:.15})}}var Fi=class i{constructor(e){this.g=e,this.m=Wx()}add(e,t,n,s){let r=new At(e,this.m[t]);return r.castShadow=r.receiveShadow=!0,n&&r.position.copy(n),s&&r.quaternion.copy(s),this.g.add(r),r}box(e,t,n,s,r,o,a=.01){return this.add(Da(e,t,n,a),s,r,o)}tube(e,t,n,s){let r=t.clone().sub(e),o=r.length();return this.add(new De(n,n,o,28),s,e.clone().add(t).multiplyScalar(.5),Ct(h(0,1,0),r))}beam(e,t,n,s,r="frame"){let o=t.clone().sub(e),a=o.length(),l=o.normalize(),c=h(1,0,0),d=h(0,0,0).crossVectors(l,c).normalize();return this.add(Da(n,s,a,.008,2),r,e.clone().add(t).multiplyScalar(.5),new Je().setFromRotationMatrix(new Qe().makeBasis(c,d,l)))}cushion(e,t,n,s,r){let o=new ft;this.g.add(o),o.position.copy(s),o.quaternion.copy(r);let a=new i(o);return a.box(e,n,t,"pad",h(0,n/2,0),null,.034),a.box(e+.006,.014,t+.006,"orange",h(0,n-.002,0),null,.006),a.box(e-.03,.02,t-.03,"frame",h(0,n+.013,0),null,.006),o}plate(e,t=.205,n=.042,s=1){let r=new ft;r.position.x=e,this.g.add(r);let o=new i(r),a=[[.03,-n/2],[t*.5,-n/2],[t*.55,-n*.3],[t*.9,-n*.3],[t*.93,-n/2],[t*.985,-n/2],[t,-n*.36],[t,n*.36],[t*.985,n/2],[t*.93,n/2],[t*.9,n*.3],[t*.55,n*.3],[t*.5,n/2],[.03,n/2]].map(l=>new ie(...l));return o.add(new ns(a,72),"dark",null,se(90)),[-1,1].forEach(l=>{let c=o.add(new da(t*.5,t*.915,72),"disc",h(l*n*.305,0,0),new Je().setFromAxisAngle(h(0,1,0),l*Math.PI/2).multiply(se(90*l)));c.castShadow=!1}),o.add(new De(.036,.036,n+.006,32),"steel",null,se(90)),r}};function gf(i){let e=new ft;i.add(e);let t=5.2,n=14,s=new Dn({color:1249812,roughness:.62,metalness:.25}),r=yi(64,256,(a,l,c)=>{let d=a.createImageData(l,c);for(let p=0;p<c;p++)for(let f=0;f<l;f++){let m=Math.abs(f/(l-1)*2-1),_=Math.min(1,Math.min(p,c-1-p)/(c*.16)),x=Math.pow(1-m,2.4)*_*_*(3-2*_);d.data.set([255,255,255,x*255],(p*l+f)*4)}a.putImageData(d,0,0)}),o=[];for(let a=0;a<n;a++){let l=a/n*Math.PI*2,c=2*t*Math.tan(Math.PI/n),d=h(Math.sin(l)*t,-Math.cos(l)*t,1.9),p=se(l*180/Math.PI),f=new At(Da(c-.05,.1,3.7,.012,2),s);f.position.copy(d),f.quaternion.copy(p),f.receiveShadow=!0,e.add(f)}return[[-.5,1,0],[.5,0,0],[3.5,1,0],[4.5,1,0],[7.5,0,0],[8.5,1,0],[10.5,1,0],[11.5,0,0]].forEach(([a,l])=>{let c=a/n*Math.PI*2,d=t/Math.cos(Math.PI/n)-.2,p=h(Math.sin(c)*d,-Math.cos(c)*d,1.72),f=l?new Ve(1,.33,.07):new Ve(1,.93,.86),m=new At(new Rt(.018,2.7,4,12),new Tn({color:f.clone().multiplyScalar(l?5:4)}));m.quaternion.copy(ue(90)),m.position.copy(p),e.add(m);let _=new At(new mn(1.7,3.4),new Tn({map:r,color:f.clone().multiplyScalar(.34),transparent:!0,blending:Fs,depthWrite:!1}));_.position.copy(p).multiplyScalar(.925),_.position.z=p.z,_.quaternion.copy(se(c*180/Math.PI+180).multiply(ue(90))),e.add(_),o.push(m)}),e}function yf(i){let e=new ft;i.add(e);let t=3.1,n=2.62,s=R=>new Dn(R),r=yi(512,512,(R,A)=>{R.fillStyle="#6d5a4d",R.fillRect(0,0,A,A);for(let I=0;I<420;I++){let D=14+Math.random()*90,T=Math.random()*A,M=Math.random()*A,C=Math.random()>.5?"255,225,200":"0,0,0",N=R.createRadialGradient(T,M,0,T,M,D);N.addColorStop(0,`rgba(${C},.05)`),N.addColorStop(1,`rgba(${C},0)`),R.fillStyle=N,R.fillRect(T-D,M-D,2*D,2*D)}});r.colorSpace=Kt;let o=$r(yi(1024,1024,(R,A)=>{let D=A/8;for(let T=0;T<8;T++){let M=-Math.random()*400;for(;M<A;){let C=380+Math.random()*260,N=.72+Math.random()*.5;R.fillStyle=`rgb(${70*N|0},${41*N|0},${25*N|0})`,R.fillRect(M,T*D,C,D);for(let F=0;F<26;F++){let H=T*D+Math.random()*D;R.strokeStyle=`rgba(${Math.random()>.5?"255,190,130":"20,8,2"},${.05+Math.random()*.09})`,R.lineWidth=.6+Math.random()*1.8,R.beginPath(),R.moveTo(M,H),R.bezierCurveTo(M+C*.3,H+5-Math.random()*10,M+C*.6,H+5-Math.random()*10,M+C,H),R.stroke()}R.fillStyle="rgba(0,0,0,.75)",R.fillRect(M,T*D,2,D),M+=C}R.fillStyle="rgba(0,0,0,.75)",R.fillRect(0,T*D,A,2.4)}}),5);o.colorSpace=Kt;let a=s({map:r,color:6974058,emissive:16777215,emissiveMap:r,emissiveIntensity:.13,roughness:.95}),l=s({color:9067064,roughness:.5}),c=s({color:2365973,roughness:.6}),d=s({color:4408138,roughness:.95}),p=s({color:8021590,roughness:.95,side:Mn}),f=s({color:2050594,roughness:.5,side:Mn}),m=s({color:9062954,roughness:.8}),_=(R,A,I,D)=>new Tn({color:new Ve(R,A,I).multiplyScalar(D)}),x=(R,A,I,D,T,M)=>{let C=new At(R,A);return C.position.set(I,D,T),M&&C.quaternion.copy(M),C.receiveShadow=!0,e.add(C),C},y=(R,A,I,D,T,M,C,N=.01)=>x(Da(R,A,I,N,N>.03?6:2),D,T,M,C);[[0,t,0],[t,0,-90],[0,-t,180],[-t,0,90]].forEach(([R,A,I])=>{let D=se(I).multiply(ue(90));x(new mn(2*t,n),a,R,A,n/2,D);let T=se(I),M=Ce(T,h(0,-.012,0));x(new mn(2*t,.1),c,R+M.x,A+M.y,.05,D);let C=Ce(T,h(0,-.05,0));x(new mn(2*t-.1,.022),_(1,.42,.14,3.4),R+C.x,A+C.y,n-.16,D)});let g=x(new mn(2*t,2*t),s({map:o,roughness:.46}),0,0,0);g.userData.floor=1,y(2.3,3,.012,s({color:2367775,roughness:1,bumpMap:$r(mf(128,60,200),9),bumpScale:1.6}),0,.1,.001,.004),y(1.9,.78,.24,d,-1.35,t-.5,.27,.08),y(1.9,.22,.62,d,-1.35,t-.17,.44,.09),[-1,1].forEach(R=>y(.2,.78,.46,d,-1.35+R*.95,t-.5,.3,.08)),y(.42,.16,.4,s({color:12081702,roughness:.95}),-1.9,t-.4,.56,.07);let b=yi(1024,256,(R,A,I)=>{R.font="820 210px Archivo, Arial Black, sans-serif",R.textBaseline="middle";let D=R.measureText("Kam").width,T=R.measureText("Life").width,M=(A-D-T)/2;R.shadowBlur=34,R.shadowColor="#fff",R.fillStyle="#fff",R.fillText("Kam",M,I/2+8),R.shadowColor="#ff6a1a",R.fillStyle="#ff7a2a",R.fillText("Life",M+D,I/2+8)});b.colorSpace=Kt,[[1.1,t-.03,0],[-1.1,-t+.03,180],[t-.03,-.9,-90],[-t+.03,.9,90]].forEach(([R,A,I])=>x(new mn(1.5,.375),new Tn({map:b,transparent:!0,color:new Ve(1.5,1.5,1.5),depthWrite:!1}),R,A,1.72,se(I).multiply(ue(90))));let w=yi(256,256,(R,A)=>{let I=R.createLinearGradient(0,0,0,A);I.addColorStop(0,"#1b2747"),I.addColorStop(1,"#c4703a"),R.fillStyle=I,R.fillRect(0,0,A,A),R.fillStyle="#0a0a10";for(let D=0;D<A;D+=22)R.fillRect(D,A-40-Math.random()*46,20,99);R.fillStyle="#ffcf8a";for(let D=0;D<26;D++)R.fillRect(Math.random()*A,A-8-Math.random()*46,3,3)});w.colorSpace=Kt,x(new mn(1.5,1.25),new Tn({map:w}),-t+.02,-.95,1.45,se(90).multiply(ue(90))),y(.05,.05,1.3,c,-t+.04,-.95,1.45),[-1,1].forEach(R=>{let A=new mn(.56,1.95,48,1),I=A.attributes.position;for(let D=0;D<I.count;D++)I.setZ(D,.035*Math.sin(I.getX(D)*58));A.computeVertexNormals(),x(A,p,-t+.1,-.95+R*.93,1.18,se(90).multiply(ue(90)))}),x(new De(.013,.013,2.6,12),c,-t+.1,-.95,2.17),y(.05,.86,2.05,l,t-.03,1.5,1.03),[.52,1.45].forEach(R=>y(.02,.6,R>1?.85:.7,c,t-.06,1.5,R)),x(new gn(.03,16,12),_(.9,.7,.4,.6),t-.1,1.15,1),x(new De(.17,.12,.32,28),m,-t+.5,t-.5,.16,ue(90));for(let R=0;R<15;R++){let A=R*2.4,I=.6+R*37%10/16,D=.12+R*53%10/34,T=new mn(.075,1,1,9),M=T.attributes.position;for(let C=0;C<M.count;C++){let N=M.getY(C)+.5;M.setX(C,M.getX(C)*Math.sin(Math.PI*Math.min(1,N*.92+.08))),M.setZ(C,-D*N*N*1.6),M.setY(C,N*I)}T.computeVertexNormals(),x(T,f,-t+.5,t-.5,.3,se(A*57).multiply(ue(90)))}let v=[h(0,1,0),h(1,0,0),h(0,-1,0),h(-1,0,0)].map(R=>{let A=new ft;return A.userData.n=R,A});return e.updateMatrixWorld(!0),[...e.children].forEach(R=>{let A=new In().setFromObject(R).getCenter(h(0,0,0)),I=v.map(T=>A.dot(T.userData.n)),D=Math.max(...I);D>t-.95&&!R.userData.floor&&v[I.indexOf(D)].add(R)}),v.forEach(R=>e.add(R)),e.sides=v,e.half=t,e}function _f(i){let e=new Ys,t=(r,o,a,l,c,d,p,f)=>{let m=new At(new ts(l,c,d),new Tn({color:new Ve(p).multiplyScalar(f)}));m.position.set(r,o,a),e.add(m)};e.background=new Ve(723466),t(-1.4,0,3.6,.7,5,.05,16774120,11),t(1.5,.4,3.6,.5,5,.05,16774120,8),t(-4.6,-1,1.6,.05,1.1,2.9,16777215,7),t(4.6,1,1.6,.05,.6,2.9,16777215,6),t(2.2,4.6,1.5,.6,.05,2.9,16742954,12),t(-2.6,4.4,1.5,.35,.05,2.9,16742954,9),t(1.6,-4.7,1.5,.4,.05,2.9,16777215,5),t(-2.4,-4.6,1.5,.4,.05,2.9,16742954,7),t(0,0,-.6,9,9,.05,1708816,1);let n=new Xs(i),s=n.fromScene(e,.02,.1,30,{position:h(0,0,1)}).texture;return n.dispose(),s}var Ua=class{constructor(e,t={}){this.rt=new Ot(512,512,{type:un,generateMipmaps:!0,minFilter:di}),this.cam=new Gt,this.on=!0;let n=256,s=$r(yi(n,n,o=>{o.fillStyle="#777",o.fillRect(0,0,n,n);for(let a=0;a<260;a++){let l=8+Math.random()*46,c=Math.random()*n,d=Math.random()*n,p=Math.random()>.5?255:0;for(let f of[-n,0,n])for(let m of[-n,0,n]){let _=o.createRadialGradient(c+f,d+m,0,c+f,d+m,l);_.addColorStop(0,`rgba(${p},${p},${p},.13)`),_.addColorStop(1,`rgba(${p},${p},${p},0)`),o.fillStyle=_,o.fillRect(c+f-l,d+m-l,2*l,2*l)}}}),1),r=this.m=new Dn({color:460295,roughness:.74,metalness:0});this.u={tR:{value:this.rt.texture},tC:{value:s},mR:{value:new Qe},k:{value:1}},r.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mR;varying vec4 vR;varying vec2 vF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wp=modelMatrix*vec4(position,1.);vR=mR*wp;vF=wp.xy;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tR,tC;uniform float k;varying vec4 vR;varying vec2 vF;`).replace("#include <color_fragment>","float cl=texture2D(tC,vF*.31).r*.6+texture2D(tC,vF*1.13).r*.4;diffuseColor.rgb*=.55+.9*cl;").replace("#include <opaque_fragment>",`vec2 ru=vR.xy/vR.w;vec3 ng=normalize(vViewPosition);float fr=.10+.75*pow(1.-clamp(dot(ng,normal),0.,1.),2.6);float lod=mix(4.4,1.9,smoothstep(.36,.62,cl));vec3 rf=textureLod(tR,ru,lod).rgb*.6+textureLod(tR,ru,lod+1.).rgb*.4;outgoingLight+=rf*fr*mix(.35,1.,smoothstep(.34,.62,cl))*k;
#include <opaque_fragment>`)},this.mesh=new At(new ha(5.3,64),r),this.mesh.receiveShadow=!0,e.add(this.mesh)}draw(e,t,n){if(this.u.k.value=this.on?1:0,!this.on)return;let s=this.cam,r=p=>h(p.x,p.y,-p.z);s.projectionMatrix.copy(n.projectionMatrix);let o=r(n.getWorldPosition(h(0,0,0))),a=r(n.getWorldDirection(h(0,0,0)));s.up.set(0,0,-1),s.position.copy(o),s.up.copy(r(h(0,1,0).applyQuaternion(n.quaternion))),s.lookAt(o.clone().add(a)),s.updateMatrixWorld(!0),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.u.mR.value.set(-.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.u.mR.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.u.mR.value.multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let l=e.clippingPlanes,c=e.shadowMap.autoUpdate;this.mesh.visible=!1,e.shadowMap.autoUpdate=!1,e.clippingPlanes=[new Wn(h(0,0,1),0)];let d=e.getRenderTarget();e.setRenderTarget(this.rt),e.clear(),e.render(t,s),e.setRenderTarget(d),e.clippingPlanes=l,e.shadowMap.autoUpdate=c,this.mesh.visible=!0}};function xf(i){let e=new gi({color:5592669,roughness:.46,metalness:.38,side:Mn,clearcoat:.35,clearcoatRoughness:.32}),t=i.groups.length,n=e.userData.u={heat:{value:new Float32Array(t)},tm:{value:0},burn:{value:.5},pump:{value:.006},pick:{value:0},lit:{value:-1},side:{value:0},air:{value:0},chest:{value:i.P.spine_05.y}},s=i.groups.indexOf("bone"),r=i.groups.indexOf("tendon"),o=i.groups.indexOf("shell");return e.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 shade;attribute vec3 rest,swell,g3,w3;uniform float heat[${t}];uniform float pump,lit,side,air,chest;varying float vH,vS,vG,vB,vK,vL;varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=heat[int(g3.x+.5)]*w3.x+heat[int(g3.y+.5)]*w3.y+heat[int(g3.z+.5)]*w3.z;vH*=side==0.?1.:mix(.0,1.,smoothstep(-.012,.012,rest.x*side));vS=shade.x;vB=shade.y;vG=g3.x;vL=step(abs(g3.x-lit),.5)*w3.x+step(abs(g3.y-lit),.5)*w3.y+step(abs(g3.z-lit),.5)*w3.z;vK=step(abs(g3.x-18.),.5)*w3.x+step(abs(g3.y-18.),.5)*w3.y+step(abs(g3.z-18.),.5)*w3.z;vP=rest;transformed+=swell*vH*pump;{vec3 rc=(rest-vec3(0.,chest,.12))/vec3(.15,.13,.13),bc=(rest-vec3(0.,chest-.2,.13))/vec3(.12,.11,.12);transformed+=swell*air*(.0085*exp(-dot(rc,rc))+.0065*exp(-dot(bc,bc)));}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float tm,burn,pick;varying float vH,vS,vG,vB,vK,vL;varying vec3 vP;float hh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,97.7)))*43758.5);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>","float isB=vB;float isS=clamp(vK*1.5,0.,1.);float ao=mix(vS,1.,isS);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.076,.084),isB);diffuseColor.rgb*=mix(.16,1.,ao*ao);float sel=vL;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),sel*.55);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.13,.05),clamp(vH*1.5,0.,1.));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectSpecular*=mix(.2,1.,ao)*(1.-.6*clamp(vH,0.,1.));reflectedLight.directSpecular*=1.-.55*clamp(vH,0.,1.);reflectedLight.indirectDiffuse*=mix(.35,1.,ao);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float nv=clamp(dot(normalize(vViewPosition),normalize(vNormal)),0.,1.);float fib=.72+.28*sin(vP.x*620.+ns(vP*vec3(60.,9.,60.))*9.);float run=ns(vec3(vP.x*22.,vP.y*13.-tm*.55,vP.z*22.));
float form=ao*ao*ao;float I=vH*(.22+.78*form)*(.38+.62*nv*nv)*mix(1.,fib,.42)*(.78+.44*run);vec3 fire=mix(vec3(.42,.012,.0),vec3(1.,.13,.008),smoothstep(.04,.5,I));fire=mix(fire,vec3(1.,.36,.05),smoothstep(.55,1.25,I*(.7+.5*burn)));totalEmissiveRadiance+=fire*I*(.85+.95*burn);`).replace("#include <opaque_fragment>",`outgoingLight=vec3(outgoingLight.r>0.?min(outgoingLight.r,9.):0.,outgoingLight.g>0.?min(outgoingLight.g,9.):0.,outgoingLight.b>0.?min(outgoingLight.b,9.):0.);
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if(pick>.5)gl_FragColor=vec4(vG/255.,0.,0.,1.);`)},e}var jt=Math.PI/180,yn=(i,e,t)=>i+(e-i)*t,as=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Na=(i,e)=>{let t=(e-i)%(2*Math.PI);return t>Math.PI&&(t-=2*Math.PI),t<-Math.PI&&(t+=2*Math.PI),i+t},qx=(i,e,t=1)=>{let n=.3*t,s=Math.cos(2*i+.5)*.03,r=h(0,0,e.leg-.06+s),o=(f,m)=>{f=(f%(2*Math.PI)+2*Math.PI)%(2*Math.PI);let _=f<Math.PI,x=_?f/Math.PI:(f-Math.PI)/Math.PI,y=_?yn(-n,n*1.15,x):yn(n*1.15,-n,as(x)),g=_?.069+Math.max(0,x-.62)*.42:.23*Math.cos(x*Math.PI*.5)*(1-x)+.069+.4*Math.sin(Math.PI*Math.pow(x,.72))*t;return{p:h(m*.085,y+.04,g),q:new Je().setFromAxisAngle(h(1,0,0),(_?yn(-10,52,Math.pow(x,2.4)):yn(64,-12,as(x)))*jt),toe:_&&x>.7?-(x-.7)*120:0,pole:h(.04,-1,.15)}},a=Math.sin(i+Math.PI/2),l=yn(5,13,t),c=yn(6,16,t),d=9*a*t,p=(f,m)=>{let _=yn(-8,yn(-60,30,(f+1)/2),Math.min(1,t*1.05))*jt,x=yn(98,78,(f+1)/2)*jt,y=.2,g=r.clone().add(Ce(ue(c),h(m*e.sx,0,e.su).applyAxisAngle(h(0,0,1),-d*jt))),b=h(m*y,-Math.sin(_),-Math.cos(_)).normalize(),w=_+Math.PI-x,v=h(-m*yn(.1,.34,(f+1)/2),-Math.sin(w),-Math.cos(w)).normalize(),R=g.clone().addScaledVector(b,e.UA),A=R.clone().addScaledVector(v,e.FA),I=R.clone().sub(g.clone().lerp(A,.5));return I.x*=m,{p:A,pole:I,grip:h(-.12,-Math.cos(w),Math.sin(w)),curl:1.05}};return{hip:r,T:l,C:c,neck:3,tw:d,poleWorld:!0,feet:{L:o(i,1),R:o(i+Math.PI,-1)},hands:{L:p(-a,1),R:p(a,-1)}}},Jr=i=>({q:i.nodes.map(e=>e.quaternion.clone()),p:i.nodes[0].position.clone()}),vf={jog(i,e){let t=this.off;return this.off=null,this.H=this.B.pose(qx(i,this.B.b,e)),this.off=t,this.H},plan(i,e){this.leave();let t=i.length,n=Math.min(2*Math.PI/Math.max(t,5),47*jt),s=-(t-1)/2*n+Math.PI/2;this.R0=e,this.at=-1,this.st=i.map((r,o)=>{let a=s+(t-1-o)*n;return{...r,a,pos:h(Math.cos(a)*e,Math.sin(a)*e,0),th:a+Math.PI/2+Math.PI-r.az*jt+0}}),this.st.forEach(r=>{let o=h(-Math.cos(r.a),-Math.sin(r.a),0);r.th=Math.atan2(o.x,-o.y)-r.az*jt,r.face=o}),this.seen=this.uAt=null,this.home&&this.lay(e)},lay(i){let e=this.st.filter(l=>!this.pin(l)),t=l=>this.st.some(c=>c.m[l]),n=t("door")?85:t("unit")?-30:null,s=e.length;if(n==null)return;let r=t("unit")?210:330,o=Math.min(47,(r-n)/Math.max(1,s-1)),a=Math.max(n,Math.min(r-(s-1)*o,125-(s-1)/2*o));e.forEach((l,c)=>{l.a=(a+(s-1-c)*o)*jt,l.pos=h(Math.cos(l.a)*i,Math.sin(l.a)*i,0),l.face=h(-Math.cos(l.a),-Math.sin(l.a),0),l.th=Math.atan2(l.face.x,-l.face.y)-l.az*jt})},pin(i){let e=this.fixed(i.m),t=i.U;return i.U=null,e?(i.a=Math.atan2(e.U.y,e.U.x),i.pos=e.pos,i.th=e.th,i.U=e.U,i.face=h(-Math.cos(i.a),-Math.sin(i.a),0),1):(t&&(i.pos=h(Math.cos(i.a)*this.R0,Math.sin(i.a)*this.R0,0),i.th=Math.atan2(i.face.x,-i.face.y)-i.az*jt),0)},raise(i){let e=this.st[i];if(!e||e.g)return;let t=this.g,n=this.kit,s=this.m,r=this.p,o=this.off,a=this.H,l=Jr(this.B);e.g=this.make(e.m,e.az),this.p=-1,this.put(0),e.kit=this.kit,e.snap=Jr(this.B),e.off=this.off,this.rest(e,0),this.world.add(e.g),e.g.position.copy(e.pos),e.g.quaternion.copy(se(e.th/jt)),Object.assign(this,{g:t,kit:n,m:s,p:r,off:o,H:a}),this.wear(l)},change(i,e){let t=this.st[i];t.old&&this.world.remove(t.old),t.old=t.g,Object.assign(t,e,{g:null,kit:null,snap:null,drop:null}),t.th=Math.atan2(t.face.x,-t.face.y)-t.az*jt,this.pin(t)},wear(i,e,t=0){let n=this.B.nodes;n.forEach((s,r)=>{e?s.quaternion.slerpQuaternions(i.q[r],e.q[r],t):s.quaternion.copy(i.q[r])}),n[0].position.copy(i.p),e&&n[0].position.lerp(e.p,t)},rest(i,e){let t=i.g.mv;if(i.hang){t.forEach(s=>{s.userData.stay||(s.visible=e>.5)});return}if(!i.held)return;if(i.drop==null){let s=i.g.quaternion.clone(),r=i.g.position.clone(),o=i.g.parent;i.g.removeFromParent(),i.g.position.set(0,0,0),i.g.quaternion.identity(),i.g.updateMatrixWorld(!0);let a=new In;t.forEach(l=>a.expandByObject(l)),i.drop=Math.max(0,a.min.z-.004),i.g.position.copy(r),i.g.quaternion.copy(s),o&&o.add(i.g)}let n=-i.drop*(1-e);t.forEach(s=>{s.position.z+=n-(s.dz||0),s.dz=n})},frame(i,e){this.world.quaternion.copy(se(-e/jt)),this.world.position.copy(i).negate().applyQuaternion(this.world.quaternion),this.world.updateMatrixWorld(!0),this.P=i.clone(),this.th=e},arrive(i){let e=this.st[i];this.raise(i),this.at=this.seen=i,this.g=e.g,this.kit=e.kit,this.m=e.m,this.off=e.off,this.st.forEach((t,n)=>{t.g&&this.rest(t,n===i?1:0),t.g&&t.g.mv.forEach(s=>{n===i&&(s.dz=0)})}),this.frame(e.pos,e.th),this.p=-1,this.put(0)},eye(i,e,t){let n=i.az*jt,s=i.el*jt,r=se(t/jt),o=i.c.clone?i.c.clone():h(...i.c),a=h(Math.sin(n)*Math.cos(s),-Math.cos(n)*Math.cos(s),Math.sin(s)).multiplyScalar(i.dist);return{c:o.clone().applyQuaternion(r).add(e),e:o.add(a).applyQuaternion(r).add(e)}},local(i,e){let t=this.world.quaternion,n=i.c.clone().applyQuaternion(t).add(this.world.position),s=i.e.clone().applyQuaternion(t).add(this.world.position).sub(n),r=s.length();return e.dist=r,e.el=Math.asin(s.z/r)/jt,e.az=Math.atan2(s.x,-s.y)/jt,e.c=[n.x,n.y,n.z],e},trip(i,e,t){let n=this.st[this.at]||null,s=this.st[i];this.raise(i);let r=Jr(this.B),o=n===s||!n,a=this.R0-1.02,l=n?n.a:s.a,c=Na(l,s.a),d=this.P?this.P.clone():s.pos.clone(),p=this.th??s.th,f=Math.sign(c-l)||1,m=Math.abs(c-l)*a,_=o?.42:.5,x=o?.12:m<.05?.3:Math.max(.5,m/2.15),y=.62,g=_+x+y,b=this.eye(e,d,p),w=this.eye(t,s.pos,s.th),v=V=>h(Math.cos(V)*a,Math.sin(V)*a,0),R=V=>{let te=h(-Math.sin(V)*f,Math.cos(V)*f,0);return Math.atan2(te.x,-te.y)},A=o?p:Na(p,R(l)),I=o?A:Na(A,A+(c-l)),D=Na(I,s.th),T=n&&n!==s?n:null,M=o?0:f*Math.min(.34,Math.abs(c-l)*.3),C=d.clone().add(h(-Math.sin(l)*f,Math.cos(l)*f,0).multiplyScalar(.62)),N=0,F=.6,H=0,X=this.B.b;return this.x=0,this.E=b,V=>{N+=V,s.old&&(s.g.visible=!1,N>_&&(this.world.remove(s.old),s.old=null));let te=N/g;if(this.seen=te<.5&&n?this.at:i,N>=g)return this.arrive(i),1;let G,de;F+=Math.max(V*1.1*Math.PI,H);let pe=le=>this.jog(F,le);if(N<_){let le=as(N/_),ae=v(l+M);G=o?d.clone().lerp(ae,le):d.clone().multiplyScalar((1-le)*(1-le)).addScaledVector(C,2*le*(1-le)).addScaledVector(ae,le*le),de=yn(p,A,le),pe(o?.5:.55+.45*le);let Le=Jr(this.B);this.wear(r,Le,le),T&&this.rest(T,1-as(N/_*2))}else if(N<_+x){let le=(N-_)/x,ae=yn(l+M,c-M,le);G=v(ae),de=yn(A,I,le),pe(o?.5:1)}else{let le=as((N-_-x)/y);G=v(c-M).lerp(s.pos,le),de=yn(I,D,le),pe(1-.6*le);let ae=Jr(this.B);this.wear(ae,s.snap,le),this.rest(s,as(le*2-.9))}this.B.group.updateMatrixWorld(!0),H=this.P?Math.min(.55,G.distanceTo(this.P)*Math.PI/.645):0,this.frame(G,de);let _e=as(te),Xe=G.clone().add(h(0,0,.82)),Ke=Math.sin(Math.PI*_e),$=b.c.clone().lerp(w.c,_e).lerp(Xe,Math.min(.95,Ke*1.9)),ne=b.e.clone().lerp(w.e,_e);return ne.sub($).multiplyScalar(1+.5*Math.min(1,Ke*1.5)).add($),ne.z=Math.max(ne.z,.95*Ke),this.E={c:$,e:ne},this.x=te,0}},clear(){if(!this.st)return;let i=this.cam.position,e=h(0,0,0),t=this.st[this.seen];if(t&&t.m.unit&&t.g)this.uAt=this.seen;else if(this.uAt==null||!this.st[this.uAt].g||!this.st[this.uAt].m.unit){let n=this.st.findIndex(s=>s.g&&s.m.unit);this.uAt=n<0?null:n}this.st.forEach((n,s)=>{if(!n.g)return;if(n.old){n.g.visible=!1;return}if(this.home&&n.m.unit&&s!==this.uAt){n.g.visible=!1;return}if(s===this.at&&!this.moving){n.g.visible=!0;return}n.U?e.copy(n.U).applyQuaternion(this.world.quaternion).add(this.world.position):n.g.getWorldPosition(e),e.z=i.z;let r=e.distanceTo(i),o=e.clone().setZ(0).length();n.g.visible=r>(this.home?1.5:2)&&!(o<Math.hypot(i.x,i.y)&&e.x*i.x+e.y*i.y>(this.home?.12:.72)*o*Math.hypot(i.x,i.y))})}};var J=(i,e,t)=>i+(e-i)*t,Oe=Math.PI/180,St=(i,e,t)=>i.clone().lerp(e,t),ir=h(1,0,0),Ee=i=>({L:i,R:{...i,grab:h(-i.grab.x,i.grab.y,i.grab.z)}}),ht=i=>({L:i(1),R:i(-1)}),zt=i=>i["fist.L"].clone().add(i["fist.R"]).multiplyScalar(.5),ni=(i=.14,e=0,t=10,n=0)=>ht(s=>({p:h(s*i,e,.069+n),q:se(s*t),pole:h(.25,-1,.1)})),Ge=(i,e,t,n=0)=>e.clone().add(Ce(ue(t),h(i.sx+n,0,i.su))),Mt=class i extends Fi{part(e){let t=new ft;return t.userData.moves=1,this.g.add(t),e&&e(new i(t)),t.to=(n,s)=>{t.position.copy(n),s&&t.quaternion.copy(s)},t}line(e,t){let n=this.part(s=>{s.add(new De(e,e,1,14),t).quaternion.copy(ue(90))});return n.set=(s,r)=>{let o=r.clone().sub(s),a=o.length();n.position.copy(s).add(r).multiplyScalar(.5),n.quaternion.copy(Ct(h(0,0,1),o)),n.scale.set(1,1,Math.max(a,.001))},n}foot(e,t,n=.1,s=.09){this.box(n,s,.016,"rubber",h(e,t,.008),null,.006)}post(e,t,n,s,r=.06,o=.07){this.box(r,o,s-n,"frame",h(e,t,(n+s)/2),null,.01)}bar(e,t,n=.06,s=.06){return this.beam(e,t,n,s)}rail(e,t,n,s,r=.06,o=.06){this.box(Math.abs(t-e),o,r,"frame",h((e+t)/2,n,s),null,.01)}stack(e,t,n=2.02,s=13,r=5){i.at={x:e,y:t,g:this.g},i.home&&(n=2.1,s=13);let o=.17;[-1,1].forEach(f=>{this.post(e+f*o,t,.05,n,.05,.09),this.tube(h(e+f*.07,t,.1),h(e+f*.07,t,n-.05),.009,"steel"),this.foot(e+f*o,t-.16),this.foot(e+f*o,t+.16),this.box(.06,.44,.05,"frame",h(e+f*o,t,.04),null,.01)}),this.rail(e-o-.025,e+o+.025,t,n,.06,.09),this.rail(e-o,e+o,t,.05,.05,.12);let a=(f,m)=>{f.box(.25,.125,.036,"dark",h(0,0,m*.041),null,.004),f.box(.05,.004,.012,m===r?"orange":"steel",h(0,-.0635,m*.041),null,.001)},l=.1;for(let f=0;f<s-r-1;f++){this.g.updateMatrixWorld();let m=new i(new ft);m.g.position.set(e,t,l+f*.041),this.g.add(m.g),a(m,0)}let c=this.part(f=>{for(let m=s-r-1;m<s;m++){let _=new ft;_.position.z=m*.041,f.g.add(_),new i(_).box(.25,.125,.036,"dark",null,null,.004),new i(_).box(.05,.004,.012,m===s-r-1?"orange":"steel",h(0,-.0635,0),null,.001)}f.box(.05,.05,.05,"steel",h(0,0,s*.041+.005),null,.006)}),d=this.line(.005,"cable");c.userData.stay=d.userData.stay=1;let p=l+s*.041+.03;return f=>{f=Math.max(0,Math.min(n-p-.12,f)),c.to(h(e,t,l+f)),d.set(h(e,t,p+f),h(e,t,n))}}tower(e,t,n=0){let s=Math.sign(e)||-1,r=e+s*.19,o=this.stack(n,r);[-1,1].forEach(p=>{}),this.post(n,e+s*.065,.05,2.02,.07,.05),this.box(.07,.2,.05,"frame",h(n,e+s*.12,.04),null,.008),this.box(.07,.2,.06,"frame",h(n,e+s*.12,2.02),null,.008),this.box(.1,.08,.13,"dark",h(n,e+s*.065,t),null,.01),this.box(.104,.02,.02,"orange",h(n,e+s*.03,t+.075),null,.004),[-1,1].forEach(p=>this.box(.008,.09,.07,"steel",h(n+p*.024,e+s*0,t),null,.003)),this.add(new De(.04,.04,.026,32),"dark",h(n,e,t),se(90)),this.add(new De(.012,.012,.06,20),"steel",h(n,e,t),se(90));let a=this.line(.0055,"cable"),l=h(n,e-s*.03,t),c=h(n,e,t),d=null;return{P:c,reset:()=>{d=null},pull:p=>{let f=p.distanceTo(c);d=d==null?f:Math.min(d,f),a.set(c.clone().add(p.clone().sub(c).normalize().multiplyScalar(.03)),p),o(f-d)}}}grip(e,t=.0165){this.add(new Rt(t,e,6,22),"rubber",h(0,0,0),se(90))}db(e=1){return this.part(t=>{t.tube(h(-.075*e,0,0),h(.075*e,0,0),.0155,"steel"),[-1,1].forEach(n=>{let s=(r,o,a,l)=>t.add(new De(o,o,a,6),l,h(n*r,0,0),se(90));s(.082*e,.042*e,.014*e,"dark"),s(.125*e,.061*e,.072*e,"dark"),s(.128*e,.0622*e,.013*e,"orange"),s(.166*e,.05*e,.012*e,"dark")})})}dbs(e=1){let t=this.db(e),n=this.db(e);return s=>{[[t,"L"],[n,"R"]].forEach(([r,o])=>{r.to(s["fist."+o],Ct(ir,s["kn."+o]))})}}bench(e,t,n,s=.29){let r=Math.abs(t-e),o=(e+t)/2;this.cushion(s,r,.075,h(0,o,n),ue(-90)),[e,t].forEach((a,l)=>{let c=l?-1:1,d=Math.sign(t-e)*c*.14;this.post(0,a+d,.05,n-.09,.07,.07),this.rail(-.21,.21,a+d,.03,.05,.07),[-1,1].forEach(p=>this.foot(p*.2,a+d))}),this.beam(h(0,e,n-.115),h(0,t,n-.115),.07,.05),this.beam(h(0,e+Math.sign(t-e)*.14,.06),h(0,t-Math.sign(t-e)*.14,.06),.06,.05)}};function sr(i,e,t,n={}){let s=t.hip,r=t.T||0,o=ue(r),a=Ce(o,h(0,0,1)),l=Ce(o,h(0,1,0)),c=-e.reach(s,h(0,0,-1),f=>Math.abs(f.x)<.2&&f.y>s.y-.1&&f.y<s.y+.14)+.008,d=s.z+c,p=s.y-.1;if(i.cushion(.4,n.seat||.36,.08,h(0,p+(n.sy||0),d),ue(-90)),i.post(0,p,.05,d-.1,.09,.09),!n.noback){let f=e.reach(s,l,y=>{let g=y.clone().sub(s).dot(a);return g>.15&&g<.5&&Math.abs(y.x)<.14})-.006,m=n.back||.66,_=s.clone().addScaledVector(l,f).addScaledVector(a,.12+m/2);i.cushion(.34,m,.08,_,o);let x=y=>s.clone().addScaledVector(l,f+.12).addScaledVector(a,y);return i.beam(x(.1),x(.12+m-.06),.08,.055),i.beam(h(0,p,d-.12),x(.14),.07,.055),{sz:d,sy:p,bb:x,d:f}}return{sz:d,sy:p}}function bf(i,e={}){let t=new Mt(i),n=.17;if(t.box(.44,.02,1.95,"dark",h(0,.075,1.05),null,.008),[-1,1].forEach(s=>t.box(.012,.024,1.9,"orange",h(s*.214,.075,1.05),null,.003)),t.box(.5,.2,.05,"frame",h(0,0,2.13),null,.012),e.top||(t.box(.07,.62,.07,"frame",h(0,-.28,2.14),null,.01),t.add(new De(.045,.045,.028,32),"dark",h(0,-.55,2.07),se(90)),[-1,1].forEach(s=>t.box(.008,.08,.12,"steel",h(s*.024,-.55,2.09),null,.003))),e.arms||[-1,1].forEach(s=>{let r=s*.33;t.beam(h(s*n,0,1.86),h(r+s*.03,0,1.86),.06,.07),t.add(new De(.045,.045,.05,32),"dark",h(r,0,1.86),se(90)),t.beam(h(r,0,1.86),h(r,.09,1.02),.045,.055),t.tube(h(r,.09,1.04),h(r,-.05,1.04),.0165,"rubber"),t.add(new gn(.019,20,14),"orange",h(r,-.055,1.04)),t.cushion(.1,.28,.05,h(r,.02,1.36),ue(4))}),e.bench){let s=new ft;s.position.set(e.bench*.78,-.06,0),s.rotation.z=e.bench*-.16,i.add(s);let r=new Mt(s);r.cushion(.36,.4,.08,h(0,-.2,.47),ue(-90)),r.cushion(.32,.62,.08,h(0,.07,.86),ue(-8)),r.post(0,-.12,.05,.38,.08,.08),r.beam(h(0,-.3,.06),h(0,.22,.06),.08,.06),r.beam(h(0,.02,.36),h(0,.16,1.05),.07,.05),[-1,1].forEach(o=>{r.foot(o*.17,-.27),r.foot(o*.17,.2)}),r.rail(-.19,.19,-.27,.035,.05,.06),r.rail(-.19,.19,.2,.035,.05,.06),r.beam(h(0,-.36,.39),h(0,-.5,.16),.045,.05),[[-.38,.41],[-.52,.15]].forEach(([o,a])=>{r.tube(h(-.2,o,a),h(.2,o,a),.012,"steel"),[-1,1].forEach(l=>r.add(new Rt(.046,.09,8,24),"pad",h(l*.13,o,a),se(90)))})}}var _i=Math.PI/180;function Kr(i,e=[]){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=[],r=o=>{if(!e.includes(o)){if(o.isMesh&&!o.material.transparent){let a=o.material.uuid+o.castShadow,l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let c in l.attributes)["position","normal","uv"].includes(c)||l.deleteAttribute(c);l.applyMatrix4(t.clone().multiply(o.matrixWorld)),n.has(a)||n.set(a,{m:o.material,s:o.castShadow,g:[]}),n.get(a).g.push(l),s.push(o)}o.children.forEach(r)}};r(i),s.forEach(o=>{o.parent.remove(o),o.geometry.dispose()}),n.forEach(o=>{let a=new At(rf(o.g),o.m);a.castShadow=o.s,a.receiveShadow=!0,i.add(a)})}var Qr=class{constructor(e,t={}){let n=this.R=new ia({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.still});n.shadowMap.enabled=!0,n.shadowMap.type=rh,n.toneMapping=Gr,n.toneMappingExposure=1.15,e.append(n.domElement),this.el=e;let s=this.S=new Ys;s.background=new Ve(394501),s.fog=new sa(460037,5,13),s.environment=_f(n),s.environmentIntensity=.66,Kr(this.gymG=gf(s)),this.floor=new Ua(s),this.world=new ft,s.add(this.world),this.world.add(this.gymG,this.floor.mesh),this.cam=new Gt(27,1,.1,30),this.cam.up.set(0,0,1);let r=this.key=new ga(16771798,78,9,.5,.7,2);r.position.set(-1.5,-1.6,3.9),r.target.position.set(0,0,.5),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.near=1,r.shadow.camera.far=8,r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.radius=4,this.rim=new Js(16747077,1.9),this.rim2=new Js(16777215,1.5),this.fill=new Js(16771804,.62),s.add(r,r.target,this.rim,this.rim2,this.fill,this.rim.target,this.rim2.target,this.fill.target),this.heatLight=new ya(16734740,0,1.6,2),s.add(this.heatLight),this.view={az:100,el:14,dist:3.4,c:h(0,0,.7)},this.dpr=Math.min(t.dpr||devicePixelRatio||1,2),this.bodies={},this.size()}place(e){if(!!this.home!=!!e){if(this.home=e,e&&!this.houseG){this.houseG=yf(this.S);let t=this.houseG.sides;Kr(this.houseG,t),t.forEach(n=>Kr(n)),this.world.add(this.houseG)}this.gymG.visible=this.floor.on=this.floor.mesh.visible=!e,this.houseG&&(this.houseG.visible=!!e),this.S.fog&&(this.S.background.set(e?1182729:394501),this.S.fog.near=e?40:5,this.S.fog.far=e?60:13),this.key.intensity=e?58:78,this.fill.intensity=e?.95:.62,this.S.environmentIntensity=e?.8:.66}}size(){let e=this.el.clientWidth||1,t=this.el.clientHeight||1,n=this.dpx=this.box?Math.min(this.dpr,1.6):this.dpr;this.R.setPixelRatio(n),this.R.setSize(e,t),this.R.domElement.style.width=this.R.domElement.style.height="100%",this.cam.aspect=e/t,this.lens(),this.fx&&this.fx.dispose();let s=new Ot(1,1,{type:un,samples:4}),r=this.fx=new Ea(this.R,s);r.setPixelRatio(n),r.setSize(e,t),r.addPass(new Aa(this.S,this.cam)),this.bloom=new js(new ie(e/2,t/2),.3,.6,1.25),r.addPass(this.bloom),r.addPass(new Ra)}lens(){let e=this.el.clientWidth||1,t=this.el.clientHeight||1,n=this.box;this.off_y=n?Math.round(t/2-n.top-n.h/2):0,this.off_x=n?Math.round(((n.right||0)-(n.left||0))/2):0,this.cam.fov=this.fov=n?2*Math.atan(Math.tan(13.5*_i)*t/n.h)/_i:27,n?this.cam.setViewOffset(e,t,this.off_x,this.off_y,e,t):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix()}async body(e,t){if(!this.bodies[e]){let n=await pf(t);if(n.mat=n.mesh.material=xf(n),e==="f"){let s=new gi({color:2302759,roughness:.6,metalness:.2}),r=new At(new gn(.043,40,28),s),o=new At(new fa(.026,.0065,12,40),new Dn({color:16738842,roughness:.5})),a=n.nodes[n.i("head")],l=n.P.head,c=h(0,1.493,.012);r.position.copy(c).sub(l),r.scale.set(1,.9,1),o.position.copy(h(0,1.468,.032)).sub(l),o.quaternion.setFromUnitVectors(h(0,0,1),h(0,.75,-.62).normalize()),r.castShadow=o.castShadow=!0,a.add(r,o)}this.bodies[e]=n}return this.bodies[e]}async set(e,t,n,s=0){await this.who(t,n),this.leave(),this.g=this.make(e,s),this.p=-1,this.put(0);let r=this.fixed(e);r&&this.frame(r.pos,r.th)}async who(e,t){let n=await this.body(e,t);this.B!==n&&(this.B&&this.S.remove(this.B.group),this.S.add(n.group)),this.B=n;let s=n.scale=.8/(n.TH+n.SH),r=n.P;n.b={TH:n.TH*s,SH:n.SH*s,UA:n.UA*s,FA:n.FA*s,arm:(n.UA+n.FA)*s,leg:.8+(r.foot_l.y-n.sole)*s,sx:r.upper_arm_l.x*s,su:(r.upper_arm_l.y-n.hipMid.y)*s}}leave(){this.st&&this.st.forEach(e=>e.g&&this.world.remove(e.g)),this.st=null,this.g&&this.g.removeFromParent(),this.g=null,this.world.position.set(0,0,0),this.world.quaternion.identity()}chrome(e,t,n){let s=t.unit,r=new ft;r.position.set(s[0],s[1],0),r.quaternion.copy(se(s[2])),e.add(r);let o=(n-s[2])*_i;bf(r,{top:s[3].includes("t"),arms:s[3].includes("a"),bench:s[3].includes("b")?Math.sin(o)>0?-1:1:0})}fixed(e){if(!this.home||!(e.unit||e.door))return null;let t=e.unit||[0,-.92,180],n=e.unit?h(.55,-2.5,0):h(3.07,1.5,0),s=((e.unit?180:270)-t[2])*_i;return{U:n,th:s,pos:n.clone().sub(h(t[0],t[1],0).applyQuaternion(se(s/_i)))}}make(e,t=0){let n=this.B;this.m=e,this.off=null;let s=new ft;this.S.add(s),Mt.at=null,Mt.home=!!this.home,this.kit=e.build(s,n,o=>{let a=e.pose(o,n.b);return this.solve(a),a},this.home),this.home&&e.unit&&this.chrome(s,e,t);let r=[];return s.traverse(o=>o.userData.moves&&r.push(o)),Kr(s,r),r.forEach(o=>Kr(o)),s.mv=r,s}put(e){if(e===this.p)return;this.p=e;let t=this.m.pose(e,this.B.b);this.H=this.solve(t),this.m.after(this.kit,t,this.H)}solve(e){let t=this.B,n=Object.entries(e.hands).filter(a=>a[1].grab);n.forEach(([a,l])=>{e.hands[a]={...l,p:l.grab.clone().add(this.off?.[a]||new U)}});let s=t.pose(e),r=()=>Math.max(...n.map(([a,l])=>l.grab.distanceTo(s["fist."+a]))),o=this.off?4:16;for(let a=0;n.length&&a<o&&r()>.003;a++)n.forEach(([l,c])=>e.hands[l].p.addScaledVector(c.grab.clone().sub(s["fist."+l]),.85)),s=t.pose(e);return n.length&&(this.off=Object.fromEntries(n.map(([a,l])=>[a,e.hands[a].p.clone().sub(l.grab)]))),t.lastH=s,s}heat(e){let t=this.B.mat.userData.u.heat.value;t.fill(0);let n=0;for(let a in e)t[this.B.groups.indexOf(a)]=e[a],n=Math.max(n,e[a]);let s=new U,r=new U,o=this.hot||["thigh_l","thigh_r","shin_l","shin_r"];o.forEach(a=>s.add(this.B.nodes[this.B.i(a)].getWorldPosition(r))),s.multiplyScalar(1/o.length),r.copy(this.cam.position).sub(s).normalize(),this.heatLight.position.copy(s).addScaledVector(r,.24),this.heatLight.intensity=n*.2}look(){let{az:e,el:t,dist:n,c:s}=this.view,r=e*_i,o=t*_i,a=h(Math.sin(r)*Math.cos(o),-Math.cos(r)*Math.cos(o),Math.sin(o)),l=h(Math.cos(r),Math.sin(r),0),c=this.cam,d=n;if(!this.home){let m=this.world.position,_=s.x-m.x,x=s.y-m.y,y=a.x*a.x+a.y*a.y,g=_*a.x+x*a.y,b=_*_+x*x-24,w=(-g+Math.sqrt(Math.max(0,g*g-y*b)))/y;d=Math.min(n,w)}let p=2*Math.atan(Math.tan((this.fov||27)*_i/2)*n/d)/_i;Math.abs(p-c.fov)>.01&&(c.fov=p,c.updateProjectionMatrix()),c.position.copy(s).addScaledVector(a,d),c.position.z=Math.max(.12,c.position.z),c.lookAt(s),c.updateMatrixWorld(!0);let f=(m,_,x,y)=>{m.position.copy(s).addScaledVector(a,y).addScaledVector(l,_),m.position.z+=x,m.target.position.copy(s)};f(this.rim,2.6,1.7,-2.4),f(this.rim2,-2.8,2.2,-1.6),f(this.fill,-1.5,1,3)}draw(e){let t=this.B.mat.userData.u;if(t.tm.value=e,this.look(),this.clear(),this.home&&this.houseG){let n=this.houseG.worldToLocal(this.cam.position.clone());this.houseG.sides.forEach(s=>{s.visible=n.dot(s.userData.n)<this.houseG.half-.12})}this.R.shadowMap.needsUpdate=!0,this.n=(this.n||0)+1,!this.home&&(!this.lazy||this.n%2)&&this.floor.draw(this.R,this.S,this.cam),this.fx.render()}pick(e,t){let n=this.B.mat.userData.u,s=this.el.clientWidth,r=this.el.clientHeight;this.prt||(this.prt=new Ot(1,1));let o=this.R.toneMapping,a=this.S.background;this.cam.setViewOffset(s,r,e+(this.off_x||0),t+(this.off_y||0),1,1),n.pick.value=1,this.R.toneMapping=ei,this.R.setRenderTarget(this.prt),this.S.background=null;let l=[];this.S.children.forEach(d=>{d!==this.B.group&&!d.isLight&&d.visible&&(l.push(d),d.visible=!1)}),this.R.setClearColor(0,0),this.R.clear(),this.R.render(this.S,this.cam);let c=new Uint8Array(4);return this.R.readRenderTargetPixels(this.prt,0,0,1,1,c),l.forEach(d=>d.visible=!0),this.R.setRenderTarget(null),this.S.background=a,this.R.toneMapping=o,n.pick.value=0,this.lens(),c[3]?this.B.groups[c[0]]:null}};Object.assign(Qr.prototype,vf);var Nn=h(0,.3,.42),rr=h(0,-.7071,.7071),Xx=h(0,.7071,.7071),Ph=-52,Ba=ue(Ph),jr=Ce(Ba,h(0,0,1)),eo=Ce(Ba,h(0,1,0)),xi=(i,e,t=0)=>Nn.clone().addScaledVector(rr,i).addScaledVector(Xx,e).add(h(t,0,0)),Yx=i=>({L:{...i,p:i.p},R:{...i,p:h(-i.p.x,i.p.y,i.p.z)}}),Fa={sole:.069,pose(i){let e=Xr(.775,.47,i),t=xi(e,.045);return{hip:Nn,T:Ph,C:Ph+3,neck:-30,feet:Object.fromEntries([["L",1],["R",-1]].map(([n,s])=>[n,{p:h(s*.145,t.y,t.z),q:se(s*10).premultiply(ue(-135)),pole:h(.36,.7,.7)}])),hands:Yx({p:h(.29,.13,.475),grip:h(0,.25,1),pole:h(.55,1,-.2)}),at:t.addScaledVector(rr,this.sole)}},build(i,e){let t=new Fi(i),n=e.pose(this.pose(.6)),s=e.reach(Nn,eo,b=>{let w=b.clone().sub(Nn).dot(jr);return w>.12&&w<.5&&Math.abs(b.x)<.14})-.006,r=ue(20),o=Ce(r,h(0,0,-1)),a=e.reach(Nn,o,b=>b.y>.12&&b.y<.5&&Math.abs(b.x)<.2&&b.clone().sub(Nn).dot(rr)<.12)-.008,l=e.reach(Nn,eo,b=>b.clone().sub(Nn).dot(jr)>.72)-.004;t.cushion(.44,.66,.085,Nn.clone().addScaledVector(eo,s).addScaledVector(jr,.4),Ba),t.cushion(.27,.19,.07,Nn.clone().addScaledVector(eo,l).addScaledVector(jr,.86),Ba);let c=Nn.clone().addScaledVector(o,a).add(h(0,-.06,0)).addScaledVector(Ce(r,h(0,1,0)),0);t.cushion(.42,.34,.085,c,r.clone().multiply(ue(-90)));let d=b=>Nn.clone().addScaledVector(eo,s+.14).addScaledVector(jr,b);t.beam(d(.06),d(.96),.09,.06),t.beam(d(.86),h(0,d(.86).y+.02,.05),.07,.06),t.beam(c.clone().addScaledVector(o,.12),h(0,c.y-.02,.05),.09,.07),t.beam(c.clone().addScaledVector(o,.125).add(h(0,-.1,0)),d(.1),.07,.05);let p=d(.86).y+.06,f=.345,m=xi(1.32,-.3).y;[-1,1].forEach(b=>{t.box(.075,p-m+.2,.06,"frame",h(b*f,(p+m)/2,.036),null,.012),[m-.06,p+.06].forEach(A=>t.box(.1,.09,.016,"rubber",h(b*f,A,.008),null,.006));let w=xi(-.2,-.3,b*f),v=xi(1.32,-.3,b*f);t.tube(w,v,.0225,"steel"),t.beam(xi(-.16,-.375,b*f),xi(1.3,-.375,b*f),.06,.05),[.02,.62,1.24].forEach(A=>t.box(.03,.05,.08,"frame",xi(A,-.338,b*f),ue(45),.005)),t.beam(v.clone().add(h(0,-.02,.03)),h(b*f,m-.02,.05),.07,.07);let R=xi(1.12,-.3,b*f);t.add(new De(.036,.036,.05,32),"rubber",R,Ct(h(0,1,0),rr)),t.add(new De(.037,.037,.012,32),"orange",R.clone().addScaledVector(rr,-.031),Ct(h(0,1,0),rr))}),[m-0,p].forEach(b=>t.box(2*f,.07,.055,"frame",h(0,b,.036),null,.01)),t.box(2*f,.06,.055,"frame",h(0,c.y-.02,.036),null,.01);let _=xi(1.29,-.3).add(h(0,-.03,.03));t.box(2*f+.07,.07,.07,"frame",_,null,.012),["L","R"].forEach(b=>{let w=n["kn."+b].clone();w.z<0&&w.negate();let v=n["fist."+b].clone().addScaledVector(w,-.022),R=Ct(h(0,1,0),w),A=v.clone().addScaledVector(w,-.07),I=h(v.x*1.02,v.y-.01,.2);t.add(new Rt(.0165,.105,6,24),"rubber",v,R),t.add(new De(.02,.02,.012,24),"orange",A,R),t.tube(A,I,.013,"steel"),t.beam(I.clone().add(h(0,0,.02)),h(Math.sign(v.x)*f,v.y-.01,.06),.05,.05)});let x=new ft;x.userData.moves=1,i.add(x),x.quaternion.copy(ue(45));let y=new Fi(x),g=.02;return y.box(.72,.5,g,"tread",h(0,0,g/2),null,.006),[-1,1].forEach(b=>{y.box(.03,.54,.05,"frame",h(b*.37,0,.018),null,.008),y.box(.05,.5,.05,"frame",h(b*.2,0,.045),null,.008),y.box(.03,.3,.36,"frame",h(b*f,-.2,.2),null,.012),y.box(.004,.03,.3,"orange",h(b*(f+.016),-.14,.2),null,.002),[.07,.33].forEach(R=>{y.add(new De(.042,.042,.1,32),"dark",h(b*f,-.345,R),ue(90)),y.add(new De(.0435,.0435,.014,32),"steel",h(b*f,-.345,R-.045),ue(90))}),y.tube(h(b*.36,-.07,.25),h(b*.62,-.07,.25),.024,"steel"),y.add(new De(.045,.045,.016,32),"dark",h(b*.395,-.07,.25),se(90));let w=new ft;w.position.set(0,-.07,.25),x.add(w);let v=new Fi(w);v.plate(b*.432),v.plate(b*.48),y.add(new De(.04,.04,.03,32),"orange",h(b*.52,-.07,.25),se(90))}),y.box(.76,.03,.05,"frame",h(0,.255,.018),null,.008),y.box(.76,.03,.05,"frame",h(0,-.255,.018),null,.008),y.box(.7,.07,.07,"frame",h(0,-.07,.25),null,.012),y.box(.7,.06,.06,"frame",h(0,.1,.09),null,.012),[-1,1].forEach(b=>y.beam(h(b*.2,.1,.1),h(b*.2,-.07,.24),.05,.05)),b=>{x.position.copy(b.at).add(Ce(ue(45),h(0,.045,0)))}},after:(i,e)=>i(e)};var or=h(0,0,-1),lt={pro:h(-1,0,0),sup:h(1,0,0),neu:h(0,-1,0)},ze=class extends Mt{constructor(e){super(e);let t=this.m;if(!t.wood){let n=s=>new Dn(s);t.wood=n({color:6964007,roughness:.55}),t.mat=n({color:1907484,roughness:.86,bumpMap:t.rubber.bumpMap,bumpScale:.6}),t.cloth=n({color:2369067,roughness:.9,bumpMap:t.rubber.bumpMap,bumpScale:.9}),t.towel=n({color:9275264,roughness:.98,bumpMap:t.rubber.bumpMap,bumpScale:1.4}),t.water=new gi({color:11125967,roughness:.08,metalness:0,transparent:!0,opacity:.5,clearcoat:1})}}mat_(e=0,t=1.85){this.box(.68,t,.014,"mat",h(0,e,.007),null,.005),[-1,1].forEach(n=>this.box(.68,.012,.0145,"orange",h(0,e+n*(t/2-.05),.0075),null,.002))}chair(e,t,n=1,s=.45){this.box(.42,.41,.032,"wood",h(e,t,s-.016),null,.012),[-1,1].forEach(r=>{this.tube(h(e+r*.19,t-n*.18,0),h(e+r*.175,t-n*.165,s-.03),.017,"wood"),this.tube(h(e+r*.19,t+n*.2,0),h(e+r*.175,t+n*.18,s-.02),.017,"wood"),this.tube(h(e+r*.175,t+n*.18,s-.02),h(e+r*.165,t+n*.235,s+.46),.016,"wood"),this.tube(h(e+r*.183,t-.17,.2),h(e+r*.183,t+.18,.2),.01,"wood")}),[.18,.31,.43].forEach(r=>this.box(.34,.018,.06,"wood",h(e,t+n*(.184+r*.115),s+r),null,.006)),this.tube(h(e-.18,t,.2),h(e+.18,t,.2),.01,"wood")}table(e,t){this.box(1.15,.68,.036,"wood",h(0,e,t-.018),null,.01),this.box(1,.54,.08,"wood",h(0,e,t-.075),null,.004),[-1,1].forEach(n=>[-1,1].forEach(s=>this.box(.06,.06,t-.04,"wood",h(n*.5,e+s*.28,(t-.04)/2),null,.006)))}bag(){return this.part(e=>{let t=e.box(.29,.17,.4,"cloth",h(0,0,-.26),null,.075);e.box(.23,.07,.21,"cloth",h(0,-.1,-.33),null,.034),e.box(.19,.004,.009,"orange",h(0,-.136,-.245),null,.001),e.box(.262,.176,.008,"orange",h(0,0,-.125),null,.003),[-1,1].forEach(n=>{e.tube(h(n*.09,0,-.075),h(n*.055,0,0),.011,"cloth"),e.box(.035,.014,.3,"cloth",h(n*.075,.094,-.25),null,.005)}),e.tube(h(-.06,0,0),h(.06,0,0),.0135,"cloth")})}bottle(){return this.part(e=>{let t=[[0,-.15],[.04,-.15],[.048,-.142],[.048,.06],[.044,.085],[.03,.115],[.015,.135],[.013,.15]].map(n=>new ie(...n));e.add(new ns(t,36),"water",h(.01,0,0),se(-90)).castShadow=!0,e.add(new De(.049,.049,.075,36,1,!0),"orange",h(-.03,0,0),se(90)),e.add(new De(.017,.017,.022,28),"orange",h(.168,0,0),se(90))})}bottles(){let e=this.bottle(),t=this.bottle();return n=>[[e,"L"],[t,"R"]].forEach(([s,r])=>s.to(n["fist."+r],Ct(ir,n["kn."+r])))}},Ht=(i,e=2,t=.12)=>({hip:h(0,0,i.leg-.014),T:e,neck:0,feet:ni(t)}),Oa=i=>ht(e=>({p:h(e*.165,i.y+.02,i.z+.07),flat:{dir:h(-.35,-.8,-.35),n:h(-1,0,-.2)},pole:h(1,.55,0)})),ar=(i,e=.3)=>ht(t=>({p:h(t*e,i,.05),flat:{dir:h(.12,-1,0),n:or},pole:h(1,.2,0)})),Zx=h(0,-.105,-.069),ka=(i,e,t=0)=>{let n=se(t).multiply(ue(e));return{p:i.clone().sub(Ce(n,Zx)),q:n,toe:e>0?-e:0}},Mf=(i,e)=>i.to(zt(e)),$x=(i,e,t,n)=>{let r=i+.04,o=t.leg-.069+t.su-.005,a=r+t.arm*.985,l=i+.19,c=Math.sqrt(o*o-(a-.127)**2),d=J(a,l,e),p=c-Math.sqrt(o*o-(d-.127)**2),f=h(0,p-c,d-.127).normalize(),m=Math.atan2(-f.y,f.z)/Oe;return{hip:h(0,c,.127).addScaledVector(f,t.leg-.074),T:m,neck:m-14,toein:16,feet:ht(x=>({p:h(x*.09,c,.127),q:ue(Math.min(88,m+2)),toe:-58,pole:h(.05,-.4,-1)})),hands:ht(x=>({p:h(x*n.x,-.02,r),flat:{dir:h(n.in||0,-1,0),n:or},pole:n.pole}))}},Ih=(i,e,t=.27)=>({pose:(n,s)=>$x(i||.014,n,s,{x:t,in:t<.2?.35:-.1,pole:t<.2?h(.2,.25,-1):h(.85,.25,-.8)}),build(n){let s=new ze(n);return e==="table"?s.table(-.27,i):e==="chair"?s.chair(-0,-.17,-1,i):s.mat_(.55,1.95),0},after(){}}),to=(i,e,t=73)=>{let n=J(3,t,i);return{hip:h(0,J(0,.2,i),J(e.leg-.014,e.leg-.07,i)),T:n,C:n-2,neck:n*.72,feet:ni(.115)}},Oi=(i,e=62)=>({hip:h(0,.17,i.leg-.075),T:e,C:e-3,neck:38,feet:ni(.13)}),vi=(i,e,t,n)=>h(t,n,e.z-Math.sqrt(Math.max(.05,(i.arm+.05)**2-(e.y-n)**2-(i.sx-t)**2))),wf=i=>({pose(e,t){let n=Oi(t),s=Ge(t,n.hip,n.T),r=ue(n.T),o=.045,a=vi(t,s,o,s.y+.03),l=s.clone().add(Ce(r,h(0,-.2,i?-.3:-.16)));return{...n,hands:Ee({grab:St(a,h(o,l.y,l.z),e),grip:lt.pro,pole:i?h(.35,.9,.2):h(1,.5,.35),scap:J(.3,-.5,e)})}},build:e=>new ze(e).bag(),after:(e,t,n)=>Mf(e,n)}),ln={squat:{pose(i,e){let t=J(3,36,i),n=h(0,J(-.01,.23,i),J(e.leg-.02,.44,i)),s=Ge(e,n,t);return{hip:n,T:t,neck:t*.35,feet:ht(r=>({p:h(r*.19,0,.069),q:se(r*22),pole:h(.45,-1,.1)})),hands:ht(r=>({p:h(r*.05,s.y-J(.24,.3,i),s.z-J(.12,.1,i)),grip:h(-.3,-.7,.6),pole:h(.7,.2,-1),curl:.55}))}},build(i){return new ze(i).mat_(.05,1.5),0},after(){}},splitchair:{pose(i,e){let t=h(0,J(.05,.13,i),J(e.leg-.045,.5,i)),n=J(5,13,i);return{hip:t,T:n,neck:n*.2,feet:{L:{p:h(.1,-.26,.069),q:se(4),pole:h(.1,-1,.1)},R:{p:h(-.1,.58,.5),q:ue(172),pole:h(.05,-1,-.6)}},hands:Oa(t)}},build(i,e,t){t(.5);let n=.5-e.reach(h(-.1,.63,.5),or,s=>s.y>.6&&s.x<-.02&&s.z<.6&&s.y<.9)+.004;return new ze(i).chair(-.05,.76,1,n),0},after(){}},lunge:{pose(i,e){let t=h(0,J(0,.2,i),J(e.leg-.02,.47,i)),n=J(2,9,i),s=Math.min(1,i*3),r=J(0,.62,i),o=Math.sin(Math.PI*Math.min(1,i))*.05*(1-i),a=ka(h(-.1,r-.105,.012+o),J(0,58,s));return a.pole=h(.05,-1,-.15),{hip:t,T:n,neck:2,feet:{L:{p:h(.1,0,.069),q:se(4),pole:h(.1,-1,.1)},R:a},hands:Oa(t)}},build(i){return new ze(i).mat_(.25,1.85),0},after(){}},bridge:{pose(i,e){let t=h(0,.45,.115),n=J(1,33,i)*Oe,s=t.clone().add(h(0,-Math.cos(n)*e.su,Math.sin(n)*e.su)),r=J(24,34,i)*Oe,o=e.leg-.085;return{hip:s,T:-90-n/Oe,C:-90-n/Oe*.7,neck:-84,feet:{L:{p:h(.1,-.42,.083),q:se(4),pole:h(.1,-.5,1)},R:{p:s.clone().add(h(-.1,-Math.cos(r)*o,Math.sin(r)*o)),pt:-6,pole:h(0,.4,1)}},hands:ar(.03)}},build(i){return new ze(i).mat_(.1,1.95),0},after(){}},towelcurl:{pose(i,e){let t=h(0,.45,.115),n=J(.2,.36,i),s=Math.asin((n-.115)/e.su),r=t.clone().add(h(0,-Math.cos(s)*e.su,Math.sin(s)*e.su)),o=J(-.72,-.33,i);return{hip:r,T:-90-s/Oe,C:-90-s/Oe*.7,neck:-84,y:o,feet:ht(a=>({p:h(a*.1,o,.118),q:ue(J(-66,-34,i)),pole:h(.05,-.3,1)})),hands:ar(.03)}},build(i){let e=new ze(i);return e.box(.68,.95,.014,"mat",h(0,.42,.007),null,.005),e.part(t=>{t.box(.42,.26,.022,"towel",null,null,.01),[-1,1].forEach(n=>t.box(.012,.262,.0225,"orange",h(n*.17,0,0),null,.003))})},after(i,e){i.position.set(0,e.y+.04,.012)}},pushtable:Ih(.76,"table"),pushchair:Ih(.46,"chair",.17),pushclose:Ih(0,"",.1),pike:{pose(i,e){let t=h(0,.72,.127),n=e.leg-.074,s=e.su,r=St(h(0,.08,.5),h(0,-.05,.25),i),o=r.clone().sub(t),a=o.length(),l=o.normalize(),c=Math.min((n*n-s*s+a*a)/(2*a),n),d=Math.sqrt(Math.max(0,n*n-c*c)),p=h(0,0,1).addScaledVector(l,-l.z).normalize(),f=t.clone().addScaledVector(l,c).addScaledVector(p,d),m=r.clone().sub(f),_=Math.atan2(-m.y,m.z)/Oe;return{hip:f,T:_,neck:_+8,toein:14,feet:ht(x=>({p:h(x*.1,t.y,t.z),q:ue(50),toe:-50,pole:h(.05,-1,-.4)})),hands:ht(x=>({p:h(x*.24,-.1,.052),flat:{dir:h(-.12,-1,0),n:or},pole:h(.8,.8,.4)}))}},build(i){return new ze(i).mat_(.3,1.7),0},after(){}},calf:{pose(i,e){let t=J(-20,38,i),n=o=>({...ka(h(o*.105,-.105,.162),t),pole:h(.1,-1,.1)}),s=n(1),r=h(0,0,s.p.z+e.leg-.069-.012);return{hip:r,T:1,neck:0,feet:{L:s,R:n(-1)},hands:{L:{p:h(e.sx+.03,0,r.z+e.su-e.arm+.012),grip:lt.neu,pole:h(.35,1,-.2),curl:.2},R:{p:h(-.33,-.24,1.06-.02),flat:{dir:h(.1,-1,0),n:or},pole:h(.5,.8,-.6)}}}},build(i,e,t,n){let s=new ze(i),r=n?"wood":"dark";return s.box(.62,.34,.15,r,h(0,-.23,.075),null,.012),s.box(.622,.012,.014,"orange",h(0,-.0635,.128),null,.004),s.box(.06,.06,1.03,n?r:"frame",h(-.36,-.36,.515),null,.01),s.box(.07,.62,.05,r,h(-.36,-.36,1.01),null,.012),s.box(.3,.3,.02,r,h(-.36,-.36,.01),null,.006),0},after(){}},bagrow:wf(0),bagrowclose:wf(1),onearmbag:{pose(i,e){let n=h(0,.24,e.leg-.085),s=Ge(e,n,64),r=ue(64),o=s.clone().add(Ce(r,h(.02,-.14,-.3)));return{hip:n,T:64,C:62,neck:42,feet:{L:{p:h(.14,.26,.069),q:se(10),pole:h(.2,-1,.1)},R:{p:h(-.13,.02,.069),q:se(-6),pole:h(.2,-1,.1)}},hands:{L:{grab:St(vi(e,s,e.sx+.01,s.y+.02),o,i),grip:lt.neu,pole:h(.2,.8,.6),scap:J(.4,-.5,i)},R:{p:h(-.17,s.y+.02,.5),flat:{dir:h(0,-1,0),n:or},pole:h(.7,.3,-.6)}}}},build(i,e,t){let n=new ze(i),s=t(0);return n.chair(-.17,e.lastH["wrist.R"].y-.05,-1,.462),n.bag()},after(i,e,t){i.to(t["fist.L"],se(90))}},curlbag:{pose(i,e){let t=Ht(e,2),n=Ge(e,t.hip,2),s=J(8,134,i)*Oe,r=n.clone().add(h(.03,-.03*i,-e.UA+.005)),o=e.FA+.066;return{...t,hands:Ee({grab:h(.05,r.y-.045-Math.sin(s)*o,r.z-Math.cos(s)*o+.01),grip:lt.sup,pole:h(.35,1,-.6)})}},build:i=>new ze(i).bag(),after(i,e,t){let n=zt(t);i.to(n,ue(-0))}},rdlbag:{pose(i,e){let t=to(i,e),n=Ge(e,t.hip,t.T);return{...t,hands:Ee({grab:vi(e,n,.045,Math.min(n.y+.02,J(-.17,-.2,i))),grip:lt.pro,pole:h(.5,1,-.2)})}},build:i=>new ze(i).bag(),after:(i,e,t)=>Mf(i,t)},lateralbottle:{pose(i,e){let t=Ht(e,3),n=Ge(e,t.hip,3),s=J(8,85,i)*Oe,r=e.arm+.02;return{...t,hands:Ee({grab:n.clone().add(h(Math.sin(s)*r,-.07-.03*i,-Math.cos(s)*r+.01)),grip:lt.neu,pole:h(.15,1,-.25)})}},build:i=>new ze(i).bottles(),after:(i,e,t)=>i(t)},rearflybottle:{pose(i,e){let t=Oi(e,66),n=Ge(e,t.hip,t.T),s=ue(t.T),r=J(3,82,i)*Oe,o=e.arm+.015;return{...t,neck:42,hands:Ee({grab:n.clone().add(Ce(s,h(Math.sin(r)*o,-Math.cos(r)*o,-.02))),grip:Ce(s,h(0,0,1)),pole:h(.3,.9,.1)})}},build:i=>new ze(i).bottles(),after:(i,e,t)=>i(t)}};var Lh=h(0,0,-1);var tn=i=>({build:e=>new ze(e).dbs(i),after:(e,t,n)=>e(n)}),Dh=(i,e,t=.07)=>Ee({grab:e.clone().add(h(t,0,-i.arm-.05)),grip:lt.neu,pole:h(.4,1,-.2)}),cr=(i,e)=>{let t=J(3,34,i),n=h(0,J(-.01,.21,i),J(e.leg-.02,.45,i));return{hip:n,T:t,neck:t*.35,feet:ht(s=>({p:h(s*.19,0,.069),q:se(s*22),pole:h(.45,-1,.1)})),s:Ge(e,n,t)}},Jx=(i=.27,e=.13)=>t=>{t.tube(h(-i,0,0),h(i,0,0),.0145,"steel"),[-1,1].forEach(n=>{t.tube(h(n*e,0,0),h(n*i,0,0),.0172,"rubber"),t.add(new De(.02,.02,.012,24),"orange",h(n*i,0,0),se(90))})},no=(i,e,t,n)=>({build(s){let r=new ze(s);return{t:r.tower(i,e),b:r.part(Jx(t,n))}},after(s,r,o){let a=zt(o);s.b.to(a),s.t.pull(a)}}),hr=(i,e)=>({build(t){let n=new ze(t),s=()=>n.line(.012,"cable");return{t:n.tower(i,e),l:s(),r:s(),e:[0,1].map(()=>n.part(r=>r.add(new gn(.021,20,14),"orange")))}},after(t,n,s){let r=zt(s),o=r.clone().add(t.t.P.clone().sub(r).normalize().multiplyScalar(n.rl||.17));["L","R"].forEach((a,l)=>{let c=s["fist."+a],d=c.clone().sub(o).normalize(),p=c.clone().addScaledVector(d,.06);t[l?"r":"l"].set(o,p),t.e[l].to(p)}),t.t.pull(o)}}),ls=(i,e=2)=>({build(t,n,s,r){let o=new ze(t),a=s(0),l=i==="door";l&&r?o.box(.05,.03,.05,"orange",h(0,-.885,2.045),null,.008):l&&(o.box(.86,.045,2.06,"wood",h(0,-.92,1.03),null,.006),[-1,1].forEach(f=>{o.box(.07,.09,2.13,"dark",h(f*.47,-.92,1.065),null,.006),[.55,1.5].forEach(m=>o.box(.5,.012,.72,"wood",h(0,-.892,m),null,.02))}),o.box(1.01,.09,.07,"dark",h(0,-.92,2.1),null,.006),o.tube(h(.33,-.86,1.02),h(.22,-.86,1.02),.011,"steel"),o.box(.05,.03,.05,"orange",h(0,-.885,2.05),null,.008));let c=[o.line(.0085,"orange"),o.line(.0085,"orange")],d=[0,1].map(()=>o.part(f=>{f.add(new Rt(.0165,.1,6,22),"rubber",null,se(90)),[-1,1].forEach(m=>f.add(new De(.02,.02,.01,24),"orange",h(m*.06,0,0),se(90)))})),p=i==="feet"?o.line(.0085,"orange"):null;return{L:c,gr:d,under:p}},after(t,n,s){["L","R"].forEach((r,o)=>{let a=o?-1:1,l=s["fist."+r],c=i==="door"?h(a*.02,-.87,2.04):i==="sole"?h(a*n.fx,n.fy,n.fz):h(a*(n.fx||.17),0,.02);t.gr[o].to(l,Ct(ir,s["kn."+r])),t.L[o].set(c,l)}),t.under&&t.under.set(h(-(n.fx||.17),0,.012),h(n.fx||.17,0,.012))}}),Uh=(i,e,t)=>{let n=J(9,-6,i),s=h(0,.34,.125),r=Ge(e,s,n),o=s.y-e.leg+.12;return{hip:s,T:n*.4,C:n,neck:0,feet:ht(a=>({p:h(a*.11,o,.125),q:ue(-72),pole:h(.1,-.2,1)})),fx:.11,fy:o-.075,fz:.175,hands:Ee({grab:t?St(h(.12,r.y-e.arm+.02,r.z-.24),h(.17,r.y-.14,r.z-.31),i):St(h(.2,r.y-e.arm+.02,r.z-.16),h(.34,r.y-.15,r.z-.14),i),grip:t?lt.neu.clone().set(0,-.15,1):lt.pro,pole:t?h(.15,.6,-1):h(1,.5,-.2),scap:J(.4,-.7,i)})}},An=i=>(e,t)=>{let n=Ht(t,2),s=Ge(t,n.hip,2),r=J(8,134,e)*Oe,o=s.clone().add(h(.055,-.03*e,-t.UA+.005)),a=t.FA+.066;return{...n,fx:.12,hands:Ee({grab:h(o.x+.02,o.y-Math.sin(r)*a,o.z-Math.cos(r)*a),grip:i,pole:h(.15,1,-.6)})}},Sf=(i,e)=>{let t=Ht(e,3),n=Ge(e,t.hip,3),s=J(9,85,i)*Oe,r=e.arm+.028;return{...t,fx:.12,hands:Ee({grab:n.clone().add(h(Math.sin(s)*r,-.06-.03*i,-Math.cos(s)*r+.01)),grip:lt.neu,pole:h(.15,1,-.25)})}},_n={goblet:{pose(i,e){let t=cr(i,e),n=t.s;return{...t,hands:Ee({grab:h(.034,n.y-.235,n.z-.17),grip:h(0,0,1),pole:h(.5,.1,-1)})}},build:i=>new ze(i).db(1.25),after(i,e,t){i.to(zt(t),er(90))}},frontsquat:{pose(i,e){let t=cr(i,e),n=t.s;return{...t,hands:Ee({grab:h(.17,n.y-.165,n.z+.035),grip:lt.neu,pole:h(.35,-.8,-1)})}},...tn(1)},cablesquat:{pose(i,e){let t=cr(i,e),n=t.s;return{...t,hands:Ee({grab:h(.1,n.y-.22,n.z-.2),grip:h(1,0,0),pole:h(.4,.4,-1)})}},...no(-.88,.13,.2,.04)},hipthrustdb:{pose(i,e){let t=Ef.pose(i,e),n=t.c.clone().add(Ce(ue(t.T),h(0,.045,0)));return{...t,c:n,hands:Ee({grab:n.clone().add(h(.196,0,.05)),grip:h(-1,0,-.35),pole:h(1,.5,-.4),curl:.7})}},build(i,e,t){let n=new ze(i);t(1);let s=.525-e.reach(h(0,.36,.525),Lh,o=>o.y>.18&&o.y<.5&&Math.abs(o.x)<.2)+.006,r=new ft;return i.add(r),r.position.set(0,.36,0),r.rotation.z=Math.PI/2,new ze(r).bench(-.5,.5,s,.32),n.db(1.3)},after:(i,e)=>i.to(e.c)},stepup:{pose(i,e){let n=Math.min(1,i*1.25),s=h(0,J(.06,-.2,Math.min(1,i*1.5)),J(e.leg-.03,.36+e.leg-.016,n)),r=J(12,2,i),o=Ge(e,s,r),a=i<.12?{p:h(-.1,.17,.069+i*.3),q:ue(i*90)}:{p:h(-.1,J(.19,-.2,(i-.12)/.88),J(.1,.36+.069,Math.min(1,(i-.12)/.6))+Math.sin(Math.PI*(i-.12)/.88)*.09),q:ue(J(11,0,i))};return{hip:s,T:r,neck:r*.3,feet:{L:{p:h(.1,-.22,.36+.069),q:se(4),pole:h(.1,-1,.1)},R:{...a,pole:h(.05,-1,0)}},hands:Dh(e,o)}},build(i,e,t,n){let s=new ze(i);return s.box(.62,.42,.36,n?"wood":"dark",h(0,-.26,.18),null,.014),s.box(.622,.012,.014,"orange",h(0,-.0545,.335),null,.004),s.box(.56,.36,.006,"rubber",h(0,-.26,.361),null,.002),s.dbs(1)},after:(i,e,t)=>i(t)},lungedb:{pose(i,e){let t=ln.lunge.pose(i,e);return{...t,hands:Dh(e,Ge(e,t.hip,t.T))}},...tn(1.05)},calfdb:{pose(i,e){let t=ln.calf.pose(i,e);return{...t,hands:Dh(e,Ge(e,t.hip,1),.06)}},build(i,e,t,n){let s=new ze(i);return s.box(.62,.34,.15,n?"wood":"dark",h(0,-.23,.075),null,.012),s.box(.622,.012,.014,"orange",h(0,-.0635,.128),null,.004),s.dbs(1.1)},after:(i,e,t)=>i(t)},floorpress:{pose(i,e){let t=h(e.sx,.42,.125),n=h(0,.42-e.su,.115);return{hip:n,T:-90,neck:-84,feet:ht(s=>({p:h(s*.16,n.y-.42,.069),q:se(s*8),pole:h(.15,-.4,1)})),hands:Ee({grab:St(h(.37,t.y-.14,e.FA+.13),h(.19,t.y-.03,t.z+e.arm+.03),i),grip:h(-1,.12,0),pole:h(1,-.55,-.8)})}},build(i){let e=new ze(i);return e.mat_(.1,1.95),e.dbs(1.05)},after:(i,e,t)=>i(t)},onearm:{pose:(i,e)=>ln.onearmbag.pose(i,e),build(i,e,t,n){let s=new ze(i);t(0);let r=e.lastH["wrist.R"].y;if(n)s.chair(-.17,r-.05,-1,.462);else{let o=new ft;i.add(o),o.position.set(-.17,0,0),new ze(o).bench(r-.95,r+.12,.462)}return s.db(1.15)},after:(i,e,t)=>i.to(t["fist.L"],Ct(ir,t["kn.L"]))},bentrow:{pose(i,e){let t=Oi(e),n=Ge(e,t.hip,t.T),s=ue(t.T);return{...t,hands:Ee({grab:St(vi(e,n,.2,n.y+.02),n.clone().add(Ce(s,h(.13,-.2,-.17))),i),grip:h(-1,.3,0),pole:h(1,.5,.4),scap:J(.3,-.5,i)})}},...tn(1.05)},dbpress:{pose(i,e){let t=Ht(e,1),n=Ge(e,t.hip,1);return{...t,hands:Ee({grab:St(h(.3,n.y-.06,n.z+.09),h(.205,n.y-0,n.z+e.arm+.03),i),grip:lt.pro,pole:h(1,-.3,-1)})}},...tn(1)},lateral:{pose:Sf,...tn(.85)},rearflydb:{pose(i,e){let t=Oi(e,66),n=Ge(e,t.hip,t.T),s=ue(t.T),r=J(3,82,i)*Oe,o=e.arm+.02;return{...t,neck:42,hands:Ee({grab:n.clone().add(Ce(s,h(Math.sin(r)*o,-Math.cos(r)*o,-.02))),grip:Ce(s,h(0,0,1)),pole:h(.3,.9,.1)})}},...tn(.8)},curldb:{pose:An(lt.sup),...tn(.95)},hammer:{pose:An(h(0,-.35,1)),...tn(.95)},overhead:{pose(i,e){let t=Ht(e,0),n=Ge(e,t.hip,0),s=J(118,8,i)*Oe,r=n.clone().add(h(-.06,-.07,e.UA*.96)),o=e.FA+.05;return{...t,neck:6,hands:Ee({grab:h(.034,r.y+Math.sin(s)*o,r.z+Math.cos(s)*o),grip:h(0,0,1),pole:h(.35,-1,.6)})}},build:i=>new ze(i).db(1.1),after:(i,e,t)=>{let n=zt(t);i.to(n,er(90))}},bridgedb:{pose(i,e){let t=h(0,.45,.115),n=J(1,33,i)*Oe,s=-90-n/Oe,r=t.clone().add(h(0,-Math.cos(n)*e.su,Math.sin(n)*e.su)),o=ue(s),a=r.clone().add(Ce(o,h(0,-.118,-.02)));return{hip:r,T:s,C:-90-n/Oe*.7,neck:-84,c:a,feet:ht(l=>({p:h(l*.14,-.42,.083),q:se(l*6),pole:h(.12,-.5,1)})),hands:Ee({grab:a.clone().add(h(.18,0,.05)),grip:h(-1,0,-.35),pole:h(1,.4,-.2),curl:.7})}},build(i){let e=new ze(i);return e.mat_(.1,1.95),e.db(1.2)},after:(i,e)=>i.to(e.c)},rowfloor:{pose:(i,e)=>Uh(i,e,1),build(i,e,t){let n=new ze(i),s=t(0),r=s.fy-.03;return[-1,1].forEach(o=>n.box(.15,.022,.3,"tread",h(o*.11,r,.16),ue(18),.006)),{t:n.tower(-1.02,.34),b:n.part(o=>{[-1,1].forEach(a=>{o.add(new Rt(.0165,.1,6,22),"rubber",h(a*.12,0,0),ue(90)),[-1,1].forEach(l=>o.tube(h(a*.12,0,l*.055),h(0,-.13,0),.006,"steel")),o.add(new De(.02,.02,.01,24),"orange",h(a*.12,0,.056),ue(90))})})}},after(i,e,t){let n=zt(t);i.b.to(n),i.t.pull(n.add(h(0,-.13,0)))}},benchpress:{pose(i,e){let n=h(e.sx,.3,.61),s=h(0,.3-e.su,.6),r=h(0,.95,.6+.42),o=n.y-.13,a=Math.hypot(r.y-o,0),l=.6+.17,c=.6+e.arm+.02,d=Math.asin((l-r.z)/a),p=Math.asin((c-r.z)/a),f=J(d,p,i);return{hip:s,T:-90,neck:-84,feet:ht(m=>({p:h(m*.24,s.y-.36,.069),q:se(m*12),pole:h(.3,-.7,.7)})),hands:Ee({grab:h(J(.3,.25,i),r.y-Math.cos(f)*a,r.z+Math.sin(f)*a),grip:lt.pro,pole:h(1,-.3,-.9)}),a:f/Oe,P:r,R:a}},build(i,e,t){let n=new ze(i),s=t(0),r=s.hip.z-e.reach(s.hip,Lh,l=>l.y>s.hip.y&&l.y<s.hip.y+.5&&Math.abs(l.x)<.14)+.008;n.bench(s.hip.y-.12,.62,r,.3),[-1,1].forEach(l=>{n.post(l*.44,s.P.y,.05,s.P.z+.06,.06,.08),n.box(.07,.6,.05,"frame",h(l*.44,s.P.y,.04),null,.01),n.foot(l*.44,s.P.y-.28),n.foot(l*.44,s.P.y+.28)}),n.rail(-.44,.44,s.P.y+.22,.04,.05,.07),n.beam(h(0,.5,.06),h(0,s.P.y+.3,.06),.07,.05);let o=n.stack(0,s.P.y+.42,1.7),a=n.part(l=>{[-1,1].forEach(c=>{l.beam(h(c*.5,.05,0),h(c*.5001,-s.R,0),.045,.055),l.tube(h(c*.5,-s.R,0),h(c*.4,-s.R,0),.013,"steel"),l.add(new Rt(.0165,.15,6,22),"rubber",h(c*.305,-s.R,0),se(90)),l.add(new De(.021,.021,.012,24),"orange",h(c*.4,-s.R,0),se(90))}),l.tube(h(-.52,0,0),h(.52,0,0),.022,"steel")});return a.position.copy(s.P),{arm:a,w:o,a0:s.a}},after(i,e){i.arm.quaternion.copy(ue(-e.a)),i.w(Math.abs(e.a-i.a0)*.007)}},pullover:{pose(i,e){let t=h(e.sx,.36,.125),n=h(0,.36-e.su,.115),s=J(96,17,i)*Oe,r=e.arm+.02;return{hip:n,T:-90,neck:-84,feet:ht(o=>({p:h(o*.16,n.y-.42,.069),q:se(o*8),pole:h(.15,-.4,1)})),hands:Ee({grab:h(.16,t.y+Math.cos(s)*r,t.z+.02+Math.sin(s)*r),grip:h(-1,0,0),pole:h(1,.1,.35)})}},build(i){let e=new ze(i);return e.mat_(.1,1.95),e.dbs(.9)},after:(i,e,t)=>i(t)},ohpbag:{pose(i,e){let t=Ht(e,1),n=Ge(e,t.hip,1),s=St(h(0,n.y-.25,n.z-.02),h(0,n.y-.05,n.z+e.arm-.02),i);return{...t,neck:J(0,-4,i),c:s,hands:ht(r=>({p:s.clone().add(h(r*.172,.03,-.09)),flat:{dir:h(0,J(-.45,-.1,i),1),n:h(-r,0,0)},pole:h(.7,-.2,-1)}))}},build:i=>new ze(i).bag(),after:(i,e)=>i.to(e.c.clone().add(h(0,0,.26)))},towelcurl1:{pose(i,e){let t=ln.towelcurl.pose(i,e),n=(-90-t.T)*Oe,s=e.leg-.085,r=(n/Oe+14)*Oe;return{...t,feet:{L:t.feet.L,R:{p:t.hip.clone().add(h(-.1,-Math.cos(r)*s,Math.sin(r)*s)),pt:-6,pole:h(0,.4,1)}}}},build:(i,e,t)=>ln.towelcurl.build(i,e,t),after:(i,e)=>ln.towelcurl.after(i,e)},pullthrough:{pose(i,e){let t=to(i,e,66),n=Ge(e,t.hip,t.T),s=J(-.13,.08,i);return{...t,feet:ni(.25,0,14),rl:.1,hands:Ee({grab:h(.035,s,Math.max(.42,n.z-Math.sqrt(Math.max(.1,(e.arm+.045)**2-(n.y-s)**2-.02)))),grip:h(0,.7,-.7),pole:h(.6,-.4,.4)})}},...hr(1.05,.13)},rdlcable:{pose(i,e){let t=to(i,e),n=Ge(e,t.hip,t.T);return{...t,hands:Ee({grab:vi(e,n,.17,Math.min(n.y+.02,J(-.13,-.17,i))),grip:lt.pro,pole:h(.5,1,-.2)})}},...no(-.95,.13,.27,.11)},upright:{pose(i,e){let t=Ht(e,2),n=Ge(e,t.hip,2);return{...t,hands:Ee({grab:St(h(.13,-.19,n.z-e.arm+0),h(.13,n.y-.17,n.z-.09),i),grip:lt.pro,pole:h(1,.15,J(-.2,.9,i))})}},...no(-.78,.13,.22,.06)},facepull:{pose(i,e){let t={...Ht(e,-3),neck:2},n=Ge(e,t.hip,-3);return{...t,rl:J(.2,.3,i),hands:Ee({grab:St(h(.06,n.y-e.arm+.03,n.z+.1),h(.21,n.y-.12,n.z+.13),i),grip:h(.1,.5,.86),pole:h(1,.35,-.05),scap:J(.3,-.6,i)})}},...hr(-1.15,1.78)},hack:{pose(i,e){let t=Kx(e),n=J(e.leg-.045,.47,i);return{hip:t.hip(n),T:lr,C:lr+1,neck:lr*.3,feet:ht(s=>({p:t.foot.clone().setX(s*.17),q:se(s*14).premultiply(ue(-Tf)),pole:h(.4,-1,.6)})),hands:Ee({grab:t.hip(n).add(Ce(ue(lr),h(.3,-.07,e.su+.03))),grip:h(0,-.85,.3),pole:h(.6,-.3,-1)}),s:n,su:e.su}},build(i,e,t){let n=new ze(i),s=t(.5),r=ue(lr),o=Ce(r,h(0,0,1)),a=Ce(r,h(0,1,0)),l=s.hip,c=e.reach(l,a,b=>{let w=b.clone().sub(l).dot(o);return w>.12&&w<.5&&Math.abs(b.x)<.14})-.004,d=s.feet.L.p.clone().setX(0),p=ue(-Tf),f=d.clone().add(Ce(p,h(0,-.05,-.069-.013)));n.box(.66,.44,.026,"tread",f,p,.006),n.box(.662,.014,.03,"orange",f.clone().add(Ce(p,h(0,-.215,.002))),p,.004),n.beam(f.clone().add(Ce(p,h(0,.16,-.05))),h(0,f.y+.2,.05),.5,.05),n.beam(f.clone().add(Ce(p,h(0,-.16,-.05))),h(0,f.y-.12,.05),.5,.05),n.box(.62,.5,.05,"frame",h(0,f.y+.04,.03),null,.01);let m=l.clone().addScaledVector(a,c+.19).addScaledVector(o,-.42-0),_=-m.z/o.z+.04,x=m.clone().addScaledVector(o,_),y=x.clone().addScaledVector(o,2);return[-1,1].forEach(b=>{n.tube(x.clone().setX(b*.23),y.clone().setX(b*.23),.022,"steel"),n.beam(h(b*.3,x.y,.05),h(b*.3,y.y+.05,.05),.07,.06),n.beam(h(b*.3,y.y,.05),y.clone().setX(b*.3),.07,.07),n.foot(b*.3,x.y),n.foot(b*.3,y.y)}),n.box(.67,.07,.07,"frame",y,r,.01),n.box(.67,.07,.07,"frame",x.clone().add(h(0,0,.02)),r,.01),n.beam(h(0,f.y+.25,.05),h(0,x.y,.05),.1,.06),n.part(b=>{let w=(v,R,A=0)=>Ce(r,h(A,R,v));b.cushion(.4,.78,.08,w(.28,c),r),b.box(.36,.05,.74,"frame",w(.28,c+.12),r,.01),[-1,1].forEach(v=>{b.add(new Rt(.05,.12,8,26),"pad",w(s.su+.115,c-.13,v*.15),r),b.beam(w(s.su+.17,c+.06,v*.15),w(s.su+.15,c-.13,v*.15),.045,.045),[.02,.56].forEach(I=>b.tube(w(I,c+.14,v*.18),w(I,c+.19,v*.23),.03,"dark")),b.tube(w(s.su+.03,c+.1,v*.21),w(s.su+.03,c+.08,v*.3),.0145,"steel"),b.tube(w(s.su+.03,c+.09,v*.3),w(s.su+.03,-.12,v*.3),.0165,"rubber"),b.tube(w(.42,c+.14,v*.18),w(.42,c+.14,v*.56),.024,"steel");let R=new ft;R.position.copy(w(.42,c+.14,v*.42)),b.g.add(R);let A=new ze(R);A.plate(0,.2,.045),A.plate(v*.05,.16,.036)})})},after:(i,e)=>i.to(e.hip)},lyingcurl:{pose(i,e){let n=h(0,.06,.62),s=h(0,n.y+e.TH*.998,.62-.02),r=J(3,112,i)*Oe,o=h(0,Math.cos(r),Math.sin(r)),a=s.clone().addScaledVector(o,e.SH);return{hip:n,T:88,C:86,neck:62,feet:ht(l=>({p:h(l*.1,a.y,a.z),pt:-8,pole:h(.02,.2,-1)})),hands:Ee({grab:h(.21,n.y-e.su-.02,.36),grip:lt.neu,pole:h(1,.7,.1)}),kn:s,a:r,dir:o}},build(i,e,t){let n=new ze(i),s=t(.5),r=s.hip.z-e.reach(s.hip,Lh,_=>_.y>-.5&&_.y<.12&&Math.abs(_.x)<.14)+.012,o=s.kn;n.bench(-.52,o.y-.1,r,.36),n.beam(h(0,-.38,.06),h(0,o.y+.42,.06),.08,.06),n.rail(-.24,.24,o.y+.42,.035,.05,.07),[-1,1].forEach(_=>n.foot(_*.22,o.y+.42));let a=.235;[-1,1].forEach(_=>{let x=e.lastH["fist.L"].y;n.tube(h(_*.21,x-.06,.36),h(_*.21,x+.06,.36),.0165,"rubber"),n.tube(h(_*.21,x+.06,.36),h(_*.05,x+.08,.4),.013,"steel")}),n.rail(0,a+.02,o.y-.16,r-.13,.05,.05),n.beam(h(a,o.y-.16,r-.13),h(a,o.y,o.z),.04,.05),n.add(new De(.05,.05,.032,36),"dark",h(a+.02,o.y,o.z),se(90)),n.add(new De(.028,.028,.038,28),"orange",h(a+.02,o.y,o.z),se(90));let l=.33*e.SH*e.scale/.39,c=h(0,-Math.sin(s.a),Math.cos(s.a)),d=o.clone().addScaledVector(s.dir,l),p=e.reach(d,c,_=>Math.abs(_.clone().sub(d).dot(s.dir))<.05&&Math.abs(_.x)<.2)+.044,f=n.part(_=>{_.beam(h(a+.045,0,0),h(a+.0451,l,0),.035,.05),_.beam(h(a+.045,l,0),h(a+.0451,l,p+.02),.035,.045),_.tube(h(-.2,l,p),h(a+.045,l,p),.014,"steel"),_.add(new Rt(.044,.27,8,26),"pad",h(0,l,p),se(90)),[-1,1].forEach(x=>_.add(new De(.03,.03,.012,28),"orange",h(x*.185,l,p),se(90)))});f.position.copy(o);let m=n.stack(0,o.y+.72,1.3,10,4);return{lev:f,w:m}},after(i,e){i.lev.quaternion.copy(ue(e.a/Oe)),i.w(e.a/Oe*.004)}},rdlband:{pose(i,e){let t=to(i,e),n=Ge(e,t.hip,t.T);return{...t,fx:.115,hands:Ee({grab:vi(e,n,.17,Math.min(n.y+.02,J(-.13,-.17,i))),grip:lt.pro,pole:h(.5,1,-.2)})}},...ls("feet")},curlband:{pose:An(lt.sup),...ls("feet")},lateralband:{pose:Sf,...ls("feet")},bandrow:{pose:(i,e)=>Uh(i,e,0),...ls("sole")},bandrowclose:{pose:(i,e)=>Uh(i,e,1),...ls("sole")},bandpull:{pose(i,e){let t=J(8,4,i),n={...Ht(e,t),hip:h(0,.12,e.leg-.02),neck:J(-4,0,i)},s=Ge(e,n.hip,t);return{...n,hands:Ee({grab:St(h(.24,s.y-.4,s.z+e.arm*.72),h(.33,s.y-.14,s.z-.08),i),grip:lt.pro,pole:h(.7,.2,-1)})}},...ls("door")},pushdownband:{pose(i,e){let t={...Ht(e,10),neck:4},n=Ge(e,t.hip,10),s=J(108,14,i)*Oe,r=n.clone().add(h(.03,.02,-e.UA+.005)),o=e.FA+.066;return{...t,hands:Ee({grab:r.clone().add(h(-.05,-Math.sin(s)*o,-Math.cos(s)*o)),grip:h(-1,0,-.6),pole:h(.1,1,-.6)})}},...ls("door")},pullapart:{pose(i,e){let t=Ht(e,1),n=Ge(e,t.hip,1),s=J(-10,84,i)*Oe,r=e.arm+.02;return{...t,hands:Ee({grab:n.clone().add(h(Math.sin(s)*r,-Math.cos(s)*r,-.05)),grip:h(0,0,1),pole:h(.6,.6,-.8),scap:J(.3,-.7,i)})}},build:i=>new ze(i).line(.0095,"orange"),after(i,e,t){let n=t["fist.L"],s=t["fist.R"],r=n.clone().sub(s).normalize();i.set(s.clone().addScaledVector(r,-.05),n.clone().addScaledVector(r,.05))}},legraise:{pose(i,e){let t=h(0,.45,.115),n=t.clone().add(h(0,-e.su,.01)),s=J(10,84,i)*Oe,r=e.leg-.074,o=J(0,5,i);return{hip:n,T:-90-o,C:-90,neck:-84,feet:ht(a=>({p:n.clone().add(h(a*.07,-Math.cos(s)*r,Math.sin(s)*r)),pt:-8,pole:h(0,.4,1)})),hands:ar(0,.22)}},build(i){return new ze(i).mat_(.1,1.95),0},after(){}},cablefly:{pose(i,e){let n={...Ht(e,9),neck:-2},s=Ge(e,n.hip,9),r=J(80,-13,i)*Oe,o=e.arm*.985;return{...n,hands:Ee({grab:h(Math.max(.028,s.x+Math.sin(r)*o),s.y-Math.cos(r)*o,s.z+J(-.04,-.2,i)),grip:h(0,0,1),pole:h(.7,.55,.15),scap:J(-.5,.4,i)})}},build(i){let e=new ze(i),t=[1,-1].map(s=>e.tower(.3,1.62,s*.98)),n=[0,1].map(()=>e.part(s=>{s.add(new Rt(.0165,.1,6,22),"rubber",h(0,0,0),ue(90)),[-1,1].forEach(r=>s.add(new De(.02,.02,.01,24),"orange",h(0,0,r*.058),ue(90)))}));return e.box(2.02,.06,.06,"frame",h(0,.42,2.05),null,.01),{t,h:n}},after(i,e,t){["L","R"].forEach((n,s)=>{let r=t["fist."+n];i.h[s].to(r),i.t[s].pull(r)})}},crunch:{pose(i,e){let t=h(0,.45-e.su,.12),n=J(-88,-60,i),s=ue(-90),r=h(0,-.62,.78).normalize(),o=t.clone().addScaledVector(r,J(.17,.36,i));return{hip:t,T:J(-90,-84,i),C:n,neck:J(-80,-34,i),feet:ht(a=>({p:h(a*.13,t.y-.5,.083),q:se(a*5),pole:h(.08,-.5,1)})),hands:ht(a=>({p:o.clone().add(h(a*.115,.06,.085)),flat:{dir:h(0,r.y,r.z),n:h(0,-r.z,r.y)},pole:h(1,.5,.2)}))}},build(i){return new ze(i).mat_(.1,1.95),0},after(){}}},lr=-32,Tf=-14,Kx=i=>{let e=ue(lr),t=Ce(e,h(0,0,1)),n=h(0,-.42,.33),s=n.clone().addScaledVector(Ce(e,h(0,1,0)),.2);return{foot:n,hip:r=>s.clone().addScaledVector(t,Math.sqrt(Math.max(.05,r*r-.04)))}},Ef,Af=i=>{Ef=i};var ur=(i=.165)=>({build(e){return new ze(e).part(n=>{n.tube(h(-.62,0,0),h(.62,0,0),.0142,"steel"),[-1,1].forEach(s=>{n.tube(h(s*.62,0,0),h(s*.84,0,0),.024,"steel"),n.add(new De(.034,.034,.02,28),"steel",h(s*.625,0,0),se(90)),n.plate(s*.665,i,.042),n.add(new De(.036,.036,.028,28),"orange",h(s*.71,0,0),se(90))})})},after:(e,t,n)=>e.to(zt(n))}),io={build:i=>new ze(i).bottles(),after:(i,e,t)=>i(t)},Nh=(i,e,t,n)=>({pose(s,r){let a=h(r.sx,.3,.555),l=h(0,.3-r.su,.545);return{hip:l,T:-90,neck:-84,feet:ht(c=>({p:h(c*.25,l.y-.36,.069),q:se(c*10),pole:h(.25,-.6,1)})),hands:Ee({grab:St(i(a,r),e(a,r),s),grip:t,pole:n})}}}),Bh=i=>({...i,build(e,t,n){let s=new ze(e),r=n(0);return s.bench(r.hip.y-.12,r.hip.y+.95,.435),i.build(e,t,n)}}),Rf=i=>({...i,feet:ht(e=>({p:h(e*.33,0,.069),q:se(e*42),pole:h(.95,-1,.1)}))}),Cf=(i,e)=>{let t=Ht(e,2),n=Ge(e,t.hip,2),s=J(10,86,i)*Oe,r=e.arm+.02;return{...t,hands:Ee({grab:h(.17,n.y-Math.sin(s)*r,n.z-Math.cos(s)*r),grip:lt.pro,pole:h(1,.4,-.3)})}},za=[(i,e)=>h(.37,i.y-.13,i.z+.24),(i,e)=>h(.2,i.y-.03,i.z+e.arm+.02)],Fh={splitdb:{pose(i,e){let t=Yt.split.pose(i,e);return{...t,feet:{L:t.feet.L,R:{...t.feet.R,p:h(-.1,.58,.5)}}}},build(i,e,t){t(.5);let n=.5-e.reach(h(-.1,.63,.5),h(0,0,-1),r=>r.y>.6&&r.x<-.02&&r.z<.6&&r.y<.9)+.004,s=new ze(i);return s.chair(-.05,.76,1,n),s.dbs(1.05)},after:(i,e,t)=>i(t)},bbsquat:{pose(i,e){let t=cr(i,e),n=t.s;return{...t,hands:Ee({grab:h(.36,n.y+.045,n.z+0),grip:lt.pro,pole:h(.5,.9,-.9)})}},...ur(.205)},bbrdl:{pose:(i,e)=>Yt.rdl.pose(i,e),...ur(.205)},bbrow:{pose:(i,e)=>_n.bentrow.pose(i,e),...ur()},bbcurl:{pose:An(lt.sup),...ur(.12)},bbpress:{...Nh((i,e)=>h(.36,i.y-.08,i.z+.285),(i,e)=>h(.29,i.y-.04,i.z+e.arm-.01),lt.pro,h(1,-.6,-.5)),...Bh(ur(.205))},bbohp:{pose(i,e){let t=Ht(e,1),n=Ge(e,t.hip,1);return{...t,neck:-4,hands:Ee({grab:St(h(.26,n.y-.14,n.z+.06),h(.27,n.y-.02,n.z+e.arm-.01),i),grip:lt.pro,pole:h(.8,-.5,-1)})}},...ur(.12)},benchdb:{...Nh(za[0],za[1],h(-1,.12,0),h(1,-.55,-.8)),...Bh(tn(1.05))},flydb:{pose(i,e){let t=Nh(za[0],za[1],lt.neu,h(1,0,0)).pose(i,e),n=.555,s=h(e.sx,.3,n),r=J(78,6,i)*Oe,o=e.arm*.97;return{...t,hands:Ee({grab:h(s.x+Math.sin(r)*o-J(0,.1,i),s.y-.05,s.z+Math.cos(r)*o),grip:h(0,-1,0),pole:h(.8,0,-1)})}},...Bh(tn(.9))},ropepush:{pose(i,e){let t={...Ht(e,9),neck:4},n=Ge(e,t.hip,9),s=J(108,12,i)*Oe,r=n.clone().add(h(.03,.02,-e.UA+.005)),o=e.FA+.066;return{...t,rl:.2,hands:Ee({grab:r.clone().add(h(J(-.13,-.02,i),-Math.sin(s)*o,-Math.cos(s)*o)),grip:h(0,-.35,1),pole:h(.1,1,-.6)})}},...hr(-.72,1.9)},ropecurl:{pose(i,e){let t=An(h(0,-.35,1))(i,e);return{...t,rl:.18,hands:Ee({grab:(()=>{let n=Ge(e,t.hip,2),s=J(12,128,i)*Oe,r=e.FA+.066;return h(.085,n.y-.03*i-Math.sin(s)*r,n.z-e.UA-Math.cos(s)*r)})(),grip:h(0,-.35,1),pole:h(.15,1,-.6)})}},...hr(-.95,.13)},ropeover:{pose(i,e){let t=Ht(e,12),n=Ge(e,t.hip,12),s=J(112,26,i)*Oe,r=n.clone().add(h(-.05,-.21,e.UA*.92)),o=e.FA+.05;return{...t,neck:8,rl:.2,feet:{L:{p:h(.1,-.24,.069),q:se(4),pole:h(.1,-1,.1)},R:{p:h(-.1,.24,.1),q:ue(18),toe:-18,pole:h(.05,-1,0)}},hip:h(0,0,e.leg-.05),hands:Ee({grab:h(.055,r.y+Math.sin(s)*o,r.z+Math.cos(s)*o),grip:h(0,.3,1),pole:h(.35,-1,.6)})}},...hr(1.05,.55)},straightarm:{pose(i,e){let t={...Ht(e,16),neck:4},n=Ge(e,t.hip,16),s=J(112,12,i)*Oe,r=e.arm+.02;return{...t,hands:Ee({grab:h(.19,n.y-Math.sin(s)*r,n.z-Math.cos(s)*r),grip:lt.pro,pole:h(1,.2,.2),scap:J(.3,-.4,i)})}},...no(-1.05,1.95,.27,.13)},sumodb:{pose(i,e){let t=Rf(cr(i*.92,e)),n=t.s;return{...t,T:t.T*.5,hands:Ee({grab:h(.034,Ge(e,t.hip,t.T*.5).y-.05,Ge(e,t.hip,t.T*.5).z-e.arm-.02),grip:h(0,0,1),pole:h(.6,.5,0)})}},build:i=>new ze(i).db(1.25),after(i,e,t){i.to(zt(t),er(90))}},sumo:{pose(i,e){let t=ln.squat.pose(i*.92,e);return{...Rf(t)}},build:ln.squat.build,after(){}},calf1:{pose(i,e){let t=ln.calf.pose(i,e),n=t.hip;return{...t,feet:{L:{...t.feet.L,p:t.feet.L.p.clone().setX(.05)},R:{p:h(-.09,.3,n.z-e.leg+.24),q:ue(50),pole:h(.05,-1,-.3)}}}},build:ln.calf.build,after(){}},bridge2:{pose(i,e){return{..._n.bridgedb.pose(i,e),hands:ar(.03)}},build(i){return new ze(i).mat_(.1,1.95),0},after(){}},pushfloor:{pose:(i,e)=>{let t=ln.pushclose.pose(i,e);return{...t,hands:ht(n=>({...t.hands[n>0?"L":"R"],p:h(n*.29,-.02,t.hands.L.p.z),flat:{dir:h(-.1,-1,0),n:h(0,0,-1)},pole:h(.85,.25,-.8)}))}},build:ln.pushclose.build,after(){}},curlbottle:{pose:An(lt.sup),...io},hammerbottle:{pose:An(h(0,-.35,1)),...io},pressbottle:{pose:(i,e)=>_n.dbpress.pose(i,e),...io},rowbottle:{pose:(i,e)=>_n.bentrow.pose(i,e),...io},curlalt:{pose(i,e){let t=An(lt.sup)(i,e),n=An(lt.sup)(0,e);return{...t,hands:{L:t.hands.L,R:n.hands.R}}},...tn(.95)},trikick:{pose(i,e){let t=Oi(e,64),n=Ge(e,t.hip,t.T),s=ue(t.T),r=n.clone().add(Ce(s,h(.05,.03,-e.UA))),o=Ce(s,h(0,0,-1)),a=St(h(0,-.3,-1).normalize(),o,i).normalize();return{...t,hands:Ee({grab:r.addScaledVector(a,e.FA+.066),grip:h(0,a.z,-a.y),pole:h(.2,1,.8)})}},...tn(.8)},lyingext:{pose(i,e){let t=_n.floorpress.pose(1,e),n=h(e.sx,.42,.125),s=J(118,6,i)*Oe,r=e.FA+.06,o=h(0,Math.sin(s),Math.cos(s));return{...t,hands:Ee({grab:h(n.x+.01,n.y+.02+o.y*r,n.z+e.UA+o.z*r),grip:h(0,-o.z,o.y),pole:h(.25,-1,.35)})}},build:_n.floorpress.build,after:_n.floorpress.after},overbag:{pose(i,e){let t=_n.overhead.pose(i,e),n=t.hands.L.grab;return{...t,hands:Ee({...t.hands.L,grab:h(.05,n.y,n.z),grip:lt.pro})}},build:i=>new ze(i).bag(),after:(i,e,t)=>i.to(zt(t),ue(48))},donkey:{pose(i,e){let t=e.leg*.5,n=h(0,.28,t+.055),s=82,r=Ge(e,n,s),o=(a,l)=>{let c=l*Oe;return{p:h(a,n.y+Math.sin(c)*t,n.z-Math.cos(c)*t).add(h(0,Math.cos(c)*t*.92,Math.sin(c)*t*.92+(l<1?.03:0))),q:ue(J(150,176,l/88)),pole:h(0,Math.sin(c),-Math.cos(c))}};return{hip:n,T:s,C:s-2,neck:58,feet:{L:o(.1,J(0,88,i)),R:o(-.1,0)},hands:ht(a=>({p:h(a*.19,r.y-.02,.052),flat:{dir:h(0,-1,0),n:h(0,0,-1)},pole:h(.5,.9,0)}))}},build(i){return new ze(i).mat_(.2,1.85),0},after(){}},calffloor:{pose(i,e){let t=r=>({...ka(h(r*.105,-.105,.014),J(0,40,i)),pole:h(.1,-1,.1)}),n=t(1),s=h(0,0,n.p.z+e.leg-.069-.012);return{hip:s,T:1,neck:0,feet:{L:n,R:t(-1)},hands:Oa(s)}},build(i){return new ze(i).mat_(-.1,1.2),0},after(){}},bentrowclose:{pose(i,e){let t=Oi(e),n=Ge(e,t.hip,t.T),s=ue(t.T);return{...t,hands:Ee({grab:St(vi(e,n,.17,n.y+.02),n.clone().add(Ce(s,h(.03,-.17,-.3))),i),grip:h(0,-1,.1),pole:h(.25,.9,.3),scap:J(.3,-.5,i)})}},...tn(1.05)},uprightdb:{pose:(i,e)=>{let t=_n.upright.pose(i,e),n=t.hands.L.grab;return{...t,hands:Ee({...t.hands.L,grab:h(.165,n.y,n.z)})}},...tn(.95)},uprightbag:{pose:(i,e)=>{let t=_n.upright.pose(i,e),n=t.hands.L.grab;return{...t,hands:Ee({...t.hands.L,grab:h(.05,n.y-.04,n.z)})}},build:i=>new ze(i).bag(),after:(i,e,t)=>i.to(zt(t))},frontraise:{pose:(i,e)=>Cf(i,e),...tn(.85)},frontbottle:{pose:(i,e)=>Cf(i,e),...io},crosshammer:{pose(i,e){let t=h(0,-.35,1),n=An(t)(i,e),s=An(t)(0,e),r=n.hands.L.grab.clone();return r.x-=.19*i*i,{...n,hands:{L:{...n.hands.L,grab:r,pole:h(.35,1,-.6)},R:s.hands.R}}},...tn(.95)},curlrev:{pose:(i,e)=>({...An(lt.pro)(i*.9,e),fx:.12}),build:(...i)=>Yt.curlcable.build(...i),after:(...i)=>Yt.curlcable.after(...i)},pulldownclose:{pose(i,e){let t=Yt.pulldown.pose(i,e),n=Ge(e,t.hip,t.T);return{...t,hands:Ee({grab:St(h(.14,n.y-.1,n.z+e.arm+.03),h(.14,n.y-.24,n.z-0),i),grip:lt.sup,pole:h(.15,-.3,-1)})}},build:(...i)=>Yt.pulldown.build(...i),after:(...i)=>Yt.pulldown.after(...i)},pulloverbag:{pose(i,e){let t=_n.pullover.pose(i,e),n=J(94,20,i)*Oe,s=e.arm+.13,r=h(0,Math.cos(n),Math.sin(n)),o=h(0,.44,.14).addScaledVector(r,s);return{...t,c:o,u:r,hands:ht(a=>({p:o.clone().addScaledVector(r,-.09).setX(a*.172),flat:{dir:r,n:h(-a,0,0)},pole:h(1,.1,.35)}))}},build(i){let e=new ze(i);return e.mat_(.1,1.95),e.bag()},after:(i,e)=>i.to(e.c.clone().addScaledVector(e.u,-.26),ue(180-Math.atan2(e.u.y,e.u.z)/Oe))},sumobag:{pose:(i,e)=>{let t=Fh.sumodb.pose(i,e),n=t.hands.L.grab;return{...t,hands:Ee({...t.hands.L,grab:h(.045,n.y,n.z),grip:lt.pro})}},build:i=>new ze(i).bag(),after:(i,e,t)=>i.to(zt(t),se(0))}};var Xn={pro:h(-1,0,0),sup:h(1,0,0),neu:h(0,-1,0),up:h(0,0,1)},Oh=(i,e=2,t=.12,n=0)=>({hip:h(0,n,i.leg-.014),T:e,neck:0,feet:ni(t)}),so=(i=-6,e=.1,t=.5,n=-.33,s=.17)=>({hip:h(0,e,t),T:i,neck:i*.3,feet:ni(s,n)});var Yt={legpress:Fa,calfpress:{sled:1,pose(i,e){let t=h(0,.3,.42),n=h(0,-.7071,.7071),s=h(0,.7071,.7071),r=t.clone().addScaledVector(n,e.leg-.069-.012).addScaledVector(s,.02),o=J(-22,38,i),a=ue(-135+o),l=r.clone().add(Ce(a,h(0,-.105,-.069)));return{...Fa.pose(0),feet:ht(c=>({p:h(c*.115,r.y,r.z),q:se(c*6).premultiply(a),toe:-o,pole:h(.2,.7,.7)})),at:l.addScaledVector(s,-.045+.2)}},build(i,e,t){return Fa.build(i,e,t)},after:(i,e)=>i(e)},hipthrust:{pose(i,e){let t=J(33,-2,i)*Oe,n=h(0,.36,.525),s=n.clone().add(h(0,-Math.cos(t)*e.su,-Math.sin(t)*e.su)),r=-90+t/Oe,o=Ce(ue(r),h(0,-1,0)),a=Ce(ue(r),h(0,0,-1)),l=s.clone().addScaledVector(o,.135).addScaledVector(a,-.02);return{hip:s,T:r,C:r-3,neck:J(-30,-58,i),feet:ht(c=>({p:h(c*.17,-.42,.069),q:se(c*14),pole:h(.3,-.6,1)})),hands:Ee({grab:l.clone().add(h(.3,0,0)),grip:Xn.pro,pole:h(1,.5,-.5)}),c:l}},build(i,e,t){let n=new Mt(i),s=t(1),r=.525-e.reach(h(0,.36,.525),h(0,0,-1),l=>l.y>.18&&l.y<.5&&Math.abs(l.x)<.2)+.006,o=.36;return n.cushion(1,.36,.085,h(0,o,r),ue(-90)),[-.36,.36].forEach(l=>{n.post(l,o,.05,r-.09,.07,.07),n.box(.07,.5,.05,"frame",h(l,o,.04),null,.01),n.foot(l,o-.21),n.foot(l,o+.21)}),n.rail(-.36,.36,o,.17,.06,.05),n.rail(-.42,.42,o,r-.115,.05,.06),n.part(l=>{l.tube(h(-.66,0,0),h(.66,0,0),.0145,"steel"),[-1,1].forEach(c=>{l.tube(h(c*.66,0,0),h(c*1.02,0,0),.025,"steel"),l.add(new De(.036,.036,.022,28),"steel",h(c*.665,0,0),se(90)),l.plate(c*.705,.225,.05),l.plate(c*.75,.16,.034),l.add(new De(.038,.038,.03,28),"orange",h(c*.79,0,0),se(90))}),l.add(new De(.043,.043,.36,32),"pad",h(0,0,0),se(90)),[-1,1].forEach(c=>l.add(new De(.0435,.0435,.012,32),"orange",h(c*.174,0,0),se(90)))})},after:(i,e)=>i.to(e.c)},split:{pose(i,e){let t=h(0,J(.05,.13,i),J(e.leg-.045,.5,i)),n=J(6,15,i),s=Ge(e,t,n);return{hip:t,T:n,neck:n*.25,feet:{L:{p:h(.1,-.26,.069),q:se(4),pole:h(.1,-1,.1)},R:{p:h(-.1,.6,.5),q:ue(172),toe:0,pole:h(.05,-1,-.6)}},hands:Ee({grab:s.clone().add(h(.07,0,-e.arm-.05)),grip:Xn.neu,pole:h(.4,1,-.2)})}},build(i,e,t){let n=new Mt(i);t(.5);let s=-e.reach(h(-.1,.63,.5),h(0,0,-1),o=>o.y>.6&&o.x<-.02&&o.z<.6&&o.y<.95)+.5+.004,r=new ft;return i.add(r),r.position.set(0,.72,0),r.rotation.z=Math.PI/2,new Mt(r).bench(-.45,.45,s),n.dbs(1.05)},after:(i,e,t)=>i(t)},rdl:{pose(i,e){let t=J(3,73,i),n=h(0,J(0,.2,i),J(e.leg-.014,e.leg-.07,i)),s=Ge(e,n,t);return{hip:n,T:t,C:t-2,neck:t*.72,feet:ni(.115),hands:Ee({grab:h(.17,Math.min(s.y+.02,J(-.13,-.15,i)),s.z-Math.sqrt(Math.max(.1,(e.arm+.055)**2-(s.y-Math.min(s.y+.02,J(-.13,-.15,i)))**2))),grip:h(-1,.25,0),pole:h(.5,1,-.2)})}},build(i){return new Mt(i).dbs(1.12)},after:(i,e,t)=>i(t)},legext:{kind:"ext"},legcurl:{kind:"curl"},kickback:{pose(i,e){let t=h(.02,0,e.leg-.02),n=J(-10,44,i)*Oe,s=e.leg-.069-.02,r=t.clone().add(h(-.12,Math.sin(n)*s,-Math.cos(n)*s));return{hip:t,T:24,C:20,neck:8,feet:{L:{p:h(.09,-.02,.069),q:se(6),pole:h(.1,-1,.1)},R:{p:r,pt:-4,pole:h(.1,-1,-.3)}},hands:Ee({grab:h(.17,-.6,1.13),grip:Xn.pro,pole:h(.6,.6,-1)})}},build(i){let e=new Mt(i),t=e.tower(-.8,.13);e.tube(h(-.27,-.6,1.13),h(.27,-.6,1.13),.0165,"rubber"),[-1,1].forEach(s=>{e.tube(h(s*.27,-.6,1.13),h(s*.17,-.95,1.13),.0165,"steel"),e.add(new gn(.019,20,14),"orange",h(s*.27,-.6,1.13))});let n=e.part(s=>{s.add(new De(.052,.049,.07,32,1,!0),"pad",h(0,0,0),ue(90)),s.add(new De(.0525,.052,.012,32,1,!0),"orange",h(0,0,0),ue(90))});return{t,c:n}},after(i,e,t){let n=t["knee.R"].clone().sub(t["foot.R"]).normalize(),s=t["foot.R"].clone().addScaledVector(n,.075);i.c.to(s,Ct(h(0,0,1),n)),i.t.pull(s.clone().add(h(0,-.05,0)))}},chestpress:{pose(i,e){let t=so(-8),n=Ge(e,t.hip,t.T),s=n.y-.13,r=n.y-(e.arm+.035),o=h(0,(s+r)/2,1.86),a=1.86-(n.z-.13),l=Math.asin((s-o.y)/a),c=Math.asin((r-o.y)/a),d=J(l,c,i);return{...t,hands:Ee({grab:h(J(.27,.235,i),o.y+Math.sin(d)*a,o.z-Math.cos(d)*a),grip:Xn.pro,pole:h(1,.45,-.55)}),a:d/Oe,P:o,R:a}},build(i,e,t){let n=new Mt(i),s=t(0),r=sr(n,e,s),o=s.P,a=.56,l=n.stack(0,.94,1.9),c=.4;[-1,1].forEach(p=>{n.post(p*c,a,.05,o.z+.08,.07,.08),n.box(.07,1.2,.05,"frame",h(p*c,.32,.04),null,.01),n.foot(p*c,-.24),n.foot(p*c,.88),n.beam(h(p*c,a,o.z+.05),h(p*c,o.y-.05,o.z+.05),.07,.07),n.beam(h(p*c,a,o.z-.28),h(p*c,.14,o.z+.03),.05,.05),n.add(new De(.048,.048,.06,32),"dark",h(p*(c+.02),o.y,o.z-.02),se(90))}),n.rail(-c,c,a,o.z+.05,.07,.08),n.rail(-c,c,.84,.04,.05,.07),n.beam(h(0,r.sy,.06),h(0,.86,.06),.08,.06),n.beam(r.bb(.6),h(0,a,1.25),.07,.055),n.rail(-c,c,a,1.25,.06,.06);let d=n.part(p=>{[-1,1].forEach(f=>{p.beam(h(f*.455,0,0),h(f*.455,1e-4,-s.R+0),.045,.06),p.tube(h(f*.45,0,-s.R),h(f*.34,0,-s.R),.013,"steel"),p.add(new Rt(.0165,.13,6,22),"rubber",h(f*.265,0,-s.R),se(90)),p.add(new De(.021,.021,.012,24),"orange",h(f*.347,0,-s.R),se(90))}),p.tube(h(-.47,0,0),h(.47,0,0),.022,"steel")});return d.position.copy(o).add(h(0,0,0)),{arm:d,lift:l,a0:t(0).a}},after(i,e){i.arm.quaternion.copy(ue(e.a)),i.lift(Math.abs(e.a-i.a0)*.012)}},shoulderpress:{pose(i,e){let t=so(-7),n=Ge(e,t.hip,t.T),s=h(0,.72,n.z+.3),r=n.z+.12,o=n.z+e.arm+.03,a=n.y-.05,l=Math.hypot(s.y-a,r-s.z),c=Math.asin((r-s.z)/l),d=Math.asin((o-s.z)/l),p=J(c,d,i);return{...t,hands:Ee({grab:h(J(.27,.235,i),s.y-Math.cos(p)*l,s.z+Math.sin(p)*l),grip:Xn.pro,pole:h(1,-.2,-1)}),a:-(p-c)/Oe,c0:h(.27,a,r),P:s}},build(i,e,t){let n=new Mt(i),s=t(0),r=sr(n,e,s,{back:.74}),o=s.P,a=n.stack(0,1,1.72);[-1,1].forEach(c=>{n.post(c*.4,o.y,.05,o.z+.06,.07,.08),n.box(.07,1.3,.05,"frame",h(c*.4,.4,.04),null,.01),n.foot(c*.4,-.2),n.foot(c*.4,1),n.add(new De(.05,.05,.05,32),"dark",h(c*.46,o.y,o.z),se(90))}),n.rail(-.4,.4,o.y,.62,.07,.07),n.beam(h(0,r.sy,.06),h(0,1,.06),.08,.06),n.beam(r.bb(.5),h(0,o.y,.62),.07,.055),n.rail(-.36,.36,1,.04,.05,.07);let l=n.part(c=>{let d=s.c0.clone().sub(o).setX(0);[-1,1].forEach(p=>{c.beam(h(p*.47,0,0),h(p*.47,d.y+.02,d.z),.05,.065),c.tube(h(p*.47,d.y,d.z),h(p*.35,d.y,d.z),.013,"steel"),c.add(new Rt(.0165,.13,6,22),"rubber",h(p*.265,d.y,d.z),se(90)),c.add(new De(.021,.021,.012,24),"orange",h(p*.347,d.y,d.z),se(90))}),c.tube(h(-.49,0,0),h(.49,0,0),.024,"steel")});return l.position.copy(o),{arm:l,lift:a}},after(i,e){i.arm.quaternion.copy(ue(e.a)),i.lift(Math.abs(e.a)*.0085)}},pecdeck:{rear:0},rearfly:{rear:1},pulldown:{pose(i,e){let t=J(-2,-15,i),n={...so(t,.12,.5,-.3,.15),neck:J(-14,-10,i)},s=Ge(e,n.hip,t);return{...n,hands:Ee({grab:St(h(.36,s.y-.1,s.z+e.arm-.03),h(.36,s.y-.2,s.z-.02),i),grip:Xn.pro,pole:h(.55,.1,-1)})}},build(i,e,t){let n=new Mt(i),s=t(.5),r=sr(n,e,s,{noback:1}),o=s.hip.z+e.reach(s.hip,h(0,0,1),d=>d.y<-.12&&d.y>-.24&&d.z<.8)+.055,a=n.stack(0,-.95,2.1);n.box(.07,.95,.07,"frame",h(0,-.5,2.12),null,.01),[-1,1].forEach(d=>n.add(new Rt(.052,.13,8,26),"pad",h(d*.14,-.18,o),se(90))),n.tube(h(-.26,-.18,o),h(.26,-.18,o),.012,"steel"),n.post(0,-.42,.05,o-.06,.07,.07),n.beam(h(0,-.42,o-.08),h(0,-.18,o),.05,.04),n.beam(h(0,r.sy,.05),h(0,-.86,.05),.09,.06),n.rail(-.24,.24,r.sy+.12,.035,.05,.07),[-1,1].forEach(d=>n.foot(d*.22,r.sy+.12)),n.add(new De(.045,.045,.028,32),"dark",h(0,-.08,2.04),se(90)),[-1,1].forEach(d=>n.box(.008,.08,.12,"steel",h(d*.024,-.08,2.06),null,.003));let l=n.part(d=>{d.tube(h(-.3,0,0),h(.3,0,0),.0145,"steel"),[-1,1].forEach(p=>{let f=h(p*.3,0,0),m=h(p*.52,0,-.1);d.tube(f,m,.0145,"steel"),d.add(new gn(.0145,20,14),"steel",f);let _=St(f,m,.3),x=St(f,m,.95);d.tube(_,x,.0175,"rubber"),d.add(new De(.02,.02,.012,24),"orange",_,Ct(h(0,1,0),x.clone().sub(_)))}),d.box(.02,.012,.06,"steel",h(0,0,.035),null,.004)}),c=n.line(.0055,"cable");return{bar:l,c,lift:a}},after(i,e,t){let n=zt(t);n.z+=.028,i.bar.to(n),i.c.set(n.clone().add(h(0,0,.06)),h(0,-.12,2.04)),i.z??=n.z,i.z=Math.max(i.z,n.z),i.lift(i.z-n.z)}},rowwide:{wide:1},rowclose:{wide:0},lateralcable:{pose(i,e){let t=Oh(e,2),n=Ge(e,t.hip,2),s=J(-14,86,i)*Oe,r=e.arm+.028;return{...t,hands:{L:{grab:n.clone().add(h(Math.sin(s)*r,-.13-.02*i,-Math.cos(s)*r+.01)),grip:h(-.1,-1,.05),pole:h(.15,1,-.25)},R:{p:h(-.165,.02,t.hip.z+.07),flat:{dir:h(-.35,-.8,-.35),n:h(-1,0,-.2)},pole:h(1,.55,0)}}}},build(i,e,t){let n=new ft;i.add(n),n.rotation.z=-Math.PI/2,n.position.set(0,-.13,0),n.updateMatrixWorld(!0);let s=new Mt(n).tower(-.78,.14),r=new Mt(i).part(o=>jx(o));return{t:s,d:r,h:n}},after(i,e,t){let n=t["fist.L"],s=i.h.localToWorld(i.t.P.clone()),r=s.clone().sub(n).normalize(),o=n.clone().addScaledVector(r,.075);i.d.to(n,new Je().setFromRotationMatrix(Qx(t["kn.L"],r))),i.t.pull(i.h.worldToLocal(o))}},curlcable:{pose(i,e){let t=Oh(e,2),n=Ge(e,t.hip,2),s=J(8,138,i)*Oe,r=n.clone().add(h(.035,0-.03*i,-e.UA+.005)),o=e.FA+.066;return{...t,hands:Ee({grab:r.clone().add(h(-0,-Math.sin(s)*o,-Math.cos(s)*o)),grip:Xn.sup,pole:h(.12,1,-.6)})}},build(i){let e=new Mt(i);return{t:e.tower(-.85,.13),b:e.part(t=>{t.tube(h(-.27,0,0),h(.27,0,0),.0145,"steel"),[-1,1].forEach(n=>{t.tube(h(n*.13,0,0),h(n*.27,0,0),.0172,"rubber"),t.add(new De(.02,.02,.012,24),"orange",h(n*.27,0,0),se(90))})})}},after(i,e,t){let n=zt(t);i.b.to(n),i.t.pull(n)}},pushdown:{pose(i,e){let t={...Oh(e,9),neck:4},n=Ge(e,t.hip,9),s=J(108,14,i)*Oe,r=n.clone().add(h(.03,.02,-e.UA+.005)),o=e.FA+.066;return{...t,hands:Ee({grab:r.clone().add(h(-.02,-Math.sin(s)*o,-Math.cos(s)*o)),grip:Xn.pro,pole:h(.1,1,-.6)})}},build(i){let e=new Mt(i);return{t:e.tower(-.68,1.9),b:e.part(t=>{[-1,1].forEach(n=>{let s=h(0,0,.055),r=h(n*.24,0,-.02);t.tube(s,r,.0145,"steel"),t.tube(St(s,r,.45),r,.0175,"rubber"),t.add(new De(.02,.02,.012,24),"orange",r,Ct(h(0,1,0),r.clone().sub(s)))}),t.add(new gn(.0145,20,14),"steel",h(0,0,.055)),t.box(.02,.012,.05,"steel",h(0,0,.08),null,.004)})}},after(i,e,t){let n=zt(t);i.b.to(n),i.t.pull(n.clone().add(h(0,0,.1)))}}},Qx=(i,e)=>{let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=h(0,0,0).crossVectors(n,t);return new Qe().makeBasis(t,s,n)};function jx(i){i.add(new Rt(.0165,.1,6,22),"rubber",h(0,0,0),se(90)),[-1,1].forEach(e=>{i.tube(h(e*.062,0,0),h(0,0,.075),.005,"steel"),i.add(new De(.02,.02,.01,24),"orange",h(e*.06,0,0),se(90))})}for(let i of["legext","legcurl"]){let e=i==="legext";Yt[i]={pose(t,n){let s=h(0,.16,.6),r=h(0,s.y-n.TH*.998,s.z+.02),o=(e?J(96,5,t):J(6,106,t))*Oe,a=.1,l=h(0,-Math.cos(o),-Math.sin(o)),c=r.clone().addScaledVector(l,n.SH);return{hip:s,T:-14,C:-12,neck:0,feet:ht(d=>({p:h(d*a,c.y,c.z),pt:e?-4:-10,pole:h(.03,-.35,1)})),hands:Ee({grab:h(.255,.05,.6),grip:h(0,-.75,.65),pole:h(.7,1,-.2)}),kn:r,a:o,dir:l}},build(t,n,s){let r=new Mt(t),o=s(.5),a=sr(r,n,o,{seat:.42,sy:-.03,back:.6}),l=o.kn,c=r.stack(0,.86,1.5,12,4);r.beam(h(0,-.18,.05),h(0,.86,.05),.09,.06),r.rail(-.3,.3,-.18,.035,.05,.08),[-1,1].forEach(b=>r.foot(b*.28,-.18)),r.beam(a.bb(.4),h(0,.76,.05),.06,.055),r.beam(h(0,a.sy+.08,a.sz-.12),h(0,l.y+.1,a.sz-.12),.08,.05);let d=.235;[-1,1].forEach(b=>{r.beam(h(b*.2,a.sy-.02,a.sz-.13),h(b*.2,l.y+.03,l.z-.12),.04,.05),b>0&&r.beam(h(b*d,l.y+.14,l.z-.13),h(b*d,l.y,l.z),.04,.06)}),r.rail(-.22,.24,a.sy-.02,a.sz-.13,.05,.05),r.add(new De(.055,.055,.03,36),"dark",h(d+.02,l.y,l.z),se(90)),r.add(new De(.03,.03,.036,28),"orange",h(d+.02,l.y,l.z),se(90));let p=n.lastH;["L","R"].forEach(b=>{let w=p["fist."+b],v=p["kn."+b].clone();v.z<0&&v.negate();let R=w.clone().addScaledVector(v,-.09);r.add(new Rt(.0165,.11,6,22),"rubber",w.clone().addScaledVector(v,-.012),Ct(h(0,1,0),v)),r.add(new De(.02,.02,.012,24),"orange",w.clone().addScaledVector(v,-.075),Ct(h(0,1,0),v)),r.tube(R.clone().addScaledVector(v,.02),h(Math.sign(w.x)*.2,R.y+.02,a.sz-.12),.012,"steel")});let f=e?-1:1,m=.33*n.SH*n.scale/.39,_=h(0,Math.sin(o.a),-Math.cos(o.a)).multiplyScalar(e?-1:1),x=l.clone().addScaledVector(o.dir,m),y=n.reach(x,_,b=>Math.abs(b.clone().sub(x).dot(o.dir))<.05&&Math.abs(b.x)<.2)+.046;if(!e){let b=l.z+n.reach(l,h(0,0,1),w=>Math.abs(w.y-l.y-.12)<.06&&Math.abs(w.x)<.2)+.052;r.add(new Rt(.05,.28,8,26),"pad",h(0,l.y+.12,b),se(90)),r.tube(h(-.21,l.y+.12,b),h(.24,l.y+.12,b),.012,"steel"),r.tube(h(.24,l.y+.12,b),h(.235,l.y+.05,l.z-.02),.014,"steel")}let g=r.part(b=>{let w=h(d+.045,-m*1.02,0);b.beam(h(w.x,0,0),w,.035,.055);let v=h(0,-m,e?y:-y);b.beam(h(w.x,-m,0),h(w.x+1e-4,v.y,v.z+(e?.02:-.02)),.035,.05),b.tube(h(-.2,v.y,v.z),h(w.x,v.y,v.z),.014,"steel"),b.add(new Rt(.046,.27,8,26),"pad",h(0,v.y,v.z),se(90)),[-1,1].forEach(R=>b.add(new De(.03,.03,.012,28),"orange",h(R*.187,v.y,v.z),se(90)))});return g.position.copy(l),{lev:g,lift:c}},after(t,n){t.lev.quaternion.copy(ue(n.a/Oe));let s=n.a/Oe;t.lift((e?96-s:s-6)*.0045)}}}for(let i of["pecdeck","rearfly"]){let e=i==="rearfly",t=e?-.62:.66;Yt[i]={pose(n,s){let r=e?{...so(5,.1,.5,-.22,.24),neck:2}:so(-5),o=Ge(s,r.hip,r.T),a=(e?J(-6,86,n):J(84,-15,n))*Oe,l=s.arm+(e?-.03:-.026),c=h(s.sx+.02,o.y-0,0);return{...r,hands:Ee({grab:c.clone().add(h(Math.sin(a)*l,-Math.cos(a)*l,o.z-.06)),grip:Xn.up,pole:e?h(1,.55,-.35):h(1,.8,-.35)}),c,A:a,r:l,z:o.z-.06}},build(n,s,r){let o=new Mt(n),a=r(.4),l=sr(o,s,a,e?{noback:1}:{}),c=1.72;if(e){let f=ue(5),m=Ce(f,h(0,-1,0)),_=Ce(f,h(0,0,1)),x=s.reach(a.hip,m,g=>{let b=g.clone().sub(a.hip).dot(_);return b>.2&&b<.46&&Math.abs(g.x)<.1})-.006,y=a.hip.clone().addScaledVector(m,x).addScaledVector(_,.32);o.cushion(.26,.4,.08,y,f.clone().multiply(se(180))),o.beam(y.clone().addScaledVector(m,.13).addScaledVector(_,-.12),h(0,t+.02,y.z-.2),.06,.055)}let d=o.stack(0,t+(e?-.2:.2),c+.16);return o.post(0,t,.05,c+.16,.09,.08),o.beam(h(0,l.sy,.05),h(0,t,.05),.09,.06),o.rail(-.3,.3,l.sy+(e?.12:-.12),.035,.05,.08),[-1,1].forEach(f=>o.foot(f*.28,l.sy+(e?.12:-.12))),o.beam(h(0,t,c+.13),h(0,a.c.y,c+.13),.09,.07),o.rail(-a.c.x-.05,a.c.x+.05,a.c.y,c+.1,.07,.09),e||o.beam(l.bb(.6),h(0,t,1.2),.06,.05),[-1,1].forEach(f=>o.add(new De(.045,.045,.05,32),"dark",h(f*a.c.x,a.c.y,c+.05),ue(90))),{arms:[1,-1].map(f=>{let m=o.part(_=>{_.beam(h(0,.02,0),h(1e-4,-a.r-0,0),.05,.05),_.box(.045,.045,c-a.z-.09,"frame",h(0,-a.r,-(c-a.z-.09)/2),null,.008),_.tube(h(0,-a.r,-(c-a.z-.1)),h(0,-a.r,-(c-a.z+.085)),.0135,"steel"),_.add(new Rt(.0168,.115,6,22),"rubber",h(0,-a.r,-(c-a.z)),ue(90)),_.add(new De(.021,.021,.012,24),"orange",h(0,-a.r,-(c-a.z-.074)),ue(90))});return m.position.set(f*a.c.x,a.c.y,c),[f,m]}),lift:d}},after(n,s){n.arms.forEach(([o,a])=>a.quaternion.copy(se(o*s.A/Oe)));let r=s.A/Oe;n.lift((e?r+6:84-r)*.0042)}}}for(let i of["rowwide","rowclose"]){let e=i==="rowwide";Yt[i]={pose(t,n){let s=J(13,-6,t),r=h(0,.36,.53),o=Ge(n,r,s);return{hip:r,T:s*.6,C:s,neck:0,feet:ht(a=>({p:h(a*.14,-.31,.36),q:ue(-62).multiply(se(a*6)),pole:h(.12,-.3,1)})),hands:Ee({grab:e?St(h(.33,o.y-n.arm-.01,o.z-.12),h(.35,o.y-.17,o.z-.11),t):St(h(.038,o.y-n.arm-0,o.z-.19),h(.038,o.y-.2,o.z-.285),t),grip:e?Xn.pro:Xn.up,pole:e?h(1,.5,-.12):h(.2,.5,-1),scap:J(.4,-.7,t)})}},build(t,n,s){let r=new Mt(t),o=s(.5),a=o.hip.z-n.reach(o.hip,h(0,0,-1),f=>Math.abs(f.x)<.2&&f.y>o.hip.y-.12)+.008;r.bench(.1,.62,a,.3),r.beam(h(0,.24,.07),h(0,-1,.07),.08,.06);let l=ue(-62),c=h(0,-.31,.36).add(Ce(l,h(0,-.055,-.069-.012)));[-1,1].forEach(f=>{r.box(.15,.3,.022,"tread",h(f*.15,c.y,c.z),l,.006),r.box(.155,.02,.05,"orange",h(f*.15,c.y,c.z).add(Ce(l,h(0,.152,.004))),l,.004),r.beam(h(f*.15,c.y-.03,c.z-.04),h(f*.05,-.55,.08),.05,.05)}),r.rail(-.2,.2,c.y-.06,c.z-.03,.05,.05);let d=r.tower(-1.12,.78),p=r.part(f=>{e?(f.tube(h(-.3,0,0),h(.3,0,0),.0145,"steel"),[-1,1].forEach(m=>{f.tube(h(m*.24,0,0),h(m*.46,0,0),.0172,"rubber"),f.add(new De(.02,.02,.012,24),"orange",h(m*.46,0,0),se(90))}),f.box(.02,.07,.012,"steel",h(0,-.035,0),null,.004)):[-1,1].forEach(m=>{f.add(new Rt(.0165,.1,6,22),"rubber",h(m*.042,0,0),ue(90)),[-1,1].forEach(_=>{f.tube(h(m*.042,0,_*.062),h(0,-.1,0),.006,"steel"),f.add(new De(.02,.02,.01,24),"orange",h(m*.042,0,_*.06),ue(90))})})});return{t:d,b:p}},after(t,n,s){let r=zt(s);t.b.to(r),t.t.pull(r.add(h(0,e?-.07:-.1,0)))}}}Af(Yt.hipthrust);Object.assign(Yt,ln,_n,Fh);for(let[i,e]of[["legcurl legext",[0,.86,0,""]],["chestpress",[0,.94,0,"a"]],["pecdeck",[0,.86,0,"a"]],["rearfly",[0,-.82,180,"a"]],["benchpress",[0,1.37,0,"a"]],["lyingcurl",[0,1.189,0,""]],["rowwide rowclose",[0,-1.31,180,""]],["pulldown pulldownclose",[0,-.95,180,"t"]],["lateralcable",[-.97,-.13,90,"b"]],["curlcable curlrev",[0,-1.04,180,"b"]],["pushdown",[0,-.87,180,"b"]],["kickback",[0,-.99,180,"b"]],["cablesquat",[0,-1.07,180,"b"]],["rowfloor",[0,-1.21,180,"b"]],["pullthrough ropeover",[0,1.24,0,"b"]],["rdlcable ropecurl",[0,-1.14,180,"b"]],["upright",[0,-.97,180,"b"]],["facepull",[0,-1.34,180,"b"]],["ropepush",[0,-.91,180,"b"]],["straightarm",[0,-1.24,180,"b"]]])i.split(" ").forEach(t=>{Yt[t].unit=e});["bandpull","pushdownband"].forEach(i=>{Yt[i]&&(Yt[i].door=1)});var rt=(i,e)=>({...i,...e,tap:{...i.tap,...e.tap||{}}}),yt=(i,...e)=>e.map((t,n)=>[...t,...i.steps[n].slice(2)]).concat(i.steps.slice(e.length)),Pf=i=>({splitdb:rt(i.split,{name:"Dumbbell split squat",view:i.splitchair.view,steps:i.splitchair.steps}),bbsquat:rt(i.squat,{name:"Barbell squat",kg:"5",view:[58,9,5.4,0,-.1,.9],steps:yt(i.squat,["Bar on your upper back","On the muscle, not on your neck."])}),bbrdl:rt(i.rdl,{name:"Barbell Romanian deadlift",kg:"5",steps:yt(i.rdl,["Bar against your thighs","Knees soft, chest proud."])}),bbrow:rt(i.bentrow,{name:"Barbell row",kg:"2,5\u20135",steps:yt(i.bentrow,["Hips back, back flat","The bar hangs under your shoulders."])}),bbcurl:rt(i.curldb,{name:"Barbell curl",kg:"2,5",steps:yt(i.curldb,["Hands as wide as your shoulders","Palms facing up."])}),bbpress:rt(i.chestpress,{name:"Barbell bench press",kg:"2,5\u20135",view:[58,18,5.2,0,.1,.75],steps:yt(i.chestpress,["Flat on the bench, feet down","Somebody close by if it\u2019s heavy."],["Shoulders back and down","Chest up."],["Push straight up","Arms almost straight."])}),bbohp:rt(i.dbpress,{name:"Barbell shoulder press",kg:"2,5",steps:yt(i.dbpress,["Bar at your collarbones","Hands just wider than your shoulders."])}),benchdb:rt(i.floorpress,{name:"Dumbbell bench press",kg:"1\u20132,5",view:[58,18,5,0,.1,.75],steps:yt(i.floorpress,["Flat on the bench, feet down","Dumbbells above your chest."])}),flydb:rt(i.pecdeck,{name:"Dumbbell chest fly",kg:"1\u20132,5",view:[40,22,5,0,.1,.78],steps:yt(i.pecdeck,["Flat on the bench, feet down","Dumbbells above your chest, palms facing."],["Soft elbows","They stay bent the same, the whole time."],["Close them like a hug","Squeeze your chest at the top."],["Open slowly","Until you feel the stretch. Not lower."])}),ropepush:rt(i.pushdown,{name:"Rope pushdown",steps:yt(i.pushdown,["Rope in both hands","Thumbs up."])}),ropecurl:rt(i.hammer,{name:"Rope hammer curl",kg:"2,5",view:[50,8,4.9,0,-.2,.88],steps:yt(i.hammer,["Low pulley, one step back","Rope in both hands, thumbs up."])}),ropeover:rt(i.overhead,{name:"Overhead rope extension",kg:"2,5",view:[74,7,5.6,0,.1,1.02],steps:yt(i.overhead,["Back to the cable, one foot forward","Rope behind your head."])}),straightarm:rt(i.pulldown,{name:"Straight-arm pulldown",kg:"2,5",view:[78,8,5.3,0,-.25,1],heat:{back:1,triceps:.25},feel:["Easy. Arms long, soft elbows.","Warm. The sides of your back pull it down.","It BURNS now. Slowly back up.","HARD. Bar all the way to your thighs."],steps:[["High pulley, one step back","Lean forward a little.","root",78,8,4,0],["Arms long","Elbows soft. They don\u2019t bend more.","elbow.L",76,8,2.8,.2],["Pull the bar to your thighs","Your back does it, not your arms.","fist.L",80,6,3,1],["Slowly back up","Until you feel the stretch.","fist.L",74,8,3.2,.1]]}),sumodb:rt(i.goblet,{name:"Dumbbell sumo squat",view:[22,8,5,0,-.04,.82],heat:{...i.goblet.heat,glutes:1,adductors:.8},steps:yt(i.goblet,["Feet wide, toes out","Dumbbell hangs between your legs."])}),sumo:rt(i.squat,{name:"Sumo squat, three seconds down",view:[22,8,5,0,-.04,.82],heat:{...i.squat.heat,glutes:1,adductors:.8},steps:yt(i.squat,["Feet wide, toes out","Knees follow your toes."])}),calf1:rt(i.calf,{name:"One-leg calf raise",side:1,hot:["shin_l","foot_l"],dose:i.bridge.dose,steps:yt(i.calf,["One foot on the edge","The other one stays in the air."])}),bridge2:rt(i.bridgedb,{name:"Glute bridge",kg:"",steps:yt(i.bridgedb,["Lie on your back","Feet flat, close to your bum."],["Hands flat on the floor","Tummy tight."])}),pushfloor:rt(i.pushchair,{name:"Push-up on the floor",view:[64,13,4.8,0,.4,.4],steps:yt(i.pushchair,["Hands on the floor","A bit wider than your shoulders."],["Body in one line","On your knees if it\u2019s too hard."])}),curlbottle:rt(i.curldb,{name:"Curl with 2L bottles",kg:"",steps:yt(i.curldb,["Two bottles, same water","Palms facing up."])}),hammerbottle:rt(i.hammer,{name:"Hammer curl with 2L bottles",kg:"",steps:yt(i.hammer,["Two bottles, same water","Thumbs up."])}),pressbottle:rt(i.dbpress,{name:"Shoulder press with 2L bottles",kg:"",steps:yt(i.dbpress,["Two bottles, same water","At your ears."])}),rowbottle:rt(i.bentrow,{name:"Bent-over row with 2L bottles",kg:"",steps:yt(i.bentrow,["Two full bottles","Hips back, back flat."])}),curlalt:rt(i.curldb,{name:"Dumbbell curl, one arm at a time",steps:yt(i.curldb,["One dumbbell in each hand","The other arm waits, hanging."])}),trikick:rt(i.pushdown,{name:"Dumbbell triceps kickback",kg:"1",view:[100,9,4.9,0,0,.86],feel:["Easy. Elbows HIGH and still.","Warm. The back of your arms is working.","It BURNS now. Slowly back.","HARD. Arms straight and SQUEEZE."],steps:[["Hips back, back flat","Like a bent-over row.","root",96,8,4,0],["Elbows up next to your body","They stay there.","elbow.L",90,10,2.4,.2],["Straighten your arms back","Squeeze for one second.","fist.L",96,8,2.8,1],["Slowly back","Only your hands move.","fist.L",86,10,2.6,.1]]}),lyingext:rt(i.overhead,{name:"Lying dumbbell extension",kg:"1",view:[66,16,4.6,0,.2,.42],feel:["Easy. Elbows point at the ceiling.","Warm. The back of your arms is stretching.","It BURNS now. Slow, next to your head.","HARD. Only your hands move."],steps:[["On your back, knees bent","Dumbbells above your shoulders.","fist.L",70,16,2.8,1],["Elbows point at the ceiling","They stay there.","elbow.L",60,14,2.4,.6],["Lower next to your ears","Slowly, past your head.","fist.L",74,14,2.6,0],["Straighten your arms","Squeeze at the top.","fist.L",70,12,2.8,1]]}),overbag:rt(i.overhead,{name:"Backpack overhead extension",steps:yt(i.overhead,["Hold the top handle","The bag hangs behind your head."])}),donkey:rt(i.bridge,{name:"Kick back on hands and knees",view:[96,10,4.9,0,.2,.5],feel:["Easy. Push your heel to the ceiling.","Warm. One glute is working.","It BURNS now. Slowly down.","HARD. SQUEEZE at the top."],steps:[["Hands and knees on the floor","Hands under your shoulders.","root",92,10,4,0],["Knee stays bent","Your foot is flat to the ceiling.","root",92,10,3.6,.6],["Push your heel up","Stop when your thigh is level with your back.","root",86,10,3.4,1],["Back stays flat","Don\u2019t let your tummy drop.","root",92,8,3.6,.4]]}),calffloor:rt(i.calf,{name:"Calf raise on the floor",view:[58,7,4.9,0,0,.84],steps:yt(i.calf,["Feet under your hips","Hold a wall if you need to."])}),bentrowclose:rt(i.bentrow,{name:"Dumbbell row, elbows tucked",steps:yt(i.bentrow,["Palms facing each other","Dumbbells under your shoulders."])}),uprightdb:rt(i.upright,{name:"Dumbbell upright row",kg:"1\u20132,5",steps:yt(i.upright,["Dumbbells against your thighs","Palms facing you."])}),uprightbag:rt(i.upright,{name:"Backpack upright row",kg:"1\u20132",steps:yt(i.upright,["Both hands on the top handle","The bag hangs in front of you."])}),frontraise:rt(i.lateral,{name:"Dumbbell front raise",view:[58,8,4.9,0,0,.9],steps:[["Two light dumbbells","In front of your thighs.","fist.L",60,8,2.4,0],["Stand tall, soft elbows","Tummy tight.","root",60,6,3.4,.1],["Lift straight in front","Stop at shoulder height.","fist.L",70,8,2.8,1],["Lower it slowly","Three seconds. Don\u2019t swing.","fist.L",64,8,2.8,.3]]}),frontbottle:rt(i.lateralbottle,{name:"Front raise with 2L bottles",view:[58,8,4.9,0,0,.9],steps:[["Two bottles, same water","Too heavy? Pour some out.","fist.L",60,8,2.4,0],["Stand tall, soft elbows","Tummy tight.","root",60,6,3.4,.1],["Lift straight in front","Stop at shoulder height.","fist.L",70,8,2.8,1],["Lower it slowly","Three seconds. Don\u2019t swing.","fist.L",64,8,2.8,.3]]}),crosshammer:rt(i.hammer,{name:"Hammer curl across your body",steps:yt(i.hammer,["Thumbs up, one arm at a time","The other arm waits, hanging."])}),curlrev:rt(i.curlcable,{name:"Cable curl, palms down",kg:"2,5",heat:{biceps:.8,forearms:1},steps:yt(i.curlcable,["Palms facing DOWN","Go lighter than your normal curl."])}),pulldownclose:rt(i.pulldown,{name:"Lat pulldown, close grip",steps:yt(i.pulldown,["Hands close, palms facing you","Thighs under the pads."])}),pulloverbag:rt(i.pullover,{name:"Backpack pullover",kg:"1\u20132",steps:yt(i.pullover,["Lie down, knees bent","Hold the bag by its sides, over your chest."])}),sumobag:rt(i.goblet,{name:"Backpack sumo squat",kg:"1\u20132",view:[22,8,5,0,-.04,.82],heat:{...i.goblet.heat,glutes:1,adductors:.8},steps:yt(i.goblet,["Feet wide, toes out","The bag hangs between your legs."])})});var ot=(i,e)=>({...i,...e,tap:{...i.tap,...e.tap||{}}}),cs=(i,e,t)=>i.steps.map((n,s)=>s===e?t.concat(n.slice(t.length)):n),If=i=>{let e=(t,n)=>[n].concat(t.steps.slice(1));return{goblet:ot(i.squat,{name:"Goblet squat",kg:"2,5",feel:["Easy. Dumbbell close to your chest.","Warm. Your thighs are working.","It BURNS now. Three seconds down, every rep.","HARD. Chest UP. These two count."],steps:e(i.squat,["Hold it close to your chest","Two hands, one dumbbell.","fist.L",40,12,2.4,0])}),frontsquat:ot(i.squat,{name:"Dumbbell front squat",kg:"1\u20132,5",feel:["Easy. Dumbbells on your shoulders.","Warm. Your thighs are working.","It BURNS now. Elbows UP, every rep.","HARD. Chest UP. These two count."],steps:e(i.squat,["Dumbbells on your shoulders","Elbows up in front.","fist.L",50,10,2.4,0])}),cablesquat:ot(i.squat,{name:"Cable goblet squat",kg:"2,5\u20135",view:[62,9,5,0,-.2,.86],steps:e(i.squat,["Low pulley, one step back","Hold the bar close to your chest.","fist.L",60,12,2.8,0])}),hipthrustdb:ot(i.hipthrust,{name:"Dumbbell hip thrust",kg:"2,5"}),stepup:ot(i.lunge,{name:"Step-up",kg:"1\u20132,5",first:"",go:"Step up",view:[58,9,5.6,0,-.06,1.16],feel:["Easy. Whole foot on the step.","Warm. The top leg does the work.","It BURNS now. Don\u2019t jump off the floor.","HARD. Push through that heel."],steps:[["Whole foot on the step","Not only your toes.","foot.L",76,10,2,0],["Lean forward a little","Weight on the top foot.","root",84,6,3.2,.1],["Push through that heel","Stand all the way up.","knee.L",78,8,2.4,.5],["Come down slowly","Finish all your reps, then change legs.","root",70,8,3.8,.7]],tap:{quads:"The top leg. This is where it must BURN."}}),lungedb:ot(i.lunge,{name:"Dumbbell reverse lunge",kg:"1\u20132,5",steps:e(i.lunge,["Stand tall","Dumbbells at your sides.","root",50,6,3.4,0])}),calfdb:ot(i.calf,{name:"Dumbbell calf raise",kg:"2,5",view:[112,7,5.1,0,-.04,1],feel:["Easy. Stand near a wall.","Warm. Go as HIGH as you can.","It BURNS now. Don\u2019t bounce.","HARD. Big stretch, then all the way up."],steps:cs(i.calf,1,["Dumbbells at your sides","Stand near a wall so you don\u2019t fall.","fist.L",90,10,2.4,.2])}),floorpress:ot(i.chestpress,{name:"Dumbbell floor press",kg:"1\u20132,5",view:[58,24,4.6,0,.12,.34],feel:["Easy. Elbows a little in, not straight out.","Warm. Your chest is pushing.","It BURNS now. Touch the floor softly.","HARD. Push the ceiling away."],steps:[["Lie down, knees bent","Feet flat on the floor.","root",80,16,3.2,0],["Upper arms on the floor","Elbows halfway out, not straight to the side.","elbow.L",30,34,2.4,0],["Push straight up","Dumbbells over your chest.","fist.L",70,14,2.6,1],["Lower them slowly","Until your upper arms touch the floor.","elbow.L",56,14,2.4,.3]]}),onearm:ot(i.onearmbag,{name:"One-arm dumbbell row",kg:"2,5",steps:[["One hand on something solid","Back flat, tummy tight.",...i.onearmbag.steps[0].slice(2)],...cs(i.onearmbag,1,["Arm long","Let the dumbbell hang."]).slice(1)]}),bentrow:ot(i.bagrow,{name:"Bent-over dumbbell row",kg:"1\u20132,5",steps:[["Dumbbells under your shoulders","Palms facing you.","fist.L",60,8,2.2,0],["Hips back, back flat","Look at the floor in front of you.","root",88,8,2.9,.1],["Elbows up and back","Pull towards your ribs.","elbow.L",104,16,2.4,1],["Lower them slowly","Until your arms are long.","fist.L",80,8,2.4,0]]}),dbpress:ot(i.shoulderpress,{name:"Dumbbell shoulder press",kg:"1\u20132,5",view:[32,7,5.2,0,0,1.02],feel:["Easy. Tummy tight, stand tall.","Warm. Your shoulders are pushing.","It BURNS now. Slow back to your ears.","HARD. Straight UP. Don\u2019t lean back."],steps:[["Dumbbells next to your ears","Palms facing forward.","fist.L",24,6,2.4,0],["Elbows under your hands","A little in front of you.","elbow.L",50,6,2.2,0],["Push straight up","Arms almost straight.","fist.L",24,4,3,1],["Tummy tight","If your back bends, go lighter.","root",88,6,3.4,.6]]}),lateral:ot(i.lateralbottle,{name:"Dumbbell lateral raise",kg:"1",steps:cs(i.lateralbottle,0,["Two light dumbbells","This one doesn\u2019t need much weight."])}),rearflydb:ot(i.rearflybottle,{name:"Dumbbell rear delt fly",kg:"1",steps:cs(i.rearflybottle,0,["Hips back, back flat","Dumbbells hang under your shoulders."])}),curldb:ot(i.curlbag,{name:"Dumbbell curl",kg:"1\u20132,5",steps:[["Palms facing up","Dumbbells at your sides.","fist.L",30,20,2,.1],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",64,8,2.2,.5],["Curl all the way up","Squeeze for one second.","elbow.L",50,8,2.2,1],["Lower for two seconds","If your back moves, go lighter.","root",80,6,3.4,.3]],tap:{forearms:"They hold the dumbbells."}}),hammer:ot(i.curlbag,{name:"Hammer curl",kg:"1\u20132,5",heat:{biceps:1,forearms:.7},steps:[["Palms facing each other","Like you\u2019re holding two hammers.","fist.L",30,14,2,.1],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",64,8,2.2,.5],["Curl all the way up","Thumbs to your shoulders.","elbow.L",50,8,2.2,1],["Lower for two seconds","If your back moves, go lighter.","root",80,6,3.4,.3]],tap:{forearms:"They work hard on this one."}}),overhead:ot(i.pushdown,{name:"Overhead dumbbell extension",kg:"1\u20132,5",go:"Push up",first:"",view:[68,6,5.2,0,0,1.06],feel:["Easy. Elbows point forward.","Warm. The back of your arms is stretching.","It BURNS now. Slow behind your head.","HARD. Only your hands move."],steps:[["One dumbbell, two hands","Hold it behind your head.","fist.L",100,10,2.4,0],["Elbows point forward","Close to your ears.","elbow.L",60,8,2.4,0],["Straighten your arms","Until the dumbbell is above you.","fist.L",76,4,2.8,1],["Tummy tight","Don\u2019t arch your back.","root",90,6,3.6,.5]],tap:{triceps:"The main muscle. Big STRETCH at the bottom."}}),bridgedb:ot(i.bridge,{name:"Dumbbell glute bridge",dose:"3 sets of 10\u201312 reps",kg:"2,5",side:0,hot:["thigh_l","thigh_r","pelvis"],feel:["Easy. Push through your heels.","Warm. Your glutes are working.","It BURNS now. Hold every rep at the top.","HARD. Hips all the way UP."],steps:[["Lie on your back","Feet flat, close to your bum.","knee.L",70,14,2.6,0],["Dumbbell on your hips","Hold it so it doesn\u2019t roll.","fist.L",74,14,2.4,0],["Drive through your heels","Hips up until your body is one line.","root",82,6,2.8,1],["Squeeze for one second","Then lower slowly.","root",100,8,2.6,1]],tap:{glutes:"The main muscle. Squeeze HARD at the top."}}),rowfloor:ot(i.rowclose,{name:"Seated row on the floor",view:[116,13,4.7,0,-.2,.5],steps:[["Sit on the floor","Feet on the plate, knees a little bent.","foot.L",60,16,2.4,0],["Chest tall","Don\u2019t round your back.","root",86,8,2.8,.1],["Elbows close to your sides","Pull to your belly button.","elbow.L",70,14,2.3,1],["Back slowly","Until your arms are long.","fist.L",76,10,2.6,.1]]}),benchpress:ot(i.chestpress,{name:"Lying chest press",view:[62,16,5.2,0,.24,.7],steps:[["Lie flat, feet on the floor","Hands in line with your chest.","root",80,14,3.2,0],["Shoulders back and down","Chest up.","elbow.L",40,24,2.4,0],["Push straight up","Don\u2019t lock your elbows.","fist.L",70,12,2.6,1],["Lower it slowly","Until you feel the stretch.","elbow.L",56,14,2.4,.3]]}),pullover:ot(i.pulldown,{name:"Dumbbell pullover",kg:"1",first:"slow",go:"Pull",hold:"",view:[70,15,5,0,.22,.42],feel:["Easy. Arms almost straight.","Warm. The sides of your back are pulling.","It BURNS now. Slow behind your head.","HARD. Pull with your back, not your arms."],steps:[["Lie down, knees bent","Two light dumbbells over your chest.","fist.L",70,14,3,0],["Lower back stays down","Tummy tight.","root",84,10,2.8,.3],["Slow behind your head","Stop when you feel the stretch.","fist.L",60,16,2.8,1],["Pull back over your chest","Elbows stay a little bent.","elbow.L",74,12,2.6,.4]],tap:{back:"The main muscle. Feel it under your arms."}}),ohpbag:ot(i.shoulderpress,{name:"Backpack shoulder press",kg:"",view:[40,7,5.2,0,-.04,1.04],feel:["Easy. Tummy tight, stand tall.","Warm. Your shoulders are pushing.","It BURNS now. Slow back to your chest.","HARD. Straight UP. Don\u2019t lean back."],steps:[["Fill the bag","Start light. A few books.","fist.L",40,8,2.4,0],["Hold it by the sides","In front of your chest.","elbow.L",40,10,2.4,0],["Push straight up","Arms almost straight.","head",30,4,3.4,1],["Tummy tight","If your back bends, take a book out.","root",88,6,3.4,.6]]}),towelcurl1:ot(i.towelcurl,{name:"One-leg towel curl",dose:"3 sets of 10\u201312 each side",side:1,steps:cs(i.towelcurl,0,["One heel on a towel","Other leg up in the air."])}),pullthrough:ot(i.rdlbag,{name:"Cable pull-through",kg:"2,5\u20135",go:"Hips forward",heat:{glutes:1,hamstrings:.8,back:.1},view:[66,9,5,0,.3,.86],feel:["Easy. Push your hips BACK to the pulley.","Warm. Feel the stretch behind your thighs.","It BURNS now. Arms stay long.","HARD. Stand tall and squeeze your glutes."],steps:[["Back to the low pulley","Rope between your legs. One big step forward.","fist.L",70,12,3,0],["Hips go BACK","Not down. This is not a squat.","root",90,6,2.8,.8],["Arms stay long","Your hips do the work, not your arms.","fist.L",70,8,2.4,1],["Squeeze at the top","Stand tall. Don\u2019t lean back.","root",80,6,3.2,0]],tap:{glutes:"The main muscle. Squeeze to stand up."}}),rdlcable:ot(i.rdlbag,{name:"Cable Romanian deadlift",kg:"2,5\u20135",view:[70,8,5,0,-.2,.86],steps:cs(i.rdlbag,3,["Bar close to your legs","Stop when your hamstrings are tight."])}),upright:ot(i.lateralbottle,{name:"Cable upright row",kg:"2,5",heat:{shoulders:1,traps:.5,biceps:.2},go:"Pull up",view:[36,8,5,0,-.1,.9],feel:["Easy. Lead with your elbows.","Warm. Your shoulders are on.","It BURNS now. Slow all the way down.","HARD. Elbows to your shoulders, not higher."],steps:[["Low pulley, stand close","Hands a little apart on the bar.","fist.L",40,10,2.4,0],["Elbows go up first","The bar stays close to you.","elbow.L",30,8,2.4,.6],["Stop at chest height","Elbows no higher than your shoulders.","elbow.L",10,6,2.6,1],["Lower it slowly","Don\u2019t let the weights drop.","fist.L",60,8,2.4,.2]],tap:{shoulders:"The main muscle. Lead with your elbows.",traps:"They help you lift."}}),facepull:ot(i.rearflybottle,{name:"Face pull",kg:"2,5",go:"Pull",view:[58,9,5.2,0,-.22,1.06],feel:["Easy. Pull to your FACE, not your chest.","Warm. The back of your shoulders is on.","It BURNS now. Elbows stay HIGH.","HARD. Hands next to your ears."],steps:[["High pulley, step back","Rope in both hands, arms long.","fist.L",70,8,3,0],["Pull to your face","Elbows high and wide.","elbow.L",40,12,2.4,.7],["Hands next to your ears","Squeeze your shoulder blades.","head",30,10,2.8,1],["Back slowly","Don\u2019t let the weights drop.","fist.L",74,8,2.8,.2]]}),hack:ot(i.legpress,{name:"Hack squat",kg:"5\u201310",view:[62,10,5.4,0,.16,.86],steps:[["Back FLAT on the pad","Shoulders under the pads.","root",82,8,3,.2],["Feet shoulder width","A little forward, toes slightly out.","foot.L",30,20,2.2,.3],["Down slowly","Until your thighs are flat with the plate.","knee.L",84,8,2.6,1],["Push through your whole foot","Don\u2019t lock your knees.","foot.L",76,8,2,.3]]}),lyingcurl:ot(i.legcurl,{name:"Leg curl",view:[66,12,5,0,.3,.62],go:"Curl",steps:[["Lie on your tummy","Knees just past the end of the bench.","knee.L",80,12,2.4,0],["Pad above your heels","Not on your calves.","foot.L",70,14,1.9,.1],["Heels to your bum","Hips stay down.","foot.L",84,10,2.4,1],["Lower them slowly","Don\u2019t let the weights drop.","knee.L",80,10,2.6,.4]]}),rdlband:ot(i.rdlbag,{name:"Band Romanian deadlift",kg:"",feel:["Easy. Push your hips BACK, like closing a door.","Warm. Feel the stretch behind your thighs.","It BURNS now. Hands close to your legs.","HARD. Stand tall and squeeze your glutes."],steps:[["Stand on the band","Feet hip width, soft knees.","foot.L",40,14,2,.1]].concat(i.rdlbag.steps.slice(1,3),[["Hands close to your legs","Stop when your hamstrings are tight.","fist.L",70,8,2.2,1]])}),curlband:ot(i.curlbag,{name:"Band curl",kg:"",steps:[["Stand on the band","Wider feet make it harder.","foot.L",30,14,2.2,.1],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",64,8,2.2,.5],["Curl all the way up","Squeeze for one second.","elbow.L",50,8,2.2,1],["Lower for two seconds","Don\u2019t let the band pull you down.","root",80,6,3.4,.3]],tap:{forearms:"They hold the band."}}),lateralband:ot(i.lateralbottle,{name:"Band lateral raise",steps:cs(i.lateralbottle,0,["Stand on the band","One end in each hand."])}),bandrow:ot(i.rowwide,{name:"Band row",kg:"",view:[118,14,4.3,0,.02,.44],steps:[["Band around your feet","Sit tall, legs almost straight.","foot.L",60,16,2.4,0],["Chest tall","Don\u2019t round your back.","root",86,8,2.8,.1],["Elbows OUT","Pull to your chest.","elbow.L",40,18,2.4,1],["Back slowly","Until your arms are long.","fist.L",76,10,2.6,.1]]}),bandrowclose:ot(i.rowclose,{name:"Band row, elbows tucked",kg:"",view:[114,14,4.3,0,.02,.44],steps:[["Band around your feet","Sit tall, legs almost straight.","foot.L",60,16,2.4,0],["Chest tall","Don\u2019t round your back.","root",86,8,2.8,.1],["Elbows close to your sides","Pull to your belly button.","elbow.L",70,14,2.3,1],["Back slowly","Until your arms are long.","fist.L",76,10,2.6,.1]]}),bandpull:ot(i.pulldown,{name:"Band pulldown",kg:"",view:[132,9,5.2,0,-.2,1.06],steps:[["Band over a closed door","Check that the door is shut tight.","fist.L",120,6,3.4,0],["Lean forward a little","Arms long, up in front of you.","root",90,6,3.6,.1],["Elbows to your pockets","Pull down, chest up.","elbow.L",140,10,2.6,1],["Up slowly","Until your arms are long.","fist.L",100,6,3.2,.1]]}),pushdownband:ot(i.pushdown,{name:"Band pushdown",kg:"",view:[112,8,5.2,0,-.22,1.04],steps:[["Band over a closed door","Check that the door is shut tight.","fist.L",112,6,3.2,0],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",74,8,2.2,.4],["Push down until straight","Squeeze the back of your arms.","fist.L",100,8,2.4,1],["Up slowly to 90 degrees","Not higher.","elbow.L",80,8,2.4,.2]]}),pullapart:ot(i.rearflybottle,{name:"Band pull-apart",view:[34,9,4.8,0,-.1,1],feel:["Easy. Arms almost straight.","Warm. The back of your shoulders is on.","It BURNS now. Come back slowly.","HARD. Band all the way to your chest."],steps:[["Band in front of you","Arms long, at shoulder height.","fist.L",40,10,2.8,0],["Soft elbows","Shoulders away from your ears.","elbow.L",40,10,2.6,.3],["Pull it apart","Until the band touches your chest.","head",24,10,3,1],["Back slowly","Don\u2019t let it snap.","fist.L",40,10,2.8,.3]],tap:{hamstrings:"They rest on this one."}}),cablefly:ot(i.pecdeck,{name:"Cable fly",kg:"2,5",view:[40,10,5.4,0,-.05,1],steps:[["Stand between the cables","One step forward, chest tall.","root",40,8,4.4,0],["Soft elbows","They stay bent the same, the whole time.","elbow.L",50,8,2.8,.2],["Hands together","Like you\u2019re hugging a big tree.","fist.L",24,12,2.8,1],["Open it slowly","Three seconds, until you feel the stretch.","fist.L",50,10,3.2,.1]]}),legraise:{name:"Lying leg raise",dose:"3 sets of 10\u201312 reps",go:"Lift",hold:"Hold",heat:{abs:1,quads:.25},hot:["spine_02","spine_03"],view:[74,13,5,0,0,.45],feel:["Easy. Lower back stays on the floor.","Warm. Your lower tummy is working.","It BURNS now. Go slower on the way down.","HARD. Don\u2019t let your back lift."],steps:[["Lie flat, hands next to you","Press your lower back into the floor.","root",78,14,2.6,0],["Legs up together","As straight as you can.","foot.L",78,10,3,.6],["Stop above your hips","Don\u2019t swing.","root",82,8,3.4,1],["Down for three seconds","Stop before your heels touch the floor.","foot.L",78,12,3,.1]],tap:{abs:"The main muscle. Your lower back stays DOWN.",quads:"They only hold your legs. Bend your knees if it\u2019s too hard."}},crunch:{name:"Crunch",dose:"3 sets of 10\u201312 reps",go:"Curl up",hold:"Squeeze",heat:{abs:1},hot:["spine_02","spine_03"],view:[70,13,4.4,0,.1,.4],feel:["Easy. Curl up, don\u2019t sit up.","Warm. Your tummy is working.","It BURNS now. Hold every rep at the top.","HARD. Slowly down. These two count."],steps:[["On your back, knees bent","Hands on your thighs.","root",74,14,2.6,0],["Ribs down to your hips","Your lower back never leaves the floor.","root",78,10,2.4,.5],["Hands reach your knees","Squeeze for one second.","head",72,10,2.6,1],["Down slowly","One bone at a time.","head",74,12,2.6,.3]],tap:{abs:"The main muscle. Short and slow beats fast."}}}};var Bn="3 sets of 10\u201312 reps",Ha="3 sets of 10\u201312 each side",Lf=["thigh_l","thigh_r","shin_l","shin_r"],e1=["thigh_l","thigh_r","pelvis"],kh=["spine_05","upper_arm_l","upper_arm_r"],zh=["spine_04","spine_05"],t1=["upper_arm_l","upper_arm_r","forearm_l","forearm_r"],Hh=["upper_arm_l","upper_arm_r"];var dr="Tight, so your back stays straight.",Df={squat:{name:"Squat",dose:Bn,first:"slow",go:"Stand up",heat:{quads:1,itb:.8,glutes:.8,adductors:.25,hamstrings:.2},hot:Lf,view:[46,9,4.6,0,.06,.84],feel:["Easy. Sit back, like there\u2019s a chair.","Warm. Your thighs are working.","It BURNS now. Three seconds down, every rep.","HARD. Chest UP. These two count."],steps:[["Feet shoulder width","Toes slightly out.","foot.L",30,14,2.2,.2],["Sit back and down","Three slow seconds.","root",84,8,3,.7],["Knees over your toes","Don\u2019t let them fall in.","knee.L",14,10,2.4,1],["Whole foot on the floor","Push through your heels to stand.","foot.L",80,8,2,.8]],tap:{quads:"The main muscle. This is where it must BURN.",glutes:"Go lower and they work harder.",adductors:"They keep your knees out.",abs:dr}},splitchair:{name:"Chair split squat",dose:Ha,first:"slow",go:"Push",heat:{quads:1,itb:.8,glutes:.8,hamstrings:.2},side:1,hot:["thigh_l","shin_l"],view:[60,9,4.7,0,.14,.86],feel:["Easy. Drop straight DOWN.","Warm. Your front leg does the work.","It BURNS now. Slow on the way down.","HARD. Push through that front heel."],steps:[["Back foot on the chair","Laces down. Put the chair against a wall.","foot.R",80,14,2,.3],["One big step forward","At the bottom your knee stays over your foot.","knee.L",84,6,2.1,1],["Drop straight down","Front thigh flat, chest tall.","root",80,8,3,1],["Push through your front heel","Finish all your reps, then change legs.","foot.L",74,8,1.8,.6]],tap:{quads:"The front leg. This is where it must BURN.",glutes:"Lean forward a little and they work harder.",hamstrings:"They help you push up.",calves:"Just balance. Heel DOWN."}},lunge:{name:"Reverse lunge",dose:Ha,first:"slow",go:"Push up",heat:{quads:1,itb:.8,glutes:.85,hamstrings:.22},side:1,hot:["thigh_l","shin_l"],view:[62,9,4.7,0,.2,.84],feel:["Easy. Step BACK, not forward.","Warm. Your front leg does the work.","It BURNS now. Slow and steady.","HARD. Push through that front heel."],steps:[["Stand tall","Hands on your hips.","root",50,6,3.4,0],["One big step back","Land on the ball of your foot.","foot.R",84,10,2.2,.8],["Back knee to the floor","Almost touch, don\u2019t bang it.","knee.R",84,6,2.2,1],["Front heel stays down","Push through it to stand up.","foot.L",74,8,1.8,.9]],tap:{quads:"The front leg. This is where it must BURN.",glutes:"They push you back up.",hamstrings:"They help.",abs:"Tight, so you don\u2019t wobble."}},bridge:{name:"Single-leg glute bridge",dose:Ha,go:"Lift",hold:"Squeeze",heat:{glutes:1,hamstrings:.4},side:1,hot:["thigh_l","pelvis"],view:[72,13,4.5,0,-.06,.42],feel:["Easy. Push through your heel.","Warm. Feel it in ONE glute.","It BURNS now. Hold every rep at the top.","HARD. Hips all the way UP."],steps:[["Lie on your back","One foot flat, close to your bum.","knee.L",70,14,2.4,0],["Other leg up","Straight, in line with your body.","foot.R",78,10,2.6,.5],["Drive through your heel","Hips up until your body is one line.","root",82,6,2.6,1],["Squeeze for one second","Then lower slowly. Do both sides.","root",100,8,2.4,1]],tap:{glutes:"The main muscle. ONE side at a time.",hamstrings:"If they cramp, bring your foot closer.",abs:"Tight. Don\u2019t arch your back."}},towelcurl:{name:"Towel leg curl",dose:Bn,go:"Pull in",heat:{hamstrings:1,glutes:.5,calves:.2},hot:Lf,view:[70,12,4.4,0,-.08,.36],feel:["Easy. Hips stay HIGH.","Warm. The back of your thighs is working.","It BURNS now. Slide out slowly.","HARD. Don\u2019t let your bum drop."],steps:[["Heels on a towel","On a smooth floor. Socks also work.","foot.L",70,18,1.9,.5],["Hips up first","Your bum doesn\u2019t touch the floor.","root",84,6,2.4,.5],["Slide out slowly","Three seconds, until your legs are almost straight.","foot.L",80,8,2.4,0],["Pull your heels back in","Hips stay up.","knee.L",82,6,2.4,1]],tap:{hamstrings:"The main muscle. Pull with your heels.",glutes:"They keep your hips up.",calves:"They help a little.",abs:dr}},pushtable:{name:"Push-up on a table",dose:Bn,first:"slow",go:"Push",heat:{chest:1,triceps:.55,shoulders:.3},hot:kh,view:[62,11,4.9,0,.22,.74],feel:["Easy. Body straight, like a plank.","Warm. Your chest is pushing.","It BURNS now. Slow on the way down.","HARD. Tummy tight. Push it away."],steps:[["A table that can\u2019t move","Push it against the wall first.","wrist.L",60,14,2.6,0],["Hands wider than your shoulders","On the edge of the table.","wrist.L",10,26,2.4,.2],["Body in one straight line","Bum doesn\u2019t go up or down.","root",88,6,3.2,.4],["Chest to the table","Then push it away.","elbow.L",74,8,2.2,1]],tap:{chest:"The main muscle. Push the table away.",triceps:"They finish the push.",shoulders:"They help. Keep them away from your ears.",abs:dr}},pushchair:{name:"Push-up on a chair",dose:Bn,first:"slow",go:"Push",heat:{chest:1,triceps:.55,shoulders:.3},hot:kh,view:[64,12,4.7,0,.3,.58],feel:["Easy. Body straight, like a plank.","Warm. Your chest is pushing.","It BURNS now. Slow on the way down.","HARD. Tummy tight. Push it away."],steps:[["Chair against the wall","It must not slide.","wrist.L",60,16,2.4,0],["Hands on the seat","On the two sides.","wrist.L",14,28,2.2,.2],["Body in one straight line","Bum doesn\u2019t go up or down.","root",88,6,3.2,.4],["Chest to the seat","Too hard? Use a table.","elbow.L",74,8,2.2,1]],tap:{chest:"The main muscle. Push the chair away.",triceps:"They finish the push.",shoulders:"They help. Keep them away from your ears.",abs:dr}},pushclose:{name:"Close-hands push-up",dose:Bn,first:"slow",go:"Push",heat:{triceps:1,chest:.55,shoulders:.28},hot:kh,view:[66,13,4.7,0,.42,.4],feel:["Easy. Elbows close to your body.","Warm. The back of your arms is working.","It BURNS now. On your knees is fine.","HARD. Push the floor away."],steps:[["Hands close together","Under your chest.","wrist.L",20,30,2,.1],["Elbows close","They brush your ribs.","elbow.L",60,14,2.1,.7],["Body in one straight line","Too hard? Put your knees down.","root",88,8,3,.3],["Arms straight, then squeeze","Slowly back down.","elbow.L",84,8,2.2,0]],tap:{triceps:"The main muscle. Elbows CLOSE.",chest:"It helps you push.",shoulders:"They help.",abs:dr}},pike:{name:"Pike push-up",dose:Bn,first:"slow",go:"Push",heat:{shoulders:1,triceps:.55},hot:Hh,view:[72,9,4,0,.3,.5],feel:["Easy. Hips HIGH, like an upside-down V.","Warm. Your shoulders are pushing.","It BURNS now. Small and slow is fine.","HARD. Push the floor away."],steps:[["Hips high","Like an upside-down V.","root",86,6,3,0],["Head goes to the floor","In front of your hands, not between them.","head",78,8,2.2,1],["Elbows a little out","Not straight to the side.","elbow.L",40,14,2.2,.7],["Push back up","Too hard? Walk your feet back.","root",80,8,3,.2]],tap:{shoulders:"The main muscle. Push from here.",triceps:"They finish the push.",hamstrings:"They stretch. Bend your knees if it\u2019s too much.",abs:dr}},calf:{name:"Standing calf raise",dose:"4 sets of 10\u201312 reps",go:"Push UP",hold:"Squeeze",heat:{calves:1},hot:["shin_l","shin_r","foot_l","foot_r"],view:[112,7,5.1,0,-.04,1],feel:["Easy. Hold on to something.","Warm. Go as HIGH as you can.","It BURNS now. Don\u2019t bounce.","HARD. Big stretch, then all the way up."],steps:[["Balls of your feet on the edge","Any step that doesn\u2019t move.","foot.L",100,10,1.6,.1],["Hold on to something","A wall or a rail.","wrist.R",-40,12,2.4,.2],["Go as high as you can","Push through your big toe.","foot.L",112,8,1.7,1],["Sink into the stretch","Heels below the step. Slowly.","foot.L",92,6,1.6,0]],tap:{calves:"The only muscle working. All the way UP.",quads:"Legs straight, but not locked.",glutes:"They rest on this one."}},bagrow:{name:"Backpack row",dose:Bn,kg:"1\u20132",go:"Pull",hold:"Squeeze",heat:{back:1,traps:.7,biceps:.35,shoulders:.2},hot:zh,view:[96,13,4.4,0,0,.74],feel:["Easy. Pull with your elbows.","Warm. Feel it between your shoulder blades.","It BURNS now. Back stays FLAT.","HARD. Squeeze your shoulder blades."],steps:[["Fill the bag","Books, 2L bottles or mielie meal.","fist.L",60,8,2.2,0],["Hips back, back flat","Look at the floor in front of you.","root",88,8,2.9,.1],["Elbows OUT","Pull the bag to your chest.","elbow.L",104,16,2.4,1],["Lower it slowly","Until your arms are long.","fist.L",80,8,2.4,0]],tap:{back:"The main muscle. Think ELBOWS back.",traps:"They pull your shoulder blades together.",biceps:"They help.",hamstrings:"They hold you still."}},bagrowclose:{name:"Backpack row, elbows tucked",dose:Bn,kg:"1\u20132",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.4,traps:.2},hot:zh,view:[84,11,4.4,0,0,.74],feel:["Easy. Pull to your belly button.","Warm. The sides of your back are working.","It BURNS now. Back stays FLAT.","HARD. Elbows past your body."],steps:[["Fill the bag","Books, 2L bottles or mielie meal.","fist.L",60,8,2.2,0],["Hips back, back flat","Look at the floor in front of you.","root",88,8,2.9,.1],["Elbows close to your sides","Pull to your belly button.","elbow.L",96,10,2.3,1],["Lower it slowly","Until your arms are long.","fist.L",80,8,2.4,0]],tap:{back:"The main muscle. Elbows past your body.",biceps:"They help.",hamstrings:"They hold you still."}},onearmbag:{name:"One-arm backpack row",dose:Ha,kg:"1\u20132",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.4},side:1,hot:zh,view:[88,13,4.4,0,-.04,.74],feel:["Easy. Pull to your hip, not your chest.","Warm. One side of your back is working.","It BURNS now. Don\u2019t twist.","HARD. Elbow past your body."],steps:[["One hand on a chair","Back flat.","wrist.R",-60,14,2.6,.1],["Arm long","Let the bag hang.","fist.L",84,8,2.4,0],["Pull to your hip","Elbow close to your side.","elbow.L",92,10,2.2,1],["Lower it slowly","Then do the other side.","root",88,8,3,.3]],tap:{back:"The main muscle. ONE side at a time.",biceps:"They help.",abs:"Tight, so you don\u2019t twist."}},curlbag:{name:"Backpack curl",dose:Bn,kg:"1\u20132",go:"Curl",hold:"Squeeze",heat:{biceps:1,forearms:.3},hot:t1,view:[40,8,4.7,0,-.08,.88],feel:["Easy. Elbows PINNED to your sides.","Warm. The front of your arms is working.","It BURNS now. Slow on the way down.","HARD. No swinging."],steps:[["Fill the bag","Start light. Books or a 2L bottle.","fist.L",24,8,2.4,0],["Hold the top handle","Palms facing up.","fist.L",30,24,1.8,.2],["Curl all the way up","Elbows don\u2019t move.","elbow.L",64,8,2.2,1],["Stand still","If your back moves, take a book out.","root",80,6,3.4,.3]],tap:{biceps:"The main muscle. Squeeze at the top.",forearms:"They hold the bag.",abs:"Tight. No leaning back."}},rdlbag:{name:"Backpack Romanian deadlift",dose:Bn,kg:"1\u20132",first:"slow",go:"Stand up",heat:{hamstrings:1,glutes:.75,back:.12},hot:e1,view:[104,7,4.6,0,0,.85],feel:["Easy. Push your hips BACK, like closing a door.","Warm. Feel the stretch behind your thighs.","It BURNS now. Bag stays close to your legs.","HARD. Stand tall and squeeze your glutes."],steps:[["Soft knees","Bend them a little, then they stay like that.","knee.L",84,6,2,.3],["Hips go BACK","Not down. This is not a squat.","root",90,6,2.6,.8],["Back flat","Look at the floor in front of you.","upperarm01.L",88,10,2.6,1],["Bag close to your legs","Stop when your hamstrings are tight.","fist.L",70,8,2.2,1]],tap:{hamstrings:"The main muscle. Feel the STRETCH.",glutes:"Squeeze them to stand up.",back:"It stays flat, the whole time.",quads:"Soft knees, that\u2019s all."}},lateralbottle:{name:"Lateral raise with 2L bottles",dose:Bn,kg:"",go:"Lift",heat:{shoulders:1},hot:Hh,view:[20,7,4.8,0,0,.9],feel:["Easy. Soft elbows, no swinging.","Warm. The side of your shoulders is on.","It BURNS now. Slow all the way down.","HARD. Don\u2019t shrug. Lift with your elbows."],steps:[["Two bottles, same water","Too heavy? Pour some out.","fist.L",24,8,2.2,0],["Stand tall, soft elbows","Tummy tight.","root",14,6,3.4,.1],["Lift out to the side","Lead with your elbows.","elbow.L",10,6,2.4,.6],["Stop at shoulder height","Then lower them slowly.","head",6,4,3.2,1]],tap:{shoulders:"The SIDE of your shoulders. That\u2019s the one we want.",traps:"Keep them LOW. Don\u2019t shrug.",abs:"Tight, so you don\u2019t swing."}},rearflybottle:{name:"Rear delt fly with 2L bottles",dose:Bn,kg:"",go:"Open",hold:"Squeeze",heat:{shoulders:1,back:.14,traps:.25},hot:Hh,view:[62,27,4.5,0,.02,.78],feel:["Easy. Hips back, back flat.","Warm. The back of your shoulders is on.","It BURNS now. Come back slowly.","HARD. Open WIDE. Don\u2019t use your neck."],steps:[["Hips back, back flat","Bottles hang under your shoulders.","root",88,8,2.9,0],["Soft elbows","Bend them a little and keep them like that.","elbow.L",40,14,2.4,.3],["Open your arms wide","Like wings.","head",30,30,3,.9],["Back slowly","Don\u2019t let them drop.","fist.L",60,14,2.6,.3]],tap:{shoulders:"The BACK of your shoulders. Small muscle, light weight.",back:"It helps to finish the move.",traps:"Keep your neck relaxed.",hamstrings:"They hold you still."}}};var xn="3 sets of 10\u201312 reps",Vh="3 sets of 10\u201312 each side",Of=["thigh_l","thigh_r","shin_l","shin_r"],Uf=["thigh_l","thigh_r","pelvis"],Nf=["spine_05","upper_arm_l","upper_arm_r"],Gh=["spine_04","spine_05"],Bf=["upper_arm_l","upper_arm_r","forearm_l","forearm_r"],Ff=["upper_arm_l","upper_arm_r"],n1={quads:"Front of your thighs",glutes:"Your glutes",hamstrings:"Back of your thighs",calves:"Your calves",chest:"Your chest",back:"Your back",shoulders:"Your shoulders",biceps:"Your biceps",triceps:"Your triceps",abs:"Your tummy",adductors:"Inner thighs",forearms:"Your forearms",traps:"Top of your back"},kf=n1,Fn={hipthrust:{name:"Hip thrust",dose:xn,kg:"5",go:"Push UP",hold:"Squeeze",heat:{glutes:1,hamstrings:.35,quads:.15},hot:Uf,view:[52,11,3.9,0,-.05,.5],feel:["Easy. Chin down, look at your knees.","Warm. Feel it in your glutes, not your back.","It BURNS now. Hold every squeeze at the top.","HARD. Hips all the way UP. These two count."],steps:[["Upper back on the bench","The bench sits just under your shoulder blades.","upperarm01.L",78,12,2.1,0],["Bar on your hips","Use the pad. Hold the bar still with both hands.","root",38,26,2.2,.4],["Shins straight up at the top","If your feet are too far, you\u2019ll feel your hamstrings.","knee.L",82,6,2.4,1],["Squeeze, don\u2019t arch","Ribs down. Your glutes lift you, not your back.","root",60,30,3,1]],tap:{glutes:"The main muscle. Squeeze HARD at the top.",hamstrings:"They help. If they cramp, bring your feet closer.",abs:"Tight. It stops your back from arching.",quads:"They only hold your legs steady."}},split:{name:"Bulgarian split squat",dose:Vh,kg:"2,5",first:"slow",go:"Push",heat:{quads:1,itb:.8,glutes:.8,adductors:.2,hamstrings:.2},side:1,hot:["thigh_l","shin_l"],view:[58,9,4.75,0,.14,.87],feel:["Easy. Drop straight DOWN, not forward.","Warm. Your front leg does the work.","It BURNS now. Stay slow on the way down.","HARD. Push through that front heel."],steps:[["Back foot on the bench","Laces down. It\u2019s only there for balance.","foot.R",80,14,1.9,.3],["One big step forward","At the bottom your front knee stays over your foot.","knee.L",84,6,2.1,1],["Drop straight down","Front thigh flat, chest tall.","root",80,8,3,1],["Push through your front heel","Finish all your reps, then change legs.","foot.L",74,8,1.7,.6]],tap:{quads:"The front leg. This is where it must BURN.",glutes:"Lean forward a little and they work harder.",hamstrings:"They help you push up.",calves:"Just balance. Keep your heel DOWN."}},legcurl:{name:"Leg curl",dose:xn,kg:"2,5",go:"Pull down",hold:"Squeeze",heat:{hamstrings:1,calves:.22},hot:["thigh_l","shin_l","thigh_r","shin_r"],view:[70,4,4.1,0,.08,.72],feel:["Easy. Heels towards your bum.","Warm. The back of your thighs is working.","It BURNS now. Don\u2019t let the weight drop.","HARD. Pull all the way and hold."],steps:[["Back flat on the pad","Sit all the way back, bum in the corner.","root",80,8,2.4,0],["Knees at the hinge","Your knee sits in line with the orange circle.","knee.L",88,6,1.5,.3],["Pad just above your heels","On the back of your leg, not on your foot.","foot.L",84,6,1.6,.2],["Pull all the way under","Hold one second, then let it back SLOWLY.","knee.L",82,4,2.2,1]],tap:{hamstrings:"The main muscle. Pull with your heels.",calves:"They help a little.",quads:"They stretch. The other side does the work."}},chestpress:{name:"Chest press",dose:xn,kg:"2,5",go:"Push",heat:{chest:1,triceps:.45,shoulders:.28},hot:Nf,view:[17,13,4.45,0,.1,.98],feel:["Easy. Shoulders back and DOWN.","Warm. Your chest is pushing, not your neck.","It BURNS now. Slow on the way back.","HARD. Push it away. Don\u2019t lock your elbows."],steps:[["Set the seat first","The handles must be in line with the middle of your chest.","fist.L",40,8,2.3,0],["Shoulders back and down","Chest tall, back on the pad.","head",40,6,2,0],["Elbows a little below your shoulders","Not straight out to the side.","elbow.L",4,24,2.3,.1],["Stop before your elbows lock","Then come back slowly until you feel the stretch.","elbow.L",70,8,2.1,1]],tap:{chest:"The main muscle. Squeeze it as you push.",triceps:"They finish the push.",shoulders:"They help. Keep them DOWN."}},rowwide:{name:"Upper back row",dose:xn,kg:"2,5",go:"Pull",hold:"Squeeze",heat:{back:1,traps:.75,shoulders:.22,biceps:.3},hot:Gh,view:[128,17,4.15,0,.04,.76],feel:["Easy. Pull with your elbows, not your hands.","Warm. Feel it between your shoulder blades.","It BURNS now. Elbows stay OUT.","HARD. Squeeze your shoulder blades together."],steps:[["Wide grip on the bar","Wider than your shoulders.","head",180,28,2.6,.1],["Chest tall","Your body stays still. Only your arms move.","upperarm01.L",90,8,2.5,.1],["Elbows OUT","Pull the bar to your chest.","elbow.L",150,20,2.2,1],["Squeeze your shoulder blades","Then stretch all the way forward, slowly.","upperarm01.L",165,14,2,1]],tap:{back:"The main muscle. Think ELBOWS back.",traps:"They pull your shoulder blades together.",biceps:"They help. Don\u2019t let them take over.",shoulders:"The back of them helps."}},lateralcable:{name:"Cable lateral raise",dose:Vh,kg:"1\u20132,5",go:"Lift",heat:{shoulders:1},side:1,hot:["upper_arm_l"],view:[14,7,4.8,-.03,0,.9],feel:["Easy. Soft elbow, no swinging.","Warm. The side of your shoulder is on.","It BURNS now. Slow all the way down.","HARD. If you swing, it\u2019s too heavy."],steps:[["Stand side-on to the cable","The cable runs in front of your body.","root",10,8,4,0],["Other hand on your hip","Stand tall, tummy tight.","fist.R",-16,8,2.5,0],["Lift out to the side","Lead with your elbow, not your hand.","elbow.L",10,6,2.1,.6],["Stop at shoulder height","Then lower it slowly. Do both sides.","upperarm01.L",6,4,2.3,1]],tap:{shoulders:"The SIDE of your shoulder. That\u2019s the one we want.",traps:"Keep them LOW. Don\u2019t shrug.",abs:"Tight, so you don\u2019t lean."}},curlcable:{name:"Cable curl",dose:xn,kg:"2,5",go:"Curl",hold:"Squeeze",heat:{biceps:1,forearms:.3},hot:Bf,view:[44,8,4.75,0,-.14,.9],feel:["Easy. Elbows PINNED to your sides.","Warm. The front of your arms is working.","It BURNS now. Slow on the way down.","HARD. No swinging. Finish clean."],steps:[["Palms facing up","Hands as wide as your shoulders.","fist.L",24,22,1.8,.1],["Elbows at your sides","They don\u2019t move forward or back.","elbow.L",74,6,1.9,.5],["Curl all the way up","Squeeze for one second.","elbow.L",56,8,2,1],["Stand still","If your back moves, it\u2019s too heavy.","root",78,6,3.2,.3]],tap:{biceps:"The main muscle. Squeeze at the top.",forearms:"They hold the bar.",abs:"Tight. No leaning back."}},rdl:{name:"Romanian deadlift",dose:xn,kg:"2,5",first:"slow",go:"Stand up",heat:{hamstrings:1,glutes:.75,back:.12},hot:Uf,view:[104,7,4.7,0,0,.86],feel:["Easy. Push your hips BACK, like closing a door.","Warm. Feel the stretch behind your thighs.","It BURNS now. Weights stay close to your legs.","HARD. Stand tall and squeeze your glutes."],steps:[["Soft knees","Bend them a little, then they stay like that.","knee.L",84,6,1.9,.3],["Hips go BACK","Not down. This is not a squat.","root",90,6,2.5,.8],["Back flat","Look at the floor in front of you.","upperarm01.L",88,10,2.5,1],["Weights close to your legs","Stop when your hamstrings are tight.","fist.L",62,8,1.9,1]],tap:{hamstrings:"The main muscle. Feel the STRETCH.",glutes:"Squeeze them to stand up.",back:"It stays flat, the whole time.",quads:"Soft knees, that\u2019s all."}},legext:{name:"Leg extension",dose:xn,kg:"2,5",go:"Kick up",hold:"Squeeze",heat:{quads:1,itb:.72},hot:Of,view:[54,14,4.2,0,.02,.74],feel:["Easy. Back stays on the pad.","Warm. The front of your thighs is on.","It BURNS now. Hold every rep at the top.","HARD. Don\u2019t swing. Squeeze it up."],steps:[["Back flat on the pad","Hold the handles so your bum stays down.","root",78,8,2.4,0],["Knees at the hinge","Your knee sits in line with the orange circle.","knee.L",88,6,1.5,.3],["Pad on your shins","Just above your feet.","foot.L",60,10,1.7,.1],["Legs straight, then hold","One second at the top. Lower it slowly.","knee.L",64,12,2.1,1]],tap:{quads:"The only muscle working. Make it BURN.",hamstrings:"They rest on this one.",calves:"They rest. Relax your feet."}},calfpress:{name:"Calf raise on the leg press",dose:"4 sets of 10\u201312 reps",kg:"5",go:"Push UP",hold:"Squeeze",heat:{calves:1},hot:["shin_l","shin_r","foot_l","foot_r"],view:[118,13,3.7,0,-.06,.9],feel:["Easy. Only your ankles move.","Warm. Go as HIGH as you can.","It BURNS now. Don\u2019t bounce.","HARD. Big stretch, then all the way up."],steps:[["Balls of your feet on the edge","Your heels hang off the plate.","foot.L",100,8,1.4,.1],["Knees soft, not locked","They don\u2019t bend while you push.","knee.L",96,10,1.9,.3],["Go as high as you can","Push through your big toe.","foot.L",108,6,1.4,1],["Sink into the stretch","Slowly. Don\u2019t bounce at the bottom.","foot.L",96,6,1.4,0]],tap:{calves:"The only muscle working. All the way UP.",quads:"They hold your legs still.",glutes:"They rest on this one."}},pulldown:{name:"Lat pulldown",dose:xn,kg:"2,5",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.35},hot:Gh,view:[150,9,4.7,0,-.16,1.1],feel:["Easy. Pull your elbows to your pockets.","Warm. The sides of your back are pulling.","It BURNS now. Let it up slowly.","HARD. Chest UP to the bar."],steps:[["Thighs under the pads","Tight, so you don\u2019t lift off the seat.","knee.L",60,14,2,.2],["Hands wider than your shoulders","Thumbs around the bar.","head",176,6,2.7,0],["Pull to your upper chest","Never behind your neck.","upperarm01.L",80,8,2.4,1],["Let it up slowly","Until your arms are long.","head",100,6,2.8,0]],tap:{back:"The main muscle. Think ELBOWS down.",biceps:"They help. Pull with your ELBOWS.",shoulders:"Keep them away from your ears."}},shoulderpress:{name:"Shoulder press",dose:xn,kg:"2,5",go:"Push UP",heat:{shoulders:1,triceps:.5},hot:Ff,view:[34,9,4.6,0,.12,1.03],feel:["Easy. Back stays on the pad.","Warm. Your shoulders are pushing.","It BURNS now. Lower it to your ears, slowly.","HARD. Push UP. Don\u2019t arch your back."],steps:[["Handles at your ears","Set the seat so they start there.","head",30,6,2.1,0],["Back flat on the pad","Tummy tight. No arch.","upperarm01.L",78,6,2.9,.3],["Push straight up","Stop just before your elbows lock.","elbow.L",40,4,2.4,1],["Lower it slowly","Back down to your ears.","head",24,6,2.4,.1]],tap:{shoulders:"The main muscle. Push from here.",triceps:"They finish the push.",abs:"Tight, so your back stays on the pad."}},pushdown:{name:"Triceps pushdown",dose:xn,kg:"2,5",go:"Push down",hold:"Squeeze",heat:{triceps:1,forearms:.15},hot:Bf,view:[108,8,4.8,0,-.14,.93],feel:["Easy. Elbows PINNED to your sides.","Warm. The back of your arms is working.","It BURNS now. Come up slowly.","HARD. Arms straight and SQUEEZE."],steps:[["Elbows at your sides","Only your forearms move.","elbow.L",88,6,1.8,.3],["Lean forward a little","Chest tall, knees soft.","root",88,6,3.2,.3],["Push until your arms are straight","Squeeze for one second.","elbow.L",110,6,1.9,1],["Stop at 90 degrees","Don\u2019t let your hands fly up to your face.","elbow.L",78,8,1.9,0]],tap:{triceps:"The main muscle. SQUEEZE when your arms are straight.",forearms:"They only hold the bar.",shoulders:"Down and still."}},kickback:{name:"Glute kickback",dose:Vh,kg:"2,5",go:"Kick back",hold:"Squeeze",heat:{glutes:1,hamstrings:.32},side:-1,hot:["thigh_r","pelvis"],view:[-72,8,4.7,0,-.14,.88],feel:["Easy. Heel goes back AND up.","Warm. You feel it in one glute.","It BURNS now. Don\u2019t swing.","HARD. Squeeze at the top. These two count."],steps:[["Hold the machine","Both hands, arms almost straight.","fist.R",-60,10,2.2,0],["Lean forward a little","Back flat, tummy tight. Your back never moves.","upperarm01.R",-86,6,2.6,.2],["Standing leg soft","Knee slightly bent, whole foot on the floor.","knee.L",80,6,2.1,.3],["Push with your heel","Not your toes. Squeeze, then slowly back.","foot.R",-78,6,2.1,1]],tap:{glutes:"The main muscle. ONE side at a time.",hamstrings:"They help at the top.",abs:"Tight, so your back doesn\u2019t arch."}},pecdeck:{name:"Pec deck",dose:xn,kg:"2,5",go:"Squeeze",hold:"Hold it",heat:{chest:1,shoulders:.12},hot:Nf,view:[46,15,4.5,0,.06,1.05],feel:["Easy. Like you\u2019re hugging a big tree.","Warm. Your chest pulls your hands together.","It BURNS now. Open it slowly.","HARD. Hands together and SQUEEZE."],steps:[["Handles at chest height","Set the seat first.","fist.L",20,10,2.8,.2],["Soft elbows","Bend them a little and keep them like that.","elbow.L",10,24,2.1,.3],["Bring your hands together","Squeeze your chest for one second.","fist.L",14,14,2,1],["Open slowly","Until you feel the stretch, no further.","upperarm01.L",30,14,2.4,0]],tap:{chest:"The only muscle working. SQUEEZE it.",shoulders:"Back and down, on the pad.",biceps:"Relax them. Your chest does this."}},rowclose:{name:"Close-grip row",dose:xn,kg:"2,5",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.38,traps:.2},hot:Gh,view:[112,12,4.1,0,.02,.76],feel:["Easy. Pull to your belly button.","Warm. The sides of your back are working.","It BURNS now. Don\u2019t lean back.","HARD. Elbows past your body."],steps:[["Feet flat, knees soft","Don\u2019t lock your legs.","knee.L",74,12,2.1,.2],["Chest tall","Your body stays still.","upperarm01.L",88,8,2.4,.3],["Elbows close to your sides","Pull to your belly button.","elbow.L",100,10,2,1],["Stretch all the way forward","Slowly, until your arms are long.","fist.L",78,8,2.4,0]],tap:{back:"The main muscle. Elbows past your body.",biceps:"They help. Don\u2019t start with them.",shoulders:"Down, away from your ears."}},rearfly:{name:"Rear delt fly",dose:xn,kg:"2,5",go:"Open",hold:"Squeeze",heat:{shoulders:1,back:.14,traps:.25},hot:Ff,view:[152,15,4.5,0,0,1.05],feel:["Easy. Chest stays on the pad.","Warm. The back of your shoulders is on.","It BURNS now. Come back slowly.","HARD. Open WIDE. Don\u2019t use your neck."],steps:[["Chest on the pad","Sit facing the machine.","upperarm01.L",84,8,2.4,.1],["Handles at shoulder height","Set the seat first.","fist.L",120,16,2.3,.1],["Soft elbows","Open your arms wide, like wings.","elbow.L",172,14,2.5,.7],["Stop in line with your shoulders","Hold one second, then slowly back.","head",176,14,3,1]],tap:{shoulders:"The BACK of your shoulders. Small muscle, light weight.",back:"It helps to finish the move.",traps:"Keep your neck relaxed."}}};Fn.legpress={name:"Leg press",dose:xn,kg:"5",first:"slow",go:"Push",heat:{quads:1,itb:.82,glutes:.75,adductors:.22,hamstrings:.22,calves:.1},hot:Of,view:[134,17,4.2,0,0,.765],feel:["Easy. Knees over your toes, not in.","Warm. You feel your thighs and glutes.","It BURNS now. Still slow on the way down.","HARD. Push the floor away. These two count."],steps:[["Bum and back DOWN","Your lower back stays on the pad, the whole time.",[0,.4,.66],96,9,2.45,.1],["Feet shoulder width","Middle of the plate, toes slightly out.",[0,-.16,.92],170,36,2.5,.25],["Push through your heels","If your heels lift, put your feet higher.",[0,-.12,.92],116,7,1.7,.3],["Don\u2019t lock your knees","Stop just before your legs are straight.",[0,.02,.74],100,13,2.35,0]],tap:{quads:"The main muscle. This is where it must BURN.",glutes:"They work hardest at the bottom. Go down slowly.",hamstrings:"They only help here.",adductors:"They help keep your knees out.",calves:"They hold your feet still. Heels DOWN.",abs:"Keep it tight, the whole set.",back:"FLAT on the pad. It never lifts."}};Object.assign(Fn,Df);Object.assign(Fn,If(Fn));Object.assign(Fn,Pf(Fn));var Jh=matchMedia("(prefers-reduced-motion:reduce)").matches,hs=(i,e,t)=>i+(e-i)*t,i1=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Gf={legpress:"How to sit",calfpress:"How to sit",legcurl:"How to sit",legext:"How to sit",chestpress:"How to sit",shoulderpress:"How to sit",pecdeck:"How to sit",rearfly:"How to sit",pulldown:"How to sit",rowwide:"How to sit",rowclose:"How to sit",hipthrust:"How to set up",split:"How to set up",splitchair:"How to set up",bridge:"How to lie",towelcurl:"How to lie",pushtable:"How to start",pushchair:"How to start",pushclose:"How to start",pike:"How to start",bagrow:"How to start",bagrowclose:"How to start",onearmbag:"How to start",curlbag:"How to start",rdlbag:"How to start",lateralbottle:"How to start",rearflybottle:"How to start",hipthrustdb:"How to set up",lyingcurl:"How to lie",floorpress:"How to lie",pullover:"How to lie",bridgedb:"How to lie",benchpress:"How to lie",rowfloor:"How to sit",towelcurl1:"How to lie",legraise:"How to lie",crunch:"How to lie",bandrow:"How to sit",bandrowclose:"How to sit"};function s1(i){let e=Fn[i],t={w:"Slow",s:3,k:"slow"},n={w:e.go,s:.95,k:"go"},s={w:e.hold,s:.85,k:"hold"},r=e.first?[{...t,a:0,b:1},{...n,a:1,b:0},{w:"Breathe",s:.5,a:0,b:0,k:"rest"}]:[{...n,a:0,b:1},...e.hold?[{...s,a:1,b:1}]:[],{...t,a:1,b:0}],[o,a,l,...c]=e.view,d={...e.tap};return d.quads&&(d.itb=d.quads),d.calves&&(d.shins=d.calves),{...e,id:i,rig:Yt[i],ph:r,how:Gf[i]||"How to start",view:{az:o,el:a,dist:l,c},tap:d,heatAt:(p,f,m)=>{let _=[.66,.84,1,1.16][m],x=e.first?f==="go"?.72+.42*p:f==="slow"?.42+.5*p:.4:f==="go"?.5+.6*p:f==="hold"?1.16:.4+.5*p,y={};for(let g in e.heat)y[g]=_*x*e.heat[g];return y}}}var nn=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},ut=null,re=null,Lt=null,We={};var r1="",qa=null,Zt="watch",Wh=0,Xa=!1,$t=0,ii=0,bi=0,sn=0,ro="rest",oo=0,On=0,Ya=!1,Kh=!1,ki=null,Wa=0,ao="",us={},Va=.4,wt=null,Zn=null,co=0,ps=0,Qh=-1,Za=0,jh="",lo=null,fr=null,eu=!1,zf=0,Ga=0,$a=null;var Ja=(i,e)=>{if(Zn={...i,c:[...i.c]},co=0,ps=0,e||!wt)wt={...i,c:[...i.c]};else{let t=(wt.az-Zn.az)%360;t>180&&(t-=360),t<-180&&(t+=360),wt.az=Zn.az+t}};function KQ(){if(!Kh){ki&&ki.suspend();return}try{navigator.audioSession&&(navigator.audioSession.type="ambient"),ki=ki||new(window.AudioContext||window.webkitAudioContext),ki.resume()}catch{}}function Ka(i,e,t){if(!Kh||!ki)return;let n=ki.createOscillator(),s=ki.createGain(),r=ki.currentTime;n.frequency.setValueAtTime(i,r),n.frequency.exponentialRampToValueAtTime(i*.6,r+e),s.gain.setValueAtTime(t,r),s.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(s),s.connect(ki.destination),n.start(),n.stop(r+e)}var Wf=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},ho=()=>ut.top||12,pr=i=>{let e=ho();return i>e-2?3:i>e-4?2:i>e-8?1:0},o1=i=>i.s*(Zt==="set"&&pr($t)>1&&i.k==="go"?1+($t-(ho()-4))*.3:1);function a1(){Lt=nn("div","k3"),Lt.setAttribute("role","img"),We.chip=nn("div","k3c"),We.chip.hidden=!0,We.chip.setAttribute("role","status"),We.hint=nn("div","k3h","Spin it. Tap a muscle."),We.pace=nn("div","k3p"),We.ball=nn("i"),We.pace.append(We.ball),We.hud=nn("div","k3u"),We.rep=nn("div","k3r"),We.ph=nn("div","k3f"),We.hud.append(We.rep,We.ph),re=new Qr(Lt),re.fit=1,Lt.append(We.chip,We.hint,We.pace,We.hud),We.pan=nn("div","k3n"),We.eff=nn("div","k3e"),We.lab=nn("div","k3l"),We.cells=[],We.labs=["Easy","Warm","Burn","HARD"].map(i=>{let e=nn("span","",i);return We.lab.append(e),e}),We.say=nn("p","k3s"),We.say.setAttribute("aria-live","polite"),We.pan.append(We.eff,We.lab,We.say),f1(),new ResizeObserver(()=>{Lt.clientWidth&&su()}).observe(Lt),re.R.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),wi.dead=!0,Lt.classList.add("off")})}var l1=/db$|^(dbpress|split|rdl|goblet|frontsquat|onearm|bentrow|bentrowclose|lateral|rearflydb|hammer|overhead|floorpress|pullover|curlalt|lyingext|trikick|frontraise|crosshammer|hipthrust|bb.*|.*bag.*|.*bottle)$/,c1=/^(ropepush|ropecurl|ropeover|facepull|pullthrough|pushdown|curlcable|curlrev|upright|rdlcable|straightarm|cablesquat|rowclose|rowfloor|lateralcable|kickback|cablefly)$/,qh=i=>({id:i,m:Yt[i],az:Fn[i].view[0],held:l1.test(i),hang:c1.test(i)}),Yn=null,Xh="",Hf=0,tu=()=>{Yn=null,re.moving=!1,sn=ut.ph[0].a,re.p=-1,re.put(sn),wt={...Zn,c:[...Zn.c]},co=0,fs(Zt==="steps"?"steps":Zt)},nu=()=>{clearTimeout(Hf),!(ds>2)&&(Hf=setTimeout(()=>{if(!re.st||!Lt.isConnected)return;if(Yn||Zt==="set"||Xa)return nu();let i=re.st.length,e=[...re.st.keys()].map(t=>(re.at+t)%i).find(t=>!re.st[t].g);e!=null&&(re.raise(e),nu())},260))},ds=0,Qa=null,iu=0,qf=1,su=()=>{re.box=Qa?Qa():null,re.box?Lt.style.setProperty("--hv",re.box.top+re.box.h+"px"):Lt.style.removeProperty("--hv"),re.size(),h1()},h1=()=>{let i=re.box,e=(Lt.clientWidth-(i&&i.left||0)-(i&&i.right||0))/(i?i.h:Lt.clientHeight||1);re.fit=Math.max(1,.75/e)*(e>1.05?.92:1)*qf;wi.aim&&re.B&&ut&&!Xa&&wi.aim(ut,re)};function Xf(){let i=["#ffb27d","#ff8a3d","#ff5a12","#ff2f0a"],e=ho(),t=$t?pr($t):-1;We.cells.length!==e&&(We.eff.textContent="",We.cells=Array.from({length:e},()=>{let n=nn("i");return We.eff.append(n),n}),We.eff.style.gridTemplateColumns=`repeat(${e},1fr)`,We.lab.style.gridTemplateColumns=`${e-8}fr 4fr 2fr 2fr`),We.cells.forEach((n,s)=>{n.style.background=s<$t?i[pr(s+1)]:"",n.style.transform=s===$t-1?"scaleY(1.7)":""}),We.labs.forEach((n,s)=>{n.className=s===t?"on":""}),We.say.textContent=ut.feel[Math.max(0,t)]}function u1(i){let e=i[2];if(typeof e=="string"){re.p=-1,re.put(i[6]);let t=re.H[e];e=[t.x,t.y,t.z],re.p=-1,re.put(+sn.toFixed(4))}return{az:i[3],el:i[4],dist:i[5],c:e}}function ru(i){let e=We.chip,t=re.B&&re.B.mat.userData.u;if(clearTimeout(zf),!i){e.hidden=!0,t&&(t.lit.value=-1);return}let n=ut.tap[i]?[kf[i==="itb"?"quads":i==="shins"?"calves":i],ut.tap[i]]:["Not this one","This muscle rests. Tap where it glows."];e.textContent="",e.append(nn("b","",n[0]),n[1]),e.hidden=!1,t.lit.value=re.B.groups.indexOf(i==="itb"?"quads":i),zf=setTimeout(()=>ru(),3800)}function fs(i){Zt=i,$t=0,ii=0,bi=0,On=0,ao="",jh="",i!=="watch"&&(Ya=!1),ru(),We.hud.hidden=We.pace.hidden=i==="steps",We.hint.hidden=i!=="watch"||eu,Ja(i==="steps"?u1(ut.steps[oo]):ut.view),i==="set"&&Xf()}function d1(){let i=ut.ph[ii];if(ro=i.k,Zt==="set"&&!On&&(ii||($t++,Xf()),i.k==="go")){let e=pr($t);Ka(e>2?70:95,.28,.5),Wf(e>2?[70,40,70]:e>1?55:28)}}function f1(){let i=Lt.querySelector("canvas"),e=new Map,t=0,n=0,s=0,r=0,o=0;i.addEventListener("pointerdown",l=>{e.set(l.pointerId,[l.clientX,l.clientY]);try{i.setPointerCapture(l.pointerId)}catch{}t=l.clientX,n=l.clientY,s=0,r=performance.now(),ps=0,o=0}),i.addEventListener("pointermove",l=>{let c=e.get(l.pointerId);if(!c)return;let d=l.clientX-c[0],p=l.clientY-c[1];if(c[0]=l.clientX,c[1]=l.clientY,e.size>1){let[f,m]=[...e.values()],_=Math.hypot(f[0]-m[0],f[1]-m[1]);o&&(wt.dist=Math.max(1.3,Math.min(5.2,wt.dist*o/_)),co=1),o=_,s=99;return}s+=Math.abs(d)+Math.abs(p),!(s<6)&&(co=1,ps=-d*.42,wt.az+=ps,wt.el=Math.max(-1,Math.min(62,wt.el+p*.22)),!eu&&s>40&&(eu=!0,We.hint.hidden=!0))});let a=l=>{if(e.delete(l.pointerId)&&(o=0,s<8&&performance.now()-r<450&&l.type==="pointerup")){let c=i.getBoundingClientRect(),d=re.pick(l.clientX-c.left,l.clientY-c.top);ru(d&&!["shell","bone","tendon","none"].includes(d)?d:null)}};i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a)}var Yh=0,Zh=0;function p1(i){if(Yh+=i,++Zh<40)return;let e=Yh/Zh;Yh=Zh=0,!(e<.027||ds>3)&&(ds++,ds===1?re.lazy=1:ds===2?(re.dpr=Math.min(re.dpr,1.5),re.size()):ds===3?re.floor.on=!1:(re.dpr=1,re.size()))}function $h(i,e,t,n){let s=[i,e,t,n].join("|");s!==jh&&(jh=s,We.rep.textContent=i,e&&We.rep.append(nn("small","",e)),We.ph.textContent=t,n&&We.ph.append(nn("b","",n)),/^Slow/.test(t)&&Zt==="set"&&Ka(300,.05,.07))}function Yf(i){if(!Lt.isConnected){Za=0;return}if(Za=requestAnimationFrame(Yf),document.hidden||Xa||wi.busy||!re.B){Wa=i;return}let e=(i-Wa)/1e3||0,t=Math.min(.05,e);if(Wa=i,e<.3&&p1(e),Yn)if($h("","","",""),Yn(t))tu();else{let d=re.local(re.E,{});Object.assign(re.view,{az:d.az,el:d.el,dist:d.dist}),re.view.c.set(...d.c);for(let f in us)us[f]*=1-Math.min(1,t*5);re.heat(us);let p=re.B.mat.userData.u;p.air.value=.5+.5*Math.sin(i/160),fr&&fr(ut.first?1:0,0),re.draw(i/1e3),Lt.classList.contains("in")||Lt.classList.add("in");return}let n=Zt==="steps";if(n)sn+=(ut.steps[oo][6]-sn)*Math.min(1,t*4),ro="rest",bi=0;else if(On>0){sn+=(ut.ph[0].a-sn)*Math.min(1,t*6),On=Math.max(0,On-t);let d=Math.floor(On);d!==Qh&&(Qh=d,d>0&&Ka(520,.09,.16)),On<1?(On=0,bi=0,ii=0):$h(String(d),"","Get ready","Tummy tight")}else{ao!==ii+"."+$t+Zt&&bi===0&&(d1(),ao=ii+"."+$t+Zt);let d=ut.ph[ii],p=o1(d);bi+=t*(Ya?.35:1);let f=Math.min(1,bi/p);Wh+=((d.k==="slow"?f:d.k==="go"?1-f:d.k==="hold"?0:.3)-Wh)*Math.min(1,t*6),sn=hs(d.a,d.b,d.k==="slow"?f+Math.sin(f*Math.PI*2)*-.06:i1(f));let m=Math.max(1,Math.ceil(p-bi));if($h(Zt==="set"?String($t):"",Zt==="set"?"of "+ho():"",d.k==="slow"?`Slow ${m}`:d.w,d.k==="slow"?"Breathe IN":d.k==="go"?"Breathe OUT":d.k==="hold"?"Hold it":""),f>=1&&(bi=0,ao="",++ii>=ut.ph.length&&(ii=0,Zt==="watch"&&$a&&$a(),Zt==="set"&&$t>=ho()))){Ka(660,.4,.3),Wf([60,60,140]);let _=lo;lo=null,fs("watch"),_&&_()}}qa!=null&&(sn=qa,ro="hold"),We.ball.style.transform=`translateY(${sn*We.pace.clientHeight}px)`,re.put(+sn.toFixed(4)),fr&&fr(ut.first?1-sn:sn,Zt==="set"&&!On?$t:0);let s=Zt==="set"&&$t?pr($t):1,r=ut.heatAt(sn,ro,s),o=Math.min(1,t*7);for(let d in r)us[d]=hs(us[d]||0,n?r[d]*.85:r[d],o);re.heat(us),Va=hs(Va,[.2,.4,.75,1.1][s],o*.4);let a=re.B.mat.userData.u;a.burn.value=Va,a.air.value=n||On>0?.5+.5*Math.sin(i/1300):Wh,a.pump.value=.004+.004*Va;let l=Math.min(1,t*3.2);if(co)Math.abs(ps)>.01&&(wt.az+=ps,ps*=Math.exp(-t*3.4));else{let d=Jh||n?0:Math.sin(i/5200)*13;wt.az=hs(wt.az,Zn.az+d+iu,l),wt.el=hs(wt.el,Zn.el,l),wt.dist=hs(wt.dist,Zn.dist,l)}wt.c.forEach((d,p)=>{wt.c[p]=hs(d,Zn.c[p],l)});let c=Zt==="set"&&pr($t)>2&&ro==="go"&&!Jh?.24:0;Object.assign(re.view,{az:wt.az+c*Math.sin(i*.09),el:wt.el,dist:wt.dist*re.fit}),re.view.c.set(...wt.c),re.draw(i/1e3),Lt.classList.contains("in")||requestAnimationFrame(()=>Lt.classList.add("in"))}var Vf=i=>window.KLBODY&&KLBODY[i]?Promise.resolve(KLBODY[i]):new Promise((e,t)=>{let n=document.createElement("script");n.src=wi.dir+`body-${i}.js?v=${i==="f"?"779e9f74":"5a110f4a"}`,n.onload=()=>e(KLBODY[i]),n.onerror=()=>{n.remove(),t(new Error("body"))},document.head.append(n)}),wi=window.KL3D={dir:"/plan/t/k3/",dead:!1,has:i=>!!Fn[i],how:i=>Gf[i]||"How to start",steps:i=>Fn[i].steps,able:()=>{if(wi.dead||!self.DecompressionStream||!self.ResizeObserver)return!1;try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},warm:i=>Vf(i),async open(i,e,t,n={}){let s=++Ga;qa=null,lo=null,$a=null,fr=null,wi.busy=!1;let r=await Vf(t);if(s!==Ga)return!1;if(!Lt){try{await Promise.race([document.fonts.load("900 40px Archivo"),new Promise(o=>setTimeout(o,1500))])}catch{}a1()}i.append(Lt),Xa=!0;try{let o=wt&&re.B?{az:wt.az,el:wt.el,dist:wt.dist*re.fit,c:[...wt.c]}:null;Yn&&(Yn=null,re.moving=!1,re.st&&re.going!=null&&re.arrive(re.going)),ut=s1(e),ut.top=Math.max(9,Math.min(20,n.top||12)),re.hot=ut.hot;let a=!!re.home!=!!n.home;re.place(!!n.home),Qa=n.box||null,qf=n.zoom||1,Lt.classList.toggle("fill",!!Qa),n.keep||(iu=0),su();let l=n.tour,c=l?t+!!n.home+l.length:"",d=-1;if(l&&l.length>1){if(await re.who(t,r),s!==Ga)return!1;Xh!==c||!re.st||a?(re.plan(l.map(qh),n.home?1.45:2.95),Xh=c,re.arrive(n.at)):(l.forEach((p,f)=>{re.st[f].id!==p&&(f===n.at&&f===re.at?re.change(f,qh(p)):(re.st[f].g&&re.world.remove(re.st[f].g),Object.assign(re.st[f],qh(p),{g:null,drop:null}),re.pin(re.st[f]),re.at===f&&(re.at=-1)))}),re.at<0||Jh||!o||ds>2?re.arrive(n.at):(re.at!==n.at||re.st[n.at].old)&&(d=n.at)),nu()}else if(Xh="",await re.set(ut.rig,t,r,ut.view.az),s!==Ga)return!1;r1=t,re.B.mat.userData.u.side.value=ut.side||0,us={},Lt.setAttribute("aria-label","A mannequin doing the "+ut.name.toLowerCase()+", with the working muscles glowing"),oo=0,sn=ut.ph[0].a,wi.aim&&wi.aim(ut,re),Ja(ut.view,1),fs("watch"),d>=0&&(re.going=d,re.moving=!0,Yn=re.trip(d,o,{...ut.view,dist:ut.view.dist*re.fit}))}finally{Xa=!1}return Za||(Wa=0,Za=requestAnimationFrame(Yf)),!0},refit:()=>{Lt&&Lt.isConnected&&Lt.clientWidth&&(su(),!Yn&&Zt!=="steps"&&wi.aim&&Ja(ut.view))},rest:i=>{wi.busy=!!i},done:i=>{$a=i},beat:i=>{fr=i},turn:i=>{iu=i},panel:()=>We.pan,mode:()=>Zt,running:()=>!!Yn,land:()=>{Yn&&(re.arrive(re.going),tu())},rep:()=>$t,step:i=>(wi.land(),oo=i,fs("steps"),ut.steps[i]),watch:()=>fs("watch"),set(i){wi.land();KQ();lo=i,fs("set"),On=3.99,Qh=-1},stop(){lo=null,fs("watch")},sound(i){return i!=null&&(Kh=i,KQ()),Kh},slow(i){return i!=null&&(Ya=i),Ya},test:{at:()=>{let i=Mt.at;if(!i)return null;let e=i.g.localToWorld(re.world.position.clone().set(i.x,i.y,0));return[+e.x.toFixed(3),+e.y.toFixed(3)]},shot:(i,e=.84)=>{wi.busy=!0,re.put(i);let t=ut.heatAt(i,i>.1?"hold":"rest",1),n=re.B.mat.userData.u;return re.heat(t),n.burn.value=.5,Object.assign(re.view,{az:ut.view.az,el:ut.view.el,dist:ut.view.dist*re.fit*e}),re.view.c.set(...ut.view.c),re.draw(1),re.R.domElement},hold:i=>{qa=i},settle:()=>{sn=Zt==="steps"?ut.steps[oo][6]:sn,wt={...Zn,c:[...Zn.c]}},skip:i=>{On=0,$t=i-1,ii=0,bi=0,ao=""},S:()=>re,trip:i=>{let e=0;for(;Yn&&re.x<i&&e++<900;)if(Yn(.016)){tu();break}},view:i=>{Ja({...ut.view,dist:ut.view.dist*i},1)},ids:Object.keys(Fn)}};})();
