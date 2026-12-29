(()=>{var vf=0,Bh=1,bf=2;var Qu=1,Pc=2,Kn=3,yi=0,nn=1,An=2,Fn=0,ys=1,bs=2,Oh=3,zh=4,Mf=5,Ui=100,wf=101,Sf=102,Tf=103,Ef=104,Af=200,Rf=201,Cf=202,Pf=203,ol=204,al=205,If=206,Lf=207,Df=208,Uf=209,Nf=210,Ff=211,Bf=212,Of=213,zf=214,ll=0,cl=1,hl=2,Ms=3,ul=4,dl=5,fl=6,pl=7,ju=0,kf=1,Hf=2,Bn=0,Ic=1,Lc=2,Dc=3,wr=4,Vf=5,Uc=6,Nc=7,kh="attached",Gf="detached",ed=300,ws=301,Ss=302,ml=303,gl=304,$o=306,hr=1e3,Bi=1001,yl=1002,un=1003,Wf=1004;var Gr=1005;var Un=1006,Ta=1007;var Qn=1008;var ti=1009,td=1010,nd=1011,ur=1012,Fc=1013,Oi=1014,Nn=1015,jt=1016,Bc=1017,Oc=1018,Ts=1020,id=35902,sd=1021,rd=1022,yn=1023,od=1024,ad=1025,_s=1026,Es=1027,ld=1028,zc=1029,cd=1030,kc=1031;var Hc=1033,go=33776,yo=33777,_o=33778,xo=33779,_l=35840,xl=35841,vl=35842,bl=35843,Ml=36196,wl=37492,Sl=37496,Tl=37808,El=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Ll=37815,Dl=37816,Ul=37817,Nl=37818,Fl=37819,Bl=37820,Ol=37821,vo=36492,zl=36494,kl=36495,hd=36283,Hl=36284,Vl=36285,Gl=36286;var bo=2300,Wl=2301,Ea=2302,Hh=2400,Vh=2401,Gh=2402;var Xf=3200,qf=3201;var ud=0,Yf=1,gi="",tn="srgb",Fs="srgb-linear",Jo="linear",pt="srgb";var es=7680;var Wh=519,Zf=512,$f=513,Jf=514,dd=515,Kf=516,Qf=517,jf=518,ep=519,Xh=35044;var qh="300 es",jn=2e3,Mo=2001,_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yh=1234567,sr=Math.PI/180,As=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function Vc(i,e){return(i%e+e)%e}function tp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function np(i,e,t){return i!==e?(t-i)/(e-i):0}function rr(i,e,t){return(1-t)*i+t*e}function ip(i,e,t,n){return rr(i,e,1-Math.exp(-t*n))}function sp(i,e=1){return e-Math.abs(Vc(i,e*2)-e)}function rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lp(i,e){return i+Math.random()*(e-i)}function cp(i){return i*(.5-Math.random())}function hp(i){i!==void 0&&(Yh=i);let e=Yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function up(i){return i*sr}function dp(i){return i*As}function fp(i){return(i&i-1)===0&&i!==0}function pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ps(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qi={DEG2RAD:sr,RAD2DEG:As,generateUUID:vi,clamp:Bt,euclideanModulo:Vc,mapLinear:tp,inverseLerp:np,lerp:rr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:op,randInt:ap,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:up,radToDeg:dp,isPowerOfTwo:fp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:Kt,denormalize:ps},ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],_=n[8],x=s[0],y=s[3],g=s[6],b=s[1],w=s[4],v=s[7],D=s[2],R=s[5],I=s[8];return r[0]=o*x+a*b+l*D,r[3]=o*y+a*w+l*R,r[6]=o*g+a*v+l*I,r[1]=c*x+h*b+d*D,r[4]=c*y+h*w+d*R,r[7]=c*g+h*v+d*I,r[2]=f*x+m*b+_*D,r[5]=f*y+m*w+_*R,r[8]=f*g+m*v+_*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,_=t*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new Je;function fd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yp(){let i=wo("canvas");return i.style.display="block",i}var Zh={};function nr(i){i in Zh||(Zh[i]=!0,console.warn(i))}function _p(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ot={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?Jo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $h=[.64,.33,.3,.6,.15,.06],Jh=[.2126,.7152,.0722],Kh=[.3127,.329],Qh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[Fs]:{primaries:$h,whitePoint:Kh,transfer:Jo,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:Jh,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:$h,whitePoint:Kh,transfer:pt,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:Jh,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});var ts,Xl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ts===void 0&&(ts=wo("canvas")),ts.width=e.width,ts.height=e.height;let n=ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bp=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ra(s[o].image)):r.push(Ra(s[o]))}else r=Ra(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mp=0,sn=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=Un,o=Qn,a=yn,l=ti,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=vi(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=ed;sn.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],_=l[9],x=l[2],y=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-y)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+y)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(m+1)/2,D=(g+1)/2,R=(h+f)/4,I=(d+x)/4,U=(_+y)/4;return w>v&&w>D?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=R/n,r=I/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=U/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=I/r,s=U/r),this.set(n,s,r,t),this}let b=Math.sqrt((y-_)*(y-_)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(y-_)/b,this.y=(d-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends _i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new So(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},To=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var je=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(d!==x||l!==f||c!==m||h!==_){let y=1-a,g=l*f+c*m+h*_+d*x,b=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){let D=Math.sqrt(w),R=Math.atan2(D,g*b);y=Math.sin(y*R)/D,a=Math.sin(a*R)/D}let v=a*b;if(l=l*y+f*v,c=c*y+m*v,h=h*y+_*v,d=d*y+x*v,y===1-a){let D=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=D,c*=D,h*=D,d*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+h*d+l*m-c*f,e[t+1]=l*_+h*f+c*d-a*m,e[t+2]=c*_+h*m+a*f-l*d,e[t+3]=h*_-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"YXZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"ZXY":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"ZYX":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"YZX":this._x=f*h*d+c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d-f*m*_;break;case"XZY":this._x=f*h*d-c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new L,eu=new je,xi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),Xr.subVectors(this.max,Ks),ns.subVectors(e.a,Ks),is.subVectors(e.b,Ks),ss.subVectors(e.c,Ks),hi.subVectors(is,ns),ui.subVectors(ss,is),Ai.subVectors(ns,ss);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ai.z,Ai.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ai.z,0,-Ai.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ai.y,Ai.x,0];return!Pa(t,ns,is,ss,Xr)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,ns,is,ss,Xr))?!1:(qr.crossVectors(hi,ui),t=[qr.x,qr.y,qr.z],Pa(t,ns,is,ss,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qn=[new L,new L,new L,new L,new L,new L,new L,new L],wn=new L,Wr=new xi,ns=new L,is=new L,ss=new L,hi=new L,ui=new L,Ai=new L,Ks=new L,Xr=new L,qr=new L,Ri=new L;function Pa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);let a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wp=new xi,Qs=new L,Ia=new L,zi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(Ia)),this.expandByPoint(Qs.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new L,La=new L,Yr=new L,di=new L,Da=new L,Zr=new L,Ua=new L,Eo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){La.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),di.copy(this.origin).sub(La);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yr),a=di.dot(this.direction),l=-di.dot(Yr),c=di.lengthSq(),h=Math.abs(1-o*o),d,f,m,_;if(h>0)if(d=o*l-a,f=o*a-l,_=r*h,d>=0)if(f>=-_)if(f<=_){let x=1/h;d*=x,f*=x,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(La).addScaledVector(Yr,f),m}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,s,r){Da.subVectors(t,e),Zr.subVectors(n,e),Ua.crossVectors(Da,Zr);let o=this.direction.dot(Ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,e);let l=a*this.direction.dot(Zr.crossVectors(di,Zr));if(l<0)return null;let c=a*this.direction.dot(Da.cross(di));if(c<0||l+c>o)return null;let h=-a*di.dot(Ua);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,f,m,_,x,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,m,_,x,y)}set(e,t,n,s,r,o,a,l,c,h,d,f,m,_,x,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=m,g[7]=_,g[11]=x,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,m=o*d,_=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+_*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,m=l*d,_=c*h,x=c*d;t[0]=f+x*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-_,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,m=l*d,_=c*h,x=c*d;t[0]=f-x*a,t[4]=-o*d,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,m=o*d,_=a*h,x=a*d;t[0]=l*h,t[4]=_*c-m,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,_=a*l,x=a*c;t[0]=l*h,t[4]=x-f*d,t[8]=_*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*d+_,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*l,m=o*c,_=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=o*h,t[9]=m*d-_,t[2]=_*d-m,t[6]=a*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sp,e,Tp)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),fi.crossVectors(n,cn),fi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),fi.crossVectors(n,cn)),fi.normalize(),$r.crossVectors(cn,fi),s[0]=fi.x,s[4]=$r.x,s[8]=cn.x,s[1]=fi.y,s[5]=$r.y,s[9]=cn.y,s[2]=fi.z,s[6]=$r.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],_=n[2],x=n[6],y=n[10],g=n[14],b=n[3],w=n[7],v=n[11],D=n[15],R=s[0],I=s[4],U=s[8],E=s[12],M=s[1],C=s[5],z=s[9],k=s[13],H=s[2],$=s[6],W=s[10],te=s[14],X=s[3],le=s[7],de=s[11],be=s[15];return r[0]=o*R+a*M+l*H+c*X,r[4]=o*I+a*C+l*$+c*le,r[8]=o*U+a*z+l*W+c*de,r[12]=o*E+a*k+l*te+c*be,r[1]=h*R+d*M+f*H+m*X,r[5]=h*I+d*C+f*$+m*le,r[9]=h*U+d*z+f*W+m*de,r[13]=h*E+d*k+f*te+m*be,r[2]=_*R+x*M+y*H+g*X,r[6]=_*I+x*C+y*$+g*le,r[10]=_*U+x*z+y*W+g*de,r[14]=_*E+x*k+y*te+g*be,r[3]=b*R+w*M+v*H+D*X,r[7]=b*I+w*C+v*$+D*le,r[11]=b*U+w*z+v*W+D*de,r[15]=b*E+w*k+v*te+D*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],_=e[3],x=e[7],y=e[11],g=e[15];return _*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*m-n*l*m)+x*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+y*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+g*(-s*a*h-t*l*d+t*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],_=e[12],x=e[13],y=e[14],g=e[15],b=d*y*c-x*f*c+x*l*m-a*y*m-d*l*g+a*f*g,w=_*f*c-h*y*c-_*l*m+o*y*m+h*l*g-o*f*g,v=h*x*c-_*d*c+_*a*m-o*x*m-h*a*g+o*d*g,D=_*d*l-h*x*l-_*a*f+o*x*f+h*a*y-o*d*y,R=t*b+n*w+s*v+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return e[0]=b*I,e[1]=(x*f*r-d*y*r-x*s*m+n*y*m+d*s*g-n*f*g)*I,e[2]=(a*y*r-x*l*r+x*s*c-n*y*c-a*s*g+n*l*g)*I,e[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*m-n*l*m)*I,e[4]=w*I,e[5]=(h*y*r-_*f*r+_*s*m-t*y*m-h*s*g+t*f*g)*I,e[6]=(_*l*r-o*y*r-_*s*c+t*y*c+o*s*g-t*l*g)*I,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*m+t*l*m)*I,e[8]=v*I,e[9]=(_*d*r-h*x*r-_*n*m+t*x*m+h*n*g-t*d*g)*I,e[10]=(o*x*r-_*a*r+_*n*c-t*x*c-o*n*g+t*a*g)*I,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*m-t*a*m)*I,e[12]=D*I,e[13]=(h*x*s-_*d*s+_*n*f-t*x*f-h*n*y+t*d*y)*I,e[14]=(_*a*s-o*x*s-_*n*l+t*x*l+o*n*y-t*a*y)*I,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,_=r*d,x=o*h,y=o*d,g=a*d,b=l*c,w=l*h,v=l*d,D=n.x,R=n.y,I=n.z;return s[0]=(1-(x+g))*D,s[1]=(m+v)*D,s[2]=(_-w)*D,s[3]=0,s[4]=(m-v)*R,s[5]=(1-(f+g))*R,s[6]=(y+b)*R,s[7]=0,s[8]=(_+w)*I,s[9]=(y-b)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);let c=1/r,h=1/o,d=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=jn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(a===jn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Mo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=jn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(o-r),f=(t+e)*c,m=(n+s)*h,_,x;if(a===jn)_=(o+r)*d,x=-2*d;else if(a===Mo)_=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new L,Sn=new Ye,Sp=new L(0,0,0),Tp=new L(1,1,1),fi=new L,$r=new L,cn=new L,tu=new Ye,nu=new je,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ep=0,iu=new L,os=new je,Zn=new Ye,Jr=new L,js=new L,Ap=new L,Rp=new je,su=new L(1,0,0),ru=new L(0,1,0),ou=new L(0,0,1),au={type:"added"},Cp={type:"removed"},as={type:"childadded",child:null},Na={type:"childremoved",child:null},Xt=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new On,n=new je,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Je}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(js,Jr,this.up):Zn.lookAt(Jr,js,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Zn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),as.child=e,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cp),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new L(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new L,$n=new L,Fa=new L,Jn=new L,ls=new L,cs=new L,lu=new L,Ba=new L,Oa=new L,za=new L,ka=new ut,Ha=new ut,Va=new ut,Ni=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),$n.subVectors(n,t),Fa.subVectors(e,t);let o=Tn.dot(Tn),a=Tn.dot($n),l=Tn.dot(Fa),c=$n.dot($n),h=$n.dot(Fa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ka.setScalar(0),Ha.setScalar(0),Va.setScalar(0),ka.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,n),Va.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(Ha,r.y),o.addScaledVector(Va,r.z),o}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),$n.subVectors(e,t),Tn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),cs.subVectors(r,n),Ba.subVectors(e,n);let l=ls.dot(Ba),c=cs.dot(Ba);if(l<=0&&c<=0)return t.copy(n);Oa.subVectors(e,s);let h=ls.dot(Oa),d=cs.dot(Oa);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ls,o);za.subVectors(e,r);let m=ls.dot(za),_=cs.dot(za);if(_>=0&&m<=_)return t.copy(r);let x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(cs,a);let y=h*_-m*d;if(y<=0&&d-h>=0&&m-_>=0)return lu.subVectors(r,s),a=(d-h)/(d-h+(m-_)),t.copy(s).addScaledVector(lu,a);let g=1/(y+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Ga(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Vc(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ga(o,r,e+1/3),this.g=Ga(o,r,e),this.b=Ga(o,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ot.fromWorkingColorSpace($t.copy(this),e),Math.round(Bt($t.r*255,0,255))*65536+Math.round(Bt($t.g*255,0,255))*256+Math.round(Bt($t.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=tn){ot.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Kr);let n=rr(pi.h,Kr.h,t),s=rr(pi.s,Kr.s,t),r=rr(pi.l,Kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new ze;ze.NAMES=pd;var Pp=0,ki=class extends _i{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=vi(),this.name="",this.blending=ys,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=al,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ol&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zn=class extends ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new L,Qr=new ee,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ps(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ps(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ps(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ps(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ps(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xh&&(e.usage=this.usage),e}};var Ro=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ip=0,gn=new Ye,Wa=new Xt,hs=new L,hn=new xi,er=new xi,Vt=new L,Pt=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fd(e)?Co:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(hn.min,er.min),hn.expandByPoint(Vt),Vt.addVectors(hn.max,er.max),hn.expandByPoint(Vt)):(hn.expandByPoint(er.min),hn.expandByPoint(er.max))}hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vt.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(e,c),Vt.add(hs)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new L,l[U]=new L;let c=new L,h=new L,d=new L,f=new ee,m=new ee,_=new ee,x=new L,y=new L;function g(U,E,M){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,M),h.sub(c),d.sub(c),m.sub(f),_.sub(f);let C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(C),y.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(C),a[U].add(x),a[E].add(x),a[M].add(x),l[U].add(y),l[E].add(y),l[M].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,E=b.length;U<E;++U){let M=b[U],C=M.start,z=M.count;for(let k=C,H=C+z;k<H;k+=3)g(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let w=new L,v=new L,D=new L,R=new L;function I(U){D.fromBufferAttribute(s,U),R.copy(D);let E=a[U];w.copy(E),w.sub(D.multiplyScalar(D.dot(E))).normalize(),v.crossVectors(R,E);let C=v.dot(l[U])<0?-1:1;o.setXYZW(U,w.x,w.y,w.z,C)}for(let U=0,E=b.length;U<E;++U){let M=b[U],C=M.start,z=M.count;for(let k=C,H=C+z;k<H;k+=3)I(e.getX(k+0)),I(e.getX(k+1)),I(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(e)for(let f=0,m=e.count;f<m;f+=3){let _=e.getX(f+0),x=e.getX(f+1),y=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,y),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),m=0,_=0;for(let x=0,y=l.length;x<y;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let g=0;g<h;g++)f[_++]=c[m++]}return new Gt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new Ye,Ci=new Eo,jr=new zi,hu=new L,eo=new L,to=new L,no=new L,Xa=new L,io=new L,uu=new L,so=new L,wt=class extends Xt{constructor(e=new Pt,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Xa.fromBufferAttribute(d,e),o?io.addScaledVector(Xa,h):io.addScaledVector(Xa.sub(t),h))}t.add(io)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(jr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(jr,hu)===null||Ci.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let y=f[_],g=o[y.materialIndex],b=Math.max(y.start,m.start),w=Math.min(a.count,Math.min(y.start+y.count,m.start+m.count));for(let v=b,D=w;v<D;v+=3){let R=a.getX(v),I=a.getX(v+1),U=a.getX(v+2);s=ro(this,g,e,n,c,h,d,R,I,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let y=_,g=x;y<g;y+=3){let b=a.getX(y),w=a.getX(y+1),v=a.getX(y+2);s=ro(this,o,e,n,c,h,d,b,w,v),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let y=f[_],g=o[y.materialIndex],b=Math.max(y.start,m.start),w=Math.min(l.count,Math.min(y.start+y.count,m.start+m.count));for(let v=b,D=w;v<D;v+=3){let R=v,I=v+1,U=v+2;s=ro(this,g,e,n,c,h,d,R,I,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let y=_,g=x;y<g;y+=3){let b=y,w=y+1,v=y+2;s=ro(this,o,e,n,c,h,d,b,w,v),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Lp(i,e,t,n,s,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===yi,a),l===null)return null;so.copy(a),so.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(so);return c<t.near||c>t.far?null:{distance:c,point:so.clone(),object:i}}function ro(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,eo),i.getVertexPosition(l,to),i.getVertexPosition(c,no);let h=Lp(i,e,t,n,eo,to,no,uu);if(h){let d=new L;Ni.getBarycoord(uu,eo,to,no,d),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,l,c,d,new ee)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,l,c,d,new ee)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};Ni.getNormal(eo,to,no,f.normal),h.face=f,h.barycoord=d}return h}var Hi=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,m=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function _(x,y,g,b,w,v,D,R,I,U,E){let M=v/I,C=D/U,z=v/2,k=D/2,H=R/2,$=I+1,W=U+1,te=0,X=0,le=new L;for(let de=0;de<W;de++){let be=de*C-k;for(let He=0;He<$;He++){let nt=He*M-z;le[x]=nt*b,le[y]=be*w,le[g]=H,c.push(le.x,le.y,le.z),le[x]=0,le[y]=0,le[g]=R>0?1:-1,h.push(le.x,le.y,le.z),d.push(He/I),d.push(1-de/U),te+=1}}for(let de=0;de<U;de++)for(let be=0;be<I;be++){let He=f+be+$*de,nt=f+be+$*(de+1),Y=f+(be+1)+$*(de+1),re=f+(be+1)+$*de;l.push(He,nt,re),l.push(nt,Y,re),X+=6}a.addGroup(m,X,E),m+=X,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Dp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function md(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var bi={clone:Rs,merge:Qt},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Po=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new L,du=new ee,fu=new ee,Ot=class extends Po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,du,fu),t.subVectors(fu,du)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},us=-90,ds=1,Zl=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(us,ds,e,t);s.layers=this.layers,this.add(s);let r=new Ot(us,ds,e,t);r.layers=this.layers,this.add(r);let o=new Ot(us,ds,e,t);o.layers=this.layers,this.add(o);let a=new Ot(us,ds,e,t);a.layers=this.layers,this.add(a);let l=new Ot(us,ds,e,t);l.layers=this.layers,this.add(l);let c=new Ot(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Io=class extends sn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ws,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$l=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Fn});r.uniforms.tEquirect.value=t;let o=new wt(s,r),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Un),new Zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},qa=new L,Fp=new L,Bp=new Je,En=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=qa.subVectors(n,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bp.getNormalMatrix(e),s=this.coplanarPoint(qa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new zi,oo=new L,dr=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],x=s[10],y=s[11],g=s[12],b=s[13],w=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,y-m,v-g).normalize(),n[1].setComponents(l+r,f+c,y+m,v+g).normalize(),n[2].setComponents(l+o,f+h,y+_,v+b).normalize(),n[3].setComponents(l-o,f-h,y-_,v-b).normalize(),n[4].setComponents(l-a,f-d,y-x,v-w).normalize(),t===jn)n[5].setComponents(l+a,f+d,y+x,v+w).normalize();else if(t===Mo)n[5].setComponents(a,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Op(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){let _=d[f],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let x=d[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cs=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,m=[],_=[],x=[],y=[];for(let g=0;g<h;g++){let b=g*f-o;for(let w=0;w<c;w++){let v=w*d-r;_.push(v,-b,0),x.push(0,0,1),y.push(w/a),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let w=b+c*g,v=b+c*(g+1),D=b+1+c*(g+1),R=b+1+c*g;m.push(w,v,R),m.push(v,D,R)}this.setIndex(m),this.setAttribute("position",new ct(_,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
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
#endif`,B0=`struct PhysicalMaterial {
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
}`,O0=`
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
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
}`,dg=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:zp,alphahash_pars_fragment:kp,alphamap_fragment:Hp,alphamap_pars_fragment:Vp,alphatest_fragment:Gp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:qp,batching_pars_vertex:Yp,batching_vertex:Zp,begin_vertex:$p,beginnormal_vertex:Jp,bsdfs:Kp,iridescence_fragment:Qp,bumpmap_pars_fragment:jp,clipping_planes_fragment:e0,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:i0,color_fragment:s0,color_pars_fragment:r0,color_pars_vertex:o0,color_vertex:a0,common:l0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:y0,envmap_common_pars_fragment:_0,envmap_pars_fragment:x0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:I0,envmap_vertex:b0,fog_vertex:M0,fog_pars_vertex:w0,fog_fragment:S0,fog_pars_fragment:T0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:A0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:P0,lights_toon_fragment:L0,lights_toon_pars_fragment:D0,lights_phong_fragment:U0,lights_phong_pars_fragment:N0,lights_physical_fragment:F0,lights_physical_pars_fragment:B0,lights_fragment_begin:O0,lights_fragment_maps:z0,lights_fragment_end:k0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:W0,map_fragment:X0,map_pars_fragment:q0,map_particle_fragment:Y0,map_particle_pars_fragment:Z0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:J0,morphinstance_vertex:K0,morphcolor_vertex:Q0,morphnormal_vertex:j0,morphtarget_pars_vertex:em,morphtarget_vertex:tm,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:om,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:ym,roughnessmap_fragment:_m,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:bm,shadowmap_vertex:Mm,shadowmask_pars_fragment:wm,skinbase_vertex:Sm,skinning_pars_vertex:Tm,skinning_vertex:Em,skinnormal_vertex:Am,specularmap_fragment:Rm,specularmap_pars_fragment:Cm,tonemapping_fragment:Pm,tonemapping_pars_fragment:Im,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Um,uv_pars_vertex:Nm,uv_vertex:Fm,worldpos_vertex:Bm,background_vert:Om,background_frag:zm,backgroundCube_vert:km,backgroundCube_frag:Hm,cube_vert:Vm,cube_frag:Gm,depth_vert:Wm,depth_frag:Xm,distanceRGBA_vert:qm,distanceRGBA_frag:Ym,equirect_vert:Zm,equirect_frag:$m,linedashed_vert:Jm,linedashed_frag:Km,meshbasic_vert:Qm,meshbasic_frag:jm,meshlambert_vert:eg,meshlambert_frag:tg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:og,meshphong_frag:ag,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:dg,points_frag:fg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:yg},ue={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Dn={basic:{uniforms:Qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ze(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Qt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Qt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ze(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Qt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Qt([ue.points,ue.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Qt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Qt([ue.common,ue.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Qt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Qt([ue.sprite,ue.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Qt([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Qt([ue.lights,ue.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Dn.physical={uniforms:Qt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var ao={r:0,b:0,g:0},Ii=new On,_g=new Ye;function xg(i,e,t,n,s,r,o){let a=new ze(0),l=r===!0?0:1,c,h,d=null,f=0,m=null;function _(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?t:e).get(w)),w}function x(b){let w=!1,v=_(b);v===null?g(a,l):v&&v.isColor&&(g(v,1),w=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,w){let v=_(w);v&&(v.isCubeTexture||v.mapping===$o)?(h===void 0&&(h=new wt(new Hi(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Rs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ii.copy(w.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Ii)),h.material.toneMapped=ot.getTransfer(v.colorSpace)!==pt,(d!==v||f!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,m=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new wt(new Cs(2,2),new zt({name:"BackgroundMaterial",uniforms:Rs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ot.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,f=v.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function g(b,w){b.getRGB(ao,md(i)),n.buffers.color.setClear(ao.r,ao.g,ao.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),l=w,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,g(a,l)},render:x,addToRenderList:y}}function vg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,C,z,k,H){let $=!1,W=d(k,z,C);r!==W&&(r=W,c(r.object)),$=m(M,k,z,H),$&&_(M,k,z,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(M,C,z,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,C,z){let k=z.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let $=H[C.id];$===void 0&&($={},H[C.id]=$);let W=$[k];return W===void 0&&(W=f(l()),$[k]=W),W}function f(M){let C=[],z=[],k=[];for(let H=0;H<t;H++)C[H]=0,z[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:k,object:M,attributes:{},index:null}}function m(M,C,z,k){let H=r.attributes,$=C.attributes,W=0,te=z.getAttributes();for(let X in te)if(te[X].location>=0){let de=H[X],be=$[X];if(be===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(be=M.instanceColor)),de===void 0||de.attribute!==be||be&&de.data!==be.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function _(M,C,z,k){let H={},$=C.attributes,W=0,te=z.getAttributes();for(let X in te)if(te[X].location>=0){let de=$[X];de===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));let be={};be.attribute=de,de&&de.data&&(be.data=de.data),H[X]=be,W++}r.attributes=H,r.attributesNum=W,r.index=k}function x(){let M=r.newAttributes;for(let C=0,z=M.length;C<z;C++)M[C]=0}function y(M){g(M,0)}function g(M,C){let z=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;z[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),H[M]!==C&&(i.vertexAttribDivisor(M,C),H[M]=C)}function b(){let M=r.newAttributes,C=r.enabledAttributes;for(let z=0,k=C.length;z<k;z++)C[z]!==M[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function w(M,C,z,k,H,$,W){W===!0?i.vertexAttribIPointer(M,C,z,H,$):i.vertexAttribPointer(M,C,z,k,H,$)}function v(M,C,z,k){x();let H=k.attributes,$=z.getAttributes(),W=C.defaultAttributeValues;for(let te in $){let X=$[te];if(X.location>=0){let le=H[te];if(le===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let de=le.normalized,be=le.itemSize,He=e.get(le);if(He===void 0)continue;let nt=He.buffer,Y=He.type,re=He.bytesPerElement,Me=Y===i.INT||Y===i.UNSIGNED_INT||le.gpuType===Fc;if(le.isInterleavedBufferAttribute){let ae=le.data,Ae=ae.stride,De=le.offset;if(ae.isInstancedInterleavedBuffer){for(let Ne=0;Ne<X.locationSize;Ne++)g(X.location+Ne,ae.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ne=0;Ne<X.locationSize;Ne++)y(X.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Ne=0;Ne<X.locationSize;Ne++)w(X.location+Ne,be/X.locationSize,Y,de,Ae*re,(De+be/X.locationSize*Ne)*re,Me)}else{if(le.isInstancedBufferAttribute){for(let ae=0;ae<X.locationSize;ae++)g(X.location+ae,le.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ae=0;ae<X.locationSize;ae++)y(X.location+ae);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let ae=0;ae<X.locationSize;ae++)w(X.location+ae,be/X.locationSize,Y,de,be*re,be/X.locationSize*ae*re,Me)}}else if(W!==void 0){let de=W[te];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(X.location,de);break;case 3:i.vertexAttrib3fv(X.location,de);break;case 4:i.vertexAttrib4fv(X.location,de);break;default:i.vertexAttrib1fv(X.location,de)}}}}b()}function D(){U();for(let M in n){let C=n[M];for(let z in C){let k=C[z];for(let H in k)h(k[H].object),delete k[H];delete C[z]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let z in C){let k=C[z];for(let H in k)h(k[H].object),delete k[H];delete C[z]}delete n[M.id]}function I(M){for(let C in n){let z=n[C];if(z[M.id]===void 0)continue;let k=z[M.id];for(let H in k)h(k[H].object),delete k[H];delete z[M.id]}}function U(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:y,disableUnusedAttributes:b}}function bg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];t.update(m,n,1)}function l(c,h,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=h[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==yn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ti&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Nn&&!U)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:D,maxSamples:R}}function wg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new En,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let _=d.clippingPlanes,x=d.clipIntersection,y=d.clipShadows,g=i.get(d);if(!s||_===null||_.length===0||r&&!y)r?h(null):c();else{let b=r?0:n,w=b*4,v=g.clippingState||null;l.value=v,v=h(_,f,w,m);for(let D=0;D!==w;++D)v[D]=t[D];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,m,_){let x=d!==null?d.length:0,y=null;if(x!==0){if(y=l.value,_!==!0||y===null){let g=m+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(y===null||y.length<g)&&(y=new Float32Array(g));for(let w=0,v=m;w!==x;++w,v+=4)o.copy(d[w]).applyMatrix4(b,a),o.normal.toArray(y,v),y[v+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,y}}function Sg(i){let e=new WeakMap;function t(o,a){return a===ml?o.mapping=ws:a===gl&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ml||a===gl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $l(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ps=class extends Po{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ms=4,pu=[.125,.215,.35,.446,.526,.582],Fi=20,Ya=new Ps,mu=new ze,Za=null,$a=0,Ja=0,Ka=!1,Di=(1+Math.sqrt(5))/2,fs=1/Di,gu=[new L(-Di,fs,0),new L(Di,fs,0),new L(-fs,0,Di),new L(fs,0,Di),new L(0,Di,-fs),new L(0,Di,fs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Za=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,$a,Ja),this._renderer.xr.enabled=Ka,e.scissorTest=!1,lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ws||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:jt,format:yn,colorSpace:Fs,depthBuffer:!1},s=yu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tg(r)),this._blurMaterial=Eg(r,e,t)}return s}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,Ya)}_sceneToCubeUV(e,t,n,s){let a=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(mu),h.toneMapping=Bn,h.autoClear=!1;let m=new zn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),_=new wt(new Hi,m),x=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,x=!0):(m.color.copy(mu),x=!0);for(let g=0;g<6;g++){let b=g%3;b===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):b===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let w=this._cubeSize;lo(s,b*w,g>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ws||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_u());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;lo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ya)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gu[(s-r-1)%gu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new wt(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Fi-1),x=r/_,y=isFinite(r)?1+Math.floor(h*x):Fi;y>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Fi}`);let g=[],b=0;for(let I=0;I<Fi;++I){let U=I/x,E=Math.exp(-U*U/2);g.push(E),I===0?b+=E:I<y&&(b+=2*E)}for(let I=0;I<g.length;I++)g[I]=g[I]/b;f.envMap.value=e.texture,f.samples.value=y,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-n;let v=this._sizeLods[s],D=3*v*(s>w-ms?s-w+ms:0),R=4*(this._cubeSize-v);lo(t,D,R,3*v,2*v),l.setRenderTarget(t),l.render(d,Ya)}};function Tg(i){let e=[],t=[],n=[],s=i,r=i-ms+1+pu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ms?l=pu[o-i+ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,x=3,y=2,g=1,b=new Float32Array(x*_*m),w=new Float32Array(y*_*m),v=new Float32Array(g*_*m);for(let R=0;R<m;R++){let I=R%3*2/3-1,U=R>2?0:-1,E=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];b.set(E,x*_*R),w.set(f,y*_*R);let M=[R,R,R,R,R,R];v.set(M,g*_*R)}let D=new Pt;D.setAttribute("position",new Gt(b,x)),D.setAttribute("uv",new Gt(w,y)),D.setAttribute("faceIndex",new Gt(v,g)),e.push(D),s>ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yu(i,e,t){let n=new Ut(i,e,t);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Eg(i,e,t){let n=new Float32Array(Fi),s=new L(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function _u(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function xu(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Gc(){return`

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
	`}function Ag(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ml||l===gl,h=l===ws||l===Ss;if(c||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Is(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Is(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Rg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cg(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);for(let _ in f.morphAttributes){let x=f.morphAttributes[_];for(let y=0,g=x.length;y<g;y++)e.remove(x[y])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let _ in f)e.update(f[_],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let _ in m){let x=m[_];for(let y=0,g=x.length;y<g;y++)e.update(x[y],i.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,_=d.attributes.position,x=0;if(m!==null){let b=m.array;x=m.version;for(let w=0,v=b.length;w<v;w+=3){let D=b[w+0],R=b[w+1],I=b[w+2];f.push(D,R,R,I,I,D)}}else if(_!==void 0){let b=_.array;x=_.version;for(let w=0,v=b.length/3-1;w<v;w+=3){let D=w+0,R=w+1,I=w+2;f.push(D,R,R,I,I,D)}}else return;let y=new(fd(f)?Co:Ro)(f,1);y.version=x;let g=r.get(d);g&&e.remove(g),r.set(d,y)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Pg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*o,_),t.update(m,n,_))}function h(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let y=0;for(let g=0;g<_;g++)y+=m[g];t.update(y,n,1)}function d(f,m,_,x){if(_===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<f.length;g++)c(f[g]/o,m[g],x[g]);else{y.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,_);let g=0;for(let b=0;b<_;b++)g+=m[b]*x[b];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ig(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lg(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let E=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;m===!0&&(w=1),_===!0&&(w=2),x===!0&&(w=3);let v=a.attributes.position.count*w,D=1;v>e.maxTextureSize&&(D=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*D*4*d),I=new To(R,v,D,d);I.type=Nn,I.needsUpdate=!0;let U=w*4;for(let M=0;M<d;M++){let C=y[M],z=g[M],k=b[M],H=v*D*4*M;for(let $=0;$<C.count;$++){let W=$*U;m===!0&&(s.fromBufferAttribute(C,$),R[H+W+0]=s.x,R[H+W+1]=s.y,R[H+W+2]=s.z,R[H+W+3]=0),_===!0&&(s.fromBufferAttribute(z,$),R[H+W+4]=s.x,R[H+W+5]=s.y,R[H+W+6]=s.z,R[H+W+7]=0),x===!0&&(s.fromBufferAttribute(k,$),R[H+W+8]=s.x,R[H+W+9]=s.y,R[H+W+10]=s.z,R[H+W+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:I,size:new ee(v,D)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Dg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Lo=class extends sn{constructor(e,t,n,s,r,o,a,l,c,h=_s){if(h!==_s&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_s&&(n=Oi),n===void 0&&h===Es&&(n=Ts),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yd=new sn,vu=new Lo(1,1),_d=new To,xd=new Yl,vd=new Io,bu=[],Mu=[],wu=new Float32Array(16),Su=new Float32Array(9),Tu=new Float32Array(4);function Bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ko(i,e){let t=Mu[e];t===void 0&&(t=new Int32Array(e),Mu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function Og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),Ht(t,n)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),Ht(t,n)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Ht(t,n)}}function Hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function $g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vu.compareFunction=dd,r=vu):r=yd,t.setTexture2D(e||r,s)}function Jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xd,s)}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vd,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_d,s)}function jg(i){switch(i){case 5126:return Ug;case 35664:return Ng;case 35665:return Fg;case 35666:return Bg;case 35674:return Og;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Qg}}function ey(i,e){i.uniform1fv(this.addr,e)}function ty(i,e){let t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function ny(i,e){let t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function iy(i,e){let t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function sy(i,e){let t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ry(i,e){let t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function oy(i,e){let t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ay(i,e){i.uniform1iv(this.addr,e)}function ly(i,e){i.uniform2iv(this.addr,e)}function cy(i,e){i.uniform3iv(this.addr,e)}function hy(i,e){i.uniform4iv(this.addr,e)}function uy(i,e){i.uniform1uiv(this.addr,e)}function dy(i,e){i.uniform2uiv(this.addr,e)}function fy(i,e){i.uniform3uiv(this.addr,e)}function py(i,e){i.uniform4uiv(this.addr,e)}function my(i,e,t){let n=this.cache,s=e.length,r=Ko(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||yd,r[o])}function gy(i,e,t){let n=this.cache,s=e.length,r=Ko(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xd,r[o])}function yy(i,e,t){let n=this.cache,s=e.length,r=Ko(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vd,r[o])}function _y(i,e,t){let n=this.cache,s=e.length,r=Ko(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_d,r[o])}function xy(i){switch(i){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return _y}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}},Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xy(t.type)}},Ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Qa=/(\w+)(\])?(\[|\.)?/g;function Eu(i,e){i.seq.push(e),i.map[e.id]=e}function vy(i,e,t){let n=i.name,s=n.length;for(Qa.lastIndex=0;;){let r=Qa.exec(n),o=Qa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Eu(t,c===void 0?new Jl(a,i,e):new Kl(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ql(a),Eu(t,d)),t=d}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);vy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Au(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var by=37297,My=0;function wy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ru=new Je;function Sy(i){ot._getMatrix(Ru,ot.workingColorSpace,i);let e=`mat3( ${Ru.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Jo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+wy(i.getShaderSource(e),o)}else return s}function Ty(i,e){let t=Sy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ey(i,e){let t;switch(e){case Ic:t="Linear";break;case Lc:t="Reinhard";break;case Dc:t="Cineon";break;case wr:t="ACESFilmic";break;case Uc:t="AgX";break;case Nc:t="Neutral";break;case Vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var co=new L;function Ay(){ot.getLuminanceCoefficients(co);let i=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function Cy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Py(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ir(i){return i!==""}function Pu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(Iy,Dy)}var Ly=new Map;function Dy(i,e){let t=Qe[e];if(t===void 0){let n=Ly.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(i){return i.replace(Uy,Ny)}function Ny(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Du(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Fy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function By(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case Ss:e="ENVMAP_TYPE_CUBE";break;case $o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Oy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(e="ENVMAP_MODE_REFRACTION"),e}function zy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ju:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case Hf:e="ENVMAP_BLENDING_ADD";break}return e}function ky(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Fy(t),c=By(t),h=Oy(t),d=zy(t),f=ky(t),m=Ry(t),_=Cy(r),x=s.createProgram(),y,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ir).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ir).join(`
`),g.length>0&&(g+=`
`)):(y=[Du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),g=[Du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Bn?Ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Ty("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),o=jl(o),o=Pu(o,t),o=Iu(o,t),a=jl(a),a=Pu(a,t),a=Iu(a,t),o=Lu(o),a=Lu(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=b+y+o,v=b+g+a,D=Au(s,s.VERTEX_SHADER,w),R=Au(s,s.FRAGMENT_SHADER,v);s.attachShader(x,D),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(C){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(R).trim(),$=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,D,R);else{let te=Cu(s,D,"vertex"),X=Cu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+te+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||H==="")&&(W=!1);W&&(C.diagnostics={runnable:$,programLog:z,vertexShader:{log:k,prefix:y},fragmentShader:{log:H,prefix:g}})}s.deleteShader(D),s.deleteShader(R),U=new vs(s,x),E=Py(s,x)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,by)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=R,this}var Vy=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tc(e),t.set(e,n)),n}},tc=class{constructor(e){this.id=Vy++,this.code=e,this.usedTimes=0}};function Gy(i,e,t,n,s,r,o){let a=new Ao,l=new ec,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function y(E,M,C,z,k){let H=z.fog,$=k.geometry,W=E.isMeshStandardMaterial?z.environment:null,te=(E.isMeshStandardMaterial?t:e).get(E.envMap||W),X=te&&te.mapping===$o?te.image.height:null,le=_[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let de=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,be=de!==void 0?de.length:0,He=0;$.morphAttributes.position!==void 0&&(He=1),$.morphAttributes.normal!==void 0&&(He=2),$.morphAttributes.color!==void 0&&(He=3);let nt,Y,re,Me;if(le){let mt=Dn[le];nt=mt.vertexShader,Y=mt.fragmentShader}else nt=E.vertexShader,Y=E.fragmentShader,l.update(E),re=l.getVertexShaderID(E),Me=l.getFragmentShaderID(E);let ae=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),De=k.isInstancedMesh===!0,Ne=k.isBatchedMesh===!0,tt=!!E.map,K=!!E.matcap,ie=!!te,P=!!E.aoMap,Re=!!E.lightMap,ne=!!E.bumpMap,xe=!!E.normalMap,he=!!E.displacementMap,Be=!!E.emissiveMap,ve=!!E.metalnessMap,A=!!E.roughnessMap,S=E.anisotropy>0,O=E.clearcoat>0,Z=E.dispersion>0,j=E.iridescence>0,J=E.sheen>0,Ce=E.transmission>0,pe=S&&!!E.anisotropyMap,we=O&&!!E.clearcoatMap,st=O&&!!E.clearcoatNormalMap,oe=O&&!!E.clearcoatRoughnessMap,Te=j&&!!E.iridescenceMap,Ve=j&&!!E.iridescenceThicknessMap,We=J&&!!E.sheenColorMap,Ee=J&&!!E.sheenRoughnessMap,at=!!E.specularMap,Ke=!!E.specularColorMap,yt=!!E.specularIntensityMap,N=Ce&&!!E.transmissionMap,me=Ce&&!!E.thicknessMap,q=!!E.gradientMap,Q=!!E.alphaMap,_e=E.alphaTest>0,ge=!!E.alphaHash,Ze=!!E.extensions,Ct=Bn;E.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let Yt={shaderID:le,shaderType:E.type,shaderName:E.name,vertexShader:nt,fragmentShader:Y,defines:E.defines,customVertexShaderID:re,customFragmentShaderID:Me,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Ne,batchingColor:Ne&&k._colorsTexture!==null,instancing:De,instancingColor:De&&k.instanceColor!==null,instancingMorph:De&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Fs,alphaToCoverage:!!E.alphaToCoverage,map:tt,matcap:K,envMap:ie,envMapMode:ie&&te.mapping,envMapCubeUVHeight:X,aoMap:P,lightMap:Re,bumpMap:ne,normalMap:xe,displacementMap:f&&he,emissiveMap:Be,normalMapObjectSpace:xe&&E.normalMapType===Yf,normalMapTangentSpace:xe&&E.normalMapType===ud,metalnessMap:ve,roughnessMap:A,anisotropy:S,anisotropyMap:pe,clearcoat:O,clearcoatMap:we,clearcoatNormalMap:st,clearcoatRoughnessMap:oe,dispersion:Z,iridescence:j,iridescenceMap:Te,iridescenceThicknessMap:Ve,sheen:J,sheenColorMap:We,sheenRoughnessMap:Ee,specularMap:at,specularColorMap:Ke,specularIntensityMap:yt,transmission:Ce,transmissionMap:N,thicknessMap:me,gradientMap:q,opaque:E.transparent===!1&&E.blending===ys&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:_e,alphaHash:ge,combine:E.combine,mapUv:tt&&x(E.map.channel),aoMapUv:P&&x(E.aoMap.channel),lightMapUv:Re&&x(E.lightMap.channel),bumpMapUv:ne&&x(E.bumpMap.channel),normalMapUv:xe&&x(E.normalMap.channel),displacementMapUv:he&&x(E.displacementMap.channel),emissiveMapUv:Be&&x(E.emissiveMap.channel),metalnessMapUv:ve&&x(E.metalnessMap.channel),roughnessMapUv:A&&x(E.roughnessMap.channel),anisotropyMapUv:pe&&x(E.anisotropyMap.channel),clearcoatMapUv:we&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(E.sheenRoughnessMap.channel),specularMapUv:at&&x(E.specularMap.channel),specularColorMapUv:Ke&&x(E.specularColorMap.channel),specularIntensityMapUv:yt&&x(E.specularIntensityMap.channel),transmissionMapUv:N&&x(E.transmissionMap.channel),thicknessMapUv:me&&x(E.thicknessMap.channel),alphaMapUv:Q&&x(E.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(xe||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(tt||Q),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ae,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:He,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:tt&&E.map.isVideoTexture===!0&&ot.getTransfer(E.map.colorSpace)===pt,decodeVideoTextureEmissive:Be&&E.emissiveMap.isVideoTexture===!0&&ot.getTransfer(E.emissiveMap.colorSpace)===pt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===An,flipSided:E.side===nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ze&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&E.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function g(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let C in E.defines)M.push(C),M.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(b(M,E),w(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function b(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function w(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let M=_[E.type],C;if(M){let z=Dn[M];C=bi.clone(z.uniforms)}else C=E.uniforms;return C}function D(E,M){let C;for(let z=0,k=h.length;z<k;z++){let H=h[z];if(H.cacheKey===M){C=H,++C.usedTimes;break}}return C===void 0&&(C=new Hy(i,M,E,r),h.push(C)),C}function R(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function I(E){l.remove(E)}function U(){l.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:v,acquireProgram:D,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:U}}function Wy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Uu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,_,x,y){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:y},i[e]=g):(g.id=d.id,g.object=d,g.geometry=f,g.material=m,g.groupOrder=_,g.renderOrder=d.renderOrder,g.z=x,g.group=y),e++,g}function a(d,f,m,_,x,y){let g=o(d,f,m,_,x,y);m.transmission>0?n.push(g):m.transparent===!0?s.push(g):t.push(g)}function l(d,f,m,_,x,y){let g=o(d,f,m,_,x,y);m.transmission>0?n.unshift(g):m.transparent===!0?s.unshift(g):t.unshift(g)}function c(d,f){t.length>1&&t.sort(d||Xy),n.length>1&&n.sort(f||Uu),s.length>1&&s.sort(f||Uu)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function qy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nu,i.set(n,[o])):s>=r.length?(o=new Nu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ze};break;case"SpotLight":t={position:new L,direction:new L,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Zy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $y=0;function Jy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ky(i){let e=new Yy,t=Zy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ye,o=new Ye;function a(c){let h=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,_=0,x=0,y=0,g=0,b=0,w=0,v=0,D=0,R=0,I=0;c.sort(Jy);for(let E=0,M=c.length;E<M;E++){let C=c[E],z=C.color,k=C.intensity,H=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*k,d+=z.g*k,f+=z.b*k;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],k);I++}else if(C.isDirectionalLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,X=t.get(C);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=W,m++}else if(C.isSpotLight){let W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(z).multiplyScalar(k),W.distance=H,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[x]=W;let te=C.shadow;if(C.map&&(n.spotLightMap[D]=C.map,D++,te.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[x]=te.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=$,v++}x++}else if(C.isRectAreaLight){let W=e.get(C);W.color.copy(z).multiplyScalar(k),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=W,y++}else if(C.isPointLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let te=C.shadow,X=t.get(C);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,X.shadowCameraNear=te.camera.near,X.shadowCameraFar=te.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=C.shadow.matrix,w++}n.point[_]=W,_++}else if(C.isHemisphereLight){let W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(k),W.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[g]=W,g++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==m||U.pointLength!==_||U.spotLength!==x||U.rectAreaLength!==y||U.hemiLength!==g||U.numDirectionalShadows!==b||U.numPointShadows!==w||U.numSpotShadows!==v||U.numSpotMaps!==D||U.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,U.directionalLength=m,U.pointLength=_,U.spotLength=x,U.rectAreaLength=y,U.hemiLength=g,U.numDirectionalShadows=b,U.numPointShadows=w,U.numSpotShadows=v,U.numSpotMaps=D,U.numLightProbes=I,n.version=$y++)}function l(c,h){let d=0,f=0,m=0,_=0,x=0,y=h.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){let w=c[g];if(w.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),d++}else if(w.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),m++}else if(w.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(y),o.identity(),r.copy(w.matrixWorld),r.premultiply(y),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(y),f++}else if(w.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(y),x++}}}return{setup:a,setupView:l,state:n}}function Fu(i){let e=new Ky(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Qy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Fu(i),e.set(s,[a])):r>=o.length?(a=new Fu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var nc=class extends ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`;function t_(i,e,t){let n=new dr,s=new ee,r=new ee,o=new ut,a=new nc({depthPacking:qf}),l=new ic,c={},h=t.maxTextureSize,d={[yi]:nn,[nn]:yi,[An]:An},f=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:jy,fragmentShader:e_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new Pt;_.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(_,f),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let g=this.type;this.render=function(R,I,U){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Fn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=g!==Kn&&this.type===Kn,H=g===Kn&&this.type!==Kn;for(let $=0,W=R.length;$<W;$++){let te=R[$],X=te.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let le=X.getFrameExtents();if(s.multiply(le),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,X.mapSize.y=r.y)),X.map===null||k===!0||H===!0){let be=this.type!==Kn?{minFilter:un,magFilter:un}:{};X.map!==null&&X.map.dispose(),X.map=new Ut(s.x,s.y,be),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let de=X.getViewportCount();for(let be=0;be<de;be++){let He=X.getViewport(be);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),z.viewport(o),X.updateMatrices(te,be),n=X.getFrustum(),v(I,U,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===Kn&&b(X,U),X.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(E,M,C)};function b(R,I){let U=e.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ut(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,U,f,x,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,U,m,x,null)}function w(R,I,U,E){let M=null,C=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)M=C;else if(M=U.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let z=M.uuid,k=I.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let $=H[k];$===void 0&&($=M.clone(),H[k]=$,I.addEventListener("dispose",D)),M=$}if(M.visible=I.visible,M.wireframe=I.wireframe,E===Kn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:d[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=i.properties.get(M);z.light=U}return M}function v(R,I,U,E,M){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Kn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let k=e.update(R),H=R.material;if(Array.isArray(H)){let $=k.groups;for(let W=0,te=$.length;W<te;W++){let X=$[W],le=H[X.materialIndex];if(le&&le.visible){let de=w(R,le,E,M);R.onBeforeShadow(i,R,I,U,k,de,X),i.renderBufferDirect(U,null,k,de,R,X),R.onAfterShadow(i,R,I,U,k,de,X)}}}else if(H.visible){let $=w(R,H,E,M);R.onBeforeShadow(i,R,I,U,k,$,null),i.renderBufferDirect(U,null,k,$,R,null),R.onAfterShadow(i,R,I,U,k,$,null)}}let z=R.children;for(let k=0,H=z.length;k<H;k++)v(z[k],I,U,E,M)}function D(R){R.target.removeEventListener("dispose",D);for(let U in c){let E=c[U],M=R.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var n_={[ll]:cl,[hl]:fl,[ul]:pl,[Ms]:dl,[cl]:ll,[fl]:hl,[pl]:ul,[dl]:Ms};function i_(i,e){function t(){let N=!1,me=new ut,q=null,Q=new ut(0,0,0,0);return{setMask:function(_e){q!==_e&&!N&&(i.colorMask(_e,_e,_e,_e),q=_e)},setLocked:function(_e){N=_e},setClear:function(_e,ge,Ze,Ct,Yt){Yt===!0&&(_e*=Ct,ge*=Ct,Ze*=Ct),me.set(_e,ge,Ze,Ct),Q.equals(me)===!1&&(i.clearColor(_e,ge,Ze,Ct),Q.copy(me))},reset:function(){N=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,me=!1,q=null,Q=null,_e=null;return{setReversed:function(ge){if(me!==ge){let Ze=e.get("EXT_clip_control");me?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let Ct=_e;_e=null,this.setClear(Ct)}me=ge},getReversed:function(){return me},setTest:function(ge){ge?ae(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(ge){q!==ge&&!N&&(i.depthMask(ge),q=ge)},setFunc:function(ge){if(me&&(ge=n_[ge]),Q!==ge){switch(ge){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ge}},setLocked:function(ge){N=ge},setClear:function(ge){_e!==ge&&(me&&(ge=1-ge),i.clearDepth(ge),_e=ge)},reset:function(){N=!1,q=null,Q=null,_e=null,me=!1}}}function s(){let N=!1,me=null,q=null,Q=null,_e=null,ge=null,Ze=null,Ct=null,Yt=null;return{setTest:function(mt){N||(mt?ae(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(mt){me!==mt&&!N&&(i.stencilMask(mt),me=mt)},setFunc:function(mt,bn,Wn){(q!==mt||Q!==bn||_e!==Wn)&&(i.stencilFunc(mt,bn,Wn),q=mt,Q=bn,_e=Wn)},setOp:function(mt,bn,Wn){(ge!==mt||Ze!==bn||Ct!==Wn)&&(i.stencilOp(mt,bn,Wn),ge=mt,Ze=bn,Ct=Wn)},setLocked:function(mt){N=mt},setClear:function(mt){Yt!==mt&&(i.clearStencil(mt),Yt=mt)},reset:function(){N=!1,me=null,q=null,Q=null,_e=null,ge=null,Ze=null,Ct=null,Yt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,m=[],_=null,x=!1,y=null,g=null,b=null,w=null,v=null,D=null,R=null,I=new ze(0,0,0),U=0,E=!1,M=null,C=null,z=null,k=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=te>=2);let le=null,de={},be=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),nt=new ut().fromArray(be),Y=new ut().fromArray(He);function re(N,me,q,Q){let _e=new Uint8Array(4),ge=i.createTexture();i.bindTexture(N,ge),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<q;Ze++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(me+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ge}let Me={};Me[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Ms),ne(!1),xe(Bh),ae(i.CULL_FACE),P(Fn);function ae(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ae(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function De(N,me){return d[N]!==me?(i.bindFramebuffer(N,me),d[N]=me,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=me),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Ne(N,me){let q=m,Q=!1;if(N){q=f.get(me),q===void 0&&(q=[],f.set(me,q));let _e=N.textures;if(q.length!==_e.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ze=_e.length;ge<Ze;ge++)q[ge]=i.COLOR_ATTACHMENT0+ge;q.length=_e.length,Q=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Q=!0);Q&&i.drawBuffers(q)}function tt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let K={[Ui]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};K[Tf]=i.MIN,K[Ef]=i.MAX;let ie={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[ol]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[If]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,me,q,Q,_e,ge,Ze,Ct,Yt,mt){if(N===Fn){x===!0&&(Ae(i.BLEND),x=!1);return}if(x===!1&&(ae(i.BLEND),x=!0),N!==Mf){if(N!==y||mt!==E){if((g!==Ui||v!==Ui)&&(i.blendEquation(i.FUNC_ADD),g=Ui,v=Ui),mt)switch(N){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,w=null,D=null,R=null,I.set(0,0,0),U=0,y=N,E=mt}return}_e=_e||me,ge=ge||q,Ze=Ze||Q,(me!==g||_e!==v)&&(i.blendEquationSeparate(K[me],K[_e]),g=me,v=_e),(q!==b||Q!==w||ge!==D||Ze!==R)&&(i.blendFuncSeparate(ie[q],ie[Q],ie[ge],ie[Ze]),b=q,w=Q,D=ge,R=Ze),(Ct.equals(I)===!1||Yt!==U)&&(i.blendColor(Ct.r,Ct.g,Ct.b,Yt),I.copy(Ct),U=Yt),y=N,E=!1}function Re(N,me){N.side===An?Ae(i.CULL_FACE):ae(i.CULL_FACE);let q=N.side===nn;me&&(q=!q),ne(q),N.blending===ys&&N.transparent===!1?P(Fn):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;a.setTest(Q),Q&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Be(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function xe(N){N!==vf?(ae(i.CULL_FACE),N!==C&&(N===Bh?i.cullFace(i.BACK):N===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),C=N}function he(N){N!==z&&(W&&i.lineWidth(N),z=N)}function Be(N,me,q){N?(ae(i.POLYGON_OFFSET_FILL),(k!==me||H!==q)&&(i.polygonOffset(me,q),k=me,H=q)):Ae(i.POLYGON_OFFSET_FILL)}function ve(N){N?ae(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+$-1),le!==N&&(i.activeTexture(N),le=N)}function S(N,me,q){q===void 0&&(le===null?q=i.TEXTURE0+$-1:q=le);let Q=de[q];Q===void 0&&(Q={type:void 0,texture:void 0},de[q]=Q),(Q.type!==N||Q.texture!==me)&&(le!==q&&(i.activeTexture(q),le=q),i.bindTexture(N,me||Me[N]),Q.type=N,Q.texture=me)}function O(){let N=de[le];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function We(N){nt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),nt.copy(N))}function Ee(N){Y.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function at(N,me){let q=c.get(me);q===void 0&&(q=new WeakMap,c.set(me,q));let Q=q.get(N);Q===void 0&&(Q=i.getUniformBlockIndex(me,N.name),q.set(N,Q))}function Ke(N,me){let Q=c.get(me).get(N);l.get(me)!==Q&&(i.uniformBlockBinding(me,Q,N.__bindingPointIndex),l.set(me,Q))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,de={},d={},f=new WeakMap,m=[],_=null,x=!1,y=null,g=null,b=null,w=null,v=null,D=null,R=null,I=new ze(0,0,0),U=0,E=!1,M=null,C=null,z=null,k=null,H=null,nt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Ae,bindFramebuffer:De,drawBuffers:Ne,useProgram:tt,setBlending:P,setMaterial:Re,setFlipSided:ne,setCullFace:xe,setLineWidth:he,setPolygonOffset:Be,setScissorTest:ve,activeTexture:A,bindTexture:S,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:Te,texImage3D:Ve,updateUBOMapping:at,uniformBlockBinding:Ke,texStorage2D:st,texStorage3D:oe,texSubImage2D:J,texSubImage3D:Ce,compressedTexSubImage2D:pe,compressedTexSubImage3D:we,scissor:We,viewport:Ee,reset:yt}}function Bu(i,e,t,n){let s=s_(n);switch(t){case sd:return i*e;case od:return i*e;case ad:return i*e*2;case ld:return i*e/s.components*s.byteLength;case zc:return i*e/s.components*s.byteLength;case cd:return i*e*2/s.components*s.byteLength;case kc:return i*e*2/s.components*s.byteLength;case rd:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case Hc:return i*e*4/s.components*s.byteLength;case go:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case bl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case vl:return Math.max(i,8)*Math.max(e,8)/2;case Ml:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vo:case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hd:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s_(i){switch(i){case ti:case td:return{byteLength:1,components:1};case ur:case nd:case jt:return{byteLength:2,components:1};case Bc:case Oc:return{byteLength:2,components:4};case Oi:case Fc:case Nn:return{byteLength:4,components:1};case id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function r_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,S){return m?new OffscreenCanvas(A,S):wo("canvas")}function x(A,S,O){let Z=1,j=ve(A);if((j.width>O||j.height>O)&&(Z=O/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(Z*j.width),Ce=Math.floor(Z*j.height);d===void 0&&(d=_(J,Ce));let pe=S?_(J,Ce):d;return pe.width=J,pe.height=Ce,pe.getContext("2d").drawImage(A,0,0,J,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+J+"x"+Ce+")."),pe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function y(A){return A.generateMipmaps}function g(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,S,O,Z,j=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=S;if(S===i.RED&&(O===i.FLOAT&&(J=i.R32F),O===i.HALF_FLOAT&&(J=i.R16F),O===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.R8UI),O===i.UNSIGNED_SHORT&&(J=i.R16UI),O===i.UNSIGNED_INT&&(J=i.R32UI),O===i.BYTE&&(J=i.R8I),O===i.SHORT&&(J=i.R16I),O===i.INT&&(J=i.R32I)),S===i.RG&&(O===i.FLOAT&&(J=i.RG32F),O===i.HALF_FLOAT&&(J=i.RG16F),O===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RG8UI),O===i.UNSIGNED_SHORT&&(J=i.RG16UI),O===i.UNSIGNED_INT&&(J=i.RG32UI),O===i.BYTE&&(J=i.RG8I),O===i.SHORT&&(J=i.RG16I),O===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGB8UI),O===i.UNSIGNED_SHORT&&(J=i.RGB16UI),O===i.UNSIGNED_INT&&(J=i.RGB32UI),O===i.BYTE&&(J=i.RGB8I),O===i.SHORT&&(J=i.RGB16I),O===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),O===i.UNSIGNED_INT&&(J=i.RGBA32UI),O===i.BYTE&&(J=i.RGBA8I),O===i.SHORT&&(J=i.RGBA16I),O===i.INT&&(J=i.RGBA32I)),S===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),S===i.RGBA){let Ce=j?Jo:ot.getTransfer(Z);O===i.FLOAT&&(J=i.RGBA32F),O===i.HALF_FLOAT&&(J=i.RGBA16F),O===i.UNSIGNED_BYTE&&(J=Ce===pt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(A,S){let O;return A?S===null||S===Oi||S===Ts?O=i.DEPTH24_STENCIL8:S===Nn?O=i.DEPTH32F_STENCIL8:S===ur&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oi||S===Ts?O=i.DEPTH_COMPONENT24:S===Nn?O=i.DEPTH_COMPONENT32F:S===ur&&(O=i.DEPTH_COMPONENT16),O}function D(A,S){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==un&&A.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){let S=A.target;S.removeEventListener("dispose",R),U(S),S.isVideoTexture&&h.delete(S)}function I(A){let S=A.target;S.removeEventListener("dispose",I),M(S)}function U(A){let S=n.get(A);if(S.__webglInit===void 0)return;let O=A.source,Z=f.get(O);if(Z){let j=Z[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&E(A),Object.keys(Z).length===0&&f.delete(O)}n.remove(A)}function E(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let O=A.source,Z=f.get(O);delete Z[S.__cacheKey],o.memory.textures--}function M(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let j=0;j<S.__webglFramebuffer[Z].length;j++)i.deleteFramebuffer(S.__webglFramebuffer[Z][j]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=A.textures;for(let Z=0,j=O.length;Z<j;Z++){let J=n.get(O[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(O[Z])}n.remove(A)}let C=0;function z(){C=0}function k(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function H(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function $(A,S){let O=n.get(A);if(A.isVideoTexture&&he(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,A,S);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function W(A,S){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Y(O,A,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function te(A,S){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Y(O,A,S);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function X(A,S){let O=n.get(A);if(A.version>0&&O.__version!==A.version){re(O,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}let le={[hr]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},de={[un]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},be={[Zf]:i.NEVER,[ep]:i.ALWAYS,[$f]:i.LESS,[dd]:i.LEQUAL,[Jf]:i.EQUAL,[jf]:i.GEQUAL,[Kf]:i.GREATER,[Qf]:i.NOTEQUAL};function He(A,S){if(S.type===Nn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Un||S.magFilter===Ta||S.magFilter===Gr||S.magFilter===Qn||S.minFilter===Un||S.minFilter===Ta||S.minFilter===Gr||S.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,le[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,le[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,le[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,de[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,de[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===un||S.minFilter!==Gr&&S.minFilter!==Qn||S.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function nt(A,S){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R));let Z=S.source,j=f.get(Z);j===void 0&&(j={},f.set(Z,j));let J=H(S);if(J!==A.__cacheKey){j[J]===void 0&&(j[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[J].usedTimes++;let Ce=j[A.__cacheKey];Ce!==void 0&&(j[A.__cacheKey].usedTimes--,Ce.usedTimes===0&&E(S)),A.__cacheKey=J,A.__webglTexture=j[J].texture}return O}function Y(A,S,O){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);let j=nt(A,S),J=S.source;t.bindTexture(Z,A.__webglTexture,i.TEXTURE0+O);let Ce=n.get(J);if(J.version!==Ce.__version||j===!0){t.activeTexture(i.TEXTURE0+O);let pe=ot.getPrimaries(ot.workingColorSpace),we=S.colorSpace===gi?null:ot.getPrimaries(S.colorSpace),st=S.colorSpace===gi||pe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let oe=x(S.image,!1,s.maxTextureSize);oe=Be(S,oe);let Te=r.convert(S.format,S.colorSpace),Ve=r.convert(S.type),We=w(S.internalFormat,Te,Ve,S.colorSpace,S.isVideoTexture);He(Z,S);let Ee,at=S.mipmaps,Ke=S.isVideoTexture!==!0,yt=Ce.__version===void 0||j===!0,N=J.dataReady,me=D(S,oe);if(S.isDepthTexture)We=v(S.format===Es,S.type),yt&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,We,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,We,oe.width,oe.height,0,Te,Ve,null));else if(S.isDataTexture)if(at.length>0){Ke&&yt&&t.texStorage2D(i.TEXTURE_2D,me,We,at[0].width,at[0].height);for(let q=0,Q=at.length;q<Q;q++)Ee=at[q],Ke?N&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ee.width,Ee.height,Te,Ve,Ee.data):t.texImage2D(i.TEXTURE_2D,q,We,Ee.width,Ee.height,0,Te,Ve,Ee.data);S.generateMipmaps=!1}else Ke?(yt&&t.texStorage2D(i.TEXTURE_2D,me,We,oe.width,oe.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,Te,Ve,oe.data)):t.texImage2D(i.TEXTURE_2D,0,We,oe.width,oe.height,0,Te,Ve,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ke&&yt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,We,at[0].width,at[0].height,oe.depth);for(let q=0,Q=at.length;q<Q;q++)if(Ee=at[q],S.format!==yn)if(Te!==null)if(Ke){if(N)if(S.layerUpdates.size>0){let _e=Bu(Ee.width,Ee.height,S.format,S.type);for(let ge of S.layerUpdates){let Ze=Ee.data.subarray(ge*_e/Ee.data.BYTES_PER_ELEMENT,(ge+1)*_e/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ge,Ee.width,Ee.height,1,Te,Ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ee.width,Ee.height,oe.depth,Te,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,We,Ee.width,Ee.height,oe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ee.width,Ee.height,oe.depth,Te,Ve,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,We,Ee.width,Ee.height,oe.depth,0,Te,Ve,Ee.data)}else{Ke&&yt&&t.texStorage2D(i.TEXTURE_2D,me,We,at[0].width,at[0].height);for(let q=0,Q=at.length;q<Q;q++)Ee=at[q],S.format!==yn?Te!==null?Ke?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ee.width,Ee.height,Te,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,q,We,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?N&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ee.width,Ee.height,Te,Ve,Ee.data):t.texImage2D(i.TEXTURE_2D,q,We,Ee.width,Ee.height,0,Te,Ve,Ee.data)}else if(S.isDataArrayTexture)if(Ke){if(yt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,We,oe.width,oe.height,oe.depth),N)if(S.layerUpdates.size>0){let q=Bu(oe.width,oe.height,S.format,S.type);for(let Q of S.layerUpdates){let _e=oe.data.subarray(Q*q/oe.data.BYTES_PER_ELEMENT,(Q+1)*q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,Te,Ve,_e)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Te,Ve,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,oe.width,oe.height,oe.depth,0,Te,Ve,oe.data);else if(S.isData3DTexture)Ke?(yt&&t.texStorage3D(i.TEXTURE_3D,me,We,oe.width,oe.height,oe.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Te,Ve,oe.data)):t.texImage3D(i.TEXTURE_3D,0,We,oe.width,oe.height,oe.depth,0,Te,Ve,oe.data);else if(S.isFramebufferTexture){if(yt)if(Ke)t.texStorage2D(i.TEXTURE_2D,me,We,oe.width,oe.height);else{let q=oe.width,Q=oe.height;for(let _e=0;_e<me;_e++)t.texImage2D(i.TEXTURE_2D,_e,We,q,Q,0,Te,Ve,null),q>>=1,Q>>=1}}else if(at.length>0){if(Ke&&yt){let q=ve(at[0]);t.texStorage2D(i.TEXTURE_2D,me,We,q.width,q.height)}for(let q=0,Q=at.length;q<Q;q++)Ee=at[q],Ke?N&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Te,Ve,Ee):t.texImage2D(i.TEXTURE_2D,q,We,Te,Ve,Ee);S.generateMipmaps=!1}else if(Ke){if(yt){let q=ve(oe);t.texStorage2D(i.TEXTURE_2D,me,We,q.width,q.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ve,oe)}else t.texImage2D(i.TEXTURE_2D,0,We,Te,Ve,oe);y(S)&&g(Z),Ce.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function re(A,S,O){if(S.image.length!==6)return;let Z=nt(A,S),j=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let J=n.get(j);if(j.version!==J.__version||Z===!0){t.activeTexture(i.TEXTURE0+O);let Ce=ot.getPrimaries(ot.workingColorSpace),pe=S.colorSpace===gi?null:ot.getPrimaries(S.colorSpace),we=S.colorSpace===gi||Ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let st=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let Q=0;Q<6;Q++)!st&&!oe?Te[Q]=x(S.image[Q],!0,s.maxCubemapSize):Te[Q]=oe?S.image[Q].image:S.image[Q],Te[Q]=Be(S,Te[Q]);let Ve=Te[0],We=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type),at=w(S.internalFormat,We,Ee,S.colorSpace),Ke=S.isVideoTexture!==!0,yt=J.__version===void 0||Z===!0,N=j.dataReady,me=D(S,Ve);He(i.TEXTURE_CUBE_MAP,S);let q;if(st){Ke&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,at,Ve.width,Ve.height);for(let Q=0;Q<6;Q++){q=Te[Q].mipmaps;for(let _e=0;_e<q.length;_e++){let ge=q[_e];S.format!==yn?We!==null?Ke?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,ge.width,ge.height,We,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,at,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,ge.width,ge.height,We,Ee,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,at,ge.width,ge.height,0,We,Ee,ge.data)}}}else{if(q=S.mipmaps,Ke&&yt){q.length>0&&me++;let Q=ve(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,at,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){Ke?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Te[Q].width,Te[Q].height,We,Ee,Te[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,at,Te[Q].width,Te[Q].height,0,We,Ee,Te[Q].data);for(let _e=0;_e<q.length;_e++){let Ze=q[_e].image[Q].image;Ke?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,Ze.width,Ze.height,We,Ee,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,at,Ze.width,Ze.height,0,We,Ee,Ze.data)}}else{Ke?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,We,Ee,Te[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,at,We,Ee,Te[Q]);for(let _e=0;_e<q.length;_e++){let ge=q[_e];Ke?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,We,Ee,ge.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,at,We,Ee,ge.image[Q])}}}y(S)&&g(i.TEXTURE_CUBE_MAP),J.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Me(A,S,O,Z,j,J){let Ce=r.convert(O.format,O.colorSpace),pe=r.convert(O.type),we=w(O.internalFormat,Ce,pe,O.colorSpace),st=n.get(S),oe=n.get(O);if(oe.__renderTarget=S,!st.__hasExternalTextures){let Te=Math.max(1,S.width>>J),Ve=Math.max(1,S.height>>J);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,J,we,Te,Ve,S.depth,0,Ce,pe,null):t.texImage2D(j,J,we,Te,Ve,0,Ce,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),xe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,j,oe.__webglTexture,0,ne(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,j,oe.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(A,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let Z=S.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,J=v(S.stencilBuffer,j),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=ne(S);xe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,J,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,A)}else{let Z=S.textures;for(let j=0;j<Z.length;j++){let J=Z[j],Ce=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),we=w(J.internalFormat,Ce,pe,J.colorSpace),st=ne(S);O&&xe(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,we,S.width,S.height):xe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,we,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,we,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let j=Z.__webglTexture,J=ne(S);if(S.depthTexture.format===_s)xe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===Es)xe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function De(A){let S=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=Z}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ae(S.__webglFramebuffer,A)}else if(O){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),ae(S.__webglDepthbuffer[Z],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ae(S.__webglDepthbuffer,A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(A,S,O){let Z=n.get(A);S!==void 0&&Me(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&De(A)}function tt(A){let S=A.texture,O=n.get(A),Z=n.get(S);A.addEventListener("dispose",I);let j=A.textures,J=A.isWebGLCubeRenderTarget===!0,Ce=j.length>1;if(Ce||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,o.memory.textures++),J){O.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[pe]=[];for(let we=0;we<S.mipmaps.length;we++)O.__webglFramebuffer[pe][we]=i.createFramebuffer()}else O.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)O.__webglFramebuffer[pe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let pe=0,we=j.length;pe<we;pe++){let st=n.get(j[pe]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&xe(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let pe=0;pe<j.length;pe++){let we=j[pe];O.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[pe]);let st=r.convert(we.format,we.colorSpace),oe=r.convert(we.type),Te=w(we.internalFormat,st,oe,we.colorSpace,A.isXRRenderTarget===!0),Ve=ne(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,O.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),He(i.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)Me(O.__webglFramebuffer[pe][we],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,we);else Me(O.__webglFramebuffer[pe],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);y(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let pe=0,we=j.length;pe<we;pe++){let st=j[pe],oe=n.get(st);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),He(i.TEXTURE_2D,st),Me(O.__webglFramebuffer,A,st,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),y(st)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Z.__webglTexture),He(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)Me(O.__webglFramebuffer[we],A,S,i.COLOR_ATTACHMENT0,pe,we);else Me(O.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,pe,0);y(S)&&g(pe),t.unbindTexture()}A.depthBuffer&&De(A)}function K(A){let S=A.textures;for(let O=0,Z=S.length;O<Z;O++){let j=S[O];if(y(j)){let J=b(A),Ce=n.get(j).__webglTexture;t.bindTexture(J,Ce),g(J),t.unbindTexture()}}}let ie=[],P=[];function Re(A){if(A.samples>0){if(xe(A)===!1){let S=A.textures,O=A.width,Z=A.height,j=i.COLOR_BUFFER_BIT,J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(A),pe=S.length>1;if(pe)for(let we=0;we<S.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<S.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let st=n.get(S[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,j,i.NEAREST),l===!0&&(ie.length=0,P.length=0,ie.push(i.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ie.push(J),P.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let we=0;we<S.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let st=n.get(S[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ne(A){return Math.min(s.maxSamples,A.samples)}function xe(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function he(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Be(A,S){let O=A.colorSpace,Z=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Fs&&O!==gi&&(ot.getTransfer(O)===pt?(Z!==yn||j!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=X,this.rebindTextures=Ne,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=xe}function o_(i,e){function t(n,s=gi){let r,o=ot.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return i.BYTE;if(n===nd)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===sd)return i.ALPHA;if(n===rd)return i.RGB;if(n===yn)return i.RGBA;if(n===od)return i.LUMINANCE;if(n===ad)return i.LUMINANCE_ALPHA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===ld)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===cd)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===go||n===yo||n===_o||n===xo)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===xl||n===vl||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===wl||n===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===wl)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Bl||n===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===zl||n===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vo)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===Hl||n===Vl||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sc=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},a_={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),g=this._getHandJoint(c,x);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new sn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,_=null,x=new rc,y=t.getContextAttributes(),g=null,b=null,w=[],v=[],D=new ee,R=null,I=new Ot;I.viewport=new ut;let U=new Ot;U.viewport=new ut;let E=[I,U],M=new sc,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let re=w[Y];return re===void 0&&(re=new or,w[Y]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Y){let re=w[Y];return re===void 0&&(re=new or,w[Y]=re),re.getGripSpace()},this.getHand=function(Y){let re=w[Y];return re===void 0&&(re=new or,w[Y]=re),re.getHandSpace()};function k(Y){let re=v.indexOf(Y.inputSource);if(re===-1)return;let Me=w[re];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||o),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<w.length;Y++){let re=v[Y];re!==null&&(v[Y]=null,w[Y].disconnect(re))}C=null,z=null,x.reset(),e.setRenderTarget(g),m=null,f=null,d=null,s=null,b=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ut(m.framebufferWidth,m.framebufferHeight,{format:yn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let re=null,Me=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?Es:_s,Me=y.stencil?Ts:Oi);let Ae={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Ut(f.textureWidth,f.textureHeight,{format:yn,type:ti,depthTexture:new Lo(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Y){for(let re=0;re<Y.removed.length;re++){let Me=Y.removed[re],ae=v.indexOf(Me);ae>=0&&(v[ae]=null,w[ae].disconnect(Me))}for(let re=0;re<Y.added.length;re++){let Me=Y.added[re],ae=v.indexOf(Me);if(ae===-1){for(let De=0;De<w.length;De++)if(De>=v.length){v.push(Me),ae=De;break}else if(v[De]===null){v[De]=Me,ae=De;break}if(ae===-1)break}let Ae=w[ae];Ae&&Ae.connect(Me)}}let W=new L,te=new L;function X(Y,re,Me){W.setFromMatrixPosition(re.matrixWorld),te.setFromMatrixPosition(Me.matrixWorld);let ae=W.distanceTo(te),Ae=re.projectionMatrix.elements,De=Me.projectionMatrix.elements,Ne=Ae[14]/(Ae[10]-1),tt=Ae[14]/(Ae[10]+1),K=(Ae[9]+1)/Ae[5],ie=(Ae[9]-1)/Ae[5],P=(Ae[8]-1)/Ae[0],Re=(De[8]+1)/De[0],ne=Ne*P,xe=Ne*Re,he=ae/(-P+Re),Be=he*-P;if(re.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Be),Y.translateZ(he),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let ve=Ne+he,A=tt+he,S=ne-Be,O=xe+(ae-Be),Z=K*tt/A*ve,j=ie*tt/A*ve;Y.projectionMatrix.makePerspective(S,O,Z,j,ve,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function le(Y,re){re===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(re.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let re=Y.near,Me=Y.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),M.near=U.near=I.near=re,M.far=U.far=I.far=Me,(C!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,z=M.far),I.layers.mask=Y.layers.mask|2,U.layers.mask=Y.layers.mask|4,M.layers.mask=I.layers.mask|U.layers.mask;let ae=Y.parent,Ae=M.cameras;le(M,ae);for(let De=0;De<Ae.length;De++)le(Ae[De],ae);Ae.length===2?X(M,I,U):M.projectionMatrix.copy(I.projectionMatrix),de(Y,M,ae)};function de(Y,re,Me){Me===null?Y.matrix.copy(re.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(re.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=As*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let be=null;function He(Y,re){if(h=re.getViewerPose(c||o),_=re,h!==null){let Me=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let ae=!1;Me.length!==M.cameras.length&&(M.cameras.length=0,ae=!0);for(let De=0;De<Me.length;De++){let Ne=Me[De],tt=null;if(m!==null)tt=m.getViewport(Ne);else{let ie=d.getViewSubImage(f,Ne);tt=ie.viewport,De===0&&(e.setRenderTargetTextures(b,ie.colorTexture,f.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(b))}let K=E[De];K===void 0&&(K=new Ot,K.layers.enable(De),K.viewport=new ut,E[De]=K),K.matrix.fromArray(Ne.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ne.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(tt.x,tt.y,tt.width,tt.height),De===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ae===!0&&M.cameras.push(K)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let De=d.getDepthInformation(Me[0]);De&&De.isValid&&De.texture&&x.init(e,De,s.renderState)}}for(let Me=0;Me<w.length;Me++){let ae=v[Me],Ae=w[Me];ae!==null&&Ae!==void 0&&Ae.update(ae,re,c||o)}be&&be(Y,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),_=null}let nt=new gd;nt.setAnimationLoop(He),this.setAnimationLoop=function(Y){be=Y},this.dispose=function(){}}},Li=new On,h_=new Ye;function u_(i,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,md(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function s(y,g,b,w,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(y,g):g.isMeshToonMaterial?(r(y,g),d(y,g)):g.isMeshPhongMaterial?(r(y,g),h(y,g)):g.isMeshStandardMaterial?(r(y,g),f(y,g),g.isMeshPhysicalMaterial&&m(y,g,v)):g.isMeshMatcapMaterial?(r(y,g),_(y,g)):g.isMeshDepthMaterial?r(y,g):g.isMeshDistanceMaterial?(r(y,g),x(y,g)):g.isMeshNormalMaterial?r(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&a(y,g)):g.isPointsMaterial?l(y,g,b,w):g.isSpriteMaterial?c(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===nn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===nn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let b=e.get(g),w=b.envMap,v=b.envMapRotation;w&&(y.envMap.value=w,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),y.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Li)),y.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function a(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function l(y,g,b,w){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*b,y.scale.value=w*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function h(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function d(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function f(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function m(y,g,b){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=b.texture,y.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function _(y,g){g.matcap&&(y.matcap.value=g.matcap)}function x(y,g){let b=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(b.matrixWorld),y.nearDistance.value=b.shadow.camera.near,y.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let v=w.program;n.uniformBlockBinding(b,v)}function c(b,w){let v=s[b.id];v===void 0&&(_(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",y));let D=w.program;n.updateUBOMapping(b,D);let R=e.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function h(b){let w=d();b.__bindingPointIndex=w;let v=i.createBuffer(),D=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let w=s[b.id],v=b.uniforms,D=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,I=v.length;R<I;R++){let U=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,M=U.length;E<M;E++){let C=U[E];if(m(C,R,E,D)===!0){let z=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],H=0;for(let $=0;$<k.length;$++){let W=k[$],te=x(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,z+H,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,H),H+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,w,v,D){let R=b.value,I=w+"_"+v;if(D[I]===void 0)return typeof R=="number"||typeof R=="boolean"?D[I]=R:D[I]=R.clone(),!0;{let U=D[I];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return D[I]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function _(b){let w=b.uniforms,v=0,D=16;for(let I=0,U=w.length;I<U;I++){let E=Array.isArray(w[I])?w[I]:[w[I]];for(let M=0,C=E.length;M<C;M++){let z=E[M],k=Array.isArray(z.value)?z.value:[z.value];for(let H=0,$=k.length;H<$;H++){let W=k[H],te=x(W),X=v%D,le=X%te.boundary,de=X+le;v+=le,de!==0&&D-de<te.storage&&(v+=D-de),z.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=te.storage}}}let R=v%D;return R>0&&(v+=D-R),b.__size=v,b.__cache={},this}function x(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function y(b){let w=b.target;w.removeEventListener("dispose",y);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Do=class{constructor(e={}){let{canvas:t=yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=new Uint32Array(4),x=new Int32Array(4),y=null,g=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Bn,this.toneMappingExposure=1;let v=this,D=!1,R=0,I=0,U=null,E=-1,M=null,C=new ut,z=new ut,k=null,H=new ze(0),$=0,W=t.width,te=t.height,X=1,le=null,de=null,be=new ut(0,0,W,te),He=new ut(0,0,W,te),nt=!1,Y=new dr,re=!1,Me=!1,ae=new Ye,Ae=new Ye,De=new L,Ne=new ut,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ie(){return U===null?X:1}let P=n;function Re(T,F){return t.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){let F="webgl2";if(P=Re(F,T),P===null)throw Re(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ne,xe,he,Be,ve,A,S,O,Z,j,J,Ce,pe,we,st,oe,Te,Ve,We,Ee,at,Ke,yt,N;function me(){ne=new Rg(P),ne.init(),Ke=new o_(P,ne),xe=new Mg(P,ne,e,Ke),he=new i_(P,ne),xe.reverseDepthBuffer&&f&&he.buffers.depth.setReversed(!0),Be=new Ig(P),ve=new Wy,A=new r_(P,ne,he,ve,xe,Ke,Be),S=new Sg(v),O=new Ag(v),Z=new Op(P),yt=new vg(P,Z),j=new Cg(P,Z,Be,yt),J=new Dg(P,j,Z,Be),We=new Lg(P,xe,A),oe=new wg(ve),Ce=new Gy(v,S,O,ne,xe,yt,oe),pe=new u_(v,ve),we=new qy,st=new Qy(ne),Ve=new xg(v,S,O,he,J,m,l),Te=new t_(v,J,xe),N=new d_(P,Be,xe,he),Ee=new bg(P,ne,Be),at=new Pg(P,ne,Be),Be.programs=Ce.programs,v.capabilities=xe,v.extensions=ne,v.properties=ve,v.renderLists=we,v.shadowMap=Te,v.state=he,v.info=Be}me();let q=new oc(v,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(W,te,!1))},this.getSize=function(T){return T.set(W,te)},this.setSize=function(T,F,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,te=F,t.width=Math.floor(T*X),t.height=Math.floor(F*X),V===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(W*X,te*X).floor()},this.setDrawingBufferSize=function(T,F,V){W=T,te=F,X=V,t.width=Math.floor(T*V),t.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(be)},this.setViewport=function(T,F,V,G){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,F,V,G),he.viewport(C.copy(be).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(He)},this.setScissor=function(T,F,V,G){T.isVector4?He.set(T.x,T.y,T.z,T.w):He.set(T,F,V,G),he.scissor(z.copy(He).multiplyScalar(X).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(T){he.setScissorTest(nt=T)},this.setOpaqueSort=function(T){le=T},this.setTransparentSort=function(T){de=T},this.getClearColor=function(T){return T.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(T=!0,F=!0,V=!0){let G=0;if(T){let B=!1;if(U!==null){let ce=U.texture.format;B=ce===Hc||ce===kc||ce===zc}if(B){let ce=U.texture.type,ye=ce===ti||ce===Oi||ce===ur||ce===Ts||ce===Bc||ce===Oc,Pe=Ve.getClearColor(),Ie=Ve.getClearAlpha(),qe=Pe.r,$e=Pe.g,Le=Pe.b;ye?(_[0]=qe,_[1]=$e,_[2]=Le,_[3]=Ie,P.clearBufferuiv(P.COLOR,0,_)):(x[0]=qe,x[1]=$e,x[2]=Le,x[3]=Ie,P.clearBufferiv(P.COLOR,0,x))}else G|=P.COLOR_BUFFER_BIT}F&&(G|=P.DEPTH_BUFFER_BIT),V&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),we.dispose(),st.dispose(),ve.dispose(),S.dispose(),O.dispose(),J.dispose(),yt.dispose(),N.dispose(),Ce.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ch),q.removeEventListener("sessionend",Ph),Ei.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let T=Be.autoReset,F=Te.enabled,V=Te.autoUpdate,G=Te.needsUpdate,B=Te.type;me(),Be.autoReset=T,Te.enabled=F,Te.autoUpdate=V,Te.needsUpdate=G,Te.type=B}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ze(T){let F=T.target;F.removeEventListener("dispose",Ze),Ct(F)}function Ct(T){Yt(T),ve.remove(T)}function Yt(T){let F=ve.get(T).programs;F!==void 0&&(F.forEach(function(V){Ce.releaseProgram(V)}),T.isShaderMaterial&&Ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,G,B,ce){F===null&&(F=tt);let ye=B.isMesh&&B.matrixWorld.determinant()<0,Pe=yf(T,F,V,G,B);he.setMaterial(G,ye);let Ie=V.index,qe=1;if(G.wireframe===!0){if(Ie=j.getWireframeAttribute(V),Ie===void 0)return;qe=2}let $e=V.drawRange,Le=V.attributes.position,ht=$e.start*qe,_t=($e.start+$e.count)*qe;ce!==null&&(ht=Math.max(ht,ce.start*qe),_t=Math.min(_t,(ce.start+ce.count)*qe)),Ie!==null?(ht=Math.max(ht,0),_t=Math.min(_t,Ie.count)):Le!=null&&(ht=Math.max(ht,0),_t=Math.min(_t,Le.count));let bt=_t-ht;if(bt<0||bt===1/0)return;yt.setup(B,G,Pe,V,Ie);let en,dt=Ee;if(Ie!==null&&(en=Z.get(Ie),dt=at,dt.setIndex(en)),B.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*ie()),dt.setMode(P.LINES)):dt.setMode(P.TRIANGLES);else if(B.isLine){let Ue=G.linewidth;Ue===void 0&&(Ue=1),he.setLineWidth(Ue*ie()),B.isLineSegments?dt.setMode(P.LINES):B.isLineLoop?dt.setMode(P.LINE_LOOP):dt.setMode(P.LINE_STRIP)}else B.isPoints?dt.setMode(P.POINTS):B.isSprite&&dt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)dt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))dt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ue=B._multiDrawStarts,Xn=B._multiDrawCounts,ft=B._multiDrawCount,Mn=Ie?Z.get(Ie).bytesPerElement:1,ji=ve.get(G).currentProgram.getUniforms();for(let ln=0;ln<ft;ln++)ji.setValue(P,"_gl_DrawID",ln),dt.render(Ue[ln]/Mn,Xn[ln])}else if(B.isInstancedMesh)dt.renderInstances(ht,bt,B.count);else if(V.isInstancedBufferGeometry){let Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Xn=Math.min(V.instanceCount,Ue);dt.renderInstances(ht,bt,Xn)}else dt.render(ht,bt)};function mt(T,F,V){T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,Vr(T,F,V),T.side=yi,T.needsUpdate=!0,Vr(T,F,V),T.side=An):Vr(T,F,V)}this.compile=function(T,F,V=null){V===null&&(V=T),g=st.get(V),g.init(F),w.push(g),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),T!==V&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),g.setupLights();let G=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ce=B.material;if(ce)if(Array.isArray(ce))for(let ye=0;ye<ce.length;ye++){let Pe=ce[ye];mt(Pe,V,B),G.add(Pe)}else mt(ce,V,B),G.add(ce)}),w.pop(),g=null,G},this.compileAsync=function(T,F,V=null){let G=this.compile(T,F,V);return new Promise(B=>{function ce(){if(G.forEach(function(ye){ve.get(ye).currentProgram.isReady()&&G.delete(ye)}),G.size===0){B(T);return}setTimeout(ce,10)}ne.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let bn=null;function Wn(T){bn&&bn(T)}function Ch(){Ei.stop()}function Ph(){Ei.start()}let Ei=new gd;Ei.setAnimationLoop(Wn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(T){bn=T,q.setAnimationLoop(T),T===null?Ei.stop():Ei.start()},q.addEventListener("sessionstart",Ch),q.addEventListener("sessionend",Ph),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,F,U),g=st.get(T,w.length),g.init(F),w.push(g),Ae.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(Ae),Me=this.localClippingEnabled,re=oe.init(this.clippingPlanes,Me),y=we.get(T,b.length),y.init(),b.push(y),q.enabled===!0&&q.isPresenting===!0){let ce=v.xr.getDepthSensingMesh();ce!==null&&Sa(ce,F,-1/0,v.sortObjects)}Sa(T,F,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(le,de),K=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,K&&Ve.addToRenderList(y,T),this.info.render.frame++,re===!0&&oe.beginShadows();let V=g.state.shadowsArray;Te.render(V,T,F),re===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=y.opaque,B=y.transmissive;if(g.setupLights(),F.isArrayCamera){let ce=F.cameras;if(B.length>0)for(let ye=0,Pe=ce.length;ye<Pe;ye++){let Ie=ce[ye];Lh(G,B,T,Ie)}K&&Ve.render(T);for(let ye=0,Pe=ce.length;ye<Pe;ye++){let Ie=ce[ye];Ih(y,T,Ie,Ie.viewport)}}else B.length>0&&Lh(G,B,T,F),K&&Ve.render(T),Ih(y,T,F);U!==null&&(A.updateMultisampleRenderTarget(U),A.updateRenderTargetMipmap(U)),T.isScene===!0&&T.onAfterRender(v,T,F),yt.resetDefaultState(),E=-1,M=null,w.pop(),w.length>0?(g=w[w.length-1],re===!0&&oe.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,b.pop(),b.length>0?y=b[b.length-1]:y=null};function Sa(T,F,V,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){G&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ae);let ye=J.update(T),Pe=T.material;Pe.visible&&y.push(T,ye,Pe,V,Ne.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let ye=J.update(T),Pe=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ne.copy(ye.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(Ae)),Array.isArray(Pe)){let Ie=ye.groups;for(let qe=0,$e=Ie.length;qe<$e;qe++){let Le=Ie[qe],ht=Pe[Le.materialIndex];ht&&ht.visible&&y.push(T,ye,ht,V,Ne.z,Le)}}else Pe.visible&&y.push(T,ye,Pe,V,Ne.z,null)}}let ce=T.children;for(let ye=0,Pe=ce.length;ye<Pe;ye++)Sa(ce[ye],F,V,G)}function Ih(T,F,V,G){let B=T.opaque,ce=T.transmissive,ye=T.transparent;g.setupLightsView(V),re===!0&&oe.setGlobalState(v.clippingPlanes,V),G&&he.viewport(C.copy(G)),B.length>0&&Hr(B,F,V),ce.length>0&&Hr(ce,F,V),ye.length>0&&Hr(ye,F,V),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Lh(T,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[G.id]===void 0&&(g.state.transmissionRenderTarget[G.id]=new Ut(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?jt:ti,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ce=g.state.transmissionRenderTarget[G.id],ye=G.viewport||C;ce.setSize(ye.z,ye.w);let Pe=v.getRenderTarget();v.setRenderTarget(ce),v.getClearColor(H),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),K&&Ve.render(V);let Ie=v.toneMapping;v.toneMapping=Bn;let qe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),g.setupLightsView(G),re===!0&&oe.setGlobalState(v.clippingPlanes,G),Hr(T,V,G),A.updateMultisampleRenderTarget(ce),A.updateRenderTargetMipmap(ce),ne.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Le=0,ht=F.length;Le<ht;Le++){let _t=F[Le],bt=_t.object,en=_t.geometry,dt=_t.material,Ue=_t.group;if(dt.side===An&&bt.layers.test(G.layers)){let Xn=dt.side;dt.side=nn,dt.needsUpdate=!0,Dh(bt,V,G,en,dt,Ue),dt.side=Xn,dt.needsUpdate=!0,$e=!0}}$e===!0&&(A.updateMultisampleRenderTarget(ce),A.updateRenderTargetMipmap(ce))}v.setRenderTarget(Pe),v.setClearColor(H,$),qe!==void 0&&(G.viewport=qe),v.toneMapping=Ie}function Hr(T,F,V){let G=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ce=T.length;B<ce;B++){let ye=T[B],Pe=ye.object,Ie=ye.geometry,qe=G===null?ye.material:G,$e=ye.group;Pe.layers.test(V.layers)&&Dh(Pe,F,V,Ie,qe,$e)}}function Dh(T,F,V,G,B,ce){T.onBeforeRender(v,F,V,G,B,ce),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(v,F,V,G,T,ce),B.transparent===!0&&B.side===An&&B.forceSinglePass===!1?(B.side=nn,B.needsUpdate=!0,v.renderBufferDirect(V,F,G,B,T,ce),B.side=yi,B.needsUpdate=!0,v.renderBufferDirect(V,F,G,B,T,ce),B.side=An):v.renderBufferDirect(V,F,G,B,T,ce),T.onAfterRender(v,F,V,G,B,ce)}function Vr(T,F,V){F.isScene!==!0&&(F=tt);let G=ve.get(T),B=g.state.lights,ce=g.state.shadowsArray,ye=B.state.version,Pe=Ce.getParameters(T,B.state,ce,F,V),Ie=Ce.getProgramCacheKey(Pe),qe=G.programs;G.environment=T.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(T.isMeshStandardMaterial?O:S).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,qe===void 0&&(T.addEventListener("dispose",Ze),qe=new Map,G.programs=qe);let $e=qe.get(Ie);if($e!==void 0){if(G.currentProgram===$e&&G.lightsStateVersion===ye)return Nh(T,Pe),$e}else Pe.uniforms=Ce.getUniforms(T),T.onBeforeCompile(Pe,v),$e=Ce.acquireProgram(Pe,Ie),qe.set(Ie,$e),G.uniforms=Pe.uniforms;let Le=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=oe.uniform),Nh(T,Pe),G.needsLights=xf(T),G.lightsStateVersion=ye,G.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.lightProbe.value=B.state.probe,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.directionalShadowMap.value=B.state.directionalShadowMap,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotShadowMap.value=B.state.spotShadowMap,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMap.value=B.state.pointShadowMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=$e,G.uniformsList=null,$e}function Uh(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=vs.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Nh(T,F){let V=ve.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function yf(T,F,V,G,B){F.isScene!==!0&&(F=tt),A.resetTextureUnits();let ce=F.fog,ye=G.isMeshStandardMaterial?F.environment:null,Pe=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Fs,Ie=(G.isMeshStandardMaterial?O:S).get(G.envMap||ye),qe=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,$e=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!V.morphAttributes.position,ht=!!V.morphAttributes.normal,_t=!!V.morphAttributes.color,bt=Bn;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(bt=v.toneMapping);let en=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,dt=en!==void 0?en.length:0,Ue=ve.get(G),Xn=g.state.lights;if(re===!0&&(Me===!0||T!==M)){let mn=T===M&&G.id===E;oe.setState(G,T,mn)}let ft=!1;G.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Xn.state.version||Ue.outputColorSpace!==Pe||B.isBatchedMesh&&Ue.batching===!1||!B.isBatchedMesh&&Ue.batching===!0||B.isBatchedMesh&&Ue.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ue.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ue.instancing===!1||!B.isInstancedMesh&&Ue.instancing===!0||B.isSkinnedMesh&&Ue.skinning===!1||!B.isSkinnedMesh&&Ue.skinning===!0||B.isInstancedMesh&&Ue.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ue.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ue.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ue.instancingMorph===!1&&B.morphTexture!==null||Ue.envMap!==Ie||G.fog===!0&&Ue.fog!==ce||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==oe.numPlanes||Ue.numIntersection!==oe.numIntersection)||Ue.vertexAlphas!==qe||Ue.vertexTangents!==$e||Ue.morphTargets!==Le||Ue.morphNormals!==ht||Ue.morphColors!==_t||Ue.toneMapping!==bt||Ue.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,Ue.__version=G.version);let Mn=Ue.currentProgram;ft===!0&&(Mn=Vr(G,F,B));let ji=!1,ln=!1,$s=!1,Mt=Mn.getUniforms(),Ln=Ue.uniforms;if(he.useProgram(Mn.program)&&(ji=!0,ln=!0,$s=!0),G.id!==E&&(E=G.id,ln=!0),ji||M!==T){he.buffers.depth.getReversed()?(ae.copy(T.projectionMatrix),xp(ae),vp(ae),Mt.setValue(P,"projectionMatrix",ae)):Mt.setValue(P,"projectionMatrix",T.projectionMatrix),Mt.setValue(P,"viewMatrix",T.matrixWorldInverse);let li=Mt.map.cameraPosition;li!==void 0&&li.setValue(P,De.setFromMatrixPosition(T.matrixWorld)),xe.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,ln=!0,$s=!0)}if(B.isSkinnedMesh){Mt.setOptional(P,B,"bindMatrix"),Mt.setOptional(P,B,"bindMatrixInverse");let mn=B.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Mt.setValue(P,"boneTexture",mn.boneTexture,A))}B.isBatchedMesh&&(Mt.setOptional(P,B,"batchingTexture"),Mt.setValue(P,"batchingTexture",B._matricesTexture,A),Mt.setOptional(P,B,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",B._indirectTexture,A),Mt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",B._colorsTexture,A));let Js=V.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0)&&We.update(B,V,Mn),(ln||Ue.receiveShadow!==B.receiveShadow)&&(Ue.receiveShadow=B.receiveShadow,Mt.setValue(P,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ln.envMap.value=Ie,Ln.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),ln&&(Mt.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&_f(Ln,$s),ce&&G.fog===!0&&pe.refreshFogUniforms(Ln,ce),pe.refreshMaterialUniforms(Ln,G,X,te,g.state.transmissionRenderTarget[T.id]),vs.upload(P,Uh(Ue),Ln,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(vs.upload(P,Uh(Ue),Ln,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Mt.setValue(P,"center",B.center),Mt.setValue(P,"modelViewMatrix",B.modelViewMatrix),Mt.setValue(P,"normalMatrix",B.normalMatrix),Mt.setValue(P,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let mn=G.uniformsGroups;for(let li=0,ci=mn.length;li<ci;li++){let Fh=mn[li];N.update(Fh,Mn),N.bind(Fh,Mn)}}return Mn}function _f(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function xf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,F,V){ve.get(T.texture).__webglTexture=F,ve.get(T.depthTexture).__webglTexture=V;let G=ve.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let V=ve.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,V=0){U=T,R=F,I=V;let G=!0,B=null,ce=!1,ye=!1;if(T){let Ie=ve.get(T);if(Ie.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(Ie.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Ie.__hasExternalTextures)A.rebindTextures(T,ve.get(T.texture).__webglTexture,ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(Ie.__boundDepthTexture!==Le){if(Le!==null&&ve.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let qe=T.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ye=!0);let $e=ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[F])?B=$e[F][V]:B=$e[F],ce=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?B=ve.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?B=$e[V]:B=$e,C.copy(T.viewport),z.copy(T.scissor),k=T.scissorTest}else C.copy(be).multiplyScalar(X).floor(),z.copy(He).multiplyScalar(X).floor(),k=nt;if(he.bindFramebuffer(P.FRAMEBUFFER,B)&&G&&he.drawBuffers(T,B),he.viewport(C),he.scissor(z),he.setScissorTest(k),ce){let Ie=ve.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ie.__webglTexture,V)}else if(ye){let Ie=ve.get(T.texture),qe=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,V||0,qe)}E=-1},this.readRenderTargetPixels=function(T,F,V,G,B,ce,ye){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(Pe=Pe[ye]),Pe){he.bindFramebuffer(P.FRAMEBUFFER,Pe);try{let Ie=T.texture,qe=Ie.format,$e=Ie.type;if(!xe.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&V>=0&&V<=T.height-B&&P.readPixels(F,V,G,B,Ke.convert(qe),Ke.convert($e),ce)}finally{let Ie=U!==null?ve.get(U).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,F,V,G,B,ce,ye){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(Pe=Pe[ye]),Pe){let Ie=T.texture,qe=Ie.format,$e=Ie.type;if(!xe.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-G&&V>=0&&V<=T.height-B){he.bindFramebuffer(P.FRAMEBUFFER,Pe);let Le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Le),P.bufferData(P.PIXEL_PACK_BUFFER,ce.byteLength,P.STREAM_READ),P.readPixels(F,V,G,B,Ke.convert(qe),Ke.convert($e),0);let ht=U!==null?ve.get(U).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,ht);let _t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _p(P,_t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ce),P.deleteBuffer(Le),P.deleteSync(_t),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,V=0){T.isTexture!==!0&&(nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-V),B=Math.floor(T.image.width*G),ce=Math.floor(T.image.height*G),ye=F!==null?F.x:0,Pe=F!==null?F.y:0;A.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,ye,Pe,B,ce),he.unbindTexture()},this.copyTextureToTexture=function(T,F,V=null,G=null,B=0){T.isTexture!==!0&&(nr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],F=arguments[2],B=arguments[3]||0,V=null);let ce,ye,Pe,Ie,qe,$e,Le,ht,_t,bt=T.isCompressedTexture?T.mipmaps[B]:T.image;V!==null?(ce=V.max.x-V.min.x,ye=V.max.y-V.min.y,Pe=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,qe=V.min.y,$e=V.isBox3?V.min.z:0):(ce=bt.width,ye=bt.height,Pe=bt.depth||1,Ie=0,qe=0,$e=0),G!==null?(Le=G.x,ht=G.y,_t=G.z):(Le=0,ht=0,_t=0);let en=Ke.convert(F.format),dt=Ke.convert(F.type),Ue;F.isData3DTexture?(A.setTexture3D(F,0),Ue=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Ue=P.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Ue=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let Xn=P.getParameter(P.UNPACK_ROW_LENGTH),ft=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Mn=P.getParameter(P.UNPACK_SKIP_PIXELS),ji=P.getParameter(P.UNPACK_SKIP_ROWS),ln=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,bt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ie),P.pixelStorei(P.UNPACK_SKIP_ROWS,qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$e);let $s=T.isDataArrayTexture||T.isData3DTexture,Mt=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Ln=ve.get(T),Js=ve.get(F),mn=ve.get(Ln.__renderTarget),li=ve.get(Js.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,mn.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ci=0;ci<Pe;ci++)$s&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ve.get(T).__webglTexture,B,$e+ci),T.isDepthTexture?(Mt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ve.get(F).__webglTexture,B,_t+ci),P.blitFramebuffer(Ie,qe,ce,ye,Le,ht,ce,ye,P.DEPTH_BUFFER_BIT,P.NEAREST)):Mt?P.copyTexSubImage3D(Ue,B,Le,ht,_t+ci,Ie,qe,ce,ye):P.copyTexSubImage2D(Ue,B,Le,ht,_t+ci,Ie,qe,ce,ye);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Mt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ue,B,Le,ht,_t,ce,ye,Pe,en,dt,bt.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Ue,B,Le,ht,_t,ce,ye,Pe,en,bt.data):P.texSubImage3D(Ue,B,Le,ht,_t,ce,ye,Pe,en,dt,bt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,B,Le,ht,ce,ye,en,dt,bt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,B,Le,ht,bt.width,bt.height,en,bt.data):P.texSubImage2D(P.TEXTURE_2D,B,Le,ht,ce,ye,en,dt,bt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Xn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Mn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ji),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ln),B===0&&F.generateMipmaps&&P.generateMipmap(Ue),he.unbindTexture()},this.copyTextureToTexture3D=function(T,F,V=null,G=null,B=0){return T.isTexture!==!0&&(nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,T=arguments[2],F=arguments[3],B=arguments[4]||0),nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,V,G,B)},this.initRenderTarget=function(T){ve.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){R=0,I=0,U=null,he.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Uo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ou=new L,zu=new ut,ku=new ut,f_=new L,Hu=new Ye,ho=new L,ja=new zi,Vu=new Ye,el=new Eo,fr=class extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kh,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingBox.expandByPoint(ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingSphere.expandByPoint(ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(s),e.ray.intersectsSphere(ja)!==!1&&(Vu.copy(s).invert(),el.copy(e.ray).applyMatrix4(Vu),!(this.boundingBox!==null&&el.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,el)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;zu.fromBufferAttribute(s.attributes.skinIndex,e),ku.fromBufferAttribute(s.attributes.skinWeight,e),Ou.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ku.getComponent(r);if(o!==0){let a=zu.getComponent(r);Hu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(f_.copy(Ou).applyMatrix4(Hu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ds=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ac=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=un,h=un,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gu=new Ye,p_=new Ye,pr=class i{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:p_;Gu.multiplyMatrices(a,t[r]),Gu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ac(t,e,e,yn,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ds),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}};var No=class extends sn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ee:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,s=[],r=[],o=[],a=new L,l=new Ye;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Bt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Bt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lc=class extends mr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var uo=new L,tl=new Wc,nl=new Wc,il=new Wc,cc=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(uo.subVectors(s[0],s[1]).add(s[0]),c=uo);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),_<1e-4&&(_=x),y<1e-4&&(y=x),tl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,_,x,y),nl.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,_,x,y),il.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,_,x,y)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),nl.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),il.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(tl.calc(l),nl.calc(l),il.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function m_(i,e){let t=1-i;return t*t*e}function g_(i,e){return 2*(1-i)*i*e}function y_(i,e){return i*i*e}function ar(i,e,t,n){return m_(i,e)+g_(i,t)+y_(i,n)}function __(i,e){let t=1-i;return t*t*t*e}function x_(i,e){let t=1-i;return 3*t*t*i*e}function v_(i,e){return 3*(1-i)*i*i*e}function b_(i,e){return i*i*i*e}function lr(i,e,t,n,s){return __(i,e)+x_(i,t)+v_(i,n)+b_(i,s)}var Fo=class extends _n{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(e,s.x,r.x,o.x,a.x),lr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hc=class extends _n{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(e,s.x,r.x,o.x,a.x),lr(e,s.y,r.y,o.y,a.y),lr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends _n{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends _n{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends _n{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends _n{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y),ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Wu(a,l.x,c.x,h.x,d.x),Wu(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:cc,CubicBezierCurve:Fo,CubicBezierCurve3:hc,EllipseCurve:mr,LineCurve:Bo,LineCurve3:uc,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:dc,SplineCurve:zo}),pc=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fc[s.type]().fromJSON(s))}return this}},gr=class extends pc{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oo(this.currentPoint.clone(),new ee(e,t),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Fo(this.currentPoint.clone(),new ee(e,t),new ee(n,s),new ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new mr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vi=class i extends Pt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new L,f=new ee,m=new L,_=new L,x=new L,y=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:y=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,m.x=g*1,m.y=-y,m.z=g*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:y=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,m.x=g*1,m.y=-y,m.z=g*0,_.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(_)}for(let b=0;b<=t;b++){let w=n+b*h*s,v=Math.sin(w),D=Math.cos(w);for(let R=0;R<=e.length-1;R++){d.x=e[R].x*v,d.y=e[R].y,d.z=e[R].x*D,o.push(d.x,d.y,d.z),f.x=b/t,f.y=R/(e.length-1),a.push(f.x,f.y);let I=l[3*R+0]*v,U=l[3*R+1],E=l[3*R+0]*D;c.push(I,U,E)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let v=w+b*e.length,D=v,R=v+e.length,I=v+e.length+1,U=v+1;r.push(D,R,U),r.push(I,U,R)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Tt=class i extends Vi{constructor(e=1,t=1,n=4,s=8){let r=new gr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ko=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let m=n+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Oe=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],_=0,x=[],y=n/2,g=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(m,2));function b(){let v=new L,D=new L,R=0,I=(t-e)/n;for(let U=0;U<=r;U++){let E=[],M=U/r,C=M*(t-e)+e;for(let z=0;z<=s;z++){let k=z/s,H=k*l+a,$=Math.sin(H),W=Math.cos(H);D.x=C*$,D.y=-M*n+y,D.z=C*W,d.push(D.x,D.y,D.z),v.set($,I,W).normalize(),f.push(v.x,v.y,v.z),m.push(k,1-M),E.push(_++)}x.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let M=x[E][U],C=x[E+1][U],z=x[E+1][U+1],k=x[E][U+1];(e>0||E!==0)&&(h.push(M,C,k),R+=3),(t>0||E!==r-1)&&(h.push(C,z,k),R+=3)}c.addGroup(g,R,0),g+=R}function w(v){let D=_,R=new ee,I=new L,U=0,E=v===!0?e:t,M=v===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,y*M,0),f.push(0,M,0),m.push(.5,.5),_++;let C=_;for(let z=0;z<=s;z++){let H=z/s*l+a,$=Math.cos(H),W=Math.sin(H);I.x=E*W,I.y=y*M,I.z=E*$,d.push(I.x,I.y,I.z),f.push(0,M,0),R.x=$*.5+.5,R.y=W*.5*M+.5,m.push(R.x,R.y),_++}for(let z=0;z<s;z++){let k=D+z,H=C+z;v===!0?h.push(H,H+1,k):h.push(H+1,H,k),U+=3}c.addGroup(g,U,v===!0?1:2),g+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yr=class extends gr{constructor(e){super(e),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new gr().fromJSON(s))}return this}},M_={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,f,m;if(n&&(r=A_(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let _=t;_<s;_+=t)d=i[_],f=i[_+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return _r(r,o,t,a,l,m,0),o}};function bd(i,e,t,n,s){let r,o;if(s===O_(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Xu(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Xu(r,i[r],i[r+1],o);return o&&Qo(o,o.next)&&(vr(o),o=o.next),o}function Gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qo(t,t.next)||At(t.prev,t,t.next)===0)){if(vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _r(i,e,t,n,s,r,o){if(!i)return;!o&&r&&L_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?S_(i,n,s,r):w_(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),vr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=T_(Gi(i),e,t),_r(i,e,t,n,s,r,2)):o===2&&E_(i,e,t,n,s,r):_r(Gi(i),e,t,n,s,r,1);break}}}function w_(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=d&&_.y<=m&&gs(s,a,r,l,o,c,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function S_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(At(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,_=h<d?h<f?h:f:d<f?d:f,x=a>l?a>c?a:c:l>c?l:c,y=h>d?h>f?h:f:d>f?d:f,g=mc(m,_,e,t,n),b=mc(x,y,e,t,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=g&&v&&v.z<=b;){if(w.x>=m&&w.x<=x&&w.y>=_&&w.y<=y&&w!==s&&w!==o&&gs(a,h,l,d,c,f,w.x,w.y)&&At(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=m&&v.x<=x&&v.y>=_&&v.y<=y&&v!==s&&v!==o&&gs(a,h,l,d,c,f,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=g;){if(w.x>=m&&w.x<=x&&w.y>=_&&w.y<=y&&w!==s&&w!==o&&gs(a,h,l,d,c,f,w.x,w.y)&&At(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=b;){if(v.x>=m&&v.x<=x&&v.y>=_&&v.y<=y&&v!==s&&v!==o&&gs(a,h,l,d,c,f,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function T_(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Qo(s,r)&&Md(s,n,n.next,r)&&xr(s,r)&&xr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),vr(n),vr(n.next),n=i=r),n=n.next}while(n!==i);return Gi(n)}function E_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N_(o,a)){let l=wd(o,a);o=Gi(o,o.next),l=Gi(l,l.next),_r(o,e,t,n,s,r,0),_r(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function A_(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=bd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(U_(c));for(s.sort(R_),r=0;r<s.length;r++)t=C_(s[r],t);return t}function R_(i,e){return i.x-e.x}function C_(i,e){let t=P_(i,e);if(!t)return e;let n=wd(t,i);return Gi(n,n.next),Gi(t,t.next)}function P_(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&gs(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),xr(t,i)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&I_(s,t)))&&(s=t,h=d)),t=t.next;while(t!==a);return s}function I_(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function L_(i,e,t,n){let s=i;do s.z===0&&(s.z=mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,D_(s)}function D_(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function U_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function N_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!F_(i,e)&&(xr(i,e)&&xr(e,i)&&B_(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Qo(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qo(i,e){return i.x===e.x&&i.y===e.y}function Md(i,e,t,n){let s=po(At(i,e,t)),r=po(At(i,e,n)),o=po(At(t,n,i)),a=po(At(t,n,e));return!!(s!==r&&o!==a||s===0&&fo(i,t,e)||r===0&&fo(i,n,e)||o===0&&fo(t,i,n)||a===0&&fo(t,e,n))}function fo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function po(i){return i>0?1:i<0?-1:0}function F_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Md(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xr(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function B_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wd(i,e){let t=new gc(i.i,i.x,i.y),n=new gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xu(i,e,t,n){let s=new gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function O_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qu(e),Yu(n,e);let o=e.length;t.forEach(qu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Yu(n,t[l]);let a=M_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ho=class i extends Pt{constructor(e=new yr([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:z_,w,v=!1,D,R,I,U;g&&(w=g.getSpacedPoints(h),v=!0,f=!1,D=g.computeFrenetFrames(h,!1),R=new L,I=new L,U=new L),f||(y=0,m=0,_=0,x=0);let E=a.extractPoints(c),M=E.shape,C=E.holes;if(!cr.isClockWise(M)){M=M.reverse();for(let K=0,ie=C.length;K<ie;K++){let P=C[K];cr.isClockWise(P)&&(C[K]=P.reverse())}}let k=cr.triangulateShape(M,C),H=M;for(let K=0,ie=C.length;K<ie;K++){let P=C[K];M=M.concat(P)}function $(K,ie,P){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ie,P)}let W=M.length,te=k.length;function X(K,ie,P){let Re,ne,xe,he=K.x-ie.x,Be=K.y-ie.y,ve=P.x-K.x,A=P.y-K.y,S=he*he+Be*Be,O=he*A-Be*ve;if(Math.abs(O)>Number.EPSILON){let Z=Math.sqrt(S),j=Math.sqrt(ve*ve+A*A),J=ie.x-Be/Z,Ce=ie.y+he/Z,pe=P.x-A/j,we=P.y+ve/j,st=((pe-J)*A-(we-Ce)*ve)/(he*A-Be*ve);Re=J+he*st-K.x,ne=Ce+Be*st-K.y;let oe=Re*Re+ne*ne;if(oe<=2)return new ee(Re,ne);xe=Math.sqrt(oe/2)}else{let Z=!1;he>Number.EPSILON?ve>Number.EPSILON&&(Z=!0):he<-Number.EPSILON?ve<-Number.EPSILON&&(Z=!0):Math.sign(Be)===Math.sign(A)&&(Z=!0),Z?(Re=-Be,ne=he,xe=Math.sqrt(S)):(Re=he,ne=Be,xe=Math.sqrt(S/2))}return new ee(Re/xe,ne/xe)}let le=[];for(let K=0,ie=H.length,P=ie-1,Re=K+1;K<ie;K++,P++,Re++)P===ie&&(P=0),Re===ie&&(Re=0),le[K]=X(H[K],H[P],H[Re]);let de=[],be,He=le.concat();for(let K=0,ie=C.length;K<ie;K++){let P=C[K];be=[];for(let Re=0,ne=P.length,xe=ne-1,he=Re+1;Re<ne;Re++,xe++,he++)xe===ne&&(xe=0),he===ne&&(he=0),be[Re]=X(P[Re],P[xe],P[he]);de.push(be),He=He.concat(be)}for(let K=0;K<y;K++){let ie=K/y,P=m*Math.cos(ie*Math.PI/2),Re=_*Math.sin(ie*Math.PI/2)+x;for(let ne=0,xe=H.length;ne<xe;ne++){let he=$(H[ne],le[ne],Re);ae(he.x,he.y,-P)}for(let ne=0,xe=C.length;ne<xe;ne++){let he=C[ne];be=de[ne];for(let Be=0,ve=he.length;Be<ve;Be++){let A=$(he[Be],be[Be],Re);ae(A.x,A.y,-P)}}}let nt=_+x;for(let K=0;K<W;K++){let ie=f?$(M[K],He[K],nt):M[K];v?(I.copy(D.normals[0]).multiplyScalar(ie.x),R.copy(D.binormals[0]).multiplyScalar(ie.y),U.copy(w[0]).add(I).add(R),ae(U.x,U.y,U.z)):ae(ie.x,ie.y,0)}for(let K=1;K<=h;K++)for(let ie=0;ie<W;ie++){let P=f?$(M[ie],He[ie],nt):M[ie];v?(I.copy(D.normals[K]).multiplyScalar(P.x),R.copy(D.binormals[K]).multiplyScalar(P.y),U.copy(w[K]).add(I).add(R),ae(U.x,U.y,U.z)):ae(P.x,P.y,d/h*K)}for(let K=y-1;K>=0;K--){let ie=K/y,P=m*Math.cos(ie*Math.PI/2),Re=_*Math.sin(ie*Math.PI/2)+x;for(let ne=0,xe=H.length;ne<xe;ne++){let he=$(H[ne],le[ne],Re);ae(he.x,he.y,d+P)}for(let ne=0,xe=C.length;ne<xe;ne++){let he=C[ne];be=de[ne];for(let Be=0,ve=he.length;Be<ve;Be++){let A=$(he[Be],be[Be],Re);v?ae(A.x,A.y+w[h-1].y,w[h-1].x+P):ae(A.x,A.y,d+P)}}}Y(),re();function Y(){let K=s.length/3;if(f){let ie=0,P=W*ie;for(let Re=0;Re<te;Re++){let ne=k[Re];Ae(ne[2]+P,ne[1]+P,ne[0]+P)}ie=h+y*2,P=W*ie;for(let Re=0;Re<te;Re++){let ne=k[Re];Ae(ne[0]+P,ne[1]+P,ne[2]+P)}}else{for(let ie=0;ie<te;ie++){let P=k[ie];Ae(P[2],P[1],P[0])}for(let ie=0;ie<te;ie++){let P=k[ie];Ae(P[0]+W*h,P[1]+W*h,P[2]+W*h)}}n.addGroup(K,s.length/3-K,0)}function re(){let K=s.length/3,ie=0;Me(H,ie),ie+=H.length;for(let P=0,Re=C.length;P<Re;P++){let ne=C[P];Me(ne,ie),ie+=ne.length}n.addGroup(K,s.length/3-K,1)}function Me(K,ie){let P=K.length;for(;--P>=0;){let Re=P,ne=P-1;ne<0&&(ne=K.length-1);for(let xe=0,he=h+y*2;xe<he;xe++){let Be=W*xe,ve=W*(xe+1),A=ie+Re+Be,S=ie+ne+Be,O=ie+ne+ve,Z=ie+Re+ve;De(A,S,O,Z)}}}function ae(K,ie,P){l.push(K),l.push(ie),l.push(P)}function Ae(K,ie,P){Ne(K),Ne(ie),Ne(P);let Re=s.length/3,ne=b.generateTopUV(n,s,Re-3,Re-2,Re-1);tt(ne[0]),tt(ne[1]),tt(ne[2])}function De(K,ie,P,Re){Ne(K),Ne(ie),Ne(Re),Ne(ie),Ne(P),Ne(Re);let ne=s.length/3,xe=b.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);tt(xe[0]),tt(xe[1]),tt(xe[3]),tt(xe[1]),tt(xe[2]),tt(xe[3])}function Ne(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function tt(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return k_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fc[s.type]().fromJSON(s)),new i(n,e.options)}},z_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ee(r,o),new ee(a,l),new ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],m=e[s*3+1],_=e[s*3+2],x=e[r*3],y=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ee(o,1-l),new ee(c,1-d),new ee(f,1-_),new ee(x,1-g)]:[new ee(a,1-l),new ee(h,1-d),new ee(m,1-_),new ee(y,1-g)]}};function k_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vo=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,f=(t-e)/s,m=new L,_=new ee;for(let x=0;x<=s;x++){for(let y=0;y<=n;y++){let g=r+y/n*o;m.x=d*Math.cos(g),m.y=d*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,h.push(_.x,_.y)}d+=f}for(let x=0;x<s;x++){let y=x*(n+1);for(let g=0;g<n;g++){let b=g+y,w=b,v=b+n+1,D=b+n+2,R=b+1;a.push(w,v,R),a.push(v,D,R)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var kn=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new L,f=new L,m=[],_=[],x=[],y=[];for(let g=0;g<=n;g++){let b=[],w=g/n,v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let D=0;D<=t;D++){let R=D/t;d.x=-e*Math.cos(s+R*r)*Math.sin(o+w*a),d.y=e*Math.cos(o+w*a),d.z=e*Math.sin(s+R*r)*Math.sin(o+w*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),y.push(R+v,1-w),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let w=h[g][b+1],v=h[g][b],D=h[g+1][b],R=h[g+1][b+1];(g!==0||o>0)&&m.push(w,v,R),(g!==n-1||l<Math.PI)&&m.push(v,D,R)}this.setIndex(m),this.setAttribute("position",new ct(_,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Go=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,d=new L,f=new L;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let x=_/s*r,y=m/n*Math.PI*2;d.x=(e+t*Math.cos(y))*Math.cos(x),d.y=(e+t*Math.cos(y))*Math.sin(x),d.z=t*Math.sin(y),a.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let x=(s+1)*m+_-1,y=(s+1)*(m-1)+_-1,g=(s+1)*(m-1)+_,b=(s+1)*m+_;o.push(x,y,b),o.push(y,g,b)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Wo=class extends zt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Rn=class extends ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ud,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends Rn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function mo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function H_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends Us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:r=e,a=2*t-n;break;case Gh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:o=e,l=2*n-t;break;case Gh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),x=_*_,y=x*_,g=-f*y+2*f*x-f*_,b=(1+f)*y+(-1.5-2*f)*x+(-.5+f)*_+1,w=(-1-m)*y+(1.5+m)*x+.5*_,v=m*y-m*x;for(let D=0;D!==a;++D)r[D]=g*o[h+D]+b*o[c+D]+w*o[l+D]+v*o[d+D];return r}},_c=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},xc=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mo(t,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mo(e.times,Array),values:mo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case Wl:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&H_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,m=d+n;for(let _=0;_!==n;++_){let x=t[d+_];if(x!==t[f+_]||x!==t[m+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Wl;var Wi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=bo;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Cn{};vc.prototype.ValueTypeName="color";var bc=class extends Cn{};bc.prototype.ValueTypeName="number";var Mc=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xo=class extends Cn{InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=bo;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Cn{};wc.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},V_=new Sc,Tc=class{constructor(e){this.manager=e!==void 0?e:V_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var sl=new Ye,Zu=new L,$u=new L,Mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zu),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ec=class extends Mr{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},qo=class extends br{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ec}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ju=new Ye,tr=new L,rl=new L,Ac=class extends Mr{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(e.matrixWorld),n.position.copy(tr),rl.copy(n.position),rl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rl),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),Ju.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ju)}},Yo=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ac}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rc=class extends Mr{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Rc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ku(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ku();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ku(){return performance.now()}var Xc="\\[\\]\\.:\\/",G_=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",W_="[^"+Xc.replace("\\.","")+"]",X_=/((?:WC+[\/:])*)/.source.replace("WC",qc),q_=/(WCOD+)?/.source.replace("WCOD",W_),Y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),Z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),$_=new RegExp("^"+X_+q_+Y_+Z_+"$"),J_=["material","materials","bones","map"],Cc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G_,"")}static parseTrackName(e){let t=$_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Cc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var jo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},K_=new Ps(-1,1,1,-1,0,1),Yc=class extends Pt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},Q_=new Yc,Mi=class{constructor(e){this._mesh=new wt(Q_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,K_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ea=class extends dn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bi.clone(e.uniforms),this.material=new zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Mi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Sr=class extends dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ta=class extends dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var na=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ee);this._width=n.width,this._height=n.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ea(jo),this.copyPass.material.blending=Fn,this.clock=new Zo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sr!==void 0&&(o instanceof Sr?n=!0:o instanceof ta&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ia=class extends dn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ze}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Sd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Os=class i extends dn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new ze(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ut(r,o,{type:jt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new Ut(r,o,{type:jt});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new Ut(r,o,{type:jt});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=Sd;this.highPassUniforms=bi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=jo;this.copyUniforms=bi.clone(h.uniforms),this.blendMaterial=new zt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:bs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ze,this.oldClearAlpha=1,this.basic=new zn,this.fsQuad=new Mi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Os.BlurDirectionX=new ee(1,0);Os.BlurDirectionY=new ee(0,1);var Td={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var sa=class extends dn{constructor(){super();let e=Td;this.uniforms=bi.clone(e.uniforms),this.material=new Wo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Mi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Ad(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pt,c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let _=0;_<m.count;++_)d.push(m.getX(_)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ed(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][f]);let _=Ed(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Ed(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Gt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let f=0,m=h.count;f<m;f++)for(let _=0;_<t;_++){let x=h.getComponent(f,_);a.setComponent(f+d,_,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Rd(i,e){let t=e.length,n=i.map((r,o)=>[...r,e[o]]);for(let r=0;r<t;r++){let o=r;for(let l=r+1;l<t;l++)Math.abs(n[l][r])>Math.abs(n[o][r])&&(o=l);[n[r],n[o]]=[n[o],n[r]];let a=n[r][r]||1e-12;for(let l=r+1;l<t;l++){let c=n[l][r]/a;for(let h=r;h<=t;h++)n[l][h]-=c*n[r][h]}}let s=new Array(t).fill(0);for(let r=t-1;r>=0;r--){let o=n[r][t];for(let a=r+1;a<t;a++)o-=n[r][a]*s[a];s[r]=o/(n[r][r]||1e-12)}return s}var j_=new je,Cd=[-180,180],Pd=new je,Zc=new L,ex=qi.degToRad,Tr=qi.radToDeg,ra=i=>i-360*Math.ceil((i-180)/360),oa=class{joints;index;#t;#e=[];#i=[];brought=[];constructor(e){this.index=new Map(e.joints.map((n,s)=>[n.name,s])),this.joints=e.joints.map((n,s)=>{let r=n.parent===null?-1:this.index.get(n.parent);if(r>=s)throw new Error(`joint ${n.name} comes before its parent`);let o=new L(...n.position),a=r<0?o.clone():o.clone().sub(new L(...e.joints[r].position));return{name:n.name,index:s,parent:r,position:o,offset:a,dof:Object.entries(n.dof).map(([l,c])=>[l,new L(...c).normalize()]),limits:n.limits??{},ease:n.ease&&{of:this.index.get(n.ease.of),share:n.ease.share},keeps:n.keeps===void 0?void 0:this.index.get(n.keeps),driven:n.driven??!1}});let t=e.drivers?.shoulder_rhythm;if(t){this.#t=t;for(let n of["_r","_l"]){let s=this.index.get(t.arm+n),r=this.joints[this.child(s)].position.clone().sub(this.joints[s].position).normalize(),o=Object.entries(t.split).map(([c,h])=>{let[d,f]=c.split(".");return{joint:this.index.get(d+n),dof:f,part:h}}),a=[],l=new Set(o.map(c=>c.joint));for(let c=this.joints[s].parent;l.size;c=this.joints[c].parent)a.unshift(c),l.delete(c);this.#e.push({arm:s,bone:r,girdle:a,turns:o})}}for(let[n,s]of Object.entries(e.drivers?.with??{})){let[r,o]=n.split(".");for(let[a,l]of Object.entries(s)){let[c,h]=a.split(".");for(let d of["_r","_l"])this.brought.push({joint:r+d,dof:o,of:c+d,by:h,share:l})}}for(let n of e.drivers?.follow??[])for(let[s,r]of[["_r",1],["_l",-1]]){let o=this.index.get(n.joint+s),a=this.index.get(n.of+s),l=a;for(;l>=0&&l!==this.joints[o].parent;)l=this.joints[l].parent;if(l<0)throw new Error(`${n.joint+s} can only follow a joint below its own parent`);this.#i.push({joint:o,leader:a,point:new L(n.point[0]*r,n.point[1],n.point[2])})}}limit(e,t){return this.joints[e].limits[t]?.limit??Cd}easy(e,t){return this.joints[e].limits[t]?.easy??Cd}compose(e,t,n=new je){n.identity();for(let[s,r]of this.joints[e].dof){let o=t?.[s];o&&n.multiply(Pd.setFromAxisAngle(r,ex(o)))}return n}solve(e){let t={...e};for(let{joint:n,dof:s,of:r,by:o,share:a}of this.brought){let l=t[n];t[n]={...l,[s]:(l?.[s]??0)+a*(e[r]?.[o]??0)}}return this.finish(this.joints.map(n=>this.compose(n.index,t[n.name])),t)}finish(e,t={}){if(this.#t)for(let n of this.#e){let s=this.#n(n,e[n.arm]),r=new Map;for(let{joint:o,dof:a,part:l}of n.turns){let c=r.get(o)??{...t[this.joints[o].name]};c[a]=(c[a]??0)+s*l,r.set(o,c)}for(let[o,a]of r)this.compose(o,a,e[o]);e[n.arm].premultiply(Id(n.girdle,e).invert())}for(let{joint:n,leader:s,point:r}of this.#i){let o=r.clone();for(let l=s;l!==this.joints[n].parent;l=this.joints[l].parent)o.sub(this.joints[l].position).applyQuaternion(e[l]).add(this.joints[l].position);let a=this.joints[n].position;e[n].setFromUnitVectors(r.clone().sub(a).normalize(),o.sub(a).normalize())}return this.settled(e)}settled(e,t){for(let{index:n,ease:s}of this.joints)s&&(!t||t.includes(s.of))&&e[n].slerpQuaternions(j_,e[s.of],s.share);for(let{index:n,parent:s,keeps:r}of this.joints)r!==void 0&&e[n].copy(this.#r(e,s,r));return e}girdle(e){return this.#e.find(t=>t.arm===e)?.girdle??[]}turned(e){return this.#e.find(t=>t.arm===e)?.turns??[]}child(e){return this.joints.findIndex(t=>t.parent===e&&!t.ease&&t.keeps===void 0)}rhythm(e,t){let n=this.#e.find(s=>s.arm===this.index.get(e));return n&&this.#t?this.#n(n,t):0}world(e,t=[0,0,0]){let n=[],s=[];for(let r of this.joints)r.parent<0?(n.push(e[r.index].clone()),s.push(r.offset.clone().add(Zc.set(...t)))):(n.push(n[r.parent].clone().multiply(e[r.index])),s.push(r.offset.clone().applyQuaternion(n[r.parent]).add(s[r.parent])));return{rotation:n,position:s}}anglesOf(e){let t={},n=new Set(this.#e.map(s=>s.arm));for(let s of this.joints)s.dof.length&&!s.driven&&!n.has(s.index)&&(t[s.name]=this.decompose(s.index,e[s.index]));for(let s of this.#e){let r=Id(s.girdle,e).multiply(e[s.arm]);t[this.joints[s.arm].name]=this.decompose(s.arm,r);let o=this.#t?this.#n(s,r):0;for(let{joint:a,dof:l,part:c}of s.turns){let h=t[this.joints[a].name];h&&(h[l]=(h[l]??0)-o*c)}}return t}decompose(e,t){let{dof:n}=this.joints[e],s=t.clone().normalize();if(n.length===1){let[o,a]=n[0];return{[o]:ra(2*Tr(Math.atan2(a.x*s.x+a.y*s.y+a.z*s.z,s.w)))}}if(n.length===2)return tx(n,s);let r=n.map(([o])=>o);if(r.length>3){let o=this.#s(e,s,r.slice(1));if(o.error<1e-12&&o.outside===0)return{[r[0]]:0,...o.angles}}return this.#s(e,s,r).angles}#s(e,t,n){let s=n.map(c=>this.limit(e,c)),r=null;for(let c of nx(n.length)){let h=rx(this,e,t,n,c),d=sx(this,e,t,n,h),f=h.reduce((_,x,y)=>_+Math.max(0,s[y][0]-x,x-s[y][1]),0);if((!r||d<r.error-1e-9||d<r.error+1e-9&&(f<r.outside-1e-6||f<=r.outside+1e-6&&Ld(h)<Ld(r.theta)))&&(r={theta:h,error:d,outside:f}),r&&r.error<1e-12&&r.outside===0)break}let{theta:o,error:a,outside:l}=r;return{angles:$c(n,o),error:a,outside:l}}#r(e,t,n){let s=new je,r=[];for(;t!==n;)t>n?(s.multiply(Pd.copy(e[t]).invert()),t=this.joints[t].parent):(r.push(n),n=this.joints[n].parent);for(let o of r.reverse())s.multiply(e[o]);return s}#n(e,t){let{from:n,share:s,limit:r}=this.#t,o=h=>qi.clamp((h-n)*s,0,r),a=Zc.copy(e.bone).applyQuaternion(t),l=Tr(Math.acos(qi.clamp(e.bone.dot(a),-1,1))),c=Tr(Math.asin(qi.clamp(-a.z,0,1)));return o(l)-2*o(c)}};function Id(i,e){return i.reduce((t,n)=>t.multiply(e[n]),new je)}function tx([[i,e],[t,n]],s){let{x:r,y:o,z:a,w:l}=s,c=Zc.set(r,o,a),[h,d]=[c.dot(e),c.dot(n)],f=new L().crossVectors(e,n).dot(c)-e.dot(n)*l,m=Math.atan2(h-d,l+f),_=Math.atan2(h+d,l-f);return{[i]:ra(Tr(_+m)),[t]:ra(Tr(_-m))}}function Ld(i){return Math.hypot(...i)}function nx(i){let e=[0,-90,90,-150,150,-45,45],t=[[]];for(let n=0;n<i;n++)t=t.flatMap(s=>e.map(r=>[...s,r]));return t}function ix(i,e){return 1-Math.abs(i.dot(e))}function sx(i,e,t,n,s){return ix(i.compose(e,$c(n,s)),t)}function $c(i,e){return Object.fromEntries(i.map((t,n)=>[t,e[n]]))}function rx(i,e,t,n,s){let r=[...s],o=r.length,a=l=>{let c=i.compose(e,$c(n,l)),h=c.dot(t)<0?-1:1;return[c.x-h*t.x,c.y-h*t.y,c.z-h*t.z,c.w-h*t.w]};for(let l=0;l<40;l++){let c=a(r),h=c.reduce((g,b)=>g+b*b,0);if(h<1e-24)break;let d=1e-4,f=r.map((g,b)=>{let w=[...r];return w[b]+=d,a(w).map((v,D)=>(v-c[D])/d)}),m=f.map(g=>f.map(b=>g.reduce((w,v,D)=>w+v*b[D],0))),_=f.map(g=>-g.reduce((b,w,v)=>b+w*c[v],0));for(let g=0;g<o;g++)m[g][g]+=1e-9;let x=Rd(m,_),y=1;for(;y>1e-4;){let g=r.map((b,w)=>b+y*x[w]);if(a(g).reduce((b,w)=>b+w*w,0)<h){r.splice(0,o,...g);break}y/=2}if(y<=1e-4)break}return r.map(ra)}var p=(i,e,t)=>new L(i,e,t),Er=(i,e,t)=>i+(e-i)*t,Kc=Math.PI/180,ox=p(1,0,0),ax=p(0,1,0),lx=p(0,0,1),Se=i=>new je().setFromAxisAngle(ox,i*Kc),aa=i=>new je().setFromAxisAngle(ax,i*Kc),fe=i=>new je().setFromAxisAngle(lx,i*Kc);var xt=(i,e)=>new je().setFromUnitVectors(i.clone().normalize(),e.clone().normalize()),Fe=(i,e)=>e.clone().applyQuaternion(i);var Jc={spine05:"root",spine04:"spine05",spine03:"spine04",spine02:"spine03",spine01:"spine02",neck01:"spine01",neck02:"neck01",neck03:"neck02",head:"neck03"};["L","R"].forEach(i=>{let e={clavicle:"spine01",shoulder01:"clavicle",upperarm01:"shoulder01",lowerarm01:"upperarm01",lowerarm02:"lowerarm01",wrist:"lowerarm02",upperleg01:"root",lowerleg01:"upperleg01",foot:"lowerleg01",toe:"foot"};for(let t in e)Jc[t+"."+i]=Jc[e[t]]!==void 0||e[t]==="root"||e[t].startsWith("spine")?e[t]:e[t]+"."+i;for(let t=1;t<6;t++)for(let n=1;n<4;n++)Jc[`finger${t}-${n}.${i}`]=n===1?"wrist."+i:`finger${t}-${n-1}.${i}`});var jc=new je().setFromAxisAngle(p(1,0,0),Math.PI/2),cx=jc.clone().invert(),la=i=>p(i.x,i.z,-i.y),ca=i=>p(i.x,-i.z,i.y),Dd=i=>cx.clone().multiply(i).multiply(jc);var Nt=(i,e)=>i.clone().sub(e),zs=(i,e)=>i.clone().add(e),Ar=i=>i.clone().invert(),ks=(i,e)=>p(0,0,0).crossVectors(i,e),Rr=(i,e,t)=>{let n=t.clone().normalize(),s=i.clone().addScaledVector(n,-i.dot(n)),r=e.clone().addScaledVector(n,-e.dot(n));return s.length()<1e-4||r.length()<1e-4?new je:(s.normalize(),r.normalize(),new je().setFromAxisAngle(n,Math.atan2(ks(s,r).dot(n),s.dot(r))))},Ud=(i,e)=>{let t=ks(i,e).normalize(),n=ks(t,i).normalize();return new Ye().makeBasis(i.clone().normalize(),n,t)},hx=(i,e,t,n)=>new je().setFromRotationMatrix(Ud(t,n).multiply(Ud(i,e).invert()));function Nd(i,e,t,n,s){let r=Nt(e,i),o=Math.min(r.length(),(t+n)*.9995),a=r.normalize(),l=(t*t-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(t*t-l*l,0)),h=s.clone().addScaledVector(a,-s.dot(a)).normalize();return i.clone().addScaledVector(a,l).addScaledVector(h,c)}var ux=async i=>{let e=Uint8Array.from(atob(i),t=>t.charCodeAt(0));return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()};async function Fd(i){let e=i.m,t=await ux(i.b),n=e.n;u=new Uint8Array(t);let s=0,r=(w,v)=>{let D=w*v,R=new Uint16Array(D);for(let I=0;I<v;I++){let U=0;for(let E=0;E<w;E++){let M=I*w+E,C=u[s+M]<<8|u[s+D+M],z=C&1?-(C+1>>1):C>>1;U=U+z&65535,R[E*v+I]=U}}return s+=2*D,R},o=(w,v)=>{let D=new Uint8Array(n*w);for(let R=0;R<w;R++){let I=0;for(let U=0;U<n;U++)I=I+u[s++]&255,D[U*w+R]=I}return v?new Int8Array(D.buffer):D},a=r(n,3),l=r(e.t*3,1),c=o(4),h=o(4),d=o(3,1),f=o(3,1),m=o(3),_=o(3),x=o(2),y=new Float32Array(n*3);for(let w=0;w<n*3;w++)y[w]=e.lo[w%3]+a[w]/65535*(e.hi[w%3]-e.lo[w%3]);let g=new Pt,b=(w,v,D,R)=>g.setAttribute(w,new Gt(v,D,R));return g.setIndex(new Gt(l,1)),b("position",y,3),b("rest",y,3),b("normal",d,3,!0),b("swell",f,3,!0),b("skinIndex",c,4),b("skinWeight",h,4,!0),b("g3",m,3),b("w3",_,3,!0),b("shade",x,2,!0),new Qc(g,e)}var Qc=class{constructor(e,t){let n=t.meta;this.geo=e,this.groups=t.groups,this.J=new oa(n),this.P=Object.fromEntries(this.J.joints.map(o=>[o.name,o.position])),this.i=o=>this.J.index.get(o),this.nodes=this.J.joints.map(o=>{let a=new Ds;return a.name=o.name,a.position.copy(o.offset),a}),this.J.joints.forEach((o,a)=>o.parent>=0&&this.nodes[o.parent].add(this.nodes[a]));let s=this.P,r=(o,a)=>s[o].distanceTo(s[a]);this.TH=r("thigh_l","shin_l"),this.SH=r("shin_l","foot_l"),this.UA=r("upper_arm_l","forearm_l"),this.FA=r("forearm_l","hand_l"),this.hipMid=zs(s.thigh_l,s.thigh_r).multiplyScalar(.5),this.sole=t.lo[1],this.tall=t.hi[1]-t.lo[1],this.mesh=new fr(e),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.group=new gt,this.group.quaternion.copy(jc),this.group.add(this.mesh,this.nodes[0]),this.scale=1,this.mesh.bind(new pr(this.nodes,this.J.joints.map(o=>new Ye().makeTranslation(-o.position.x,-o.position.y,-o.position.z))),new Ye)}reach(e,t,n,s=5){this.group.updateMatrixWorld(!0),this.mesh.skeleton.update();let r=p(0,0,0),o=this.geo.attributes.position.count,a=-9;for(let l=0;l<o;l+=s)this.mesh.getVertexPosition(l,r),r.applyMatrix4(this.mesh.matrixWorld),!(n&&!n(r))&&(a=Math.max(a,r.clone().sub(e).dot(t)));return a}pose(e){let t=this.J,n=this.P,s=this.scale,r=this.i,o=t.joints.map(()=>new je),a={},l=M=>la(M).multiplyScalar(1/s),c=e.T||0,h=e.C??c,d=e.neck??h,f=e.q?Dd(e.q):new je,m=M=>f.clone().multiply(new je().setFromAxisAngle(p(1,0,0),M*Math.PI/180)),_=(M,C,z)=>{a[M]=C,o[r(M)].copy(Ar(a[z]||new je).multiply(C))};_("pelvis",m(c),"root");let x="pelvis";[1,2,3,4,5].forEach(M=>{let C="spine_0"+M;_(C,m(Er(c,h,M/5)),x),x=C}),["neck_01","neck_02","head"].forEach((M,C)=>{_(M,m(Er(h,d,(C+1)/3)),x),x=M});let y=l(e.hip),g=Nt(y,zs(n.pelvis,Fe(a.pelvis,Nt(this.hipMid,n.pelvis)))),b={},w=[["L","_l",1],["R","_r",-1]];for(let[M,C,z]of w){let k=e.feet[M],H=Ne=>{let tt=la(Ne);return tt.x*=z,tt},$=zs(y,Fe(a.pelvis,Nt(n["thigh"+C],this.hipMid))),W=k.q?Dd(k.q).multiply(new je().setFromAxisAngle(p(0,1,0),-z*(e.toein??10)*Math.PI/180)):null,te=l(k.p);W&&te.add(Fe(W,p(0,n.foot_l.y-this.sole-.069/s,0)));let X=k.pole?H(k.pole):H(p(.25,-1,.1)),le=Nd($,te,this.TH,this.SH,X),de=n["thigh"+C],be=n["shin"+C],He=n["foot"+C],nt=xt(Nt(be,de),Nt(le,$)),Y=xt(Nt(He,be),Nt(te,le)),re=zs($,te).multiplyScalar(.5),Me=Nt(le,re),ae=p(0,0,1),Ae=Me.length()>.02?Me:X;nt=Rr(Fe(nt,ae),Ae,Nt(le,$)).multiply(nt),Y=Rr(Fe(Y,ae),Ae,Nt(te,le)).multiply(Y),_("thigh"+C,nt,"pelvis"),_("shin"+C,Y,"thigh"+C);let De=W||Y.clone().multiply(new je().setFromAxisAngle(p(1,0,0),(k.pt||0)*Math.PI/180));_("foot"+C,De,"shin"+C),_("toes"+C,De.clone().multiply(new je().setFromAxisAngle(p(1,0,0),(k.toe||0)*Math.PI/180)),"foot"+C),b["knee."+M]=le,b["foot."+M]=te}let v=a.spine_05,D={},R=null,I=null;for(let M=0;M<4;M++){I=R?t.world(R,g.toArray()):t.world(o,g.toArray());for(let[C,z,k]of w){let H=e.hands[C],$=S=>{let O=la(S);return O.x*=k,O},W=I.position[r("upper_arm"+z)],te=n["upper_arm"+z],X=n["forearm"+z],le=n["hand"+z],de=l(H.p),be=H.pole?Fe(e.poleWorld?new je:v,$(H.pole)):Fe(v,$(p(.5,.6,-1))),He=Nd(W,de,this.UA,this.FA,be),nt=Nt(X,te),Y=Nt(le,X),re=Nt(de,He),Me=ks(nt,Y),ae=ks(Nt(He,W),re),Ae,De;Ae=xt(nt,Nt(He,W)),De=xt(Y,re),ae.length()>.002&&(Ae=Rr(Fe(Ae,Me),ae,Nt(He,W)).multiply(Ae),De=Rr(Fe(De,Me),ae,re).multiply(De));let Ne=Nt(n["index_01"+z],n["little_01"+z]),tt=Nt(n["middle_01"+z],le),K=ks(Ne,tt).multiplyScalar(-k),ie;if(H.flat)ie=hx(tt,K,$(H.flat.dir),$(H.flat.n));else{let S=H.grip?H.gripWorld?la(H.grip):$(H.grip):$(p(-1,0,0)),O=Rr(Fe(De,Ne),S,re).multiply(De);ie=O.clone();let Z=Fe(O,Ne).normalize(),j=S.clone().normalize(),J=xt(Z,j),Ce=2*Math.acos(Math.min(1,Math.abs(J.w)))*180/Math.PI;ie=new je().slerpQuaternions(new je,J,Math.min(1,(H.tip??28)/Math.max(Ce,.001))).multiply(O)}let P=Ar(De).multiply(ie),Re=Y.clone().normalize(),ne=p(P.x,P.y,P.z).dot(Re),xe=new je(Re.x*ne,Re.y*ne,Re.z*ne,P.w).normalize(),he=De.clone().multiply(xe);o[r("upper_arm"+z)].copy(Ar(v).multiply(Ae)),o[r("forearm"+z)].copy(Ar(Ae).multiply(De)),o[r("radius"+z)].copy(xe),o[r("hand"+z)].copy(Ar(he).multiply(ie)),H.scap&&o[r("scapula"+z)].copy(t.compose(r("scapula"+z),{protraction:H.scap*20}));let Be=H.flat?.05:H.curl??1,ve=H.close||[62,78,48];["index","middle","ring","little"].forEach(S=>[1,2,3].forEach(O=>{let Z=`${S}_0${O}${z}`;o[r(Z)].copy(t.compose(r(Z),{flexion:ve[O-1]*Be}))}));let A=H.thumb||{flexion:22,abduction:28,rotation:30};o[r("thumb_01"+z)].copy(t.compose(r("thumb_01"+z),Object.fromEntries(Object.entries(A).map(([S,O])=>[S,O*Be])))),o[r("thumb_02"+z)].copy(t.compose(r("thumb_02"+z),{flexion:32*Be})),o[r("thumb_03"+z)].copy(t.compose(r("thumb_03"+z),{flexion:38*Be})),b["elbow."+C]=He,b["kn."+C]=Fe(ie,Ne).normalize(),b["pn."+C]=Fe(ie,K).normalize(),b["reach."+C]=Nt(de,W).length()-this.UA-this.FA}R=t.finish(o.map(C=>C.clone()))}I=t.world(R,g.toArray()),this.nodes.forEach((M,C)=>{M.quaternion.copy(R[C]),C||M.position.copy(zs(t.joints[0].position,g))}),this.group.scale.setScalar(s),this.group.updateMatrixWorld(!0);let U={};for(let M in b)U[M]=typeof b[M]=="number"?b[M]:M.startsWith("kn.")||M.startsWith("pn.")?ca(b[M]):ca(b[M]).multiplyScalar(s);let E=M=>ca(I.position[r(M)]).multiplyScalar(s);for(let[M,C]of w)U["wrist."+M]=E("hand"+C),U["fist."+M]=zs(E("middle_01"+C),ca(b["pn."+M]).multiplyScalar(.022*s)),U["toe."+M]=E("toes"+C),U["upperarm01."+M]=E("upper_arm"+C);return U.head=E("head"),U.root=E("pelvis"),this.H=U,U}};var dx=16738842,Cr=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new No(n);return s.anisotropy=8,s},th=(i,e,t=e)=>(i.wrapS=i.wrapT=hr,i.repeat.set(e,t),i),fx=(i,e,t)=>Cr(i,i,n=>{let s=n.createImageData(i,i);for(let r=0;r<i*i;r++){let o=e+Math.random()*(t-e);s.data.set([o,o,o,255],r*4)}n.putImageData(s,0,0)});function nh(i,e,t,n,s=4){n=Math.min(n,i/2.02,e/2.02,t/2.02);let r=new yr,o=i/2-n,a=e/2-n,l=Math.min(n,t/2.02);r.absarc(o,a,Math.max(n-l*0,1e-4)*0+Math.max(n-l,1e-4),0,Math.PI/2),r.absarc(-o,a,Math.max(n-l,1e-4),Math.PI/2,Math.PI),r.absarc(-o,-a,Math.max(n-l,1e-4),Math.PI,1.5*Math.PI),r.absarc(o,-a,Math.max(n-l,1e-4),1.5*Math.PI,2*Math.PI);let c=new Ho(r,{depth:t-2*l,bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:s,curveSegments:s*2});return c.translate(0,0,-(t-2*l)/2),c}var eh;function px(){if(eh)return eh;let i=th(fx(256,96,160),5),e=s=>new Rn(s),t=th(Cr(128,128,(s,r)=>{s.fillStyle="#000",s.fillRect(0,0,r,r),s.fillStyle="#fff",[[32,32,1],[96,96,1],[96,32,-1],[32,96,-1]].forEach(([o,a,l])=>{s.save(),s.translate(o,a),s.rotate(l*Math.PI/4),s.beginPath(),s.ellipse(0,0,25,6,0,0,7),s.fill(),s.restore()})}),9,9),n=Cr(512,512,(s,r)=>{s.fillStyle="#141416",s.fillRect(0,0,r,r),s.translate(r/2,r/2),s.lineWidth=15,s.strokeStyle="#ff6a1a",s.beginPath(),s.arc(0,0,236,0,7),s.stroke(),s.strokeStyle="#000",s.lineWidth=6,s.beginPath(),s.arc(0,0,112,0,7),s.stroke(),s.font="900 66px Archivo, Arial Black, sans-serif",s.textAlign="center",s.textBaseline="middle";let o=(a,l,c)=>{[...a].forEach((d,f)=>{s.save(),s.rotate(l+(f-(a.length-1)/2)*.29*c),s.translate(0,-172*c),s.fillStyle=a==="KamLife"&&f>2?"#ff6a1a":"#f4f1ee",s.fillText(d,0,0),s.restore()})};o("KamLife",0,1),o("20 KG",0,-1)});return n.colorSpace=tn,eh={frame:e({color:1513499,roughness:.46,metalness:.75,bumpMap:i,bumpScale:.25}),steel:e({color:11119536,roughness:.27,metalness:1}),dark:e({color:855311,roughness:.62,metalness:.3}),cable:e({color:5987424,roughness:.4,metalness:.7}),pad:new ni({color:1776155,roughness:.52,bumpMap:i,bumpScale:.9,sheen:.25,sheenRoughness:.5,sheenColor:new ze(9076600)}),orange:e({color:dx,roughness:.42,metalness:.05}),rubber:e({color:1250068,roughness:.78,bumpMap:i,bumpScale:.7}),tread:e({color:3355962,roughness:.36,metalness:.9,bumpMap:t,bumpScale:2.2}),disc:e({map:n,roughness:.5,metalness:.15})}}var wi=class i{constructor(e){this.g=e,this.m=px()}add(e,t,n,s){let r=new wt(e,this.m[t]);return r.castShadow=r.receiveShadow=!0,n&&r.position.copy(n),s&&r.quaternion.copy(s),this.g.add(r),r}box(e,t,n,s,r,o,a=.01){return this.add(nh(e,t,n,a),s,r,o)}tube(e,t,n,s){let r=t.clone().sub(e),o=r.length();return this.add(new Oe(n,n,o,28),s,e.clone().add(t).multiplyScalar(.5),xt(p(0,1,0),r))}beam(e,t,n,s,r="frame"){let o=t.clone().sub(e),a=o.length(),l=o.normalize(),c=p(1,0,0),h=p(0,0,0).crossVectors(l,c).normalize();return this.add(nh(n,s,a,.008,2),r,e.clone().add(t).multiplyScalar(.5),new je().setFromRotationMatrix(new Ye().makeBasis(c,h,l)))}cushion(e,t,n,s,r){let o=new gt;this.g.add(o),o.position.copy(s),o.quaternion.copy(r);let a=new i(o);return a.box(e,n,t,"pad",p(0,n/2,0),null,.034),a.box(e+.006,.014,t+.006,"orange",p(0,n-.002,0),null,.006),a.box(e-.03,.02,t-.03,"frame",p(0,n+.013,0),null,.006),o}plate(e,t=.205,n=.042,s=1){let r=new gt;r.position.x=e,this.g.add(r);let o=new i(r),a=[[.03,-n/2],[t*.5,-n/2],[t*.55,-n*.3],[t*.9,-n*.3],[t*.93,-n/2],[t*.985,-n/2],[t,-n*.36],[t,n*.36],[t*.985,n/2],[t*.93,n/2],[t*.9,n*.3],[t*.55,n*.3],[t*.5,n/2],[.03,n/2]].map(l=>new ee(...l));return o.add(new Vi(a,72),"dark",null,fe(90)),[-1,1].forEach(l=>{let c=o.add(new Vo(t*.5,t*.915,72),"disc",p(l*n*.305,0,0),new je().setFromAxisAngle(p(0,1,0),l*Math.PI/2).multiply(fe(90*l)));c.castShadow=!1}),o.add(new Oe(.036,.036,n+.006,32),"steel",null,fe(90)),r}};function Bd(i){let e=new gt;i.add(e);let t=5.2,n=14,s=new Rn({color:1249812,roughness:.62,metalness:.25}),r=Cr(64,256,(a,l,c)=>{let h=a.createImageData(l,c);for(let d=0;d<c;d++)for(let f=0;f<l;f++){let m=Math.abs(f/(l-1)*2-1),_=Math.min(1,Math.min(d,c-1-d)/(c*.16)),x=Math.pow(1-m,2.4)*_*_*(3-2*_);h.data.set([255,255,255,x*255],(d*l+f)*4)}a.putImageData(h,0,0)}),o=[];for(let a=0;a<n;a++){let l=a/n*Math.PI*2,c=2*t*Math.tan(Math.PI/n),h=p(Math.sin(l)*t,-Math.cos(l)*t,1.9),d=fe(l*180/Math.PI),f=new wt(nh(c-.05,.1,3.7,.012,2),s);f.position.copy(h),f.quaternion.copy(d),f.receiveShadow=!0,e.add(f)}return[[-.5,1,0],[.5,0,0],[3.5,1,0],[4.5,1,0],[7.5,0,0],[8.5,1,0],[10.5,1,0],[11.5,0,0]].forEach(([a,l])=>{let c=a/n*Math.PI*2,h=t/Math.cos(Math.PI/n)-.2,d=p(Math.sin(c)*h,-Math.cos(c)*h,1.72),f=l?new ze(1,.33,.07):new ze(1,.93,.86),m=new wt(new Tt(.018,2.7,4,12),new zn({color:f.clone().multiplyScalar(l?5:4)}));m.quaternion.copy(Se(90)),m.position.copy(d),e.add(m);let _=new wt(new Cs(1.7,3.4),new zn({map:r,color:f.clone().multiplyScalar(.34),transparent:!0,blending:bs,depthWrite:!1}));_.position.copy(d).multiplyScalar(.925),_.position.z=d.z,_.quaternion.copy(fe(c*180/Math.PI+180).multiply(Se(90))),e.add(_),o.push(m)}),e}function Od(i){let e=new Ls,t=(r,o,a,l,c,h,d,f)=>{let m=new wt(new Hi(l,c,h),new zn({color:new ze(d).multiplyScalar(f)}));m.position.set(r,o,a),e.add(m)};e.background=new ze(723466),t(-1.4,0,3.6,.7,5,.05,16774120,11),t(1.5,.4,3.6,.5,5,.05,16774120,8),t(-4.6,-1,1.6,.05,1.1,2.9,16777215,7),t(4.6,1,1.6,.05,.6,2.9,16777215,6),t(2.2,4.6,1.5,.6,.05,2.9,16742954,12),t(-2.6,4.4,1.5,.35,.05,2.9,16742954,9),t(1.6,-4.7,1.5,.4,.05,2.9,16777215,5),t(-2.4,-4.6,1.5,.4,.05,2.9,16742954,7),t(0,0,-.6,9,9,.05,1708816,1);let n=new Is(i),s=n.fromScene(e,.02,.1,30,{position:p(0,0,1)}).texture;return n.dispose(),s}var ha=class{constructor(e,t={}){this.rt=new Ut(512,512,{type:jt,generateMipmaps:!0,minFilter:Qn}),this.cam=new Ot,this.on=!0;let n=256,s=th(Cr(n,n,o=>{o.fillStyle="#777",o.fillRect(0,0,n,n);for(let a=0;a<260;a++){let l=8+Math.random()*46,c=Math.random()*n,h=Math.random()*n,d=Math.random()>.5?255:0;for(let f of[-n,0,n])for(let m of[-n,0,n]){let _=o.createRadialGradient(c+f,h+m,0,c+f,h+m,l);_.addColorStop(0,`rgba(${d},${d},${d},.13)`),_.addColorStop(1,`rgba(${d},${d},${d},0)`),o.fillStyle=_,o.fillRect(c+f-l,h+m-l,2*l,2*l)}}}),1),r=this.m=new Rn({color:460295,roughness:.74,metalness:0});this.u={tR:{value:this.rt.texture},tC:{value:s},mR:{value:new Ye},k:{value:1}},r.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mR;varying vec4 vR;varying vec2 vF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wp=modelMatrix*vec4(position,1.);vR=mR*wp;vF=wp.xy;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tR,tC;uniform float k;varying vec4 vR;varying vec2 vF;`).replace("#include <color_fragment>","float cl=texture2D(tC,vF*.31).r*.6+texture2D(tC,vF*1.13).r*.4;diffuseColor.rgb*=.55+.9*cl;").replace("#include <opaque_fragment>",`vec2 ru=vR.xy/vR.w;vec3 ng=normalize(vViewPosition);float fr=.10+.75*pow(1.-clamp(dot(ng,normal),0.,1.),2.6);float lod=mix(4.4,1.9,smoothstep(.36,.62,cl));vec3 rf=textureLod(tR,ru,lod).rgb*.6+textureLod(tR,ru,lod+1.).rgb*.4;outgoingLight+=rf*fr*mix(.35,1.,smoothstep(.34,.62,cl))*k;
#include <opaque_fragment>`)},this.mesh=new wt(new ko(5.3,64),r),this.mesh.receiveShadow=!0,e.add(this.mesh)}draw(e,t,n){if(this.u.k.value=this.on?1:0,!this.on)return;let s=this.cam,r=d=>p(d.x,d.y,-d.z);s.projectionMatrix.copy(n.projectionMatrix);let o=r(n.getWorldPosition(p(0,0,0))),a=r(n.getWorldDirection(p(0,0,0)));s.up.set(0,0,-1),s.position.copy(o),s.up.copy(r(p(0,1,0).applyQuaternion(n.quaternion))),s.lookAt(o.clone().add(a)),s.updateMatrixWorld(!0),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.u.mR.value.set(-.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.u.mR.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.u.mR.value.multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let l=e.clippingPlanes,c=e.shadowMap.autoUpdate;this.mesh.visible=!1,e.shadowMap.autoUpdate=!1,e.clippingPlanes=[new En(p(0,0,1),0)];let h=e.getRenderTarget();e.setRenderTarget(this.rt),e.clear(),e.render(t,s),e.setRenderTarget(h),e.clippingPlanes=l,e.shadowMap.autoUpdate=c,this.mesh.visible=!0}};function zd(i){let e=new ni({color:5592669,roughness:.46,metalness:.38,side:An,clearcoat:.35,clearcoatRoughness:.32}),t=i.groups.length,n=e.userData.u={heat:{value:new Float32Array(t)},tm:{value:0},burn:{value:.5},pump:{value:.006},pick:{value:0},lit:{value:-1},side:{value:0},air:{value:0},chest:{value:i.P.spine_05.y}},s=i.groups.indexOf("bone"),r=i.groups.indexOf("tendon"),o=i.groups.indexOf("shell");return e.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 shade;attribute vec3 rest,swell,g3,w3;uniform float heat[${t}];uniform float pump,lit,side,air,chest;varying float vH,vS,vG,vB,vK,vL;varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=heat[int(g3.x+.5)]*w3.x+heat[int(g3.y+.5)]*w3.y+heat[int(g3.z+.5)]*w3.z;vH*=side==0.?1.:mix(.0,1.,smoothstep(-.012,.012,rest.x*side));vS=shade.x;vB=shade.y;vG=g3.x;vL=step(abs(g3.x-lit),.5)*w3.x+step(abs(g3.y-lit),.5)*w3.y+step(abs(g3.z-lit),.5)*w3.z;vK=step(abs(g3.x-18.),.5)*w3.x+step(abs(g3.y-18.),.5)*w3.y+step(abs(g3.z-18.),.5)*w3.z;vP=rest;transformed+=swell*vH*pump;{vec3 rc=(rest-vec3(0.,chest,.12))/vec3(.15,.13,.13),bc=(rest-vec3(0.,chest-.2,.13))/vec3(.12,.11,.12);transformed+=swell*air*(.0085*exp(-dot(rc,rc))+.0065*exp(-dot(bc,bc)));}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float tm,burn,pick;varying float vH,vS,vG,vB,vK,vL;varying vec3 vP;float hh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,97.7)))*43758.5);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>","float isB=vB;float isS=clamp(vK*1.5,0.,1.);float ao=mix(vS,1.,isS);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.076,.084),isB);diffuseColor.rgb*=mix(.16,1.,ao*ao);float sel=vL;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),sel*.55);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.13,.05),clamp(vH*1.5,0.,1.));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectSpecular*=mix(.2,1.,ao)*(1.-.6*clamp(vH,0.,1.));reflectedLight.directSpecular*=1.-.55*clamp(vH,0.,1.);reflectedLight.indirectDiffuse*=mix(.35,1.,ao);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float nv=clamp(dot(normalize(vViewPosition),normalize(vNormal)),0.,1.);float fib=.72+.28*sin(vP.x*620.+ns(vP*vec3(60.,9.,60.))*9.);float run=ns(vec3(vP.x*22.,vP.y*13.-tm*.55,vP.z*22.));
float form=ao*ao*ao;float I=vH*(.22+.78*form)*(.38+.62*nv*nv)*mix(1.,fib,.42)*(.78+.44*run);vec3 fire=mix(vec3(.42,.012,.0),vec3(1.,.13,.008),smoothstep(.04,.5,I));fire=mix(fire,vec3(1.,.36,.05),smoothstep(.55,1.25,I*(.7+.5*burn)));totalEmissiveRadiance+=fire*I*(.85+.95*burn);`).replace("#include <opaque_fragment>",`outgoingLight=vec3(outgoingLight.r>0.?min(outgoingLight.r,9.):0.,outgoingLight.g>0.?min(outgoingLight.g,9.):0.,outgoingLight.b>0.?min(outgoingLight.b,9.):0.);
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if(pick>.5)gl_FragColor=vec4(vG/255.,0.,0.,1.);`)},e}var kd=Math.PI/180;function ih(i,e=[]){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=[],r=o=>{if(!e.includes(o)){if(o.isMesh&&!o.material.transparent){let a=o.material.uuid+o.castShadow,l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let c in l.attributes)["position","normal","uv"].includes(c)||l.deleteAttribute(c);l.applyMatrix4(t.clone().multiply(o.matrixWorld)),n.has(a)||n.set(a,{m:o.material,s:o.castShadow,g:[]}),n.get(a).g.push(l),s.push(o)}o.children.forEach(r)}};r(i),s.forEach(o=>{o.parent.remove(o),o.geometry.dispose()}),n.forEach(o=>{let a=new wt(Ad(o.g),o.m);a.castShadow=o.s,a.receiveShadow=!0,i.add(a)})}var ua=class{constructor(e,t={}){let n=this.R=new Do({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.still});n.shadowMap.enabled=!0,n.shadowMap.type=Pc,n.toneMapping=wr,n.toneMappingExposure=1.15,e.append(n.domElement),this.el=e;let s=this.S=new Ls;s.background=new ze(394501),s.fog=new Uo(460037,5,13),s.environment=Od(n),s.environmentIntensity=.66,ih(Bd(s)),this.floor=new ha(s),this.cam=new Ot(27,1,.1,30),this.cam.up.set(0,0,1);let r=this.key=new qo(16771798,78,9,.5,.7,2);r.position.set(-1.5,-1.6,3.9),r.target.position.set(0,0,.5),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.near=1,r.shadow.camera.far=8,r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.radius=4,this.rim=new Ns(16747077,1.9),this.rim2=new Ns(16777215,1.5),this.fill=new Ns(16771804,.62),s.add(r,r.target,this.rim,this.rim2,this.fill,this.rim.target,this.rim2.target,this.fill.target),this.heatLight=new Yo(16734740,0,1.6,2),s.add(this.heatLight),this.view={az:100,el:14,dist:3.4,c:p(0,0,.7)},this.dpr=Math.min(t.dpr||devicePixelRatio||1,2),this.bodies={},this.size()}size(){let e=this.el.clientWidth||1,t=this.el.clientHeight||1;this.R.setPixelRatio(this.dpr),this.R.setSize(e,t),this.R.domElement.style.width=this.R.domElement.style.height="100%",this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.fx&&this.fx.dispose();let n=new Ut(1,1,{type:jt,samples:4}),s=this.fx=new na(this.R,n);s.setPixelRatio(this.dpr),s.setSize(e,t),s.addPass(new ia(this.S,this.cam)),this.bloom=new Os(new ee(e/2,t/2),.3,.6,1.25),s.addPass(this.bloom),s.addPass(new sa)}async body(e,t){if(!this.bodies[e]){let n=await Fd(t);if(n.mat=n.mesh.material=zd(n),e==="f"){let s=new ni({color:2302759,roughness:.6,metalness:.2}),r=new wt(new kn(.043,40,28),s),o=new wt(new Go(.026,.0065,12,40),new Rn({color:16738842,roughness:.5})),a=n.nodes[n.i("head")],l=n.P.head,c=p(0,1.493,.012);r.position.copy(c).sub(l),r.scale.set(1,.9,1),o.position.copy(p(0,1.468,.032)).sub(l),o.quaternion.setFromUnitVectors(p(0,0,1),p(0,.75,-.62).normalize()),r.castShadow=o.castShadow=!0,a.add(r,o)}this.bodies[e]=n}return this.bodies[e]}async set(e,t,n){let s=await this.body(t,n);this.B&&this.S.remove(this.B.group),this.g&&this.S.remove(this.g),this.B=s,this.m=e,this.off=null;let r=s.scale=.8/(s.TH+s.SH),o=s.P;s.b={TH:s.TH*r,SH:s.SH*r,UA:s.UA*r,FA:s.FA*r,arm:(s.UA+s.FA)*r,leg:.8+(o.foot_l.y-s.sole)*r,sx:o.upper_arm_l.x*r,su:(o.upper_arm_l.y-s.hipMid.y)*r},this.S.add(s.group),this.g=new gt,this.kit=e.build(this.g,s,l=>{let c=e.pose(l,s.b);return this.solve(c),c});let a=[];this.g.traverse(l=>l.userData.moves&&a.push(l)),ih(this.g,a),a.forEach(l=>ih(l)),this.S.add(this.g),this.p=-1,this.put(0)}put(e){if(e===this.p)return;this.p=e;let t=this.m.pose(e,this.B.b);this.H=this.solve(t),this.m.after(this.kit,t,this.H)}solve(e){let t=this.B,n=Object.entries(e.hands).filter(r=>r[1].grab);n.forEach(([r,o])=>{e.hands[r]={...o,p:o.grab.clone().add(this.off?.[r]||new L)}});let s=t.pose(e);for(let r=0;r<(n.length?3:0);r++)n.forEach(([o,a])=>e.hands[o].p.add(a.grab.clone().sub(s["fist."+o]))),s=t.pose(e);return n.length&&(this.off=Object.fromEntries(n.map(([r,o])=>[r,e.hands[r].p.clone().sub(o.grab)]))),t.lastH=s,s}heat(e){let t=this.B.mat.userData.u.heat.value;t.fill(0);let n=0;for(let a in e)t[this.B.groups.indexOf(a)]=e[a],n=Math.max(n,e[a]);let s=new L,r=new L,o=this.hot||["thigh_l","thigh_r","shin_l","shin_r"];o.forEach(a=>s.add(this.B.nodes[this.B.i(a)].getWorldPosition(r))),s.multiplyScalar(1/o.length),r.copy(this.cam.position).sub(s).normalize(),this.heatLight.position.copy(s).addScaledVector(r,.24),this.heatLight.intensity=n*.34}look(){let{az:e,el:t,dist:n,c:s}=this.view,r=e*kd,o=t*kd,a=p(Math.sin(r)*Math.cos(o),-Math.cos(r)*Math.cos(o),Math.sin(o)),l=p(Math.cos(r),Math.sin(r),0),c=this.cam;c.position.copy(s).addScaledVector(a,n),c.position.z=Math.max(.12,c.position.z),c.lookAt(s),c.updateMatrixWorld(!0);let h=(d,f,m,_)=>{d.position.copy(s).addScaledVector(a,_).addScaledVector(l,f),d.position.z+=m,d.target.position.copy(s)};h(this.rim,2.6,1.7,-2.4),h(this.rim2,-2.8,2.2,-1.6),h(this.fill,-1.5,1,3)}draw(e){let t=this.B.mat.userData.u;t.tm.value=e,this.look(),this.R.shadowMap.needsUpdate=!0,this.n=(this.n||0)+1,(!this.lazy||this.n%2)&&this.floor.draw(this.R,this.S,this.cam),this.fx.render()}pick(e,t){let n=this.B.mat.userData.u,s=this.el.clientWidth,r=this.el.clientHeight;this.prt||(this.prt=new Ut(1,1));let o=this.R.toneMapping,a=this.S.background;this.cam.setViewOffset(s,r,e,t,1,1),n.pick.value=1,this.R.toneMapping=Bn,this.R.setRenderTarget(this.prt),this.S.background=null;let l=[];this.S.children.forEach(h=>{h!==this.B.group&&!h.isLight&&h.visible&&(l.push(h),h.visible=!1)}),this.R.setClearColor(0,0),this.R.clear(),this.R.render(this.S,this.cam);let c=new Uint8Array(4);return this.R.readRenderTargetPixels(this.prt,0,0,1,1,c),l.forEach(h=>h.visible=!0),this.R.setRenderTarget(null),this.S.background=a,this.R.toneMapping=o,n.pick.value=0,this.cam.clearViewOffset(),c[3]?this.B.groups[c[0]]:null}};var se=(i,e,t)=>i+(e-i)*t,Xe=Math.PI/180,It=(i,e,t)=>i.clone().lerp(e,t),Hs=p(1,0,0),Ge=i=>({L:i,R:{...i,grab:p(-i.grab.x,i.grab.y,i.grab.z)}}),vt=i=>({L:i(1),R:i(-1)}),rn=i=>i["fist.L"].clone().add(i["fist.R"]).multiplyScalar(.5),Vn=(i=.14,e=0,t=10,n=0)=>vt(s=>({p:p(s*i,e,.069+n),q:fe(s*t),pole:p(.25,-1,.1)})),et=(i,e,t,n=0)=>e.clone().add(Fe(Se(t),p(i.sx+n,0,i.su))),Ft=class i extends wi{part(e){let t=new gt;return t.userData.moves=1,this.g.add(t),e&&e(new i(t)),t.to=(n,s)=>{t.position.copy(n),s&&t.quaternion.copy(s)},t}line(e,t){let n=this.part(s=>{s.add(new Oe(e,e,1,14),t).quaternion.copy(Se(90))});return n.set=(s,r)=>{let o=r.clone().sub(s),a=o.length();n.position.copy(s).add(r).multiplyScalar(.5),n.quaternion.copy(xt(p(0,0,1),o)),n.scale.set(1,1,Math.max(a,.001))},n}foot(e,t,n=.1,s=.09){this.box(n,s,.016,"rubber",p(e,t,.008),null,.006)}post(e,t,n,s,r=.06,o=.07){this.box(r,o,s-n,"frame",p(e,t,(n+s)/2),null,.01)}bar(e,t,n=.06,s=.06){return this.beam(e,t,n,s)}rail(e,t,n,s,r=.06,o=.06){this.box(Math.abs(t-e),o,r,"frame",p((e+t)/2,n,s),null,.01)}stack(e,t,n=2.02,s=13,r=5){[-1,1].forEach(f=>{this.post(e+f*.17,t,.05,n,.05,.09),this.tube(p(e+f*.07,t,.1),p(e+f*.07,t,n-.05),.009,"steel"),this.foot(e+f*.17,t-.16),this.foot(e+f*.17,t+.16),this.box(.06,.44,.05,"frame",p(e+f*.17,t,.04),null,.01)}),this.rail(e-.17-.025,e+.17+.025,t,n,.06,.09),this.rail(e-.17,e+.17,t,.05,.05,.12);let a=(f,m)=>{f.box(.25,.125,.036,"dark",p(0,0,m*.041),null,.004),f.box(.05,.004,.012,m===r?"orange":"steel",p(0,-.0635,m*.041),null,.001)},l=.1;for(let f=0;f<s-r-1;f++){this.g.updateMatrixWorld();let m=new i(new gt);m.g.position.set(e,t,l+f*.041),this.g.add(m.g),a(m,0)}let c=this.part(f=>{for(let m=s-r-1;m<s;m++){let _=new gt;_.position.z=m*.041,f.g.add(_),new i(_).box(.25,.125,.036,"dark",null,null,.004),new i(_).box(.05,.004,.012,m===s-r-1?"orange":"steel",p(0,-.0635,0),null,.001)}f.box(.05,.05,.05,"steel",p(0,0,s*.041+.005),null,.006)}),h=this.line(.005,"cable"),d=l+s*.041+.03;return f=>{f=Math.max(0,Math.min(n-d-.12,f)),c.to(p(e,t,l+f)),h.set(p(e,t,d+f),p(e,t,n))}}tower(e,t,n=0){let s=Math.sign(e)||-1,r=e+s*.19,o=this.stack(n,r);[-1,1].forEach(d=>{}),this.post(n,e+s*.065,.05,2.02,.07,.05),this.box(.07,.2,.05,"frame",p(n,e+s*.12,.04),null,.008),this.box(.07,.2,.06,"frame",p(n,e+s*.12,2.02),null,.008),this.box(.1,.08,.13,"dark",p(n,e+s*.065,t),null,.01),this.box(.104,.02,.02,"orange",p(n,e+s*.03,t+.075),null,.004),[-1,1].forEach(d=>this.box(.008,.09,.07,"steel",p(n+d*.024,e+s*0,t),null,.003)),this.add(new Oe(.04,.04,.026,32),"dark",p(n,e,t),fe(90)),this.add(new Oe(.012,.012,.06,20),"steel",p(n,e,t),fe(90));let a=this.line(.0055,"cable"),l=p(n,e-s*.03,t),c=p(n,e,t),h=null;return{P:c,reset:()=>{h=null},pull:d=>{let f=d.distanceTo(c);h=h==null?f:Math.min(h,f),a.set(c.clone().add(d.clone().sub(c).normalize().multiplyScalar(.03)),d),o(f-h)}}}grip(e,t=.0165){this.add(new Tt(t,e,6,22),"rubber",p(0,0,0),fe(90))}db(e=1){return this.part(t=>{t.tube(p(-.075*e,0,0),p(.075*e,0,0),.0155,"steel"),[-1,1].forEach(n=>{let s=(r,o,a,l)=>t.add(new Oe(o,o,a,6),l,p(n*r,0,0),fe(90));s(.082*e,.042*e,.014*e,"dark"),s(.125*e,.061*e,.072*e,"dark"),s(.128*e,.0622*e,.013*e,"orange"),s(.166*e,.05*e,.012*e,"dark")})})}dbs(e=1){let t=this.db(e),n=this.db(e);return s=>{[[t,"L"],[n,"R"]].forEach(([r,o])=>{r.to(s["fist."+o],xt(Hs,s["kn."+o]))})}}bench(e,t,n,s=.29){let r=Math.abs(t-e),o=(e+t)/2;this.cushion(s,r,.075,p(0,o,n),Se(-90)),[e,t].forEach((a,l)=>{let c=l?-1:1,h=Math.sign(t-e)*c*.14;this.post(0,a+h,.05,n-.09,.07,.07),this.rail(-.21,.21,a+h,.03,.05,.07),[-1,1].forEach(d=>this.foot(d*.2,a+h))}),this.beam(p(0,e,n-.115),p(0,t,n-.115),.07,.05),this.beam(p(0,e+Math.sign(t-e)*.14,.06),p(0,t-Math.sign(t-e)*.14,.06),.06,.05)}};function Vs(i,e,t,n={}){let s=t.hip,r=t.T||0,o=Se(r),a=Fe(o,p(0,0,1)),l=Fe(o,p(0,1,0)),c=-e.reach(s,p(0,0,-1),f=>Math.abs(f.x)<.2&&f.y>s.y-.1&&f.y<s.y+.14)+.008,h=s.z+c,d=s.y-.1;if(i.cushion(.4,n.seat||.36,.08,p(0,d+(n.sy||0),h),Se(-90)),i.post(0,d,.05,h-.1,.09,.09),!n.noback){let f=e.reach(s,l,y=>{let g=y.clone().sub(s).dot(a);return g>.15&&g<.5&&Math.abs(y.x)<.14})-.006,m=n.back||.66,_=s.clone().addScaledVector(l,f).addScaledVector(a,.12+m/2);i.cushion(.34,m,.08,_,o);let x=y=>s.clone().addScaledVector(l,f+.12).addScaledVector(a,y);return i.beam(x(.1),x(.12+m-.06),.08,.055),i.beam(p(0,d,h-.12),x(.14),.07,.055),{sz:h,sy:d,bb:x,d:f}}return{sz:h,sy:d}}var xn=p(0,.3,.42),Gs=p(0,-.7071,.7071),mx=p(0,.7071,.7071),sh=-52,da=Se(sh),Pr=Fe(da,p(0,0,1)),Ir=Fe(da,p(0,1,0)),ii=(i,e,t=0)=>xn.clone().addScaledVector(Gs,i).addScaledVector(mx,e).add(p(t,0,0)),gx=i=>({L:{...i,p:i.p},R:{...i,p:p(-i.p.x,i.p.y,i.p.z)}}),fa={sole:.069,pose(i){let e=Er(.775,.47,i),t=ii(e,.045);return{hip:xn,T:sh,C:sh+3,neck:-30,feet:Object.fromEntries([["L",1],["R",-1]].map(([n,s])=>[n,{p:p(s*.145,t.y,t.z),q:fe(s*10).premultiply(Se(-135)),pole:p(.36,.7,.7)}])),hands:gx({p:p(.29,.13,.475),grip:p(0,.25,1),pole:p(.55,1,-.2)}),at:t.addScaledVector(Gs,this.sole)}},build(i,e){let t=new wi(i),n=e.pose(this.pose(.6)),s=e.reach(xn,Ir,b=>{let w=b.clone().sub(xn).dot(Pr);return w>.12&&w<.5&&Math.abs(b.x)<.14})-.006,r=Se(20),o=Fe(r,p(0,0,-1)),a=e.reach(xn,o,b=>b.y>.12&&b.y<.5&&Math.abs(b.x)<.2&&b.clone().sub(xn).dot(Gs)<.12)-.008,l=e.reach(xn,Ir,b=>b.clone().sub(xn).dot(Pr)>.72)-.004;t.cushion(.44,.66,.085,xn.clone().addScaledVector(Ir,s).addScaledVector(Pr,.4),da),t.cushion(.27,.19,.07,xn.clone().addScaledVector(Ir,l).addScaledVector(Pr,.86),da);let c=xn.clone().addScaledVector(o,a).add(p(0,-.06,0)).addScaledVector(Fe(r,p(0,1,0)),0);t.cushion(.42,.34,.085,c,r.clone().multiply(Se(-90)));let h=b=>xn.clone().addScaledVector(Ir,s+.14).addScaledVector(Pr,b);t.beam(h(.06),h(.96),.09,.06),t.beam(h(.86),p(0,h(.86).y+.02,.05),.07,.06),t.beam(c.clone().addScaledVector(o,.12),p(0,c.y-.02,.05),.09,.07),t.beam(c.clone().addScaledVector(o,.125).add(p(0,-.1,0)),h(.1),.07,.05);let d=h(.86).y+.06,f=.345,m=ii(1.32,-.3).y;[-1,1].forEach(b=>{t.box(.075,d-m+.2,.06,"frame",p(b*f,(d+m)/2,.036),null,.012),[m-.06,d+.06].forEach(R=>t.box(.1,.09,.016,"rubber",p(b*f,R,.008),null,.006));let w=ii(-.2,-.3,b*f),v=ii(1.32,-.3,b*f);t.tube(w,v,.0225,"steel"),t.beam(ii(-.16,-.375,b*f),ii(1.3,-.375,b*f),.06,.05),[.02,.62,1.24].forEach(R=>t.box(.03,.05,.08,"frame",ii(R,-.338,b*f),Se(45),.005)),t.beam(v.clone().add(p(0,-.02,.03)),p(b*f,m-.02,.05),.07,.07);let D=ii(1.12,-.3,b*f);t.add(new Oe(.036,.036,.05,32),"rubber",D,xt(p(0,1,0),Gs)),t.add(new Oe(.037,.037,.012,32),"orange",D.clone().addScaledVector(Gs,-.031),xt(p(0,1,0),Gs))}),[m-0,d].forEach(b=>t.box(2*f,.07,.055,"frame",p(0,b,.036),null,.01)),t.box(2*f,.06,.055,"frame",p(0,c.y-.02,.036),null,.01);let _=ii(1.29,-.3).add(p(0,-.03,.03));t.box(2*f+.07,.07,.07,"frame",_,null,.012),["L","R"].forEach(b=>{let w=n["kn."+b].clone();w.z<0&&w.negate();let v=n["fist."+b].clone().addScaledVector(w,-.022),D=xt(p(0,1,0),w),R=v.clone().addScaledVector(w,-.07),I=p(v.x*1.02,v.y-.01,.2);t.add(new Tt(.0165,.105,6,24),"rubber",v,D),t.add(new Oe(.02,.02,.012,24),"orange",R,D),t.tube(R,I,.013,"steel"),t.beam(I.clone().add(p(0,0,.02)),p(Math.sign(v.x)*f,v.y-.01,.06),.05,.05)});let x=new gt;x.userData.moves=1,i.add(x),x.quaternion.copy(Se(45));let y=new wi(x),g=.02;return y.box(.72,.5,g,"tread",p(0,0,g/2),null,.006),[-1,1].forEach(b=>{y.box(.03,.54,.05,"frame",p(b*.37,0,.018),null,.008),y.box(.05,.5,.05,"frame",p(b*.2,0,.045),null,.008),y.box(.03,.3,.36,"frame",p(b*f,-.2,.2),null,.012),y.box(.004,.03,.3,"orange",p(b*(f+.016),-.14,.2),null,.002),[.07,.33].forEach(D=>{y.add(new Oe(.042,.042,.1,32),"dark",p(b*f,-.345,D),Se(90)),y.add(new Oe(.0435,.0435,.014,32),"steel",p(b*f,-.345,D-.045),Se(90))}),y.tube(p(b*.36,-.07,.25),p(b*.62,-.07,.25),.024,"steel"),y.add(new Oe(.045,.045,.016,32),"dark",p(b*.395,-.07,.25),fe(90));let w=new gt;w.position.set(0,-.07,.25),x.add(w);let v=new wi(w);v.plate(b*.432),v.plate(b*.48),y.add(new Oe(.04,.04,.03,32),"orange",p(b*.52,-.07,.25),fe(90))}),y.box(.76,.03,.05,"frame",p(0,.255,.018),null,.008),y.box(.76,.03,.05,"frame",p(0,-.255,.018),null,.008),y.box(.7,.07,.07,"frame",p(0,-.07,.25),null,.012),y.box(.7,.06,.06,"frame",p(0,.1,.09),null,.012),[-1,1].forEach(b=>y.beam(p(b*.2,.1,.1),p(b*.2,-.07,.24),.05,.05)),b=>{x.position.copy(b.at).add(Fe(Se(45),p(0,.045,0)))}},after:(i,e)=>i(e)};var Ws=p(0,0,-1),Lt={pro:p(-1,0,0),sup:p(1,0,0),neu:p(0,-1,0)},it=class extends Ft{constructor(e){super(e);let t=this.m;if(!t.wood){let n=s=>new Rn(s);t.wood=n({color:6964007,roughness:.55}),t.mat=n({color:1907484,roughness:.86,bumpMap:t.rubber.bumpMap,bumpScale:.6}),t.cloth=n({color:2369067,roughness:.9,bumpMap:t.rubber.bumpMap,bumpScale:.9}),t.towel=n({color:9275264,roughness:.98,bumpMap:t.rubber.bumpMap,bumpScale:1.4}),t.water=new ni({color:11125967,roughness:.08,metalness:0,transparent:!0,opacity:.5,clearcoat:1})}}mat_(e=0,t=1.85){this.box(.68,t,.014,"mat",p(0,e,.007),null,.005),[-1,1].forEach(n=>this.box(.68,.012,.0145,"orange",p(0,e+n*(t/2-.05),.0075),null,.002))}chair(e,t,n=1,s=.45){this.box(.42,.41,.032,"wood",p(e,t,s-.016),null,.012),[-1,1].forEach(r=>{this.tube(p(e+r*.19,t-n*.18,0),p(e+r*.175,t-n*.165,s-.03),.017,"wood"),this.tube(p(e+r*.19,t+n*.2,0),p(e+r*.175,t+n*.18,s-.02),.017,"wood"),this.tube(p(e+r*.175,t+n*.18,s-.02),p(e+r*.165,t+n*.235,s+.46),.016,"wood"),this.tube(p(e+r*.183,t-.17,.2),p(e+r*.183,t+.18,.2),.01,"wood")}),[.18,.31,.43].forEach(r=>this.box(.34,.018,.06,"wood",p(e,t+n*(.184+r*.115),s+r),null,.006)),this.tube(p(e-.18,t,.2),p(e+.18,t,.2),.01,"wood")}table(e,t){this.box(1.15,.68,.036,"wood",p(0,e,t-.018),null,.01),this.box(1,.54,.08,"wood",p(0,e,t-.075),null,.004),[-1,1].forEach(n=>[-1,1].forEach(s=>this.box(.06,.06,t-.04,"wood",p(n*.5,e+s*.28,(t-.04)/2),null,.006)))}bag(){return this.part(e=>{let t=e.box(.29,.17,.4,"cloth",p(0,0,-.26),null,.075);e.box(.23,.07,.21,"cloth",p(0,-.1,-.33),null,.034),e.box(.19,.004,.009,"orange",p(0,-.136,-.245),null,.001),e.box(.262,.176,.008,"orange",p(0,0,-.125),null,.003),[-1,1].forEach(n=>{e.tube(p(n*.09,0,-.075),p(n*.055,0,0),.011,"cloth"),e.box(.035,.014,.3,"cloth",p(n*.075,.094,-.25),null,.005)}),e.tube(p(-.06,0,0),p(.06,0,0),.0135,"cloth")})}bottle(){return this.part(e=>{let t=[[0,-.15],[.04,-.15],[.048,-.142],[.048,.06],[.044,.085],[.03,.115],[.015,.135],[.013,.15]].map(n=>new ee(...n));e.add(new Vi(t,36),"water",p(.01,0,0),fe(-90)).castShadow=!0,e.add(new Oe(.049,.049,.075,36,1,!0),"orange",p(-.03,0,0),fe(90)),e.add(new Oe(.017,.017,.022,28),"orange",p(.168,0,0),fe(90))})}bottles(){let e=this.bottle(),t=this.bottle();return n=>[[e,"L"],[t,"R"]].forEach(([s,r])=>s.to(n["fist."+r],xt(Hs,n["kn."+r])))}},fn=(i,e=2,t=.12)=>({hip:p(0,0,i.leg-.014),T:e,neck:0,feet:Vn(t)}),Hd=i=>vt(e=>({p:p(e*.165,i.y+.02,i.z+.07),flat:{dir:p(-.35,-.8,-.35),n:p(-1,0,-.2)},pole:p(1,.55,0)})),Vd=(i,e=.3)=>vt(t=>({p:p(t*e,i,.05),flat:{dir:p(.12,-1,0),n:Ws},pole:p(1,.2,0)})),yx=p(0,-.105,-.069),Gd=(i,e,t=0)=>{let n=fe(t).multiply(Se(e));return{p:i.clone().sub(Fe(n,yx)),q:n,toe:e>0?-e:0}},Xd=(i,e)=>i.to(rn(e)),_x=(i,e,t,n)=>{let r=i+.04,o=t.leg-.069+t.su-.005,a=r+t.arm*.985,l=i+.19,c=Math.sqrt(o*o-(a-.127)**2),h=se(a,l,e),d=c-Math.sqrt(o*o-(h-.127)**2),f=p(0,d-c,h-.127).normalize(),m=Math.atan2(-f.y,f.z)/Xe;return{hip:p(0,c,.127).addScaledVector(f,t.leg-.074),T:m,neck:m-14,toein:16,feet:vt(x=>({p:p(x*.09,c,.127),q:Se(Math.min(88,m+2)),toe:-58,pole:p(.05,-.4,-1)})),hands:vt(x=>({p:p(x*n.x,-.02,r),flat:{dir:p(n.in||0,-1,0),n:Ws},pole:n.pole}))}},rh=(i,e,t=.27)=>({pose:(n,s)=>_x(i||.014,n,s,{x:t,in:t<.2?.35:-.1,pole:t<.2?p(.2,.25,-1):p(.85,.25,-.8)}),build(n){let s=new it(n);return e==="table"?s.table(-.27,i):e==="chair"?s.chair(-0,-.17,-1,i):s.mat_(.55,1.95),0},after(){}}),Lr=(i,e,t=73)=>{let n=se(3,t,i);return{hip:p(0,se(0,.2,i),se(e.leg-.014,e.leg-.07,i)),T:n,C:n-2,neck:n*.72,feet:Vn(.115)}},Dr=(i,e=62)=>({hip:p(0,.17,i.leg-.075),T:e,C:e-3,neck:38,feet:Vn(.13)}),Yi=(i,e,t,n)=>p(t,n,e.z-Math.sqrt(Math.max(.05,(i.arm+.05)**2-(e.y-n)**2-(i.sx-t)**2))),Wd=i=>({pose(e,t){let n=Dr(t),s=et(t,n.hip,n.T),r=Se(n.T),o=.045,a=Yi(t,s,o,s.y+.03),l=s.clone().add(Fe(r,p(0,-.2,i?-.3:-.16)));return{...n,hands:Ge({grab:It(a,p(o,l.y,l.z),e),grip:Lt.pro,pole:i?p(.35,.9,.2):p(1,.5,.35),scap:se(.3,-.5,e)})}},build:e=>new it(e).bag(),after:(e,t,n)=>Xd(e,n)}),si={squat:{pose(i,e){let t=se(3,36,i),n=p(0,se(-.01,.23,i),se(e.leg-.02,.44,i)),s=et(e,n,t);return{hip:n,T:t,neck:t*.35,feet:vt(r=>({p:p(r*.19,0,.069),q:fe(r*22),pole:p(.45,-1,.1)})),hands:vt(r=>({p:p(r*.05,s.y-se(.24,.3,i),s.z-se(.12,.1,i)),grip:p(-.3,-.7,.6),pole:p(.7,.2,-1),curl:.55}))}},build(i){return new it(i).mat_(.05,1.5),0},after(){}},splitchair:{pose(i,e){let t=p(0,se(.05,.13,i),se(e.leg-.045,.5,i)),n=se(5,13,i);return{hip:t,T:n,neck:n*.2,feet:{L:{p:p(.1,-.26,.069),q:fe(4),pole:p(.1,-1,.1)},R:{p:p(-.1,.58,.5),q:Se(172),pole:p(.05,-1,-.6)}},hands:Hd(t)}},build(i,e,t){t(.5);let n=.5-e.reach(p(-.1,.63,.5),Ws,s=>s.y>.6&&s.x<-.02&&s.z<.6&&s.y<.9)+.004;return new it(i).chair(-.05,.76,1,n),0},after(){}},lunge:{pose(i,e){let t=p(0,se(0,.2,i),se(e.leg-.02,.47,i)),n=se(2,9,i),s=Math.min(1,i*3),r=se(0,.62,i),o=Math.sin(Math.PI*Math.min(1,i))*.05*(1-i),a=Gd(p(-.1,r-.105,.012+o),se(0,58,s));return a.pole=p(.05,-1,-.15),{hip:t,T:n,neck:2,feet:{L:{p:p(.1,0,.069),q:fe(4),pole:p(.1,-1,.1)},R:a},hands:Hd(t)}},build(i){return new it(i).mat_(.25,1.85),0},after(){}},bridge:{pose(i,e){let t=p(0,.45,.115),n=se(1,33,i)*Xe,s=t.clone().add(p(0,-Math.cos(n)*e.su,Math.sin(n)*e.su)),r=se(24,34,i)*Xe,o=e.leg-.085;return{hip:s,T:-90-n/Xe,C:-90-n/Xe*.7,neck:-84,feet:{L:{p:p(.1,-.42,.083),q:fe(4),pole:p(.1,-.5,1)},R:{p:s.clone().add(p(-.1,-Math.cos(r)*o,Math.sin(r)*o)),pt:-6,pole:p(0,.4,1)}},hands:Vd(.03)}},build(i){return new it(i).mat_(.1,1.95),0},after(){}},towelcurl:{pose(i,e){let t=p(0,.45,.115),n=se(.2,.36,i),s=Math.asin((n-.115)/e.su),r=t.clone().add(p(0,-Math.cos(s)*e.su,Math.sin(s)*e.su)),o=se(-.72,-.33,i);return{hip:r,T:-90-s/Xe,C:-90-s/Xe*.7,neck:-84,y:o,feet:vt(a=>({p:p(a*.1,o,.118),q:Se(se(-66,-34,i)),pole:p(.05,-.3,1)})),hands:Vd(.03)}},build(i){let e=new it(i);return e.box(.68,.95,.014,"mat",p(0,.42,.007),null,.005),e.part(t=>{t.box(.42,.26,.022,"towel",null,null,.01),[-1,1].forEach(n=>t.box(.012,.262,.0225,"orange",p(n*.17,0,0),null,.003))})},after(i,e){i.position.set(0,e.y+.04,.012)}},pushtable:rh(.76,"table"),pushchair:rh(.46,"chair",.17),pushclose:rh(0,"",.1),pike:{pose(i,e){let t=p(0,.72,.127),n=e.leg-.074,s=e.su,r=It(p(0,.08,.5),p(0,-.05,.25),i),o=r.clone().sub(t),a=o.length(),l=o.normalize(),c=Math.min((n*n-s*s+a*a)/(2*a),n),h=Math.sqrt(Math.max(0,n*n-c*c)),d=p(0,0,1).addScaledVector(l,-l.z).normalize(),f=t.clone().addScaledVector(l,c).addScaledVector(d,h),m=r.clone().sub(f),_=Math.atan2(-m.y,m.z)/Xe;return{hip:f,T:_,neck:_+8,toein:14,feet:vt(x=>({p:p(x*.1,t.y,t.z),q:Se(50),toe:-50,pole:p(.05,-1,-.4)})),hands:vt(x=>({p:p(x*.24,-.1,.052),flat:{dir:p(-.12,-1,0),n:Ws},pole:p(.8,.8,.4)}))}},build(i){return new it(i).mat_(.3,1.7),0},after(){}},calf:{pose(i,e){let t=se(-20,38,i),n=o=>({...Gd(p(o*.105,-.105,.162),t),pole:p(.1,-1,.1)}),s=n(1),r=p(0,0,s.p.z+e.leg-.069-.012);return{hip:r,T:1,neck:0,feet:{L:s,R:n(-1)},hands:{L:{p:p(e.sx+.03,0,r.z+e.su-e.arm+.012),grip:Lt.neu,pole:p(.35,1,-.2),curl:.2},R:{p:p(-.33,-.24,1.06-.02),flat:{dir:p(.1,-1,0),n:Ws},pole:p(.5,.8,-.6)}}}},build(i){let e=new it(i);return e.box(.62,.34,.15,"wood",p(0,-.23,.075),null,.012),e.box(.622,.012,.014,"orange",p(0,-.0635,.128),null,.004),e.box(.06,.06,1.03,"wood",p(-.36,-.36,.515),null,.01),e.box(.07,.62,.05,"wood",p(-.36,-.36,1.01),null,.012),e.box(.3,.3,.02,"wood",p(-.36,-.36,.01),null,.006),0},after(){}},bagrow:Wd(0),bagrowclose:Wd(1),onearmbag:{pose(i,e){let n=p(0,.24,e.leg-.085),s=et(e,n,64),r=Se(64),o=s.clone().add(Fe(r,p(.02,-.14,-.3)));return{hip:n,T:64,C:62,neck:42,feet:{L:{p:p(.14,.26,.069),q:fe(10),pole:p(.2,-1,.1)},R:{p:p(-.13,.02,.069),q:fe(-6),pole:p(.2,-1,.1)}},hands:{L:{grab:It(Yi(e,s,e.sx+.01,s.y+.02),o,i),grip:Lt.neu,pole:p(.2,.8,.6),scap:se(.4,-.5,i)},R:{p:p(-.17,s.y+.02,.5),flat:{dir:p(0,-1,0),n:Ws},pole:p(.7,.3,-.6)}}}},build(i,e,t){let n=new it(i),s=t(0);return n.chair(-.17,e.lastH["wrist.R"].y-.05,-1,.462),n.bag()},after(i,e,t){i.to(t["fist.L"],fe(90))}},curlbag:{pose(i,e){let t=fn(e,2),n=et(e,t.hip,2),s=se(8,134,i)*Xe,r=n.clone().add(p(.03,-.03*i,-e.UA+.005)),o=e.FA+.066;return{...t,hands:Ge({grab:p(.045,r.y-Math.sin(s)*o,r.z-Math.cos(s)*o+.01),grip:Lt.sup,pole:p(.35,1,-.6)})}},build:i=>new it(i).bag(),after(i,e,t){let n=rn(t);i.to(n,Se(-0))}},rdlbag:{pose(i,e){let t=Lr(i,e),n=et(e,t.hip,t.T);return{...t,hands:Ge({grab:Yi(e,n,.045,Math.min(n.y+.02,se(-.17,-.2,i))),grip:Lt.pro,pole:p(.5,1,-.2)})}},build:i=>new it(i).bag(),after:(i,e,t)=>Xd(i,t)},lateralbottle:{pose(i,e){let t=fn(e,3),n=et(e,t.hip,3),s=se(8,85,i)*Xe,r=e.arm+.02;return{...t,hands:Ge({grab:n.clone().add(p(Math.sin(s)*r,-.07-.03*i,-Math.cos(s)*r+.01)),grip:Lt.neu,pole:p(.15,1,-.25)})}},build:i=>new it(i).bottles(),after:(i,e,t)=>i(t)},rearflybottle:{pose(i,e){let t=Dr(e,66),n=et(e,t.hip,t.T),s=Se(t.T),r=se(3,82,i)*Xe,o=e.arm+.015;return{...t,neck:42,hands:Ge({grab:n.clone().add(Fe(s,p(Math.sin(r)*o,-Math.cos(r)*o,-.02))),grip:Fe(s,p(0,0,1)),pole:p(.3,.9,.1)})}},build:i=>new it(i).bottles(),after:(i,e,t)=>i(t)}};var oh=p(0,0,-1);var Si=i=>({build:e=>new it(e).dbs(i),after:(e,t,n)=>e(n)}),ah=(i,e,t=.07)=>Ge({grab:e.clone().add(p(t,0,-i.arm-.05)),grip:Lt.neu,pole:p(.4,1,-.2)}),lh=(i,e)=>{let t=se(3,34,i),n=p(0,se(-.01,.21,i),se(e.leg-.02,.45,i));return{hip:n,T:t,neck:t*.35,feet:vt(s=>({p:p(s*.19,0,.069),q:fe(s*22),pole:p(.45,-1,.1)})),s:et(e,n,t)}},xx=(i=.27,e=.13)=>t=>{t.tube(p(-i,0,0),p(i,0,0),.0145,"steel"),[-1,1].forEach(n=>{t.tube(p(n*e,0,0),p(n*i,0,0),.0172,"rubber"),t.add(new Oe(.02,.02,.012,24),"orange",p(n*i,0,0),fe(90))})},ch=(i,e,t,n)=>({build(s){let r=new it(s);return{t:r.tower(i,e),b:r.part(xx(t,n))}},after(s,r,o){let a=rn(o);s.b.to(a),s.t.pull(a)}}),qd=(i,e)=>({build(t){let n=new it(t),s=()=>n.line(.012,"cable");return{t:n.tower(i,e),l:s(),r:s(),e:[0,1].map(()=>n.part(r=>r.add(new kn(.021,20,14),"orange")))}},after(t,n,s){let r=rn(s),o=r.clone().add(t.t.P.clone().sub(r).normalize().multiplyScalar(n.rl||.17));["L","R"].forEach((a,l)=>{let c=s["fist."+a],h=c.clone().sub(o).normalize(),d=c.clone().addScaledVector(h,.06);t[l?"r":"l"].set(o,d),t.e[l].to(d)}),t.t.pull(o)}}),Zi=(i,e=2)=>({build(t,n,s){let r=new it(t),o=s(0);i==="door"&&(r.box(.86,.045,2.06,"wood",p(0,-.92,1.03),null,.006),[-1,1].forEach(d=>{r.box(.07,.09,2.13,"dark",p(d*.47,-.92,1.065),null,.006),[.55,1.5].forEach(f=>r.box(.5,.012,.72,"wood",p(0,-.892,f),null,.02))}),r.box(1.01,.09,.07,"dark",p(0,-.92,2.1),null,.006),r.tube(p(.33,-.86,1.02),p(.22,-.86,1.02),.011,"steel"),r.box(.05,.03,.05,"orange",p(0,-.885,2.05),null,.008));let l=[r.line(.0085,"orange"),r.line(.0085,"orange")],c=[0,1].map(()=>r.part(d=>{d.add(new Tt(.0165,.1,6,22),"rubber",null,fe(90)),[-1,1].forEach(f=>d.add(new Oe(.02,.02,.01,24),"orange",p(f*.06,0,0),fe(90)))})),h=i==="feet"?r.line(.0085,"orange"):null;return{L:l,gr:c,under:h}},after(t,n,s){["L","R"].forEach((r,o)=>{let a=o?-1:1,l=s["fist."+r],c=i==="door"?p(a*.02,-.87,2.04):i==="sole"?p(a*n.fx,n.fy,n.fz):p(a*(n.fx||.17),0,.02);t.gr[o].to(l,xt(Hs,s["kn."+r])),t.L[o].set(c,l)}),t.under&&t.under.set(p(-(n.fx||.17),0,.012),p(n.fx||.17,0,.012))}}),hh=(i,e,t)=>{let n=se(9,-6,i),s=p(0,.34,.125),r=et(e,s,n),o=s.y-e.leg+.12;return{hip:s,T:n*.4,C:n,neck:0,feet:vt(a=>({p:p(a*.11,o,.125),q:Se(-72),pole:p(.1,-.2,1)})),fx:.11,fy:o-.075,fz:.175,hands:Ge({grab:t?It(p(.12,r.y-e.arm+.02,r.z-.24),p(.17,r.y-.14,r.z-.31),i):It(p(.2,r.y-e.arm+.02,r.z-.16),p(.34,r.y-.15,r.z-.14),i),grip:t?Lt.neu.clone().set(0,-.15,1):Lt.pro,pole:t?p(.15,.6,-1):p(1,.5,-.2),scap:se(.4,-.7,i)})}},uh=i=>(e,t)=>{let n=fn(t,2),s=et(t,n.hip,2),r=se(8,134,e)*Xe,o=s.clone().add(p(.055,-.03*e,-t.UA+.005)),a=t.FA+.066;return{...n,fx:.12,hands:Ge({grab:p(o.x+.02,o.y-Math.sin(r)*a,o.z-Math.cos(r)*a),grip:i,pole:p(.15,1,-.6)})}},Yd=(i,e)=>{let t=fn(e,3),n=et(e,t.hip,3),s=se(9,85,i)*Xe,r=e.arm+.028;return{...t,fx:.12,hands:Ge({grab:n.clone().add(p(Math.sin(s)*r,-.06-.03*i,-Math.cos(s)*r+.01)),grip:Lt.neu,pole:p(.15,1,-.25)})}},$d={goblet:{pose(i,e){let t=lh(i,e),n=t.s;return{...t,hands:Ge({grab:p(.034,n.y-.235,n.z-.17),grip:p(0,0,1),pole:p(.5,.1,-1)})}},build:i=>new it(i).db(1.25),after(i,e,t){i.to(rn(t),aa(90))}},frontsquat:{pose(i,e){let t=lh(i,e),n=t.s;return{...t,hands:Ge({grab:p(.17,n.y-.13,n.z+.035),grip:Lt.neu,pole:p(.35,-.8,-1)})}},...Si(1)},cablesquat:{pose(i,e){let t=lh(i,e),n=t.s;return{...t,hands:Ge({grab:p(.1,n.y-.22,n.z-.2),grip:p(1,0,0),pole:p(.4,.4,-1)})}},...ch(-.88,.13,.2,.04)},hipthrustdb:{pose(i,e){let t=Jd.pose(i,e),n=t.c.clone().add(Fe(Se(t.T),p(0,.045,0)));return{...t,c:n,hands:Ge({grab:n.clone().add(p(.196,0,.05)),grip:p(-1,0,-.35),pole:p(1,.5,-.4),curl:.7})}},build(i,e,t){let n=new it(i);t(1);let s=.525-e.reach(p(0,.36,.525),oh,o=>o.y>.18&&o.y<.5&&Math.abs(o.x)<.2)+.006,r=new gt;return i.add(r),r.position.set(0,.36,0),r.rotation.z=Math.PI/2,new it(r).bench(-.5,.5,s,.32),n.db(1.3)},after:(i,e)=>i.to(e.c)},stepup:{pose(i,e){let n=Math.min(1,i*1.25),s=p(0,se(.06,-.2,Math.min(1,i*1.5)),se(e.leg-.03,.36+e.leg-.016,n)),r=se(12,2,i),o=et(e,s,r),a=i<.12?{p:p(-.1,.17,.069+i*.3),q:Se(i*90)}:{p:p(-.1,se(.19,-.2,(i-.12)/.88),se(.1,.36+.069,Math.min(1,(i-.12)/.6))+Math.sin(Math.PI*(i-.12)/.88)*.09),q:Se(se(11,0,i))};return{hip:s,T:r,neck:r*.3,feet:{L:{p:p(.1,-.22,.36+.069),q:fe(4),pole:p(.1,-1,.1)},R:{...a,pole:p(.05,-1,0)}},hands:ah(e,o)}},build(i){let e=new it(i);return e.box(.62,.42,.36,"wood",p(0,-.26,.18),null,.014),e.box(.622,.012,.014,"orange",p(0,-.0545,.335),null,.004),e.box(.56,.36,.006,"rubber",p(0,-.26,.361),null,.002),e.dbs(1)},after:(i,e,t)=>i(t)},lungedb:{pose(i,e){let t=si.lunge.pose(i,e);return{...t,hands:ah(e,et(e,t.hip,t.T))}},...Si(1.05)},calfdb:{pose(i,e){let t=si.calf.pose(i,e);return{...t,hands:ah(e,et(e,t.hip,1),.06)}},build(i){let e=new it(i);return e.box(.62,.34,.15,"wood",p(0,-.23,.075),null,.012),e.box(.622,.012,.014,"orange",p(0,-.0635,.128),null,.004),e.dbs(1.1)},after:(i,e,t)=>i(t)},floorpress:{pose(i,e){let t=p(e.sx,.42,.125),n=p(0,.42-e.su,.115);return{hip:n,T:-90,neck:-84,feet:vt(s=>({p:p(s*.16,n.y-.42,.069),q:fe(s*8),pole:p(.15,-.4,1)})),hands:Ge({grab:It(p(.37,t.y-.14,e.FA+.13),p(.19,t.y-.03,t.z+e.arm+.03),i),grip:p(-1,.12,0),pole:p(1,-.55,-.8)})}},build(i){let e=new it(i);return e.mat_(.1,1.95),e.dbs(1.05)},after:(i,e,t)=>i(t)},onearm:{pose:(i,e)=>si.onearmbag.pose(i,e),build(i,e,t){let n=new it(i);return t(0),n.chair(-.17,e.lastH["wrist.R"].y-.05,-1,.462),n.db(1.15)},after:(i,e,t)=>i.to(t["fist.L"],xt(Hs,t["kn.L"]))},bentrow:{pose(i,e){let t=Dr(e),n=et(e,t.hip,t.T),s=Se(t.T);return{...t,hands:Ge({grab:It(Yi(e,n,.2,n.y+.02),n.clone().add(Fe(s,p(.13,-.2,-.17))),i),grip:p(-1,.3,0),pole:p(1,.5,.4),scap:se(.3,-.5,i)})}},...Si(1.05)},dbpress:{pose(i,e){let t=fn(e,1),n=et(e,t.hip,1);return{...t,hands:Ge({grab:It(p(.3,n.y-.06,n.z+.09),p(.205,n.y-0,n.z+e.arm+.03),i),grip:Lt.pro,pole:p(1,-.3,-1)})}},...Si(1)},lateral:{pose:Yd,...Si(.85)},rearflydb:{pose(i,e){let t=Dr(e,66),n=et(e,t.hip,t.T),s=Se(t.T),r=se(3,82,i)*Xe,o=e.arm+.02;return{...t,neck:42,hands:Ge({grab:n.clone().add(Fe(s,p(Math.sin(r)*o,-Math.cos(r)*o,-.02))),grip:Fe(s,p(0,0,1)),pole:p(.3,.9,.1)})}},...Si(.8)},curldb:{pose:uh(Lt.sup),...Si(.95)},hammer:{pose:uh(p(0,-.35,1)),...Si(.95)},overhead:{pose(i,e){let t=fn(e,0),n=et(e,t.hip,0),s=se(118,8,i)*Xe,r=n.clone().add(p(-.06,-.07,e.UA*.96)),o=e.FA+.05;return{...t,neck:6,hands:Ge({grab:p(.034,r.y+Math.sin(s)*o,r.z+Math.cos(s)*o),grip:p(0,0,1),pole:p(.35,-1,.6)})}},build:i=>new it(i).db(1.1),after:(i,e,t)=>{let n=rn(t);i.to(n,aa(90))}},bridgedb:{pose(i,e){let t=p(0,.45,.115),n=se(1,33,i)*Xe,s=-90-n/Xe,r=t.clone().add(p(0,-Math.cos(n)*e.su,Math.sin(n)*e.su)),o=Se(s),a=r.clone().add(Fe(o,p(0,-.118,-.02)));return{hip:r,T:s,C:-90-n/Xe*.7,neck:-84,c:a,feet:vt(l=>({p:p(l*.14,-.42,.083),q:fe(l*6),pole:p(.12,-.5,1)})),hands:Ge({grab:a.clone().add(p(.18,0,.05)),grip:p(-1,0,-.35),pole:p(1,.4,-.2),curl:.7})}},build(i){let e=new it(i);return e.mat_(.1,1.95),e.db(1.2)},after:(i,e)=>i.to(e.c)},rowfloor:{pose:(i,e)=>hh(i,e,1),build(i,e,t){let n=new it(i),s=t(0),r=s.fy-.03;return[-1,1].forEach(o=>n.box(.15,.022,.3,"tread",p(o*.11,r,.16),Se(18),.006)),{t:n.tower(-1.02,.34),b:n.part(o=>{[-1,1].forEach(a=>{o.add(new Tt(.0165,.1,6,22),"rubber",p(a*.12,0,0),Se(90)),[-1,1].forEach(l=>o.tube(p(a*.12,0,l*.055),p(0,-.13,0),.006,"steel")),o.add(new Oe(.02,.02,.01,24),"orange",p(a*.12,0,.056),Se(90))})})}},after(i,e,t){let n=rn(t);i.b.to(n),i.t.pull(n.add(p(0,-.13,0)))}},benchpress:{pose(i,e){let n=p(e.sx,.3,.61),s=p(0,.3-e.su,.6),r=p(0,.95,.6+.42),o=n.y-.13,a=Math.hypot(r.y-o,0),l=.6+.17,c=.6+e.arm+.02,h=Math.asin((l-r.z)/a),d=Math.asin((c-r.z)/a),f=se(h,d,i);return{hip:s,T:-90,neck:-84,feet:vt(m=>({p:p(m*.24,s.y-.36,.069),q:fe(m*12),pole:p(.3,-.7,.7)})),hands:Ge({grab:p(se(.3,.25,i),r.y-Math.cos(f)*a,r.z+Math.sin(f)*a),grip:Lt.pro,pole:p(1,-.3,-.9)}),a:f/Xe,P:r,R:a}},build(i,e,t){let n=new it(i),s=t(0),r=s.hip.z-e.reach(s.hip,oh,l=>l.y>s.hip.y&&l.y<s.hip.y+.5&&Math.abs(l.x)<.14)+.008;n.bench(s.hip.y-.12,.62,r,.3),[-1,1].forEach(l=>{n.post(l*.44,s.P.y,.05,s.P.z+.06,.06,.08),n.box(.07,.6,.05,"frame",p(l*.44,s.P.y,.04),null,.01),n.foot(l*.44,s.P.y-.28),n.foot(l*.44,s.P.y+.28)}),n.rail(-.44,.44,s.P.y+.22,.04,.05,.07),n.beam(p(0,.5,.06),p(0,s.P.y+.3,.06),.07,.05);let o=n.stack(0,s.P.y+.42,1.7),a=n.part(l=>{[-1,1].forEach(c=>{l.beam(p(c*.5,.05,0),p(c*.5001,-s.R,0),.045,.055),l.tube(p(c*.5,-s.R,0),p(c*.4,-s.R,0),.013,"steel"),l.add(new Tt(.0165,.15,6,22),"rubber",p(c*.305,-s.R,0),fe(90)),l.add(new Oe(.021,.021,.012,24),"orange",p(c*.4,-s.R,0),fe(90))}),l.tube(p(-.52,0,0),p(.52,0,0),.022,"steel")});return a.position.copy(s.P),{arm:a,w:o,a0:s.a}},after(i,e){i.arm.quaternion.copy(Se(-e.a)),i.w(Math.abs(e.a-i.a0)*.007)}},pullover:{pose(i,e){let t=p(e.sx,.36,.125),n=p(0,.36-e.su,.115),s=se(96,17,i)*Xe,r=e.arm+.02;return{hip:n,T:-90,neck:-84,feet:vt(o=>({p:p(o*.16,n.y-.42,.069),q:fe(o*8),pole:p(.15,-.4,1)})),hands:Ge({grab:p(.16,t.y+Math.cos(s)*r,t.z+.02+Math.sin(s)*r),grip:p(-1,0,0),pole:p(1,.1,.35)})}},build(i){let e=new it(i);return e.mat_(.1,1.95),e.dbs(.9)},after:(i,e,t)=>i(t)},ohpbag:{pose(i,e){let t=fn(e,1),n=et(e,t.hip,1),s=It(p(0,n.y-.25,n.z-.02),p(0,n.y-.05,n.z+e.arm-.02),i);return{...t,neck:se(0,-4,i),c:s,hands:vt(r=>({p:s.clone().add(p(r*.172,.03,-.09)),flat:{dir:p(0,se(-.45,-.1,i),1),n:p(-r,0,0)},pole:p(.7,-.2,-1)}))}},build:i=>new it(i).bag(),after:(i,e)=>i.to(e.c.clone().add(p(0,0,.26)))},towelcurl1:{pose(i,e){let t=si.towelcurl.pose(i,e),n=(-90-t.T)*Xe,s=e.leg-.085,r=(n/Xe+14)*Xe;return{...t,feet:{L:t.feet.L,R:{p:t.hip.clone().add(p(-.1,-Math.cos(r)*s,Math.sin(r)*s)),pt:-6,pole:p(0,.4,1)}}}},build:(i,e,t)=>si.towelcurl.build(i,e,t),after:(i,e)=>si.towelcurl.after(i,e)},pullthrough:{pose(i,e){let t=Lr(i,e,66),n=et(e,t.hip,t.T),s=se(-.13,.08,i);return{...t,feet:Vn(.25,0,14),rl:.1,hands:Ge({grab:p(.035,s,Math.max(.42,n.z-Math.sqrt(Math.max(.1,(e.arm+.045)**2-(n.y-s)**2-.02)))),grip:p(0,.7,-.7),pole:p(.6,-.4,.4)})}},...qd(1.05,.13)},rdlcable:{pose(i,e){let t=Lr(i,e),n=et(e,t.hip,t.T);return{...t,hands:Ge({grab:Yi(e,n,.17,Math.min(n.y+.02,se(-.13,-.17,i))),grip:Lt.pro,pole:p(.5,1,-.2)})}},...ch(-.95,.13,.27,.11)},upright:{pose(i,e){let t=fn(e,2),n=et(e,t.hip,2);return{...t,hands:Ge({grab:It(p(.13,-.19,n.z-e.arm+0),p(.13,n.y-.17,n.z-.09),i),grip:Lt.pro,pole:p(1,.15,se(-.2,.9,i))})}},...ch(-.78,.13,.22,.06)},facepull:{pose(i,e){let t={...fn(e,-3),neck:2},n=et(e,t.hip,-3);return{...t,rl:se(.2,.3,i),hands:Ge({grab:It(p(.06,n.y-e.arm+.03,n.z+.1),p(.21,n.y-.12,n.z+.13),i),grip:p(.1,.5,.86),pole:p(1,.35,-.05),scap:se(.3,-.6,i)})}},...qd(-1.15,1.78)},hack:{pose(i,e){let t=vx(e),n=se(e.leg-.045,.47,i);return{hip:t.hip(n),T:Xs,C:Xs+1,neck:Xs*.3,feet:vt(s=>({p:t.foot.clone().setX(s*.17),q:fe(s*14).premultiply(Se(-Zd)),pole:p(.4,-1,.6)})),hands:Ge({grab:t.hip(n).add(Fe(Se(Xs),p(.3,-.07,e.su+.03))),grip:p(0,-.85,.3),pole:p(.6,-.3,-1)}),s:n,su:e.su}},build(i,e,t){let n=new it(i),s=t(.5),r=Se(Xs),o=Fe(r,p(0,0,1)),a=Fe(r,p(0,1,0)),l=s.hip,c=e.reach(l,a,b=>{let w=b.clone().sub(l).dot(o);return w>.12&&w<.5&&Math.abs(b.x)<.14})-.004,h=s.feet.L.p.clone().setX(0),d=Se(-Zd),f=h.clone().add(Fe(d,p(0,-.05,-.069-.013)));n.box(.66,.44,.026,"tread",f,d,.006),n.box(.662,.014,.03,"orange",f.clone().add(Fe(d,p(0,-.215,.002))),d,.004),n.beam(f.clone().add(Fe(d,p(0,.16,-.05))),p(0,f.y+.2,.05),.5,.05),n.beam(f.clone().add(Fe(d,p(0,-.16,-.05))),p(0,f.y-.12,.05),.5,.05),n.box(.62,.5,.05,"frame",p(0,f.y+.04,.03),null,.01);let m=l.clone().addScaledVector(a,c+.19).addScaledVector(o,-.42-0),_=-m.z/o.z+.04,x=m.clone().addScaledVector(o,_),y=x.clone().addScaledVector(o,2);return[-1,1].forEach(b=>{n.tube(x.clone().setX(b*.23),y.clone().setX(b*.23),.022,"steel"),n.beam(p(b*.3,x.y,.05),p(b*.3,y.y+.05,.05),.07,.06),n.beam(p(b*.3,y.y,.05),y.clone().setX(b*.3),.07,.07),n.foot(b*.3,x.y),n.foot(b*.3,y.y)}),n.box(.67,.07,.07,"frame",y,r,.01),n.box(.67,.07,.07,"frame",x.clone().add(p(0,0,.02)),r,.01),n.beam(p(0,f.y+.25,.05),p(0,x.y,.05),.1,.06),n.part(b=>{let w=(v,D,R=0)=>Fe(r,p(R,D,v));b.cushion(.4,.78,.08,w(.28,c),r),b.box(.36,.05,.74,"frame",w(.28,c+.12),r,.01),[-1,1].forEach(v=>{b.add(new Tt(.05,.12,8,26),"pad",w(s.su+.115,c-.13,v*.15),r),b.beam(w(s.su+.17,c+.06,v*.15),w(s.su+.15,c-.13,v*.15),.045,.045),[.02,.56].forEach(I=>b.tube(w(I,c+.14,v*.18),w(I,c+.19,v*.23),.03,"dark")),b.tube(w(s.su+.03,c+.1,v*.21),w(s.su+.03,c+.08,v*.3),.0145,"steel"),b.tube(w(s.su+.03,c+.09,v*.3),w(s.su+.03,-.12,v*.3),.0165,"rubber"),b.tube(w(.42,c+.14,v*.18),w(.42,c+.14,v*.56),.024,"steel");let D=new gt;D.position.copy(w(.42,c+.14,v*.42)),b.g.add(D);let R=new it(D);R.plate(0,.2,.045),R.plate(v*.05,.16,.036)})})},after:(i,e)=>i.to(e.hip)},lyingcurl:{pose(i,e){let n=p(0,.06,.62),s=p(0,n.y+e.TH*.998,.62-.02),r=se(3,112,i)*Xe,o=p(0,Math.cos(r),Math.sin(r)),a=s.clone().addScaledVector(o,e.SH);return{hip:n,T:88,C:86,neck:62,feet:vt(l=>({p:p(l*.1,a.y,a.z),pt:-8,pole:p(.02,.2,-1)})),hands:Ge({grab:p(.21,n.y-e.su-.02,.36),grip:Lt.neu,pole:p(1,.7,.1)}),kn:s,a:r,dir:o}},build(i,e,t){let n=new it(i),s=t(.5),r=s.hip.z-e.reach(s.hip,oh,_=>_.y>-.5&&_.y<.12&&Math.abs(_.x)<.14)+.012,o=s.kn;n.bench(-.52,o.y-.1,r,.36),n.beam(p(0,-.38,.06),p(0,o.y+.42,.06),.08,.06),n.rail(-.24,.24,o.y+.42,.035,.05,.07),[-1,1].forEach(_=>n.foot(_*.22,o.y+.42));let a=.235;[-1,1].forEach(_=>{let x=e.lastH["fist.L"].y;n.tube(p(_*.21,x-.06,.36),p(_*.21,x+.06,.36),.0165,"rubber"),n.tube(p(_*.21,x+.06,.36),p(_*.05,x+.08,.4),.013,"steel")}),n.rail(0,a+.02,o.y-.16,r-.13,.05,.05),n.beam(p(a,o.y-.16,r-.13),p(a,o.y,o.z),.04,.05),n.add(new Oe(.05,.05,.032,36),"dark",p(a+.02,o.y,o.z),fe(90)),n.add(new Oe(.028,.028,.038,28),"orange",p(a+.02,o.y,o.z),fe(90));let l=.33*e.SH*e.scale/.39,c=p(0,-Math.sin(s.a),Math.cos(s.a)),h=o.clone().addScaledVector(s.dir,l),d=e.reach(h,c,_=>Math.abs(_.clone().sub(h).dot(s.dir))<.05&&Math.abs(_.x)<.2)+.044,f=n.part(_=>{_.beam(p(a+.045,0,0),p(a+.0451,l,0),.035,.05),_.beam(p(a+.045,l,0),p(a+.0451,l,d+.02),.035,.045),_.tube(p(-.2,l,d),p(a+.045,l,d),.014,"steel"),_.add(new Tt(.044,.27,8,26),"pad",p(0,l,d),fe(90)),[-1,1].forEach(x=>_.add(new Oe(.03,.03,.012,28),"orange",p(x*.185,l,d),fe(90)))});f.position.copy(o);let m=n.stack(0,o.y+.72,1.3,10,4);return{lev:f,w:m}},after(i,e){i.lev.quaternion.copy(Se(e.a/Xe)),i.w(e.a/Xe*.004)}},rdlband:{pose(i,e){let t=Lr(i,e),n=et(e,t.hip,t.T);return{...t,fx:.115,hands:Ge({grab:Yi(e,n,.17,Math.min(n.y+.02,se(-.13,-.17,i))),grip:Lt.pro,pole:p(.5,1,-.2)})}},...Zi("feet")},curlband:{pose:uh(Lt.sup),...Zi("feet")},lateralband:{pose:Yd,...Zi("feet")},bandrow:{pose:(i,e)=>hh(i,e,0),...Zi("sole")},bandrowclose:{pose:(i,e)=>hh(i,e,1),...Zi("sole")},bandpull:{pose(i,e){let t=se(8,4,i),n={...fn(e,t),hip:p(0,.12,e.leg-.02),neck:se(-4,0,i)},s=et(e,n.hip,t);return{...n,hands:Ge({grab:It(p(.24,s.y-.4,s.z+e.arm*.72),p(.33,s.y-.14,s.z-.08),i),grip:Lt.pro,pole:p(.7,.2,-1)})}},...Zi("door")},pushdownband:{pose(i,e){let t={...fn(e,10),neck:4},n=et(e,t.hip,10),s=se(108,14,i)*Xe,r=n.clone().add(p(.03,.02,-e.UA+.005)),o=e.FA+.066;return{...t,hands:Ge({grab:r.clone().add(p(-.05,-Math.sin(s)*o,-Math.cos(s)*o)),grip:p(-1,0,-.6),pole:p(.1,1,-.6)})}},...Zi("door")},pullapart:{pose(i,e){let t=fn(e,1),n=et(e,t.hip,1),s=se(-10,84,i)*Xe,r=e.arm+.02;return{...t,hands:Ge({grab:n.clone().add(p(Math.sin(s)*r,-Math.cos(s)*r,-.05)),grip:p(0,0,1),pole:p(.6,.6,-.8),scap:se(.3,-.7,i)})}},build:i=>new it(i).line(.0095,"orange"),after(i,e,t){let n=t["fist.L"],s=t["fist.R"],r=n.clone().sub(s).normalize();i.set(s.clone().addScaledVector(r,-.05),n.clone().addScaledVector(r,.05))}}},Xs=-32,Zd=-14,vx=i=>{let e=Se(Xs),t=Fe(e,p(0,0,1)),n=p(0,-.42,.33),s=n.clone().addScaledVector(Fe(e,p(0,1,0)),.2);return{foot:n,hip:r=>s.clone().addScaledVector(t,Math.sqrt(Math.max(.05,r*r-.04)))}},Jd,Kd=i=>{Jd=i};var Pn={pro:p(-1,0,0),sup:p(1,0,0),neu:p(0,-1,0),up:p(0,0,1)},dh=(i,e=2,t=.12,n=0)=>({hip:p(0,n,i.leg-.014),T:e,neck:0,feet:Vn(t)}),Ur=(i=-6,e=.1,t=.5,n=-.33,s=.17)=>({hip:p(0,e,t),T:i,neck:i*.3,feet:Vn(s,n)});var $i={legpress:fa,calfpress:{sled:1,pose(i,e){let t=p(0,.3,.42),n=p(0,-.7071,.7071),s=p(0,.7071,.7071),r=t.clone().addScaledVector(n,e.leg-.069-.012).addScaledVector(s,.02),o=se(-22,38,i),a=Se(-135+o),l=r.clone().add(Fe(a,p(0,-.105,-.069)));return{...fa.pose(0),feet:vt(c=>({p:p(c*.115,r.y,r.z),q:fe(c*6).premultiply(a),toe:-o,pole:p(.2,.7,.7)})),at:l.addScaledVector(s,-.045+.2)}},build(i,e,t){return fa.build(i,e,t)},after:(i,e)=>i(e)},hipthrust:{pose(i,e){let t=se(33,-2,i)*Xe,n=p(0,.36,.525),s=n.clone().add(p(0,-Math.cos(t)*e.su,-Math.sin(t)*e.su)),r=-90+t/Xe,o=Fe(Se(r),p(0,-1,0)),a=Fe(Se(r),p(0,0,-1)),l=s.clone().addScaledVector(o,.135).addScaledVector(a,-.02);return{hip:s,T:r,C:r-3,neck:se(-30,-58,i),feet:vt(c=>({p:p(c*.17,-.42,.069),q:fe(c*14),pole:p(.3,-.6,1)})),hands:Ge({grab:l.clone().add(p(.3,0,0)),grip:Pn.pro,pole:p(1,.5,-.5)}),c:l}},build(i,e,t){let n=new Ft(i),s=t(1),r=.525-e.reach(p(0,.36,.525),p(0,0,-1),l=>l.y>.18&&l.y<.5&&Math.abs(l.x)<.2)+.006,o=.36;return n.cushion(1,.36,.085,p(0,o,r),Se(-90)),[-.36,.36].forEach(l=>{n.post(l,o,.05,r-.09,.07,.07),n.box(.07,.5,.05,"frame",p(l,o,.04),null,.01),n.foot(l,o-.21),n.foot(l,o+.21)}),n.rail(-.36,.36,o,.17,.06,.05),n.rail(-.42,.42,o,r-.115,.05,.06),n.part(l=>{l.tube(p(-.66,0,0),p(.66,0,0),.0145,"steel"),[-1,1].forEach(c=>{l.tube(p(c*.66,0,0),p(c*1.02,0,0),.025,"steel"),l.add(new Oe(.036,.036,.022,28),"steel",p(c*.665,0,0),fe(90)),l.plate(c*.705,.225,.05),l.plate(c*.75,.16,.034),l.add(new Oe(.038,.038,.03,28),"orange",p(c*.79,0,0),fe(90))}),l.add(new Oe(.043,.043,.36,32),"pad",p(0,0,0),fe(90)),[-1,1].forEach(c=>l.add(new Oe(.0435,.0435,.012,32),"orange",p(c*.174,0,0),fe(90)))})},after:(i,e)=>i.to(e.c)},split:{pose(i,e){let t=p(0,se(.05,.13,i),se(e.leg-.045,.5,i)),n=se(6,15,i),s=et(e,t,n);return{hip:t,T:n,neck:n*.25,feet:{L:{p:p(.1,-.26,.069),q:fe(4),pole:p(.1,-1,.1)},R:{p:p(-.1,.6,.5),q:Se(172),toe:0,pole:p(.05,-1,-.6)}},hands:Ge({grab:s.clone().add(p(.07,0,-e.arm-.05)),grip:Pn.neu,pole:p(.4,1,-.2)})}},build(i,e,t){let n=new Ft(i);t(.5);let s=-e.reach(p(-.1,.63,.5),p(0,0,-1),o=>o.y>.6&&o.x<-.02&&o.z<.6&&o.y<.95)+.5+.004,r=new gt;return i.add(r),r.position.set(0,.72,0),r.rotation.z=Math.PI/2,new Ft(r).bench(-.45,.45,s),n.dbs(1.05)},after:(i,e,t)=>i(t)},rdl:{pose(i,e){let t=se(3,73,i),n=p(0,se(0,.2,i),se(e.leg-.014,e.leg-.07,i)),s=et(e,n,t);return{hip:n,T:t,C:t-2,neck:t*.72,feet:Vn(.115),hands:Ge({grab:p(.17,Math.min(s.y+.02,se(-.13,-.15,i)),s.z-Math.sqrt(Math.max(.1,(e.arm+.055)**2-(s.y-Math.min(s.y+.02,se(-.13,-.15,i)))**2))),grip:p(-1,.25,0),pole:p(.5,1,-.2)})}},build(i){return new Ft(i).dbs(1.12)},after:(i,e,t)=>i(t)},legext:{kind:"ext"},legcurl:{kind:"curl"},kickback:{pose(i,e){let t=p(.02,0,e.leg-.02),n=se(-10,44,i)*Xe,s=e.leg-.069-.02,r=t.clone().add(p(-.12,Math.sin(n)*s,-Math.cos(n)*s));return{hip:t,T:24,C:20,neck:8,feet:{L:{p:p(.09,-.02,.069),q:fe(6),pole:p(.1,-1,.1)},R:{p:r,pt:-4,pole:p(.1,-1,-.3)}},hands:Ge({grab:p(.17,-.6,1.13),grip:Pn.pro,pole:p(.6,.6,-1)})}},build(i){let e=new Ft(i),t=e.tower(-.8,.13);e.tube(p(-.27,-.6,1.13),p(.27,-.6,1.13),.0165,"rubber"),[-1,1].forEach(s=>{e.tube(p(s*.27,-.6,1.13),p(s*.17,-.95,1.13),.0165,"steel"),e.add(new kn(.019,20,14),"orange",p(s*.27,-.6,1.13))});let n=e.part(s=>{s.add(new Oe(.052,.049,.07,32,1,!0),"pad",p(0,0,0),Se(90)),s.add(new Oe(.0525,.052,.012,32,1,!0),"orange",p(0,0,0),Se(90))});return{t,c:n}},after(i,e,t){let n=t["knee.R"].clone().sub(t["foot.R"]).normalize(),s=t["foot.R"].clone().addScaledVector(n,.075);i.c.to(s,xt(p(0,0,1),n)),i.t.pull(s.clone().add(p(0,-.05,0)))}},chestpress:{pose(i,e){let t=Ur(-8),n=et(e,t.hip,t.T),s=n.y-.13,r=n.y-(e.arm+.035),o=p(0,(s+r)/2,1.86),a=1.86-(n.z-.13),l=Math.asin((s-o.y)/a),c=Math.asin((r-o.y)/a),h=se(l,c,i);return{...t,hands:Ge({grab:p(se(.27,.235,i),o.y+Math.sin(h)*a,o.z-Math.cos(h)*a),grip:Pn.pro,pole:p(1,.45,-.55)}),a:h/Xe,P:o,R:a}},build(i,e,t){let n=new Ft(i),s=t(0),r=Vs(n,e,s),o=s.P,a=.56,l=n.stack(0,.94,1.9),c=.4;[-1,1].forEach(d=>{n.post(d*c,a,.05,o.z+.08,.07,.08),n.box(.07,1.2,.05,"frame",p(d*c,.32,.04),null,.01),n.foot(d*c,-.24),n.foot(d*c,.88),n.beam(p(d*c,a,o.z+.05),p(d*c,o.y-.05,o.z+.05),.07,.07),n.beam(p(d*c,a,o.z-.28),p(d*c,.14,o.z+.03),.05,.05),n.add(new Oe(.048,.048,.06,32),"dark",p(d*(c+.02),o.y,o.z-.02),fe(90))}),n.rail(-c,c,a,o.z+.05,.07,.08),n.rail(-c,c,.84,.04,.05,.07),n.beam(p(0,r.sy,.06),p(0,.86,.06),.08,.06),n.beam(r.bb(.6),p(0,a,1.25),.07,.055),n.rail(-c,c,a,1.25,.06,.06);let h=n.part(d=>{[-1,1].forEach(f=>{d.beam(p(f*.455,0,0),p(f*.455,1e-4,-s.R+0),.045,.06),d.tube(p(f*.45,0,-s.R),p(f*.34,0,-s.R),.013,"steel"),d.add(new Tt(.0165,.13,6,22),"rubber",p(f*.265,0,-s.R),fe(90)),d.add(new Oe(.021,.021,.012,24),"orange",p(f*.347,0,-s.R),fe(90))}),d.tube(p(-.47,0,0),p(.47,0,0),.022,"steel")});return h.position.copy(o).add(p(0,0,0)),{arm:h,lift:l,a0:t(0).a}},after(i,e){i.arm.quaternion.copy(Se(e.a)),i.lift(Math.abs(e.a-i.a0)*.012)}},shoulderpress:{pose(i,e){let t=Ur(-7),n=et(e,t.hip,t.T),s=p(0,.72,n.z+.3),r=n.z+.12,o=n.z+e.arm+.03,a=n.y-.05,l=Math.hypot(s.y-a,r-s.z),c=Math.asin((r-s.z)/l),h=Math.asin((o-s.z)/l),d=se(c,h,i);return{...t,hands:Ge({grab:p(se(.27,.235,i),s.y-Math.cos(d)*l,s.z+Math.sin(d)*l),grip:Pn.pro,pole:p(1,-.2,-1)}),a:-(d-c)/Xe,c0:p(.27,a,r),P:s}},build(i,e,t){let n=new Ft(i),s=t(0),r=Vs(n,e,s,{back:.74}),o=s.P,a=n.stack(0,1,1.72);[-1,1].forEach(c=>{n.post(c*.4,o.y,.05,o.z+.06,.07,.08),n.box(.07,1.3,.05,"frame",p(c*.4,.4,.04),null,.01),n.foot(c*.4,-.2),n.foot(c*.4,1),n.add(new Oe(.05,.05,.05,32),"dark",p(c*.46,o.y,o.z),fe(90))}),n.rail(-.4,.4,o.y,.62,.07,.07),n.beam(p(0,r.sy,.06),p(0,1,.06),.08,.06),n.beam(r.bb(.5),p(0,o.y,.62),.07,.055),n.rail(-.36,.36,1,.04,.05,.07);let l=n.part(c=>{let h=s.c0.clone().sub(o).setX(0);[-1,1].forEach(d=>{c.beam(p(d*.47,0,0),p(d*.47,h.y+.02,h.z),.05,.065),c.tube(p(d*.47,h.y,h.z),p(d*.35,h.y,h.z),.013,"steel"),c.add(new Tt(.0165,.13,6,22),"rubber",p(d*.265,h.y,h.z),fe(90)),c.add(new Oe(.021,.021,.012,24),"orange",p(d*.347,h.y,h.z),fe(90))}),c.tube(p(-.49,0,0),p(.49,0,0),.024,"steel")});return l.position.copy(o),{arm:l,lift:a}},after(i,e){i.arm.quaternion.copy(Se(e.a)),i.lift(Math.abs(e.a)*.0085)}},pecdeck:{rear:0},rearfly:{rear:1},pulldown:{pose(i,e){let t=se(-2,-15,i),n={...Ur(t,.12,.5,-.3,.15),neck:se(-14,-10,i)},s=et(e,n.hip,t);return{...n,hands:Ge({grab:It(p(.36,s.y-.1,s.z+e.arm-.03),p(.36,s.y-.2,s.z-.02),i),grip:Pn.pro,pole:p(.55,.1,-1)})}},build(i,e,t){let n=new Ft(i),s=t(.5),r=Vs(n,e,s,{noback:1}),o=s.hip.z+e.reach(s.hip,p(0,0,1),h=>h.y<-.12&&h.y>-.24&&h.z<.8)+.055,a=n.stack(0,-.95,2.1);n.box(.07,.95,.07,"frame",p(0,-.5,2.12),null,.01),[-1,1].forEach(h=>n.add(new Tt(.052,.13,8,26),"pad",p(h*.14,-.18,o),fe(90))),n.tube(p(-.26,-.18,o),p(.26,-.18,o),.012,"steel"),n.post(0,-.42,.05,o-.06,.07,.07),n.beam(p(0,-.42,o-.08),p(0,-.18,o),.05,.04),n.beam(p(0,r.sy,.05),p(0,-.86,.05),.09,.06),n.rail(-.24,.24,r.sy+.12,.035,.05,.07),[-1,1].forEach(h=>n.foot(h*.22,r.sy+.12)),n.add(new Oe(.045,.045,.028,32),"dark",p(0,-.08,2.04),fe(90)),[-1,1].forEach(h=>n.box(.008,.08,.12,"steel",p(h*.024,-.08,2.06),null,.003));let l=n.part(h=>{h.tube(p(-.3,0,0),p(.3,0,0),.0145,"steel"),[-1,1].forEach(d=>{let f=p(d*.3,0,0),m=p(d*.52,0,-.1);h.tube(f,m,.0145,"steel"),h.add(new kn(.0145,20,14),"steel",f);let _=It(f,m,.3),x=It(f,m,.95);h.tube(_,x,.0175,"rubber"),h.add(new Oe(.02,.02,.012,24),"orange",_,xt(p(0,1,0),x.clone().sub(_)))}),h.box(.02,.012,.06,"steel",p(0,0,.035),null,.004)}),c=n.line(.0055,"cable");return{bar:l,c,lift:a}},after(i,e,t){let n=rn(t);n.z+=.028,i.bar.to(n),i.c.set(n.clone().add(p(0,0,.06)),p(0,-.12,2.04)),i.z??=n.z,i.z=Math.max(i.z,n.z),i.lift(i.z-n.z)}},rowwide:{wide:1},rowclose:{wide:0},lateralcable:{pose(i,e){let t=dh(e,2),n=et(e,t.hip,2),s=se(-14,86,i)*Xe,r=e.arm+.028;return{...t,hands:{L:{grab:n.clone().add(p(Math.sin(s)*r,-.13-.02*i,-Math.cos(s)*r+.01)),grip:p(-.1,-1,.05),pole:p(.15,1,-.25)},R:{p:p(-.165,.02,t.hip.z+.07),flat:{dir:p(-.35,-.8,-.35),n:p(-1,0,-.2)},pole:p(1,.55,0)}}}},build(i,e,t){let n=new gt;i.add(n),n.rotation.z=-Math.PI/2,n.position.set(0,-.13,0),n.updateMatrixWorld(!0);let s=new Ft(n).tower(-.78,.14),r=new Ft(i).part(o=>Mx(o));return{t:s,d:r,h:n}},after(i,e,t){let n=t["fist.L"],s=i.h.localToWorld(i.t.P.clone()),r=s.clone().sub(n).normalize(),o=n.clone().addScaledVector(r,.075);i.d.to(n,new je().setFromRotationMatrix(bx(t["kn.L"],r))),i.t.pull(i.h.worldToLocal(o))}},curlcable:{pose(i,e){let t=dh(e,2),n=et(e,t.hip,2),s=se(8,138,i)*Xe,r=n.clone().add(p(.035,0-.03*i,-e.UA+.005)),o=e.FA+.066;return{...t,hands:Ge({grab:r.clone().add(p(-0,-Math.sin(s)*o,-Math.cos(s)*o)),grip:Pn.sup,pole:p(.12,1,-.6)})}},build(i){let e=new Ft(i);return{t:e.tower(-.85,.13),b:e.part(t=>{t.tube(p(-.27,0,0),p(.27,0,0),.0145,"steel"),[-1,1].forEach(n=>{t.tube(p(n*.13,0,0),p(n*.27,0,0),.0172,"rubber"),t.add(new Oe(.02,.02,.012,24),"orange",p(n*.27,0,0),fe(90))})})}},after(i,e,t){let n=rn(t);i.b.to(n),i.t.pull(n)}},pushdown:{pose(i,e){let t={...dh(e,9),neck:4},n=et(e,t.hip,9),s=se(108,14,i)*Xe,r=n.clone().add(p(.03,.02,-e.UA+.005)),o=e.FA+.066;return{...t,hands:Ge({grab:r.clone().add(p(-.02,-Math.sin(s)*o,-Math.cos(s)*o)),grip:Pn.pro,pole:p(.1,1,-.6)})}},build(i){let e=new Ft(i);return{t:e.tower(-.68,1.9),b:e.part(t=>{[-1,1].forEach(n=>{let s=p(0,0,.055),r=p(n*.24,0,-.02);t.tube(s,r,.0145,"steel"),t.tube(It(s,r,.45),r,.0175,"rubber"),t.add(new Oe(.02,.02,.012,24),"orange",r,xt(p(0,1,0),r.clone().sub(s)))}),t.add(new kn(.0145,20,14),"steel",p(0,0,.055)),t.box(.02,.012,.05,"steel",p(0,0,.08),null,.004)})}},after(i,e,t){let n=rn(t);i.b.to(n),i.t.pull(n.clone().add(p(0,0,.1)))}}},bx=(i,e)=>{let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=p(0,0,0).crossVectors(n,t);return new Ye().makeBasis(t,s,n)};function Mx(i){i.add(new Tt(.0165,.1,6,22),"rubber",p(0,0,0),fe(90)),[-1,1].forEach(e=>{i.tube(p(e*.062,0,0),p(0,0,.075),.005,"steel"),i.add(new Oe(.02,.02,.01,24),"orange",p(e*.06,0,0),fe(90))})}for(let i of["legext","legcurl"]){let e=i==="legext";$i[i]={pose(t,n){let s=p(0,.16,.6),r=p(0,s.y-n.TH*.998,s.z+.02),o=(e?se(96,5,t):se(6,106,t))*Xe,a=.1,l=p(0,-Math.cos(o),-Math.sin(o)),c=r.clone().addScaledVector(l,n.SH);return{hip:s,T:-14,C:-12,neck:0,feet:vt(h=>({p:p(h*a,c.y,c.z),pt:e?-4:-10,pole:p(.03,-.35,1)})),hands:Ge({grab:p(.255,.05,.6),grip:p(0,-.75,.65),pole:p(.7,1,-.2)}),kn:r,a:o,dir:l}},build(t,n,s){let r=new Ft(t),o=s(.5),a=Vs(r,n,o,{seat:.42,sy:-.03,back:.6}),l=o.kn,c=r.stack(0,.86,1.5,12,4);r.beam(p(0,-.18,.05),p(0,.86,.05),.09,.06),r.rail(-.3,.3,-.18,.035,.05,.08),[-1,1].forEach(b=>r.foot(b*.28,-.18)),r.beam(a.bb(.4),p(0,.76,.05),.06,.055),r.beam(p(0,a.sy+.08,a.sz-.12),p(0,l.y+.1,a.sz-.12),.08,.05);let h=.235;[-1,1].forEach(b=>{r.beam(p(b*.2,a.sy-.02,a.sz-.13),p(b*.2,l.y+.03,l.z-.12),.04,.05),b>0&&r.beam(p(b*h,l.y+.14,l.z-.13),p(b*h,l.y,l.z),.04,.06)}),r.rail(-.22,.24,a.sy-.02,a.sz-.13,.05,.05),r.add(new Oe(.055,.055,.03,36),"dark",p(h+.02,l.y,l.z),fe(90)),r.add(new Oe(.03,.03,.036,28),"orange",p(h+.02,l.y,l.z),fe(90));let d=n.lastH;["L","R"].forEach(b=>{let w=d["fist."+b],v=d["kn."+b].clone();v.z<0&&v.negate();let D=w.clone().addScaledVector(v,-.09);r.add(new Tt(.0165,.11,6,22),"rubber",w.clone().addScaledVector(v,-.012),xt(p(0,1,0),v)),r.add(new Oe(.02,.02,.012,24),"orange",w.clone().addScaledVector(v,-.075),xt(p(0,1,0),v)),r.tube(D.clone().addScaledVector(v,.02),p(Math.sign(w.x)*.2,D.y+.02,a.sz-.12),.012,"steel")});let f=e?-1:1,m=.33*n.SH*n.scale/.39,_=p(0,Math.sin(o.a),-Math.cos(o.a)).multiplyScalar(e?-1:1),x=l.clone().addScaledVector(o.dir,m),y=n.reach(x,_,b=>Math.abs(b.clone().sub(x).dot(o.dir))<.05&&Math.abs(b.x)<.2)+.046;if(!e){let b=l.z+n.reach(l,p(0,0,1),w=>Math.abs(w.y-l.y-.12)<.06&&Math.abs(w.x)<.2)+.052;r.add(new Tt(.05,.28,8,26),"pad",p(0,l.y+.12,b),fe(90)),r.tube(p(-.21,l.y+.12,b),p(.24,l.y+.12,b),.012,"steel"),r.tube(p(.24,l.y+.12,b),p(.235,l.y+.05,l.z-.02),.014,"steel")}let g=r.part(b=>{let w=p(h+.045,-m*1.02,0);b.beam(p(w.x,0,0),w,.035,.055);let v=p(0,-m,e?y:-y);b.beam(p(w.x,-m,0),p(w.x+1e-4,v.y,v.z+(e?.02:-.02)),.035,.05),b.tube(p(-.2,v.y,v.z),p(w.x,v.y,v.z),.014,"steel"),b.add(new Tt(.046,.27,8,26),"pad",p(0,v.y,v.z),fe(90)),[-1,1].forEach(D=>b.add(new Oe(.03,.03,.012,28),"orange",p(D*.187,v.y,v.z),fe(90)))});return g.position.copy(l),{lev:g,lift:c}},after(t,n){t.lev.quaternion.copy(Se(n.a/Xe));let s=n.a/Xe;t.lift((e?96-s:s-6)*.0045)}}}for(let i of["pecdeck","rearfly"]){let e=i==="rearfly",t=e?-.62:.66;$i[i]={pose(n,s){let r=e?{...Ur(5,.1,.5,-.22,.24),neck:2}:Ur(-5),o=et(s,r.hip,r.T),a=(e?se(-6,86,n):se(84,-15,n))*Xe,l=s.arm+(e?-.03:-.026),c=p(s.sx+.02,o.y-0,0);return{...r,hands:Ge({grab:c.clone().add(p(Math.sin(a)*l,-Math.cos(a)*l,o.z-.06)),grip:Pn.up,pole:e?p(1,.55,-.35):p(1,.8,-.35)}),c,A:a,r:l,z:o.z-.06}},build(n,s,r){let o=new Ft(n),a=r(.4),l=Vs(o,s,a,e?{noback:1}:{}),c=1.72;if(e){let f=Se(5),m=Fe(f,p(0,-1,0)),_=Fe(f,p(0,0,1)),x=s.reach(a.hip,m,g=>{let b=g.clone().sub(a.hip).dot(_);return b>.2&&b<.46&&Math.abs(g.x)<.1})-.006,y=a.hip.clone().addScaledVector(m,x).addScaledVector(_,.32);o.cushion(.26,.4,.08,y,f.clone().multiply(fe(180))),o.beam(y.clone().addScaledVector(m,.13).addScaledVector(_,-.12),p(0,t+.02,y.z-.2),.06,.055)}let h=o.stack(0,t+(e?-.2:.2),c+.16);return o.post(0,t,.05,c+.16,.09,.08),o.beam(p(0,l.sy,.05),p(0,t,.05),.09,.06),o.rail(-.3,.3,l.sy+(e?.12:-.12),.035,.05,.08),[-1,1].forEach(f=>o.foot(f*.28,l.sy+(e?.12:-.12))),o.beam(p(0,t,c+.13),p(0,a.c.y,c+.13),.09,.07),o.rail(-a.c.x-.05,a.c.x+.05,a.c.y,c+.1,.07,.09),e||o.beam(l.bb(.6),p(0,t,1.2),.06,.05),[-1,1].forEach(f=>o.add(new Oe(.045,.045,.05,32),"dark",p(f*a.c.x,a.c.y,c+.05),Se(90))),{arms:[1,-1].map(f=>{let m=o.part(_=>{_.beam(p(0,.02,0),p(1e-4,-a.r-0,0),.05,.05),_.box(.045,.045,c-a.z-.09,"frame",p(0,-a.r,-(c-a.z-.09)/2),null,.008),_.tube(p(0,-a.r,-(c-a.z-.1)),p(0,-a.r,-(c-a.z+.085)),.0135,"steel"),_.add(new Tt(.0168,.115,6,22),"rubber",p(0,-a.r,-(c-a.z)),Se(90)),_.add(new Oe(.021,.021,.012,24),"orange",p(0,-a.r,-(c-a.z-.074)),Se(90))});return m.position.set(f*a.c.x,a.c.y,c),[f,m]}),lift:h}},after(n,s){n.arms.forEach(([o,a])=>a.quaternion.copy(fe(o*s.A/Xe)));let r=s.A/Xe;n.lift((e?r+6:84-r)*.0042)}}}for(let i of["rowwide","rowclose"]){let e=i==="rowwide";$i[i]={pose(t,n){let s=se(13,-6,t),r=p(0,.36,.53),o=et(n,r,s);return{hip:r,T:s*.6,C:s,neck:0,feet:vt(a=>({p:p(a*.14,-.31,.36),q:Se(-62).multiply(fe(a*6)),pole:p(.12,-.3,1)})),hands:Ge({grab:e?It(p(.33,o.y-n.arm-.01,o.z-.12),p(.35,o.y-.17,o.z-.11),t):It(p(.038,o.y-n.arm-0,o.z-.19),p(.038,o.y-.2,o.z-.285),t),grip:e?Pn.pro:Pn.up,pole:e?p(1,.5,-.12):p(.2,.5,-1),scap:se(.4,-.7,t)})}},build(t,n,s){let r=new Ft(t),o=s(.5),a=o.hip.z-n.reach(o.hip,p(0,0,-1),f=>Math.abs(f.x)<.2&&f.y>o.hip.y-.12)+.008;r.bench(.1,.62,a,.3),r.beam(p(0,.24,.07),p(0,-1,.07),.08,.06);let l=Se(-62),c=p(0,-.31,.36).add(Fe(l,p(0,-.055,-.069-.012)));[-1,1].forEach(f=>{r.box(.15,.3,.022,"tread",p(f*.15,c.y,c.z),l,.006),r.box(.155,.02,.05,"orange",p(f*.15,c.y,c.z).add(Fe(l,p(0,.152,.004))),l,.004),r.beam(p(f*.15,c.y-.03,c.z-.04),p(f*.05,-.55,.08),.05,.05)}),r.rail(-.2,.2,c.y-.06,c.z-.03,.05,.05);let h=r.tower(-1.12,.78),d=r.part(f=>{e?(f.tube(p(-.3,0,0),p(.3,0,0),.0145,"steel"),[-1,1].forEach(m=>{f.tube(p(m*.24,0,0),p(m*.46,0,0),.0172,"rubber"),f.add(new Oe(.02,.02,.012,24),"orange",p(m*.46,0,0),fe(90))}),f.box(.02,.07,.012,"steel",p(0,-.035,0),null,.004)):[-1,1].forEach(m=>{f.add(new Tt(.0165,.1,6,22),"rubber",p(m*.042,0,0),Se(90)),[-1,1].forEach(_=>{f.tube(p(m*.042,0,_*.062),p(0,-.1,0),.006,"steel"),f.add(new Oe(.02,.02,.01,24),"orange",p(m*.042,0,_*.06),Se(90))})})});return{t:h,b:d}},after(t,n,s){let r=rn(s);t.b.to(r),t.t.pull(r.add(p(0,e?-.07:-.1,0)))}}}Kd($i.hipthrust);Object.assign($i,si,$d);var rt=(i,e)=>({...i,...e,tap:{...i.tap,...e.tap||{}}}),Ji=(i,e,t)=>i.steps.map((n,s)=>s===e?t.concat(n.slice(t.length)):n),Qd=i=>{let e=(t,n)=>[n].concat(t.steps.slice(1));return{goblet:rt(i.squat,{name:"Goblet squat",kg:"2,5",feel:["Easy. Dumbbell close to your chest.","Warm. Your thighs are working.","It BURNS now. Three seconds down, every rep.","HARD. Chest UP. These two count."],steps:e(i.squat,["Hold it close to your chest","Two hands, one dumbbell.","fist.L",40,12,2.4,0])}),frontsquat:rt(i.squat,{name:"Dumbbell front squat",kg:"1\u20132,5",feel:["Easy. Dumbbells on your shoulders.","Warm. Your thighs are working.","It BURNS now. Elbows UP, every rep.","HARD. Chest UP. These two count."],steps:e(i.squat,["Dumbbells on your shoulders","Elbows up in front.","fist.L",50,10,2.4,0])}),cablesquat:rt(i.squat,{name:"Cable goblet squat",kg:"2,5\u20135",view:[62,9,5,0,-.2,.86],steps:e(i.squat,["Low pulley, one step back","Hold the bar close to your chest.","fist.L",60,12,2.8,0])}),hipthrustdb:rt(i.hipthrust,{name:"Dumbbell hip thrust",kg:"2,5"}),stepup:rt(i.lunge,{name:"Step-up",kg:"1\u20132,5",first:"",go:"Step up",view:[58,9,5.6,0,-.06,1.16],feel:["Easy. Whole foot on the step.","Warm. The top leg does the work.","It BURNS now. Don\u2019t jump off the floor.","HARD. Push through that heel."],steps:[["Whole foot on the step","Not only your toes.","foot.L",76,10,2,0],["Lean forward a little","Weight on the top foot.","root",84,6,3.2,.1],["Push through that heel","Stand all the way up.","knee.L",78,8,2.4,.5],["Come down slowly","Finish all your reps, then change legs.","root",70,8,3.8,.7]],tap:{quads:"The top leg. This is where it must BURN."}}),lungedb:rt(i.lunge,{name:"Dumbbell reverse lunge",kg:"1\u20132,5",steps:e(i.lunge,["Stand tall","Dumbbells at your sides.","root",50,6,3.4,0])}),calfdb:rt(i.calf,{name:"Dumbbell calf raise",kg:"2,5",view:[112,7,5.1,0,-.04,1],feel:["Easy. Stand near a wall.","Warm. Go as HIGH as you can.","It BURNS now. Don\u2019t bounce.","HARD. Big stretch, then all the way up."],steps:Ji(i.calf,1,["Dumbbells at your sides","Stand near a wall so you don\u2019t fall.","fist.L",90,10,2.4,.2])}),floorpress:rt(i.chestpress,{name:"Dumbbell floor press",kg:"1\u20132,5",view:[58,24,4.6,0,.12,.34],feel:["Easy. Elbows a little in, not straight out.","Warm. Your chest is pushing.","It BURNS now. Touch the floor softly.","HARD. Push the ceiling away."],steps:[["Lie down, knees bent","Feet flat on the floor.","root",80,16,3.2,0],["Upper arms on the floor","Elbows halfway out, not straight to the side.","elbow.L",30,34,2.4,0],["Push straight up","Dumbbells over your chest.","fist.L",70,14,2.6,1],["Lower them slowly","Until your upper arms touch the floor.","elbow.L",56,14,2.4,.3]]}),onearm:rt(i.onearmbag,{name:"One-arm dumbbell row",kg:"2,5",steps:Ji(i.onearmbag,1,["Arm long","Let the dumbbell hang."])}),bentrow:rt(i.bagrow,{name:"Bent-over dumbbell row",kg:"1\u20132,5",steps:[["Dumbbells under your shoulders","Palms facing you.","fist.L",60,8,2.2,0],["Hips back, back flat","Look at the floor in front of you.","root",88,8,2.9,.1],["Elbows up and back","Pull towards your ribs.","elbow.L",104,16,2.4,1],["Lower them slowly","Until your arms are long.","fist.L",80,8,2.4,0]]}),dbpress:rt(i.shoulderpress,{name:"Dumbbell shoulder press",kg:"1\u20132,5",view:[32,7,5.2,0,0,1.02],feel:["Easy. Tummy tight, stand tall.","Warm. Your shoulders are pushing.","It BURNS now. Slow back to your ears.","HARD. Straight UP. Don\u2019t lean back."],steps:[["Dumbbells next to your ears","Palms facing forward.","fist.L",24,6,2.4,0],["Elbows under your hands","A little in front of you.","elbow.L",50,6,2.2,0],["Push straight up","Arms almost straight.","fist.L",24,4,3,1],["Tummy tight","If your back bends, go lighter.","root",88,6,3.4,.6]]}),lateral:rt(i.lateralbottle,{name:"Dumbbell lateral raise",kg:"1",steps:Ji(i.lateralbottle,0,["Two light dumbbells","This one doesn\u2019t need much weight."])}),rearflydb:rt(i.rearflybottle,{name:"Dumbbell rear delt fly",kg:"1",steps:Ji(i.rearflybottle,0,["Hips back, back flat","Dumbbells hang under your shoulders."])}),curldb:rt(i.curlbag,{name:"Dumbbell curl",kg:"1\u20132,5",steps:[["Palms facing up","Dumbbells at your sides.","fist.L",30,20,2,.1],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",64,8,2.2,.5],["Curl all the way up","Squeeze for one second.","elbow.L",50,8,2.2,1],["Lower for two seconds","If your back moves, go lighter.","root",80,6,3.4,.3]],tap:{forearms:"They hold the dumbbells."}}),hammer:rt(i.curlbag,{name:"Hammer curl",kg:"1\u20132,5",heat:{biceps:1,forearms:.7},steps:[["Palms facing each other","Like you\u2019re holding two hammers.","fist.L",30,14,2,.1],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",64,8,2.2,.5],["Curl all the way up","Thumbs to your shoulders.","elbow.L",50,8,2.2,1],["Lower for two seconds","If your back moves, go lighter.","root",80,6,3.4,.3]],tap:{forearms:"They work hard on this one."}}),overhead:rt(i.pushdown,{name:"Overhead dumbbell extension",kg:"1\u20132,5",go:"Push up",first:"",view:[68,6,5.2,0,0,1.06],feel:["Easy. Elbows point forward.","Warm. The back of your arms is stretching.","It BURNS now. Slow behind your head.","HARD. Only your hands move."],steps:[["One dumbbell, two hands","Hold it behind your head.","fist.L",100,10,2.4,0],["Elbows point forward","Close to your ears.","elbow.L",60,8,2.4,0],["Straighten your arms","Until the dumbbell is above you.","fist.L",76,4,2.8,1],["Tummy tight","Don\u2019t arch your back.","root",90,6,3.6,.5]],tap:{triceps:"The main muscle. Big STRETCH at the bottom."}}),bridgedb:rt(i.bridge,{name:"Dumbbell glute bridge",dose:"3 sets of 10\u201312 reps",kg:"2,5",side:0,hot:["thigh_l","thigh_r","pelvis"],feel:["Easy. Push through your heels.","Warm. Your glutes are working.","It BURNS now. Hold every rep at the top.","HARD. Hips all the way UP."],steps:[["Lie on your back","Feet flat, close to your bum.","knee.L",70,14,2.6,0],["Dumbbell on your hips","Hold it so it doesn\u2019t roll.","fist.L",74,14,2.4,0],["Drive through your heels","Hips up until your body is one line.","root",82,6,2.8,1],["Squeeze for one second","Then lower slowly.","root",100,8,2.6,1]],tap:{glutes:"The main muscle. Squeeze HARD at the top."}}),rowfloor:rt(i.rowclose,{name:"Seated row on the floor",view:[66,12,5,0,-.2,.5],steps:[["Sit on the floor","Feet on the plate, knees a little bent.","foot.L",60,16,2.4,0],["Chest tall","Don\u2019t round your back.","root",86,8,2.8,.1],["Elbows close to your sides","Pull to your belly button.","elbow.L",70,14,2.3,1],["Back slowly","Until your arms are long.","fist.L",76,10,2.6,.1]]}),benchpress:rt(i.chestpress,{name:"Lying chest press",view:[62,16,5.2,0,.24,.7],steps:[["Lie flat, feet on the floor","Hands in line with your chest.","root",80,14,3.2,0],["Shoulders back and down","Chest up.","elbow.L",40,24,2.4,0],["Push straight up","Don\u2019t lock your elbows.","fist.L",70,12,2.6,1],["Lower it slowly","Until you feel the stretch.","elbow.L",56,14,2.4,.3]]}),pullover:rt(i.pulldown,{name:"Dumbbell pullover",kg:"1",first:"slow",go:"Pull",hold:"",view:[70,15,5,0,.22,.42],feel:["Easy. Arms almost straight.","Warm. The sides of your back are pulling.","It BURNS now. Slow behind your head.","HARD. Pull with your back, not your arms."],steps:[["Lie down, knees bent","Two light dumbbells over your chest.","fist.L",70,14,3,0],["Lower back stays down","Tummy tight.","root",84,10,2.8,.3],["Slow behind your head","Stop when you feel the stretch.","fist.L",60,16,2.8,1],["Pull back over your chest","Elbows stay a little bent.","elbow.L",74,12,2.6,.4]],tap:{back:"The main muscle. Feel it under your arms."}}),ohpbag:rt(i.shoulderpress,{name:"Backpack shoulder press",kg:"",view:[40,7,5.2,0,-.04,1.04],feel:["Easy. Tummy tight, stand tall.","Warm. Your shoulders are pushing.","It BURNS now. Slow back to your chest.","HARD. Straight UP. Don\u2019t lean back."],steps:[["Fill the bag","Start light. A few books.","fist.L",40,8,2.4,0],["Hold it by the sides","In front of your chest.","elbow.L",40,10,2.4,0],["Push straight up","Arms almost straight.","head",30,4,3.4,1],["Tummy tight","If your back bends, take a book out.","root",88,6,3.4,.6]]}),towelcurl1:rt(i.towelcurl,{name:"One-leg towel curl",dose:"3 sets of 10\u201312 each side",side:1,steps:Ji(i.towelcurl,0,["One heel on a towel","Other leg up in the air."])}),pullthrough:rt(i.rdlbag,{name:"Cable pull-through",kg:"2,5\u20135",go:"Hips forward",heat:{glutes:1,hamstrings:.8,back:.1},view:[66,9,5,0,.3,.86],feel:["Easy. Push your hips BACK to the pulley.","Warm. Feel the stretch behind your thighs.","It BURNS now. Arms stay long.","HARD. Stand tall and squeeze your glutes."],steps:[["Back to the low pulley","Rope between your legs. One big step forward.","fist.L",70,12,3,0],["Hips go BACK","Not down. This is not a squat.","root",90,6,2.8,.8],["Arms stay long","Your hips do the work, not your arms.","fist.L",70,8,2.4,1],["Squeeze at the top","Stand tall. Don\u2019t lean back.","root",80,6,3.2,0]],tap:{glutes:"The main muscle. Squeeze to stand up."}}),rdlcable:rt(i.rdlbag,{name:"Cable Romanian deadlift",kg:"2,5\u20135",view:[70,8,5,0,-.2,.86],steps:Ji(i.rdlbag,3,["Bar close to your legs","Stop when your hamstrings are tight."])}),upright:rt(i.lateralbottle,{name:"Cable upright row",kg:"2,5",heat:{shoulders:1,traps:.5,biceps:.2},go:"Pull up",view:[36,8,5,0,-.1,.9],feel:["Easy. Lead with your elbows.","Warm. Your shoulders are on.","It BURNS now. Slow all the way down.","HARD. Elbows to your shoulders, not higher."],steps:[["Low pulley, stand close","Hands a little apart on the bar.","fist.L",40,10,2.4,0],["Elbows go up first","The bar stays close to you.","elbow.L",30,8,2.4,.6],["Stop at chest height","Elbows no higher than your shoulders.","elbow.L",10,6,2.6,1],["Lower it slowly","Don\u2019t let the weights drop.","fist.L",60,8,2.4,.2]],tap:{shoulders:"The main muscle. Lead with your elbows.",traps:"They help you lift."}}),facepull:rt(i.rearflybottle,{name:"Face pull",kg:"2,5",go:"Pull",view:[58,9,5.2,0,-.22,1.06],feel:["Easy. Pull to your FACE, not your chest.","Warm. The back of your shoulders is on.","It BURNS now. Elbows stay HIGH.","HARD. Hands next to your ears."],steps:[["High pulley, step back","Rope in both hands, arms long.","fist.L",70,8,3,0],["Pull to your face","Elbows high and wide.","elbow.L",40,12,2.4,.7],["Hands next to your ears","Squeeze your shoulder blades.","head",30,10,2.8,1],["Back slowly","Don\u2019t let the weights drop.","fist.L",74,8,2.8,.2]]}),hack:rt(i.legpress,{name:"Hack squat",kg:"5\u201310",view:[62,10,5.4,0,.16,.86],steps:[["Back FLAT on the pad","Shoulders under the pads.","root",82,8,3,.2],["Feet shoulder width","A little forward, toes slightly out.","foot.L",30,20,2.2,.3],["Down slowly","Until your thighs are flat with the plate.","knee.L",84,8,2.6,1],["Push through your whole foot","Don\u2019t lock your knees.","foot.L",76,8,2,.3]]}),lyingcurl:rt(i.legcurl,{name:"Leg curl",view:[66,12,5,0,.3,.62],go:"Curl",steps:[["Lie on your tummy","Knees just past the end of the bench.","knee.L",80,12,2.4,0],["Pad above your heels","Not on your calves.","foot.L",70,14,1.9,.1],["Heels to your bum","Hips stay down.","foot.L",84,10,2.4,1],["Lower them slowly","Don\u2019t let the weights drop.","knee.L",80,10,2.6,.4]]}),rdlband:rt(i.rdlbag,{name:"Band Romanian deadlift",kg:"",feel:["Easy. Push your hips BACK, like closing a door.","Warm. Feel the stretch behind your thighs.","It BURNS now. Hands close to your legs.","HARD. Stand tall and squeeze your glutes."],steps:[["Stand on the band","Feet hip width, soft knees.","foot.L",40,14,2,.1]].concat(i.rdlbag.steps.slice(1,3),[["Hands close to your legs","Stop when your hamstrings are tight.","fist.L",70,8,2.2,1]])}),curlband:rt(i.curlbag,{name:"Band curl",kg:"",steps:[["Stand on the band","Wider feet make it harder.","foot.L",30,14,2.2,.1],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",64,8,2.2,.5],["Curl all the way up","Squeeze for one second.","elbow.L",50,8,2.2,1],["Lower for two seconds","Don\u2019t let the band pull you down.","root",80,6,3.4,.3]],tap:{forearms:"They hold the band."}}),lateralband:rt(i.lateralbottle,{name:"Band lateral raise",steps:Ji(i.lateralbottle,0,["Stand on the band","One end in each hand."])}),bandrow:rt(i.rowwide,{name:"Band row",kg:"",view:[66,12,4.4,0,.02,.44],steps:[["Band around your feet","Sit tall, legs almost straight.","foot.L",60,16,2.4,0],["Chest tall","Don\u2019t round your back.","root",86,8,2.8,.1],["Elbows OUT","Pull to your chest.","elbow.L",40,18,2.4,1],["Back slowly","Until your arms are long.","fist.L",76,10,2.6,.1]]}),bandrowclose:rt(i.rowclose,{name:"Band row, elbows tucked",kg:"",view:[70,12,4.4,0,.02,.44],steps:[["Band around your feet","Sit tall, legs almost straight.","foot.L",60,16,2.4,0],["Chest tall","Don\u2019t round your back.","root",86,8,2.8,.1],["Elbows close to your sides","Pull to your belly button.","elbow.L",70,14,2.3,1],["Back slowly","Until your arms are long.","fist.L",76,10,2.6,.1]]}),bandpull:rt(i.pulldown,{name:"Band pulldown",kg:"",view:[132,9,5.2,0,-.2,1.06],steps:[["Band over a closed door","Check that the door is shut tight.","fist.L",120,6,3.4,0],["Lean forward a little","Arms long, up in front of you.","root",90,6,3.6,.1],["Elbows to your pockets","Pull down, chest up.","elbow.L",140,10,2.6,1],["Up slowly","Until your arms are long.","fist.L",100,6,3.2,.1]]}),pushdownband:rt(i.pushdown,{name:"Band pushdown",kg:"",view:[112,8,5.2,0,-.22,1.04],steps:[["Band over a closed door","Check that the door is shut tight.","fist.L",112,6,3.2,0],["Elbows PINNED to your sides","They don\u2019t move.","elbow.L",74,8,2.2,.4],["Push down until straight","Squeeze the back of your arms.","fist.L",100,8,2.4,1],["Up slowly to 90 degrees","Not higher.","elbow.L",80,8,2.4,.2]]}),pullapart:rt(i.rearflybottle,{name:"Band pull-apart",view:[34,9,4.8,0,-.1,1],feel:["Easy. Arms almost straight.","Warm. The back of your shoulders is on.","It BURNS now. Come back slowly.","HARD. Band all the way to your chest."],steps:[["Band in front of you","Arms long, at shoulder height.","fist.L",40,10,2.8,0],["Soft elbows","Shoulders away from your ears.","elbow.L",40,10,2.6,.3],["Pull it apart","Until the band touches your chest.","head",24,10,3,1],["Back slowly","Don\u2019t let it snap.","fist.L",40,10,2.8,.3]],tap:{hamstrings:"They rest on this one."}})}};var vn="3 sets of 10\u201312 reps",pa="3 sets of 10\u201312 each side",jd=["thigh_l","thigh_r","shin_l","shin_r"],wx=["thigh_l","thigh_r","pelvis"],fh=["spine_05","upper_arm_l","upper_arm_r"],ph=["spine_04","spine_05"],Sx=["upper_arm_l","upper_arm_r","forearm_l","forearm_r"],mh=["upper_arm_l","upper_arm_r"];var qs="Tight, so your back stays straight.",ef={squat:{name:"Squat",dose:vn,first:"slow",go:"Stand up",heat:{quads:1,itb:.8,glutes:.8,adductors:.25,hamstrings:.2},hot:jd,view:[46,9,4.6,0,.06,.84],feel:["Easy. Sit back, like there\u2019s a chair.","Warm. Your thighs are working.","It BURNS now. Three seconds down, every rep.","HARD. Chest UP. These two count."],steps:[["Feet shoulder width","Toes slightly out.","foot.L",30,14,2.2,.2],["Sit back and down","Three slow seconds.","root",84,8,3,.7],["Knees over your toes","Don\u2019t let them fall in.","knee.L",14,10,2.4,1],["Whole foot on the floor","Push through your heels to stand.","foot.L",80,8,2,.8]],tap:{quads:"The main muscle. This is where it must BURN.",glutes:"Go lower and they work harder.",adductors:"They keep your knees out.",abs:qs}},splitchair:{name:"Chair split squat",dose:pa,first:"slow",go:"Push",heat:{quads:1,itb:.8,glutes:.8,hamstrings:.2},side:1,hot:["thigh_l","shin_l"],view:[60,9,4.7,0,.14,.86],feel:["Easy. Drop straight DOWN.","Warm. Your front leg does the work.","It BURNS now. Slow on the way down.","HARD. Push through that front heel."],steps:[["Back foot on the chair","Laces down. Put the chair against a wall.","foot.R",80,14,2,.3],["One big step forward","At the bottom your knee stays over your foot.","knee.L",84,6,2.1,1],["Drop straight down","Front thigh flat, chest tall.","root",80,8,3,1],["Push through your front heel","Finish all your reps, then change legs.","foot.L",74,8,1.8,.6]],tap:{quads:"The front leg. This is where it must BURN.",glutes:"Lean forward a little and they work harder.",hamstrings:"They help you push up.",calves:"Just balance. Heel DOWN."}},lunge:{name:"Reverse lunge",dose:pa,first:"slow",go:"Push up",heat:{quads:1,itb:.8,glutes:.85,hamstrings:.22},side:1,hot:["thigh_l","shin_l"],view:[62,9,4.7,0,.2,.84],feel:["Easy. Step BACK, not forward.","Warm. Your front leg does the work.","It BURNS now. Slow and steady.","HARD. Push through that front heel."],steps:[["Stand tall","Hands on your hips.","root",50,6,3.4,0],["One big step back","Land on the ball of your foot.","foot.R",84,10,2.2,.8],["Back knee to the floor","Almost touch, don\u2019t bang it.","knee.R",84,6,2.2,1],["Front heel stays down","Push through it to stand up.","foot.L",74,8,1.8,.9]],tap:{quads:"The front leg. This is where it must BURN.",glutes:"They push you back up.",hamstrings:"They help.",abs:"Tight, so you don\u2019t wobble."}},bridge:{name:"Single-leg glute bridge",dose:pa,go:"Lift",hold:"Squeeze",heat:{glutes:1,hamstrings:.4},side:1,hot:["thigh_l","pelvis"],view:[72,13,4.5,0,-.06,.42],feel:["Easy. Push through your heel.","Warm. Feel it in ONE glute.","It BURNS now. Hold every rep at the top.","HARD. Hips all the way UP."],steps:[["Lie on your back","One foot flat, close to your bum.","knee.L",70,14,2.4,0],["Other leg up","Straight, in line with your body.","foot.R",78,10,2.6,.5],["Drive through your heel","Hips up until your body is one line.","root",82,6,2.6,1],["Squeeze for one second","Then lower slowly. Do both sides.","root",100,8,2.4,1]],tap:{glutes:"The main muscle. ONE side at a time.",hamstrings:"If they cramp, bring your foot closer.",abs:"Tight. Don\u2019t arch your back."}},towelcurl:{name:"Towel leg curl",dose:vn,go:"Pull in",heat:{hamstrings:1,glutes:.5,calves:.2},hot:jd,view:[70,12,4.4,0,-.08,.36],feel:["Easy. Hips stay HIGH.","Warm. The back of your thighs is working.","It BURNS now. Slide out slowly.","HARD. Don\u2019t let your bum drop."],steps:[["Heels on a towel","On a smooth floor. Socks also work.","foot.L",70,18,1.9,.5],["Hips up first","Your bum doesn\u2019t touch the floor.","root",84,6,2.4,.5],["Slide out slowly","Three seconds, until your legs are almost straight.","foot.L",80,8,2.4,0],["Pull your heels back in","Hips stay up.","knee.L",82,6,2.4,1]],tap:{hamstrings:"The main muscle. Pull with your heels.",glutes:"They keep your hips up.",calves:"They help a little.",abs:qs}},pushtable:{name:"Push-up on a table",dose:vn,first:"slow",go:"Push",heat:{chest:1,triceps:.55,shoulders:.3},hot:fh,view:[62,11,4.9,0,.22,.74],feel:["Easy. Body straight, like a plank.","Warm. Your chest is pushing.","It BURNS now. Slow on the way down.","HARD. Tummy tight. Push it away."],steps:[["A table that can\u2019t move","Push it against the wall first.","wrist.L",60,14,2.6,0],["Hands wider than your shoulders","On the edge of the table.","wrist.L",10,26,2.4,.2],["Body in one straight line","Bum doesn\u2019t go up or down.","root",88,6,3.2,.4],["Chest to the table","Then push it away.","elbow.L",74,8,2.2,1]],tap:{chest:"The main muscle. Push the table away.",triceps:"They finish the push.",shoulders:"They help. Keep them away from your ears.",abs:qs}},pushchair:{name:"Push-up on a chair",dose:vn,first:"slow",go:"Push",heat:{chest:1,triceps:.55,shoulders:.3},hot:fh,view:[64,12,4.7,0,.3,.58],feel:["Easy. Body straight, like a plank.","Warm. Your chest is pushing.","It BURNS now. Slow on the way down.","HARD. Tummy tight. Push it away."],steps:[["Chair against the wall","It must not slide.","wrist.L",60,16,2.4,0],["Hands on the seat","On the two sides.","wrist.L",14,28,2.2,.2],["Body in one straight line","Bum doesn\u2019t go up or down.","root",88,6,3.2,.4],["Chest to the seat","Too hard? Use a table.","elbow.L",74,8,2.2,1]],tap:{chest:"The main muscle. Push the chair away.",triceps:"They finish the push.",shoulders:"They help. Keep them away from your ears.",abs:qs}},pushclose:{name:"Close-hands push-up",dose:vn,first:"slow",go:"Push",heat:{triceps:1,chest:.55,shoulders:.28},hot:fh,view:[66,13,4.7,0,.42,.4],feel:["Easy. Elbows close to your body.","Warm. The back of your arms is working.","It BURNS now. On your knees is fine.","HARD. Push the floor away."],steps:[["Hands close together","Under your chest.","wrist.L",20,30,2,.1],["Elbows close","They brush your ribs.","elbow.L",60,14,2.1,.7],["Body in one straight line","Too hard? Put your knees down.","root",88,8,3,.3],["Arms straight, then squeeze","Slowly back down.","elbow.L",84,8,2.2,0]],tap:{triceps:"The main muscle. Elbows CLOSE.",chest:"It helps you push.",shoulders:"They help.",abs:qs}},pike:{name:"Pike push-up",dose:vn,first:"slow",go:"Push",heat:{shoulders:1,triceps:.55},hot:mh,view:[72,9,4,0,.3,.5],feel:["Easy. Hips HIGH, like an upside-down V.","Warm. Your shoulders are pushing.","It BURNS now. Small and slow is fine.","HARD. Push the floor away."],steps:[["Hips high","Like an upside-down V.","root",86,6,3,0],["Head goes to the floor","In front of your hands, not between them.","head",78,8,2.2,1],["Elbows a little out","Not straight to the side.","elbow.L",40,14,2.2,.7],["Push back up","Too hard? Walk your feet back.","root",80,8,3,.2]],tap:{shoulders:"The main muscle. Push from here.",triceps:"They finish the push.",hamstrings:"They stretch. Bend your knees if it\u2019s too much.",abs:qs}},calf:{name:"Standing calf raise",dose:"4 sets of 10\u201312 reps",go:"Push UP",hold:"Squeeze",heat:{calves:1},hot:["shin_l","shin_r","foot_l","foot_r"],view:[112,7,4.6,0,-.04,.9],feel:["Easy. Hold on to something.","Warm. Go as HIGH as you can.","It BURNS now. Don\u2019t bounce.","HARD. Big stretch, then all the way up."],steps:[["Balls of your feet on the edge","Any step or thick book.","foot.L",100,10,1.6,.1],["Hold on to something","A wall, a rail or a chair.","wrist.R",-40,12,2.4,.2],["Go as high as you can","Push through your big toe.","foot.L",112,8,1.7,1],["Sink into the stretch","Heels below the step. Slowly.","foot.L",92,6,1.6,0]],tap:{calves:"The only muscle working. All the way UP.",quads:"Legs straight, but not locked.",glutes:"They rest on this one."}},bagrow:{name:"Backpack row",dose:vn,kg:"1\u20132",go:"Pull",hold:"Squeeze",heat:{back:1,traps:.7,biceps:.35,shoulders:.2},hot:ph,view:[96,13,4.4,0,0,.74],feel:["Easy. Pull with your elbows.","Warm. Feel it between your shoulder blades.","It BURNS now. Back stays FLAT.","HARD. Squeeze your shoulder blades."],steps:[["Fill the bag","Books, 2L bottles or mielie meal.","fist.L",60,8,2.2,0],["Hips back, back flat","Look at the floor in front of you.","root",88,8,2.9,.1],["Elbows OUT","Pull the bag to your chest.","elbow.L",104,16,2.4,1],["Lower it slowly","Until your arms are long.","fist.L",80,8,2.4,0]],tap:{back:"The main muscle. Think ELBOWS back.",traps:"They pull your shoulder blades together.",biceps:"They help.",hamstrings:"They hold you still."}},bagrowclose:{name:"Backpack row, elbows tucked",dose:vn,kg:"1\u20132",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.4,traps:.2},hot:ph,view:[84,11,4.4,0,0,.74],feel:["Easy. Pull to your belly button.","Warm. The sides of your back are working.","It BURNS now. Back stays FLAT.","HARD. Elbows past your body."],steps:[["Fill the bag","Books, 2L bottles or mielie meal.","fist.L",60,8,2.2,0],["Hips back, back flat","Look at the floor in front of you.","root",88,8,2.9,.1],["Elbows close to your sides","Pull to your belly button.","elbow.L",96,10,2.3,1],["Lower it slowly","Until your arms are long.","fist.L",80,8,2.4,0]],tap:{back:"The main muscle. Elbows past your body.",biceps:"They help.",hamstrings:"They hold you still."}},onearmbag:{name:"One-arm backpack row",dose:pa,kg:"1\u20132",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.4},side:1,hot:ph,view:[88,13,4.4,0,-.04,.74],feel:["Easy. Pull to your hip, not your chest.","Warm. One side of your back is working.","It BURNS now. Don\u2019t twist.","HARD. Elbow past your body."],steps:[["One hand on a chair","Back flat.","wrist.R",-60,14,2.6,.1],["Arm long","Let the bag hang.","fist.L",84,8,2.4,0],["Pull to your hip","Elbow close to your side.","elbow.L",92,10,2.2,1],["Lower it slowly","Then do the other side.","root",88,8,3,.3]],tap:{back:"The main muscle. ONE side at a time.",biceps:"They help.",abs:"Tight, so you don\u2019t twist."}},curlbag:{name:"Backpack curl",dose:vn,kg:"1\u20132",go:"Curl",hold:"Squeeze",heat:{biceps:1,forearms:.3},hot:Sx,view:[40,8,4.7,0,-.08,.88],feel:["Easy. Elbows PINNED to your sides.","Warm. The front of your arms is working.","It BURNS now. Slow on the way down.","HARD. No swinging."],steps:[["Fill the bag","Start light. Books or a 2L bottle.","fist.L",24,8,2.4,0],["Hold the top handle","Palms facing up.","fist.L",30,24,1.8,.2],["Curl all the way up","Elbows don\u2019t move.","elbow.L",64,8,2.2,1],["Stand still","If your back moves, take a book out.","root",80,6,3.4,.3]],tap:{biceps:"The main muscle. Squeeze at the top.",forearms:"They hold the bag.",abs:"Tight. No leaning back."}},rdlbag:{name:"Backpack Romanian deadlift",dose:vn,kg:"1\u20132",first:"slow",go:"Stand up",heat:{hamstrings:1,glutes:.75,back:.12},hot:wx,view:[104,7,4.6,0,0,.85],feel:["Easy. Push your hips BACK, like closing a door.","Warm. Feel the stretch behind your thighs.","It BURNS now. Bag stays close to your legs.","HARD. Stand tall and squeeze your glutes."],steps:[["Soft knees","Bend them a little, then they stay like that.","knee.L",84,6,2,.3],["Hips go BACK","Not down. This is not a squat.","root",90,6,2.6,.8],["Back flat","Look at the floor in front of you.","upperarm01.L",88,10,2.6,1],["Bag close to your legs","Stop when your hamstrings are tight.","fist.L",70,8,2.2,1]],tap:{hamstrings:"The main muscle. Feel the STRETCH.",glutes:"Squeeze them to stand up.",back:"It stays flat, the whole time.",quads:"Soft knees, that\u2019s all."}},lateralbottle:{name:"Lateral raise with 2L bottles",dose:vn,kg:"",go:"Lift",heat:{shoulders:1},hot:mh,view:[20,7,4.8,0,0,.9],feel:["Easy. Soft elbows, no swinging.","Warm. The side of your shoulders is on.","It BURNS now. Slow all the way down.","HARD. Don\u2019t shrug. Lift with your elbows."],steps:[["Two bottles, same water","Too heavy? Pour some out.","fist.L",24,8,2.2,0],["Stand tall, soft elbows","Tummy tight.","root",14,6,3.4,.1],["Lift out to the side","Lead with your elbows.","elbow.L",10,6,2.4,.6],["Stop at shoulder height","Then lower them slowly.","head",6,4,3.2,1]],tap:{shoulders:"The SIDE of your shoulders. That\u2019s the one we want.",traps:"Keep them LOW. Don\u2019t shrug.",abs:"Tight, so you don\u2019t swing."}},rearflybottle:{name:"Rear delt fly with 2L bottles",dose:vn,kg:"",go:"Open",hold:"Squeeze",heat:{shoulders:1,back:.14,traps:.25},hot:mh,view:[62,27,4.5,0,.02,.78],feel:["Easy. Hips back, back flat.","Warm. The back of your shoulders is on.","It BURNS now. Come back slowly.","HARD. Open WIDE. Don\u2019t use your neck."],steps:[["Hips back, back flat","Bottles hang under your shoulders.","root",88,8,2.9,0],["Soft elbows","Bend them a little and keep them like that.","elbow.L",40,14,2.4,.3],["Open your arms wide","Like wings.","head",30,30,3,.9],["Back slowly","Don\u2019t let them drop.","fist.L",60,14,2.6,.3]],tap:{shoulders:"The BACK of your shoulders. Small muscle, light weight.",back:"It helps to finish the move.",traps:"Keep your neck relaxed.",hamstrings:"They hold you still."}}};var on="3 sets of 10\u201312 reps",gh="3 sets of 10\u201312 each side",of=["thigh_l","thigh_r","shin_l","shin_r"],tf=["thigh_l","thigh_r","pelvis"],nf=["spine_05","upper_arm_l","upper_arm_r"],yh=["spine_04","spine_05"],sf=["upper_arm_l","upper_arm_r","forearm_l","forearm_r"],rf=["upper_arm_l","upper_arm_r"],Tx={quads:"Front of your thighs",glutes:"Your glutes",hamstrings:"Back of your thighs",calves:"Your calves",chest:"Your chest",back:"Your back",shoulders:"Your shoulders",biceps:"Your biceps",triceps:"Your triceps",abs:"Your tummy",adductors:"Inner thighs",forearms:"Your forearms",traps:"Top of your back"},af=Tx,ri={hipthrust:{name:"Hip thrust",dose:on,kg:"5",go:"Push UP",hold:"Squeeze",heat:{glutes:1,hamstrings:.35,quads:.15},hot:tf,view:[52,11,3.9,0,-.05,.5],feel:["Easy. Chin down, look at your knees.","Warm. Feel it in your glutes, not your back.","It BURNS now. Hold every squeeze at the top.","HARD. Hips all the way UP. These two count."],steps:[["Upper back on the bench","The bench sits just under your shoulder blades.","upperarm01.L",78,12,2.1,0],["Bar on your hips","Use the pad. Hold the bar still with both hands.","root",38,26,2.2,.4],["Shins straight up at the top","If your feet are too far, you\u2019ll feel your hamstrings.","knee.L",82,6,2.4,1],["Squeeze, don\u2019t arch","Ribs down. Your glutes lift you, not your back.","root",60,30,3,1]],tap:{glutes:"The main muscle. Squeeze HARD at the top.",hamstrings:"They help. If they cramp, bring your feet closer.",abs:"Tight. It stops your back from arching.",quads:"They only hold your legs steady."}},split:{name:"Bulgarian split squat",dose:gh,kg:"2,5",first:"slow",go:"Push",heat:{quads:1,itb:.8,glutes:.8,adductors:.2,hamstrings:.2},side:1,hot:["thigh_l","shin_l"],view:[58,9,4.75,0,.14,.87],feel:["Easy. Drop straight DOWN, not forward.","Warm. Your front leg does the work.","It BURNS now. Stay slow on the way down.","HARD. Push through that front heel."],steps:[["Back foot on the bench","Laces down. It\u2019s only there for balance.","foot.R",80,14,1.9,.3],["One big step forward","At the bottom your front knee stays over your foot.","knee.L",84,6,2.1,1],["Drop straight down","Front thigh flat, chest tall.","root",80,8,3,1],["Push through your front heel","Finish all your reps, then change legs.","foot.L",74,8,1.7,.6]],tap:{quads:"The front leg. This is where it must BURN.",glutes:"Lean forward a little and they work harder.",hamstrings:"They help you push up.",calves:"Just balance. Keep your heel DOWN."}},legcurl:{name:"Leg curl",dose:on,kg:"2,5",go:"Pull down",hold:"Squeeze",heat:{hamstrings:1,calves:.22},hot:["thigh_l","shin_l","thigh_r","shin_r"],view:[70,4,4.1,0,.08,.72],feel:["Easy. Heels towards your bum.","Warm. The back of your thighs is working.","It BURNS now. Don\u2019t let the weight drop.","HARD. Pull all the way and hold."],steps:[["Back flat on the pad","Sit all the way back, bum in the corner.","root",80,8,2.4,0],["Knees at the hinge","Your knee sits in line with the orange circle.","knee.L",88,6,1.5,.3],["Pad just above your heels","On the back of your leg, not on your foot.","foot.L",84,6,1.6,.2],["Pull all the way under","Hold one second, then let it back SLOWLY.","knee.L",82,4,2.2,1]],tap:{hamstrings:"The main muscle. Pull with your heels.",calves:"They help a little.",quads:"They stretch. The other side does the work."}},chestpress:{name:"Chest press",dose:on,kg:"2,5",go:"Push",heat:{chest:1,triceps:.45,shoulders:.28},hot:nf,view:[17,13,4.45,0,.1,.98],feel:["Easy. Shoulders back and DOWN.","Warm. Your chest is pushing, not your neck.","It BURNS now. Slow on the way back.","HARD. Push it away. Don\u2019t lock your elbows."],steps:[["Set the seat first","The handles must be in line with the middle of your chest.","fist.L",40,8,2.3,0],["Shoulders back and down","Chest tall, back on the pad.","head",40,6,2,0],["Elbows a little below your shoulders","Not straight out to the side.","elbow.L",4,24,2.3,.1],["Stop before your elbows lock","Then come back slowly until you feel the stretch.","elbow.L",70,8,2.1,1]],tap:{chest:"The main muscle. Squeeze it as you push.",triceps:"They finish the push.",shoulders:"They help. Keep them DOWN."}},rowwide:{name:"Upper back row",dose:on,kg:"2,5",go:"Pull",hold:"Squeeze",heat:{back:1,traps:.75,shoulders:.22,biceps:.3},hot:yh,view:[128,17,4.15,0,.04,.76],feel:["Easy. Pull with your elbows, not your hands.","Warm. Feel it between your shoulder blades.","It BURNS now. Elbows stay OUT.","HARD. Squeeze your shoulder blades together."],steps:[["Wide grip on the bar","Wider than your shoulders.","head",180,28,2.6,.1],["Chest tall","Your body stays still. Only your arms move.","upperarm01.L",90,8,2.5,.1],["Elbows OUT","Pull the bar to your chest.","elbow.L",150,20,2.2,1],["Squeeze your shoulder blades","Then stretch all the way forward, slowly.","upperarm01.L",165,14,2,1]],tap:{back:"The main muscle. Think ELBOWS back.",traps:"They pull your shoulder blades together.",biceps:"They help. Don\u2019t let them take over.",shoulders:"The back of them helps."}},lateralcable:{name:"Cable lateral raise",dose:gh,kg:"1\u20132,5",go:"Lift",heat:{shoulders:1},side:1,hot:["upper_arm_l"],view:[14,7,4.8,-.03,0,.9],feel:["Easy. Soft elbow, no swinging.","Warm. The side of your shoulder is on.","It BURNS now. Slow all the way down.","HARD. If you swing, it\u2019s too heavy."],steps:[["Stand side-on to the cable","The cable runs in front of your body.","root",10,8,4,0],["Other hand on your hip","Stand tall, tummy tight.","fist.R",-16,8,2.5,0],["Lift out to the side","Lead with your elbow, not your hand.","elbow.L",10,6,2.1,.6],["Stop at shoulder height","Then lower it slowly. Do both sides.","upperarm01.L",6,4,2.3,1]],tap:{shoulders:"The SIDE of your shoulder. That\u2019s the one we want.",traps:"Keep them LOW. Don\u2019t shrug.",abs:"Tight, so you don\u2019t lean."}},curlcable:{name:"Cable curl",dose:on,kg:"2,5",go:"Curl",hold:"Squeeze",heat:{biceps:1,forearms:.3},hot:sf,view:[44,8,4.75,0,-.14,.9],feel:["Easy. Elbows PINNED to your sides.","Warm. The front of your arms is working.","It BURNS now. Slow on the way down.","HARD. No swinging. Finish clean."],steps:[["Palms facing up","Hands as wide as your shoulders.","fist.L",24,22,1.8,.1],["Elbows at your sides","They don\u2019t move forward or back.","elbow.L",74,6,1.9,.5],["Curl all the way up","Squeeze for one second.","elbow.L",56,8,2,1],["Stand still","If your back moves, it\u2019s too heavy.","root",78,6,3.2,.3]],tap:{biceps:"The main muscle. Squeeze at the top.",forearms:"They hold the bar.",abs:"Tight. No leaning back."}},rdl:{name:"Romanian deadlift",dose:on,kg:"2,5",first:"slow",go:"Stand up",heat:{hamstrings:1,glutes:.75,back:.12},hot:tf,view:[104,7,4.7,0,0,.86],feel:["Easy. Push your hips BACK, like closing a door.","Warm. Feel the stretch behind your thighs.","It BURNS now. Weights stay close to your legs.","HARD. Stand tall and squeeze your glutes."],steps:[["Soft knees","Bend them a little, then they stay like that.","knee.L",84,6,1.9,.3],["Hips go BACK","Not down. This is not a squat.","root",90,6,2.5,.8],["Back flat","Look at the floor in front of you.","upperarm01.L",88,10,2.5,1],["Weights close to your legs","Stop when your hamstrings are tight.","fist.L",62,8,1.9,1]],tap:{hamstrings:"The main muscle. Feel the STRETCH.",glutes:"Squeeze them to stand up.",back:"It stays flat, the whole time.",quads:"Soft knees, that\u2019s all."}},legext:{name:"Leg extension",dose:on,kg:"2,5",go:"Kick up",hold:"Squeeze",heat:{quads:1,itb:.72},hot:of,view:[54,14,4.2,0,.02,.74],feel:["Easy. Back stays on the pad.","Warm. The front of your thighs is on.","It BURNS now. Hold every rep at the top.","HARD. Don\u2019t swing. Squeeze it up."],steps:[["Back flat on the pad","Hold the handles so your bum stays down.","root",78,8,2.4,0],["Knees at the hinge","Your knee sits in line with the orange circle.","knee.L",88,6,1.5,.3],["Pad on your shins","Just above your feet.","foot.L",60,10,1.7,.1],["Legs straight, then hold","One second at the top. Lower it slowly.","knee.L",64,12,2.1,1]],tap:{quads:"The only muscle working. Make it BURN.",hamstrings:"They rest on this one.",calves:"They rest. Relax your feet."}},calfpress:{name:"Calf raise on the leg press",dose:"4 sets of 10\u201312 reps",kg:"5",go:"Push UP",hold:"Squeeze",heat:{calves:1},hot:["shin_l","shin_r","foot_l","foot_r"],view:[118,13,3.7,0,-.06,.9],feel:["Easy. Only your ankles move.","Warm. Go as HIGH as you can.","It BURNS now. Don\u2019t bounce.","HARD. Big stretch, then all the way up."],steps:[["Balls of your feet on the edge","Your heels hang off the plate.","foot.L",100,8,1.4,.1],["Knees soft, not locked","They don\u2019t bend while you push.","knee.L",96,10,1.9,.3],["Go as high as you can","Push through your big toe.","foot.L",108,6,1.4,1],["Sink into the stretch","Slowly. Don\u2019t bounce at the bottom.","foot.L",96,6,1.4,0]],tap:{calves:"The only muscle working. All the way UP.",quads:"They hold your legs still.",glutes:"They rest on this one."}},pulldown:{name:"Lat pulldown",dose:on,kg:"2,5",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.35},hot:yh,view:[150,9,4.7,0,-.16,1.1],feel:["Easy. Pull your elbows to your pockets.","Warm. The sides of your back are pulling.","It BURNS now. Let it up slowly.","HARD. Chest UP to the bar."],steps:[["Thighs under the pads","Tight, so you don\u2019t lift off the seat.","knee.L",60,14,2,.2],["Hands wider than your shoulders","Thumbs around the bar.","head",176,6,2.7,0],["Pull to your upper chest","Never behind your neck.","upperarm01.L",80,8,2.4,1],["Let it up slowly","Until your arms are long.","head",100,6,2.8,0]],tap:{back:"The main muscle. Think ELBOWS down.",biceps:"They help. Pull with your ELBOWS.",shoulders:"Keep them away from your ears."}},shoulderpress:{name:"Shoulder press",dose:on,kg:"2,5",go:"Push UP",heat:{shoulders:1,triceps:.5},hot:rf,view:[34,9,4.6,0,.12,1.03],feel:["Easy. Back stays on the pad.","Warm. Your shoulders are pushing.","It BURNS now. Lower it to your ears, slowly.","HARD. Push UP. Don\u2019t arch your back."],steps:[["Handles at your ears","Set the seat so they start there.","head",30,6,2.1,0],["Back flat on the pad","Tummy tight. No arch.","upperarm01.L",78,6,2.9,.3],["Push straight up","Stop just before your elbows lock.","elbow.L",40,4,2.4,1],["Lower it slowly","Back down to your ears.","head",24,6,2.4,.1]],tap:{shoulders:"The main muscle. Push from here.",triceps:"They finish the push.",abs:"Tight, so your back stays on the pad."}},pushdown:{name:"Triceps pushdown",dose:on,kg:"2,5",go:"Push down",hold:"Squeeze",heat:{triceps:1,forearms:.15},hot:sf,view:[108,8,4.8,0,-.14,.93],feel:["Easy. Elbows PINNED to your sides.","Warm. The back of your arms is working.","It BURNS now. Come up slowly.","HARD. Arms straight and SQUEEZE."],steps:[["Elbows at your sides","Only your forearms move.","elbow.L",88,6,1.8,.3],["Lean forward a little","Chest tall, knees soft.","root",88,6,3.2,.3],["Push until your arms are straight","Squeeze for one second.","elbow.L",110,6,1.9,1],["Stop at 90 degrees","Don\u2019t let your hands fly up to your face.","elbow.L",78,8,1.9,0]],tap:{triceps:"The main muscle. SQUEEZE when your arms are straight.",forearms:"They only hold the bar.",shoulders:"Down and still."}},kickback:{name:"Glute kickback",dose:gh,kg:"2,5",go:"Kick back",hold:"Squeeze",heat:{glutes:1,hamstrings:.32},side:-1,hot:["thigh_r","pelvis"],view:[-72,8,4.7,0,-.14,.88],feel:["Easy. Heel goes back AND up.","Warm. You feel it in one glute.","It BURNS now. Don\u2019t swing.","HARD. Squeeze at the top. These two count."],steps:[["Hold the machine","Both hands, arms almost straight.","fist.R",-60,10,2.2,0],["Lean forward a little","Back flat, tummy tight. Your back never moves.","upperarm01.R",-86,6,2.6,.2],["Standing leg soft","Knee slightly bent, whole foot on the floor.","knee.L",80,6,2.1,.3],["Push with your heel","Not your toes. Squeeze, then slowly back.","foot.R",-78,6,2.1,1]],tap:{glutes:"The main muscle. ONE side at a time.",hamstrings:"They help at the top.",abs:"Tight, so your back doesn\u2019t arch."}},pecdeck:{name:"Pec deck",dose:on,kg:"2,5",go:"Squeeze",hold:"Hold it",heat:{chest:1,shoulders:.12},hot:nf,view:[46,15,4.5,0,.06,1.05],feel:["Easy. Like you\u2019re hugging a big tree.","Warm. Your chest pulls your hands together.","It BURNS now. Open it slowly.","HARD. Hands together and SQUEEZE."],steps:[["Handles at chest height","Set the seat first.","fist.L",20,10,2.8,.2],["Soft elbows","Bend them a little and keep them like that.","elbow.L",10,24,2.1,.3],["Bring your hands together","Squeeze your chest for one second.","fist.L",14,14,2,1],["Open slowly","Until you feel the stretch, no further.","upperarm01.L",30,14,2.4,0]],tap:{chest:"The only muscle working. SQUEEZE it.",shoulders:"Back and down, on the pad.",biceps:"Relax them. Your chest does this."}},rowclose:{name:"Close-grip row",dose:on,kg:"2,5",go:"Pull",hold:"Squeeze",heat:{back:1,biceps:.38,traps:.2},hot:yh,view:[112,12,4.1,0,.02,.76],feel:["Easy. Pull to your belly button.","Warm. The sides of your back are working.","It BURNS now. Don\u2019t lean back.","HARD. Elbows past your body."],steps:[["Feet flat, knees soft","Don\u2019t lock your legs.","knee.L",74,12,2.1,.2],["Chest tall","Your body stays still.","upperarm01.L",88,8,2.4,.3],["Elbows close to your sides","Pull to your belly button.","elbow.L",100,10,2,1],["Stretch all the way forward","Slowly, until your arms are long.","fist.L",78,8,2.4,0]],tap:{back:"The main muscle. Elbows past your body.",biceps:"They help. Don\u2019t start with them.",shoulders:"Down, away from your ears."}},rearfly:{name:"Rear delt fly",dose:on,kg:"2,5",go:"Open",hold:"Squeeze",heat:{shoulders:1,back:.14,traps:.25},hot:rf,view:[152,15,4.5,0,0,1.05],feel:["Easy. Chest stays on the pad.","Warm. The back of your shoulders is on.","It BURNS now. Come back slowly.","HARD. Open WIDE. Don\u2019t use your neck."],steps:[["Chest on the pad","Sit facing the machine.","upperarm01.L",84,8,2.4,.1],["Handles at shoulder height","Set the seat first.","fist.L",120,16,2.3,.1],["Soft elbows","Open your arms wide, like wings.","elbow.L",172,14,2.5,.7],["Stop in line with your shoulders","Hold one second, then slowly back.","head",176,14,3,1]],tap:{shoulders:"The BACK of your shoulders. Small muscle, light weight.",back:"It helps to finish the move.",traps:"Keep your neck relaxed."}}};ri.legpress={name:"Leg press",dose:on,kg:"5",first:"slow",go:"Push",heat:{quads:1,itb:.82,glutes:.75,adductors:.22,hamstrings:.22,calves:.1},hot:of,view:[134,17,4.2,0,0,.765],feel:["Easy. Knees over your toes, not in.","Warm. You feel your thighs and glutes.","It BURNS now. Still slow on the way down.","HARD. Push the floor away. These two count."],steps:[["Bum and back DOWN","Your lower back stays on the pad, the whole time.",[0,.4,.66],96,9,2.45,.1],["Feet shoulder width","Middle of the plate, toes slightly out.",[0,-.16,.92],170,36,2.5,.25],["Push through your heels","If your heels lift, put your feet higher.",[0,-.12,.92],116,7,1.7,.3],["Don\u2019t lock your knees","Stop just before your legs are straight.",[0,.02,.74],100,13,2.35,0]],tap:{quads:"The main muscle. This is where it must BURN.",glutes:"They work hardest at the bottom. Go down slowly.",hamstrings:"They only help here.",adductors:"They help keep your knees out.",calves:"They hold your feet still. Heels DOWN.",abs:"Keep it tight, the whole set.",back:"FLAT on the pad. It never lifts."}};Object.assign(ri,ef);Object.assign(ri,Qd(ri));var lf=matchMedia("(prefers-reduced-motion:reduce)").matches,Ki=(i,e,t)=>i+(e-i)*t,Ex=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,df={legpress:"How to sit",calfpress:"How to sit",legcurl:"How to sit",legext:"How to sit",chestpress:"How to sit",shoulderpress:"How to sit",pecdeck:"How to sit",rearfly:"How to sit",pulldown:"How to sit",rowwide:"How to sit",rowclose:"How to sit",hipthrust:"How to set up",split:"How to set up",splitchair:"How to set up",bridge:"How to lie",towelcurl:"How to lie",pushtable:"How to start",pushchair:"How to start",pushclose:"How to start",pike:"How to start",bagrow:"How to start",bagrowclose:"How to start",onearmbag:"How to start",curlbag:"How to start",rdlbag:"How to start",lateralbottle:"How to start",rearflybottle:"How to start",hipthrustdb:"How to set up",lyingcurl:"How to lie",floorpress:"How to lie",pullover:"How to lie",bridgedb:"How to lie",benchpress:"How to lie",rowfloor:"How to sit",towelcurl1:"How to lie",bandrow:"How to sit",bandrowclose:"How to sit"};function Ax(i){let e=ri[i],t={w:"Slow",s:3,k:"slow"},n={w:e.go,s:.95,k:"go"},s={w:e.hold,s:.85,k:"hold"},r=e.first?[{...t,a:0,b:1},{...n,a:1,b:0},{w:"Breathe",s:.5,a:0,b:0,k:"rest"}]:[{...n,a:0,b:1},...e.hold?[{...s,a:1,b:1}]:[],{...t,a:1,b:0}],[o,a,l,...c]=e.view,h={...e.tap};return h.quads&&(h.itb=h.quads),h.calves&&(h.shins=h.calves),{...e,id:i,rig:$i[i],ph:r,how:df[i]||"How to start",view:{az:o,el:a,dist:l,c},tap:h,heatAt:(d,f,m)=>{let _=[.66,.84,1,1.16][m],x=e.first?f==="go"?.72+.42*d:f==="slow"?.42+.5*d:.4:f==="go"?.5+.6*d:f==="hold"?1.16:.4+.5*d,y={};for(let g in e.heat)y[g]=_*x*e.heat[g];return y}}}var qt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},Et=null,lt=null,Jt=null,ke={};var Rx="",_a=null,an="watch",_h=0,Mh=!1,Wt=0,Gn=0,oi=0,pn=0,Fr="rest",Br=0,In=0,xa=!1,wh=!0,Ti=null,ga=0,Or="",ya={},ma=.4,Rt=null,ai=null,va=0,Qi=0,Sh=-1,ba=0,Th="",zr=null,Eh=!1,cf=0,xh=0;var Ma=(i,e)=>{if(ai={...i,c:[...i.c]},va=0,Qi=0,e||!Rt)Rt={...i,c:[...i.c]};else{let t=(Rt.az-ai.az)%360;t>180&&(t-=360),t<-180&&(t+=360),Rt.az=ai.az+t}};function wa(i,e,t){if(!wh||!Ti)return;let n=Ti.createOscillator(),s=Ti.createGain(),r=Ti.currentTime;n.frequency.setValueAtTime(i,r),n.frequency.exponentialRampToValueAtTime(i*.6,r+e),s.gain.setValueAtTime(t,r),s.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(s),s.connect(Ti.destination),n.start(),n.stop(r+e)}var ff=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},kr=()=>Et.top||12,Zs=i=>{let e=kr();return i>e-2?3:i>e-4?2:i>e-8?1:0},Cx=i=>i.s*(an==="set"&&Zs(Wt)>1&&i.k==="go"?1+(Wt-(kr()-4))*.3:1);function Px(){Jt=qt("div","k3"),Jt.setAttribute("role","img"),ke.chip=qt("div","k3c"),ke.chip.hidden=!0,ke.chip.setAttribute("role","status"),ke.hint=qt("div","k3h","Spin it. Tap a muscle."),ke.pace=qt("div","k3p"),ke.ball=qt("i"),ke.pace.append(ke.ball),ke.hud=qt("div","k3u"),ke.rep=qt("div","k3r"),ke.ph=qt("div","k3f"),ke.hud.append(ke.rep,ke.ph),lt=new ua(Jt),lt.fit=1,Jt.append(ke.chip,ke.hint,ke.pace,ke.hud),ke.pan=qt("div","k3n"),ke.eff=qt("div","k3e"),ke.lab=qt("div","k3l"),ke.cells=[],ke.labs=["Easy","Warm","Burn","HARD"].map(i=>{let e=qt("span","",i);return ke.lab.append(e),e}),ke.say=qt("p","k3s"),ke.say.setAttribute("aria-live","polite"),ke.pan.append(ke.eff,ke.lab,ke.say),Dx(),new ResizeObserver(()=>{Jt.clientWidth&&(lt.size(),pf())}).observe(Jt),lt.R.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),Rh.dead=!0,Jt.classList.add("off")})}var pf=()=>{let i=Jt.clientWidth/(Jt.clientHeight||1);lt.fit=Math.max(1,.75/i)*(i>1.05?.92:1)};function mf(){let i=["#ffb27d","#ff8a3d","#ff5a12","#ff2f0a"],e=kr(),t=Wt?Zs(Wt):-1;ke.cells.length!==e&&(ke.eff.textContent="",ke.cells=Array.from({length:e},()=>{let n=qt("i");return ke.eff.append(n),n}),ke.eff.style.gridTemplateColumns=`repeat(${e},1fr)`,ke.lab.style.gridTemplateColumns=`${e-8}fr 4fr 2fr 2fr`),ke.cells.forEach((n,s)=>{n.style.background=s<Wt?i[Zs(s+1)]:"",n.style.transform=s===Wt-1?"scaleY(1.7)":""}),ke.labs.forEach((n,s)=>{n.className=s===t?"on":""}),ke.say.textContent=Et.feel[Math.max(0,t)]}function Ix(i){let e=i[2];if(typeof e=="string"){lt.p=-1,lt.put(i[6]);let t=lt.H[e];e=[t.x,t.y,t.z],lt.p=-1,lt.put(+pn.toFixed(4))}return{az:i[3],el:i[4],dist:i[5],c:e}}function Ah(i){let e=ke.chip,t=lt.B&&lt.B.mat.userData.u;if(clearTimeout(cf),!i){e.hidden=!0,t&&(t.lit.value=-1);return}let n=Et.tap[i]?[af[i==="itb"?"quads":i==="shins"?"calves":i],Et.tap[i]]:["Not this one","This muscle rests. Tap where it glows."];e.textContent="",e.append(qt("b","",n[0]),n[1]),e.hidden=!1,t.lit.value=lt.B.groups.indexOf(i==="itb"?"quads":i),cf=setTimeout(()=>Ah(),3800)}function Ys(i){an=i,Wt=0,Gn=0,oi=0,In=0,Or="",Th="",i!=="watch"&&(xa=!1),Ah(),ke.hud.hidden=ke.pace.hidden=i==="steps",ke.hint.hidden=i!=="watch"||Eh,Ma(i==="steps"?Ix(Et.steps[Br]):Et.view),i==="set"&&mf()}function Lx(){let i=Et.ph[Gn];if(Fr=i.k,an==="set"&&!In&&(Gn||(Wt++,mf()),i.k==="go")){let e=Zs(Wt);wa(e>2?70:95,.28,.5),ff(e>2?[70,40,70]:e>1?55:28)}}function Dx(){let i=Jt.querySelector("canvas"),e=new Map,t=0,n=0,s=0,r=0,o=0;i.addEventListener("pointerdown",l=>{e.set(l.pointerId,[l.clientX,l.clientY]);try{i.setPointerCapture(l.pointerId)}catch{}t=l.clientX,n=l.clientY,s=0,r=performance.now(),Qi=0,o=0}),i.addEventListener("pointermove",l=>{let c=e.get(l.pointerId);if(!c)return;let h=l.clientX-c[0],d=l.clientY-c[1];if(c[0]=l.clientX,c[1]=l.clientY,e.size>1){let[f,m]=[...e.values()],_=Math.hypot(f[0]-m[0],f[1]-m[1]);o&&(Rt.dist=Math.max(1.3,Math.min(5.2,Rt.dist*o/_)),va=1),o=_,s=99;return}s+=Math.abs(h)+Math.abs(d),!(s<6)&&(va=1,Qi=-h*.42,Rt.az+=Qi,Rt.el=Math.max(-1,Math.min(62,Rt.el+d*.22)),!Eh&&s>40&&(Eh=!0,ke.hint.hidden=!0))});let a=l=>{if(e.delete(l.pointerId)&&(o=0,s<8&&performance.now()-r<450&&l.type==="pointerup")){let c=i.getBoundingClientRect(),h=lt.pick(l.clientX-c.left,l.clientY-c.top);Ah(h&&!["shell","bone","tendon","none"].includes(h)?h:null)}};i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a)}var vh=0,bh=0,Nr=0;function Ux(i){if(vh+=i,++bh<40)return;let e=vh/bh;vh=bh=0,!(e<.027||Nr>3)&&(Nr++,Nr===1?lt.lazy=1:Nr===2?(lt.dpr=Math.min(lt.dpr,1.5),lt.size()):Nr===3?lt.floor.on=!1:(lt.dpr=1,lt.size()))}function hf(i,e,t,n){let s=[i,e,t,n].join("|");s!==Th&&(Th=s,ke.rep.textContent=i,e&&ke.rep.append(qt("small","",e)),ke.ph.textContent=t,n&&ke.ph.append(qt("b","",n)),/^Slow/.test(t)&&an==="set"&&wa(300,.05,.07))}function gf(i){if(!Jt.isConnected){ba=0;return}if(ba=requestAnimationFrame(gf),document.hidden||Mh||!lt.B){ga=i;return}let e=(i-ga)/1e3||0,t=Math.min(.05,e);ga=i,e<.3&&Ux(e);let n=an==="steps";if(n)pn+=(Et.steps[Br][6]-pn)*Math.min(1,t*4),Fr="rest",oi=0;else if(In>0){pn+=(Et.ph[0].a-pn)*Math.min(1,t*6),In=Math.max(0,In-t);let h=Math.floor(In);h!==Sh&&(Sh=h,h>0&&wa(520,.09,.16)),In<1?(In=0,oi=0,Gn=0):hf(String(h),"","Get ready","Tummy tight")}else{Or!==Gn+"."+Wt+an&&oi===0&&(Lx(),Or=Gn+"."+Wt+an);let h=Et.ph[Gn],d=Cx(h);oi+=t*(xa?.35:1);let f=Math.min(1,oi/d);_h+=((h.k==="slow"?f:h.k==="go"?1-f:h.k==="hold"?0:.3)-_h)*Math.min(1,t*6),pn=Ki(h.a,h.b,h.k==="slow"?f+Math.sin(f*Math.PI*2)*-.06:Ex(f));let m=Math.max(1,Math.ceil(d-oi));if(hf(an==="set"?String(Wt):"",an==="set"?"of "+kr():"",h.k==="slow"?`Slow ${m}`:h.w,h.k==="slow"?"Breathe IN":h.k==="go"?"Breathe OUT":h.k==="hold"?"Hold it":""),f>=1&&(oi=0,Or="",++Gn>=Et.ph.length&&(Gn=0,an==="set"&&Wt>=kr()))){wa(660,.4,.3),ff([60,60,140]);let _=zr;zr=null,Ys("watch"),_&&_()}}_a!=null&&(pn=_a,Fr="hold"),ke.ball.style.transform=`translateY(${pn*ke.pace.clientHeight}px)`,lt.put(+pn.toFixed(4));let s=an==="set"&&Wt?Zs(Wt):1,r=Et.heatAt(pn,Fr,s),o=Math.min(1,t*7);for(let h in r)ya[h]=Ki(ya[h]||0,n?r[h]*.85:r[h],o);lt.heat(ya),ma=Ki(ma,[.2,.4,.75,1.1][s],o*.4);let a=lt.B.mat.userData.u;a.burn.value=ma,a.air.value=n||In>0?.5+.5*Math.sin(i/1300):_h,a.pump.value=.004+.004*ma;let l=Math.min(1,t*3.2);if(va)Math.abs(Qi)>.01&&(Rt.az+=Qi,Qi*=Math.exp(-t*3.4));else{let h=lf||n?0:Math.sin(i/5200)*13;Rt.az=Ki(Rt.az,ai.az+h,l),Rt.el=Ki(Rt.el,ai.el,l),Rt.dist=Ki(Rt.dist,ai.dist,l)}Rt.c.forEach((h,d)=>{Rt.c[d]=Ki(h,ai.c[d],l)});let c=an==="set"&&Zs(Wt)>2&&Fr==="go"&&!lf?.24:0;Object.assign(lt.view,{az:Rt.az+c*Math.sin(i*.09),el:Rt.el,dist:Rt.dist*lt.fit}),lt.view.c.set(...Rt.c),lt.draw(i/1e3),Jt.classList.contains("in")||requestAnimationFrame(()=>Jt.classList.add("in"))}var uf=i=>window.KLBODY&&KLBODY[i]?Promise.resolve(KLBODY[i]):new Promise((e,t)=>{let n=document.createElement("script");n.src=Rh.dir+`body-${i}.js?v=${i==="f"?"779e9f74":"5a110f4a"}`,n.onload=()=>e(KLBODY[i]),n.onerror=()=>{n.remove(),t(new Error("body"))},document.head.append(n)}),Rh=window.KL3D={dir:"/plan/t/k3/",dead:!1,has:i=>!!ri[i],how:i=>df[i]||"How to start",steps:i=>ri[i].steps,able:()=>{if(Rh.dead||!self.DecompressionStream||!self.ResizeObserver)return!1;try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},warm:i=>uf(i),async open(i,e,t,n={}){let s=++xh;_a=null,zr=null;let r=await uf(t);if(s!==xh)return!1;if(!Jt){try{await Promise.race([document.fonts.load("900 40px Archivo"),new Promise(o=>setTimeout(o,1500))])}catch{}Px()}i.append(Jt),Mh=!0;try{if(Et=Ax(e),Et.top=Math.max(9,Math.min(20,n.top||12)),lt.hot=Et.hot,lt.size(),pf(),await lt.set(Et.rig,t,r),s!==xh)return!1;Rx=t,lt.B.mat.userData.u.side.value=Et.side||0,ya={},Jt.setAttribute("aria-label","A mannequin doing the "+Et.name.toLowerCase()+", with the working muscles glowing"),Br=0,pn=Et.ph[0].a,Ma(Et.view,1),Ys("watch")}finally{Mh=!1}return ba||(ga=0,ba=requestAnimationFrame(gf)),!0},panel:()=>ke.pan,mode:()=>an,rep:()=>Wt,step:i=>(Br=i,Ys("steps"),Et.steps[i]),watch:()=>Ys("watch"),set(i){try{Ti=Ti||new(window.AudioContext||window.webkitAudioContext),Ti.resume()}catch{}zr=i,Ys("set"),In=3.99,Sh=-1},stop(){zr=null,Ys("watch")},sound(i){return i!=null&&(wh=i),wh},slow(i){return i!=null&&(xa=i),xa},test:{hold:i=>{_a=i},settle:()=>{pn=an==="steps"?Et.steps[Br][6]:pn,Rt={...ai,c:[...ai.c]}},skip:i=>{In=0,Wt=i-1,Gn=0,oi=0,Or=""},S:()=>lt,view:i=>{Ma({...Et.view,dist:Et.view.dist*i},1)},ids:Object.keys(ri)}};})();
